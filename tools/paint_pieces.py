"""The pieces FretPath uses. Every figure here is drawn from scratch for this
site: proportions come from ordinary figure-drawing rules (a standing adult is
about seven and a half heads tall), not from any existing painting."""
import math

from paint import (Paper, hexrgb, wash, blob, stroke, fill, spatter, streaks, save, deform)

INDIGO = hexrgb('#27304f')
NIGHT = hexrgb('#1b2036')
BLUEGREY = hexrgb('#6f7ea3')
SKIN = hexrgb('#d9a57a')
SKIN_SH = hexrgb('#a86b4a')
YELLOW = hexrgb('#f2c14e')
ORANGE = hexrgb('#ef8a3c')
RED = hexrgb('#d2493a')
MAGENTA = hexrgb('#b8476a')
CREAM = hexrgb('#f3e7cf')
WOOD = hexrgb('#7a4a2a')


def lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def guitarist(seed=7, w=1000, h=1250, warm=True):
    """A guitarist mid-strum, head down over the guitar.

    Parts, in painting order (ids match the comments in DECISIONS.md):
      bg-wash      warm or cool washes behind the player, leaving white paper at the edges
      bg-flicks    dry-brush flicks and spatter thrown out from the player's chest
      body-shirt   dark shirt: shoulders, chest, sleeves
      body-legs    dark jeans, wide stance
      skin         face, forearms, hands
      guitar       single-cut body, neck, headstock, strings
      ink          variable-width outline strokes that pull the figure together
      hair         loose strokes falling forward over the face
    """
    P = Paper(w, h, seed)
    C = (560, 470)  # the chest, where the energy comes from

    # ---- bg-wash ----
    if warm:
        wash(P, blob(430, 520, 330, 420, rot=-0.3), YELLOW, layers=36, opacity=0.05, spread=0.9)
        wash(P, blob(640, 470, 300, 360, rot=0.4), ORANGE, layers=36, opacity=0.05, spread=0.9)
        wash(P, blob(760, 600, 230, 330, rot=0.2), RED, layers=30, opacity=0.045, spread=0.9)
        wash(P, blob(820, 330, 170, 160), MAGENTA, layers=24, opacity=0.04, spread=1.0)
        flick_col = hexrgb('#5b2333')
    else:
        wash(P, blob(520, 520, 380, 430, rot=-0.2), BLUEGREY, layers=40, opacity=0.05, spread=0.9)
        wash(P, blob(720, 420, 260, 300), INDIGO, layers=30, opacity=0.05, spread=0.9)
        flick_col = INDIGO

    # ---- bg-flicks ----
    streaks(P, C[0], C[1], flick_col, count=70, r0=180, r1=560, width=(1.0, 3.2), opacity=0.55, dry=0.7)
    streaks(P, 575, 190, INDIGO, count=30, r0=70, r1=200, width=(1.4, 3.6), opacity=0.8, angle=-math.pi / 2, arc=math.pi * 1.3, dry=0.5)
    spatter(P, C[0], C[1], flick_col, count=420, rmin=220, rmax=560, opacity=0.65)
    spatter(P, C[0], C[1], RED if warm else BLUEGREY, count=220, rmin=160, rmax=520, opacity=0.55)

    # ---- body-legs: jeans, wide stance, a lighter blue than the shirt ----
    JEANS = hexrgb('#3d4c78')
    # the legs dissolve toward the floor: the wash loosens and fades, dry strokes finish them
    leg_l = [(470, 700), (545, 712), (526, 920), (480, 1130), (430, 1126), (446, 920)]
    leg_r = [(550, 712), (630, 700), (668, 920), (696, 1126), (646, 1132), (604, 920)]
    rough = [0.08, 0.1, 0.3, 0.9, 0.3, 0.1]  # crisp at the hip, loose and fading at the ankle
    for leg in (leg_l, leg_r):
        wash(P, leg, JEANS, layers=22, opacity=0.05, roughness=rough, opaque=True)
        wash(P, leg, JEANS, layers=12, opacity=0.04, roughness=rough)
    # shadow down the inner leg
    wash(P, [(520, 712), (545, 712), (524, 930), (500, 1000), (505, 900)], INDIGO, layers=12, opacity=0.06, spread=0.2)
    wash(P, [(550, 712), (575, 712), (604, 930), (620, 1000), (590, 900)], INDIGO, layers=12, opacity=0.06, spread=0.2)
    # boots: a few quick dry strokes, not a filled shape
    stroke(P, [(440, 1120), (420, 1150), (382, 1166)], [10, 12, 6], NIGHT, 0.7, bristles=10, dry=0.7)
    stroke(P, [(668, 1120), (700, 1150), (744, 1166)], [10, 12, 6], NIGHT, 0.7, bristles=10, dry=0.7)

    # ---- body-shirt: dark, lit from the upper left, darker on the far side ----
    torso = [(452, 352), (515, 330), (590, 330), (655, 340), (650, 470), (628, 720), (468, 724), (466, 520)]
    # opaque-ish base so the shirt stays indigo over the warm wash, then a glaze of shadow
    wash(P, torso, INDIGO, layers=24, opacity=0.06, spread=0.16, opaque=True)
    wash(P, [(560, 340), (655, 340), (650, 470), (628, 720), (560, 722)], NIGHT, layers=14, opacity=0.06, spread=0.2)
    # sleeves (short), upper arms
    wash(P, [(428, 362), (476, 350), (462, 450), (414, 462), (406, 420)], INDIGO, layers=18, opacity=0.07, spread=0.16, opaque=True)
    wash(P, [(630, 344), (676, 350), (712, 440), (680, 462), (652, 420)], INDIGO, layers=18, opacity=0.07, spread=0.16, opaque=True)

    # ---- skin: neck, upper arms below the sleeves ----
    wash(P, [(546, 280), (584, 284), (586, 336), (544, 336)], SKIN_SH, layers=12, opacity=0.1, spread=0.15, opaque=True)
    wash(P, [(410, 456), (460, 446), (446, 540), (402, 548)], SKIN, layers=14, opacity=0.14, spread=0.2, opaque=True)
    wash(P, [(680, 458), (712, 440), (738, 500), (708, 514)], SKIN, layers=14, opacity=0.14, spread=0.2, opaque=True)

    # ---- guitar: in front of the hips, neck rising to the upper right ----
    ang = math.radians(-30)
    ux, uy = math.cos(ang), math.sin(ang)
    vx, vy = -uy, ux
    bc = (515, 700)

    def gp(u, v):
        return (bc[0] + ux * u + vx * v, bc[1] + uy * u + vy * v)

    # outline: big lower bout, waist, smaller upper bout, single cutaway on the treble (lower) side
    top = [(-190, 0), (-172, -82), (-122, -128), (-60, -124), (-12, -96), (40, -100), (98, -94), (138, -60), (152, -22)]
    bot = [(152, 20), (116, 24), (92, 46), (70, 82), (40, 100), (-12, 96), (-60, 124), (-122, 128), (-172, 82)]
    body = [gp(u, v) for u, v in top + bot]
    fill(P, body, NIGHT, 0.9, soft=1.0)
    # sheen on the lit top edge
    stroke(P, [gp(-165, -70), gp(-110, -112), gp(-50, -108)], [2, 5, 2], CREAM, 0.35, bristles=6, dry=0.5, opaque=True)
    # pale binding along the top edge, broken
    stroke(P, [gp(u * 0.985, v * 0.96) for u, v in top], 2.2, CREAM, 0.7, bristles=2, dry=0.55, opaque=True)
    # pickguard, pickups, bridge, knobs
    fill(P, [gp(-5, 20), gp(55, 55), gp(95, 44), gp(110, 14), gp(60, 6), gp(10, 8)], CREAM, 0.45, soft=1.5, opaque=True)
    for pu in (-62, 30):
        fill(P, [gp(pu - 13, -34), gp(pu + 13, -34), gp(pu + 13, 34), gp(pu - 13, 34)], CREAM, 0.85, soft=0.8, opaque=True)
    fill(P, [gp(-112, -32), gp(-103, -32), gp(-103, 32), gp(-112, 32)], CREAM, 0.8, soft=0.6, opaque=True)
    for u, v in [(-128, 72), (-92, 90), (-148, 40), (-110, 56)]:
        fill(P, blob(*gp(u, v), 6, 6, n=10), CREAM, 0.75, soft=0.8, opaque=True)
    # neck and headstock
    nk0, nk1 = 150, 455
    fill(P, [gp(nk0, -18), gp(nk1, -14), gp(nk1, 14), gp(nk0, 18)], WOOD, 0.95, soft=0.8)
    fill(P, [gp(nk1, -20), gp(nk1 + 88, -26), gp(nk1 + 94, 14), gp(nk1, 20)], NIGHT, 0.95, soft=0.8)
    for k in range(3):
        for side in (-1, 1):
            fill(P, blob(*gp(nk1 + 20 + k * 25, side * 32), 5, 5, n=8), CREAM, 0.9, soft=0.6, opaque=True)
    # frets, closer together toward the body
    scale_len = (nk1 - nk0) * 1.9
    for k in range(1, 22):
        u = nk1 - scale_len * (1 - 2 ** (-k / 12))
        if u < nk0 + 6:
            break
        stroke(P, [gp(u, -15), gp(u, 15)], 1.3, CREAM, opacity=0.75, bristles=2, dry=0.15, smooth=False, opaque=True)
    # strings from the bridge to the headstock
    for s in range(6):
        v = -11 + s * 4.4
        stroke(P, [gp(-108, v * 1.7), gp(nk0, v * 1.1), gp(nk1 + 6, v)], 0.9, CREAM, opacity=0.7, bristles=1, dry=0.1, taper=(0.02, 0.04), opaque=True)

    # ---- strumming arm, in front of the guitar: elbow out left, hand over the strings ----
    sh = gp(-28, -6)  # strumming hand
    elbow = (408, 540)
    arm = [(elbow[0] - 16, elbow[1] - 6), (elbow[0] + 22, elbow[1] - 14), (sh[0] + 14, sh[1] - 16), (sh[0] - 8, sh[1] + 16)]
    wash(P, arm, SKIN, layers=18, opacity=0.16, spread=0.28, opaque=True)
    wash(P, blob(sh[0], sh[1], 26, 20, n=10, rot=0.7), SKIN, layers=14, opacity=0.2, spread=0.25, opaque=True)
    # shadow along the underside of the forearm
    wash(P, [(elbow[0] - 14, elbow[1] + 2), (elbow[0] - 2, elbow[1] + 6), (sh[0] - 4, sh[1] + 16), (sh[0] - 12, sh[1] + 12)], SKIN_SH, layers=10, opacity=0.1, spread=0.3)
    # knuckles and the pick between thumb and finger
    stroke(P, [(sh[0] - 20, sh[1] - 10), (sh[0] - 2, sh[1] + 6), (sh[0] + 16, sh[1] + 14)], [4, 4, 2], SKIN_SH, opacity=0.8, bristles=5, dry=0.2)
    fill(P, [(sh[0] + 16, sh[1] + 10), (sh[0] + 30, sh[1] + 16), (sh[0] + 18, sh[1] + 26)], CREAM, 0.9, soft=0.5, opaque=True)

    # ---- fretting arm: forearm to the neck, fingers curled over the board ----
    fh = gp(330, 0)
    farm = [(706, 486), (736, 496), (fh[0] + 6, fh[1] + 30), (fh[0] - 14, fh[1] + 40)]
    wash(P, farm, SKIN, layers=18, opacity=0.16, spread=0.28, opaque=True)
    wash(P, blob(fh[0] - 4, fh[1] + 26, 22, 18, n=10), SKIN, layers=14, opacity=0.2, spread=0.25, opaque=True)
    wash(P, [(708, 500), (720, 506), (fh[0] - 10, fh[1] + 42), (fh[0] - 16, fh[1] + 38)], SKIN_SH, layers=10, opacity=0.1, spread=0.3)
    for k in range(4):
        base = gp(312 + k * 12, 22)
        tip = gp(306 + k * 14, -12)
        stroke(P, [base, lerp(base, tip, 0.55), tip], [7, 6, 4], SKIN, opacity=0.9, bristles=5, dry=0.05, taper=(0.05, 0.2), opaque=True)
        stroke(P, [lerp(base, tip, 0.25), tip], 1.4, SKIN_SH, opacity=0.7, bristles=2, dry=0.2)

    # ---- head: face turned down toward the fretting hand ----
    face = blob(588, 236, 46, 58, n=14, rot=0.35)
    wash(P, face, SKIN, layers=18, opacity=0.14, spread=0.18, opaque=True)
    wash(P, blob(566, 252, 22, 36, n=10, rot=0.3), SKIN_SH, layers=8, opacity=0.1, spread=0.2)
    # brow shadow: the eyes are in shade because the head is bowed
    wash(P, [(586, 214), (628, 220), (626, 236), (588, 234)], SKIN_SH, layers=8, opacity=0.12, spread=0.2)

    # ---- ink: confident outline strokes over everything ----
    ink = NIGHT
    # jaw and chin
    stroke(P, [(626, 230), (622, 262), (598, 288), (566, 292)], [3, 5, 5, 2], ink, 0.85, bristles=7, dry=0.3)
    # nose, closed eye and mouth: just enough to read a face looking down
    stroke(P, [(618, 220), (634, 248), (620, 256)], [2.5, 3.5, 2.5], SKIN_SH, 0.95, bristles=4, dry=0.1)
    stroke(P, [(592, 230), (612, 236)], 3, ink, 0.9, bristles=3, dry=0.1)
    stroke(P, [(598, 274), (614, 271)], 2.4, SKIN_SH, 0.95, bristles=2, dry=0.1)
    # ear
    stroke(P, [(566, 232), (556, 246), (564, 262)], [3, 4, 2], SKIN_SH, 0.8, bristles=3, dry=0.2)
    # shoulders and arms
    stroke(P, [(455, 355), (426, 420), (404, 520), (430, 600), (470, 668)], [8, 10, 8, 6, 3], ink, 0.85, bristles=12, dry=0.5)
    stroke(P, [(650, 346), (688, 410), (722, 470), (772, 512)], [8, 9, 7, 4], ink, 0.85, bristles=12, dry=0.5)
    # a few loose folds in the shirt
    stroke(P, [(500, 420), (520, 470), (512, 540)], [3, 4, 1], NIGHT, 0.55, bristles=5, dry=0.6)
    stroke(P, [(600, 400), (585, 460)], [3, 2], NIGHT, 0.5, bristles=4, dry=0.6)
    stroke(P, [(470, 380), (452, 440)], [2, 3], CREAM, 0.25, bristles=4, dry=0.6, opaque=True)
    # collar, and the strap running from shoulder to guitar
    stroke(P, [(522, 336), (550, 372), (586, 336)], [4, 6, 3], ink, 0.8, bristles=6, dry=0.3)
    stroke(P, [(644, 352), (612, 440), (586, 520), (560, 600)], [6, 7, 7, 5], WOOD, 0.75, bristles=7, dry=0.35)
    # legs
    stroke(P, [(470, 720), (452, 840), (446, 960), (430, 1140)], [7, 9, 8, 4], ink, 0.75, bristles=10, dry=0.6)
    stroke(P, [(628, 712), (650, 830), (664, 960), (694, 1140)], [7, 9, 8, 4], ink, 0.75, bristles=10, dry=0.6)
    # guitar outline, a quick broken line along the lower edge
    stroke(P, [gp(u, v * 1.02) for u, v in bot], [3, 5, 5, 4, 3], ink, 0.75, bristles=6, dry=0.5)

    # ---- hair: mass on the crown and the back, a fringe over the brow, strands down the back ----
    hair = [(515, 168), (555, 140), (605, 144), (634, 172), (632, 200), (604, 190), (574, 196), (556, 222), (544, 266), (518, 284), (500, 236)]
    wash(P, hair, NIGHT, layers=16, opacity=0.14, spread=0.25)
    rng = P.rng
    for k in range(9):  # fringe: short strands hanging over the brow, stopping above the eyes
        sx = rng.uniform(588, 632)
        sy = rng.uniform(160, 180)
        end = (sx + rng.uniform(8, 22), sy + rng.uniform(28, 46))
        stroke(P, [(sx, sy), ((sx + end[0]) / 2 + rng.normal(0, 3), (sy + end[1]) / 2), end], [rng.uniform(4, 6), 3, 1], NIGHT, 0.9, bristles=4, dry=0.4, taper=(0.05, 0.6))
    for k in range(14):  # longer strands down the back of the head toward the shoulder
        sx = rng.uniform(510, 560)
        sy = rng.uniform(170, 220)
        end = (sx + rng.uniform(-30, 0), sy + rng.uniform(70, 120))
        stroke(P, [(sx, sy), ((sx + end[0]) / 2 + rng.normal(0, 6), (sy + end[1]) / 2), end], [rng.uniform(4, 7), 4, 1], NIGHT, 0.9, bristles=4, dry=0.45, taper=(0.05, 0.6))
    for k in range(12):  # flicks out from the crown
        a = math.radians(rng.uniform(-165, -40))
        L = rng.uniform(55, 105)
        start = (566 + 36 * math.cos(a), 196 + 46 * math.sin(a))
        end = (566 + L * math.cos(a) * 1.1 + rng.normal(0, 8), 196 + L * math.sin(a) + rng.normal(0, 8))
        mid = lerp(start, end, 0.5)
        stroke(P, [start, (mid[0] + rng.normal(0, 6), mid[1] + rng.normal(0, 6)), end], [rng.uniform(4, 7), rng.uniform(2, 4), 1], NIGHT, 0.9, bristles=4, dry=0.5, taper=(0.05, 0.6))

    return P


