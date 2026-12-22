#!/usr/bin/env python3
"""Paint FretPath's watercolor artwork offline.

Run once, by hand:  python3 tools/paint.py
It writes compressed WebP images into assets/. The site only loads those
images, so pages stay fast and nothing here runs in the browser.

How the paint is made (see DECISIONS.md for the sources):
- Washes follow Tyler Hobbs' generative watercolor method. A base polygon is
  deformed by splitting every edge at its midpoint and nudging the new point
  by a Gaussian amount. Each edge carries its own variance, and its two
  children inherit it slightly reduced. Every wash is 30 to 60 thin layers,
  each the base deformed a few more times, each masked by a cloud of random
  circles and laid down at a few percent opacity. Thin layers piling up give
  the soft, blotchy, see-through edge of real watercolor.
- Brush lines are many thin bristles following one path. Each bristle runs
  out of paint at its own point, which leaves dry-brush gaps.
- Pigment is mixed by multiplying, like transparent paint on white paper.
  The result is saved with an alpha channel so it sits on the page paper.

Only the Python standard library, numpy and Pillow are needed.
"""
import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets')
FAST = float(os.environ.get('FAST', '1'))  # e.g. FAST=0.3 for quick previews


def hexrgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)], dtype=np.float32)


class Paper:
    """A sheet that pigment is multiplied onto. T is the light let through (1 = white)."""

    def __init__(self, w, h, seed):
        self.w, self.h = w, h
        self.T = np.ones((h, w, 3), dtype=np.float32)
        self.rng = np.random.default_rng(seed)
        # coarse grain: pigment settles a little more in the paper's dips
        g1 = self.rng.random((h // 5 + 1, w // 5 + 1)).astype(np.float32)
        g1 = np.array(Image.fromarray((g1 * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), dtype=np.float32) / 255.0
        g2 = self.rng.random((h // 2 + 1, w // 2 + 1)).astype(np.float32)
        g2 = np.array(Image.fromarray((g2 * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), dtype=np.float32) / 255.0
        self.grain = 0.86 + 0.18 * g1 + 0.1 * g2

    def lay(self, mask, color, opacity, grain=True):
        """Multiply one transparent layer of pigment through a 0..1 mask."""
        a = mask * opacity
        if grain:
            a = a * self.grain
        a = np.clip(a, 0, 1)[..., None]
        self.T *= 1.0 - a * (1.0 - color)

    def cover(self, mask, color, opacity):
        """Opaque paint (like a touch of gouache) for the few light details on dark areas."""
        a = np.clip(mask * opacity, 0, 1)[..., None]
        self.T = self.T * (1.0 - a) + color * a

    def rgba(self):
        """Turn the light-through map into colour + alpha, exact over white paper."""
        absorb = 1.0 - np.clip(self.T, 0, 1)
        alpha = absorb.max(axis=2)
        safe = np.where(alpha > 1e-4, alpha, 1.0)[..., None]
        rgb = 1.0 - absorb / safe
        out = np.dstack([np.clip(rgb, 0, 1), np.clip(alpha, 0, 1)])
        return Image.fromarray((out * 255 + 0.5).astype(np.uint8), 'RGBA')


# ---------- Hobbs-style polygon deformation ----------

def deform(rng, pts, var, rounds):
    """pts: list of (x, y). var: list of per-edge variance (same length)."""
    for _ in range(rounds):
        npts, nvar = [], []
        n = len(pts)
        for i in range(n):
            a, b = pts[i], pts[(i + 1) % n]
            v = var[i]
            mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
            L = math.hypot(b[0] - a[0], b[1] - a[1])
            s = L * v * 0.5
            mx += rng.normal(0, s)
            my += rng.normal(0, s)
            c1 = v * rng.uniform(0.55, 0.85)
            c2 = v * rng.uniform(0.55, 0.85)
            npts += [a, (mx, my)]
            nvar += [c1, c2]
        pts, var = npts, nvar
    return pts, var


def poly_mask(w, h, pts, scale=1):
    im = Image.new('L', (w * scale, h * scale), 0)
    ImageDraw.Draw(im).polygon([(x * scale, y * scale) for x, y in pts], fill=255)
    if scale > 1:
        im = im.resize((w, h), Image.LANCZOS)
    return np.asarray(im, dtype=np.float32) / 255.0


def circle_mask(rng, w, h, bbox, count, rmin, rmax):
    x0, y0, x1, y1 = bbox
    im = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(im)
    for _ in range(count):
        cx, cy = rng.uniform(x0, x1), rng.uniform(y0, y1)
        r = rng.uniform(rmin, rmax)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=255)
    return np.asarray(im, dtype=np.float32) / 255.0


def wash(paper, pts, color, layers=40, opacity=0.045, spread=0.6, roughness=None, blur=1.2, circles=900, opaque=False):
    """Lay one Hobbs wash of `color` over polygon `pts`.

    spread: how far the edge wanders (bigger = looser bloom).
    roughness: optional per-vertex variance list to keep some edges crisp.
    """
    rng = paper.rng
    layers = max(4, int(layers * FAST))
    opacity = opacity / FAST if FAST < 1 else opacity
    var = roughness or [spread] * len(pts)
    base, bvar = deform(rng, pts, var, 3)
    xs = [p[0] for p in base]
    ys = [p[1] for p in base]
    pad = 0.25 * max(max(xs) - min(xs), max(ys) - min(ys))
    bbox = (min(xs) - pad, min(ys) - pad, max(xs) + pad, max(ys) + pad)
    size = max(bbox[2] - bbox[0], bbox[3] - bbox[1])
    for i in range(layers):
        p, _ = deform(rng, base, bvar, 4)
        m = poly_mask(paper.w, paper.h, p)
        cm = circle_mask(rng, paper.w, paper.h, bbox, circles, size * 0.01, size * 0.06)
        m = m * cm
        # pigment pools at the drying edge of a wash, leaving a darker rim
        soft = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), dtype=np.float32) / 255.0
        m = np.clip(m + 0.9 * np.clip(m - soft, 0, 1), 0, 1)
        if blur:
            m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur)), dtype=np.float32) / 255.0
        if opaque:
            paper.cover(m, color, opacity)
        else:
            paper.lay(m, color, opacity)