def run(which):
    want = lambda n: 'all' in which or n in which  # noqa: E731
    if want('hero'):
        P = guitarist(seed=11, warm=True)
        save(P, 'hero-warm.webp', size=(800, 1000))
    if 'hero-cool' in which:
        P = guitarist(seed=11, warm=False)
        save(P, 'hero-cool.webp', size=(800, 1000))
    run_more(which)


def heading_wash(color, seed, w=900, h=260):
    """A loose horizontal wash that sits behind a page title."""
    P = Paper(w, h, seed)
    wash(P, blob(430, 130, 330, 62, n=18, rot=-0.03), color, layers=40, opacity=0.05, spread=0.35)
    wash(P, blob(300, 140, 180, 46, n=14, rot=0.05), color, layers=20, opacity=0.04, spread=0.4)
    spatter(P, 700, 130, color, count=60, rmin=60, rmax=220, size=(0.6, 4), opacity=0.6, angle=0, arc=1.6)
    return P


def brush_rule(seed, w=1600, h=40):
    """One long dry-brush stroke used as a divider line."""
    P = Paper(w, h, seed)
    rng = P.rng
    pts = [(10, 22), (400, 19 + rng.normal(0, 2)), (800, 22 + rng.normal(0, 2)), (1200, 20 + rng.normal(0, 2)), (1590, 23)]
    stroke(P, pts, [14, 18, 16, 14, 6], NIGHT, 0.9, bristles=22, dry=0.5, taper=(0.04, 0.2))
    return P


def run_more(which):
    want = lambda n: 'all' in which or n in which  # noqa: E731
    if want('washes'):
        for i, (name, col) in enumerate([('ochre', YELLOW), ('vermilion', ORANGE), ('rose', RED), ('indigo', BLUEGREY), ('plum', MAGENTA), ('sage', hexrgb('#6fa58f'))]):
            save(heading_wash(col, 100 + i), 'wash-%s.webp' % name, size=(600, 174))
    if want('rule'):
        save(brush_rule(5), 'rule.webp', size=(1200, 30), quality=85)