def blob(cx, cy, rx, ry, n=10, rot=0.0, jitter=0.0, rng=None):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        r = 1 + (rng.uniform(-jitter, jitter) if rng is not None and jitter else 0)
        x, y = rx * math.cos(t) * r, ry * math.sin(t) * r
        pts.append((cx + x * math.cos(rot) - y * math.sin(rot), cy + x * math.sin(rot) + y * math.cos(rot)))
    return pts


# ---------- brush strokes ----------

def catmull(points, steps=16):
    pts = [points[0]] + list(points) + [points[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        for s in range(steps):
            t = s / steps
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3) for k in (0, 1)))
    out.append(points[-1])
    return out


def stroke(paper, points, width, color, opacity=0.9, bristles=14, dry=0.35, taper=(0.15, 0.35), smooth=True, scale=2, opaque=False):
    """A loose brush stroke. width may be a number or a list (one per control point).

    dry: 0 = wet all the way, 1 = bristles run out early (dry-brush breaks).
    taper: fraction of the length that tapers in and out.
    """
    rng = paper.rng
    path = catmull(points) if smooth and len(points) > 2 else list(points)
    n = len(path)
    if isinstance(width, (int, float)):
        widths = [width] * n
    else:
        src = np.linspace(0, 1, len(width))
        widths = list(np.interp(np.linspace(0, 1, n), src, width))
    # normals
    normals = []
    for i in range(n):
        a = path[max(0, i - 1)]
        b = path[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        normals.append((-dy / L, dx / L))
    W, H = paper.w * scale, paper.h * scale
    im = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im)
    for b in range(bristles):
        off = rng.uniform(-0.5, 0.5)
        lw = max(1, int(round(widths[n // 2] * scale / bristles * 1.9)))
        run_out = 1.0 - dry * rng.random() ** 0.7  # where this bristle runs dry
        start = taper[0] * rng.random() * 0.5
        wob = rng.normal(0, 0.06)
        seg = []
        for i in range(n):
            t = i / (n - 1)
            if t < start or t > run_out:
                if len(seg) > 1:
                    d.line(seg, fill=255, width=lw, joint='curve')
                seg = []
                continue
            # taper
            tp = 1.0
            if t < taper[0]:
                tp = 0.35 + 0.65 * t / taper[0]
            elif t > 1 - taper[1]:
                tp = max(0.08, (1 - t) / taper[1])
            o = (off + wob * math.sin(t * 9 + b)) * widths[i] * tp
            x = (path[i][0] + normals[i][0] * o) * scale
            y = (path[i][1] + normals[i][1] * o) * scale
            # small skips: the brush skating over paper grain
            if dry and rng.random() < dry * 0.05 * t:
                if len(seg) > 1:
                    d.line(seg, fill=255, width=lw, joint='curve')
                seg = []
                continue
            seg.append((x, y))
        if len(seg) > 1:
            d.line(seg, fill=255, width=lw, joint='curve')
    im = im.resize((paper.w, paper.h), Image.LANCZOS)
    m = np.asarray(im, dtype=np.float32) / 255.0
    if opaque:
        paper.cover(m, color, opacity)
    else:
        paper.lay(m, color, opacity)


def fill(paper, pts, color, opacity=0.9, soft=0.8, opaque=False):
    m = poly_mask(paper.w, paper.h, pts, scale=2)
    if soft:
        m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(soft)), dtype=np.float32) / 255.0
    if opaque:
        paper.cover(m, color, opacity)
    else:
        paper.lay(m, color, opacity, grain=False)


def spatter(paper, cx, cy, color, count=500, rmin=60, rmax=600, size=(0.6, 6), opacity=0.8, angle=None, arc=math.pi * 2):
    rng = paper.rng
    im = Image.new('L', (paper.w * 2, paper.h * 2), 0)
    d = ImageDraw.Draw(im)
    for _ in range(count):
        a = (angle if angle is not None else 0) + rng.uniform(-arc / 2, arc / 2)
        r = rmin + (rmax - rmin) * rng.random() ** 1.6
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        s = size[0] + (size[1] - size[0]) * rng.random() ** 3.5
        s *= 1.4 - 0.8 * (r - rmin) / (rmax - rmin)
        e = rng.uniform(0.7, 1.3)
        d.ellipse(((x - s * e) * 2, (y - s / e) * 2, (x + s * e) * 2, (y + s / e) * 2), fill=255)
    im = im.resize((paper.w, paper.h), Image.LANCZOS)
    paper.lay(np.asarray(im, dtype=np.float32) / 255.0, color, opacity)


def streaks(paper, cx, cy, color, count=60, r0=120, r1=520, width=(1.2, 4), opacity=0.7, angle=None, arc=math.pi * 2, dry=0.6):
    """Thin dry-brush flicks radiating out from a point, like paint thrown off the player."""
    rng = paper.rng
    for _ in range(count):
        a = (angle if angle is not None else 0) + rng.uniform(-arc / 2, arc / 2)
        ra = r0 * rng.uniform(0.8, 1.4)
        rb = ra + (r1 - r0) * rng.uniform(0.25, 1.0)
        bend = rng.normal(0, 0.06)
        pts = []
        for k in range(5):
            t = k / 4
            r = ra + (rb - ra) * t
            aa = a + bend * t
            pts.append((cx + r * math.cos(aa), cy + r * math.sin(aa)))
        w = rng.uniform(*width)
        stroke(paper, pts, [w * 1.6, w, w * 0.4], color, opacity=opacity, bristles=3, dry=dry, taper=(0.05, 0.6))


def save(paper, name, size=None, quality=82):
    im = paper.rgba()
    if size:
        im = im.resize(size, Image.LANCZOS)
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    im.save(path, 'WEBP', quality=quality, method=6)
    print('wrote', os.path.relpath(path), os.path.getsize(path) // 1024, 'KB', im.size)
    return im


if __name__ == '__main__':
    which = sys.argv[1:] or ['all']
    import paint_pieces
    paint_pieces.run(which)
