/* FretPath illustrations: original ink drawings, built as SVG from code.
 * Every figure is drawn here; no outside images are used. Labels go through FP.t()
 * so they follow the chosen language. Colours come from CSS classes (a-*).
 */
(function (root) {
  var FP = (root.FP = root.FP || {});
  function T(k, v) { return FP.t ? FP.t('art.' + k, v) : k; }
  function esc(s) { return FP.esc ? FP.esc(s) : String(s); }
  function n(x) { return Math.round(x * 10) / 10; }

  /* ── drawing primitives ─────────────────────────────── */
  function line(x1, y1, x2, y2, cls) {
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" class="' + (cls || 'a-ink') + '"/>';
  }
  function path(d, cls) { return '<path d="' + d + '" class="' + (cls || 'a-ink') + '"/>'; }
  function circle(cx, cy, r, cls) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + r + '" class="' + (cls || 'a-ink') + '"/>'; }
  function rect(x, y, w, h, cls, rx) {
    return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' class="' + (cls || 'a-ink') + '"/>';
  }
  function text(x, y, s, cls, anchor) {
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="' + (cls || 'a-t') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(s) + '</text>';
  }
  /* a line with a filled arrow head at the end */
  function arrow(x1, y1, x2, y2, cls, head) {
    head = head || 7;
    var a = Math.atan2(y2 - y1, x2 - x1);
    var p1 = [x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)];
    var p2 = [x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)];
    var red = cls && cls.indexOf('red') !== -1;
    return line(x1, y1, x2 - Math.cos(a) * head * 0.6, y2 - Math.sin(a) * head * 0.6, cls || 'a-ink') +
      '<polygon points="' + n(x2) + ',' + n(y2) + ' ' + n(p1[0]) + ',' + n(p1[1]) + ' ' + n(p2[0]) + ',' + n(p2[1]) + '" class="' + (red ? 'a-red' : 'a-inkf') + '"/>';
  }
  /* split a label into lines of at most max characters, at spaces */
  function wrapWords(s, max) {
    var out = [], cur = '';
    String(s).split(' ').forEach(function (w) {
      if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    });
    if (cur) out.push(cur);
    return out;
  }
  /* several lines of text, one under the other */
  function textLines(x, y, s, cls, anchor, max, lh) {
    return wrapWords(s, max).map(function (l, i) { return text(x, y + i * lh, l, cls, anchor); }).join('');
  }
  /* label with a thin leader line to a point; with max, the label wraps onto more lines */
  function callout(tx, ty, px, py, s, anchor, max) {
    if (max && String(s).length > max) {
      var ls = wrapWords(s, max);
      var lw = Math.max.apply(null, ls.map(function (l) { return l.length; })) * 7.1;
      var lx0 = anchor === 'end' ? tx - lw : anchor === 'middle' ? tx - lw / 2 : tx;
      var lsx = px > lx0 + lw ? lx0 + lw + 4 : px < lx0 ? lx0 - 4 : Math.min(Math.max(px, lx0 + 4), lx0 + lw - 4);
      var lsy = px > lx0 + lw || px < lx0 ? ty - 4 : (py < ty ? ty - 14 : ty + (ls.length - 1) * 15 + 4);
      return line(lsx, lsy, px, py, 'a-thin') + circle(px, py, 2.2, 'a-inkf') + textLines(tx, ty, s, 'a-t', anchor, max, 15);
    }
    var w = String(s).length * 7.1;
    var x0 = anchor === 'end' ? tx - w : anchor === 'middle' ? tx - w / 2 : tx;
    var x1 = x0 + w;
    var sx, sy;
    if (px > x1) { sx = x1 + 4; sy = ty - 4; }
    else if (px < x0) { sx = x0 - 4; sy = ty - 4; }
    else { sx = Math.min(Math.max(px, x0 + 4), x1 - 4); sy = py < ty ? ty - 14 : ty + 4; }
    return line(sx, sy, px, py, 'a-thin') + circle(px, py, 2.2, 'a-inkf') + text(tx, ty, s, 'a-t', anchor);
  }
  /* place another drawing (a chord box, a tab) inside this one, keeping its own classes */
  function embed(svgStr, x, y, w) {
    var vb = svgStr.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    var vw = Number(vb[1]), vh = Number(vb[2]);
    w = w || vw;
    var h = n(w * vh / vw);
    return svgStr.replace(/^<svg /, '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="width:' + w + 'px;height:' + h + 'px" ');
  }
  function svg(w, h, body, label) {
    return '<svg class="art-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || '') + '">' + body + '</svg>';
  }
  function fig(svgStr, caption, wide) {
    return '<figure class="art' + (wide ? ' wide' : '') + '">' + svgStr + '<figcaption>' + esc(caption) + '</figcaption></figure>';
  }

  /* ── fretboard (horizontal, high e on top, like tab) ── */
  var OPEN = ['E', 'B', 'G', 'D', 'A', 'E']; // string 1..6
  var NOTES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  var OPEN_IDX = [4, 11, 7, 2, 9, 4];
  function noteAt(s, f) { return NOTES[(OPEN_IDX[s - 1] + f) % 12]; }
  FP.noteAt = noteAt;

  function fretboard(o) {
    var from = o.from || 0, to = o.to || 5;
    var hasOpen = from === 0;
    var cells = to - from + (hasOpen ? 1 : 1);
    var W = o.width || 560;
    var left = o.left || 34, right = 14, top = o.top || 22, gap = o.gap || 20;
    var cw = (W - left - right) / cells;
    var H = top + gap * 5 + (o.bottom || 30);
    var out = [];
    function fx(f) { return left + (f - from + (hasOpen ? 0.5 : 0.5)) * cw; } // centre of cell for fret f
    function sy(s) { return top + (s - 1) * gap; }
    var startX = left + (hasOpen ? cw : 0);
    // bands (regions such as CAGED shapes or boxes)
    (o.bands || []).forEach(function (b) {
      var x1 = left + (b.from - from + (hasOpen ? 0 : -1) + (hasOpen ? 0 : 1)) * cw;
      var x2 = left + (b.to - from + 1) * cw;
      if (hasOpen) { x1 = left + (b.from - from) * cw + (b.from === 0 ? 0 : 0); x2 = left + (b.to - from + 1) * cw; }
      out.push(rect(x1 + 1, top - 12, x2 - x1 - 2, gap * 5 + 24, 'a-band ' + (b.cls || ''), 0));
      if (b.label) out.push(text((x1 + x2) / 2, top - 16, b.label, 'a-tb', 'middle'));
    });
    // brackets above the board (overlapping regions such as CAGED shapes or scale boxes), in rows
    (o.brackets || []).forEach(function (b) {
      var x1 = left + (b.from - from + (hasOpen ? 0 : 1)) * cw + 3;
      var x2 = left + (b.to - from + 1 + (hasOpen ? 0 : 1)) * cw - 3;
      var by = top - 10 - (b.row || 0) * 22;
      out.push(path('M' + n(x1) + ' ' + n(by + 6) + ' V' + n(by) + ' H' + n(x2) + ' V' + n(by + 6), 'a-thin'));
      out.push(circle((x1 + x2) / 2, by, 8, 'a-card-c'));
      out.push(text((x1 + x2) / 2, by + 4, b.label, 'a-tb', 'middle'));
    });
    // inlays
    [3, 5, 7, 9, 15, 17].forEach(function (m) { if (m >= Math.max(1, from) && m <= to) out.push(circle(fx(m), top + gap * 2.5, 4, 'a-inlay')); });
    [12].forEach(function (m) { if (m >= from && m <= to) { out.push(circle(fx(m), top + gap * 1.5, 4, 'a-inlay')); out.push(circle(fx(m), top + gap * 3.5, 4, 'a-inlay')); } });
    // frets
    for (var f = (hasOpen ? 0 : from - 1); f <= to; f++) {
      var x = left + (f - from + 1) * cw;
      out.push(line(x, top, x, top + gap * 5, f === 0 ? 'a-nut' : 'a-fret'));
    }
    if (!hasOpen) out.push(line(left, top, left, top + gap * 5, 'a-fret'));
    // strings
    for (var s = 1; s <= 6; s++) {
      out.push(line(hasOpen ? left + cw * 0.15 : left, sy(s), W - right, sy(s), 'a-string s' + s));
      if (o.names !== false) out.push(text(left - 14, sy(s) + 4, s === 1 ? 'e' : OPEN[s - 1], 'a-ts', 'middle'));
    }
    // fret numbers
    if (o.nums !== false) for (var k = Math.max(1, from); k <= to; k++) out.push(text(fx(k), top + gap * 5 + 18, String(k), 'a-ts', 'middle'));
    // barres
    (o.barres || []).forEach(function (b) {
      out.push(rect(fx(b.f) - 7, sy(b.s1) - 8, 14, sy(b.s2) - sy(b.s1) + 16, 'a-barre', 7));
    });
    // lines between dots (e.g. bass walk)
    (o.links || []).forEach(function (l) { out.push(arrow(fx(l[1]), sy(l[0]), fx(l[3]), sy(l[2]), 'a-red-s', 6)); });
    // dots
    (o.dots || []).forEach(function (d) {
      var cls = d.cls || 'dot';
      var r = d.r || 8.5;
      out.push(circle(fx(d.f), sy(d.s), r, 'a-' + cls));
      if (d.label) out.push(text(fx(d.f), sy(d.s) + 3.8, d.label, cls === 'ghost' || cls === 'hollow' ? 'a-tdot-ink' : 'a-tdot', 'middle'));
    });
    (o.extra || []).forEach(function (fn) { out.push(fn(fx, sy)); });
    return { svg: svg(W, H, out.join(''), o.label), fx: fx, sy: sy, W: W, H: H };
  }
  FP.fretboard = fretboard;

  /* ── rhythm grid: counts with strum arrows ──────────── */
  function rhythm(o) {
    var counts = o.counts, strokes = o.strokes;
    var cw = o.cw || 40, left = 16, top = 16;
    var W = left * 2 + counts.length * cw, H = (o.marks && o.marks.some(Boolean)) ? 128 : 118;
    var out = [];
    out.push(line(left, top + 70, W - left, top + 70, 'a-thin'));
    counts.forEach(function (c, i) {
      var x = left + i * cw + cw / 2;
      var beat = /^\d+$/.test(c);
      var st = strokes[i] || '';
      var acc = (o.accents || []).indexOf(i) !== -1;
      if (st === 'D' || st === 'U') {
        var y1 = st === 'D' ? top + 4 : top + 58, y2 = st === 'D' ? top + 58 : top + 4;
        out.push(arrow(x, y1, x, y2, acc ? 'a-red-s thick' : 'a-ink thick', 10));
      } else if (st === 'd' || st === 'u') {
        var a1 = st === 'd' ? top + 8 : top + 54, a2 = st === 'd' ? top + 54 : top + 8;
        out.push(arrow(x, a1, x, a2, 'a-ghost-s', 7));
      } else if (st === 'x') {
        out.push(line(x - 8, top + 23, x + 8, top + 39, 'a-ink thick'));
        out.push(line(x + 8, top + 23, x - 8, top + 39, 'a-ink thick'));
      } else if (st === 'T') {
        out.push(circle(x, top + 31, 11, 'a-dot'));
        out.push(text(x, top + 35, (o.labels && o.labels[i]) || 'T', 'a-tdot', 'middle'));
      } else if (st === 'L' || st === 's') {
        var len = st === 'L' ? cw * 1.35 : cw * 0.55;
        out.push(rect(x - cw * 0.3, top + 24, len, 14, st === 'L' ? 'a-inkf' : 'a-red', 2));
      } else if (st === 'o') {
        out.push(circle(x, top + 31, 6, 'a-hollow'));
      }
      out.push(text(x, top + 90, c, beat ? 'a-tb' : 'a-ts', 'middle'));
      if (o.marks && o.marks[i]) out.push(text(x, top + 104, o.marks[i], String(o.marks[i]).length * 7.2 > cw * 0.7 ? 'a-tred a-tiny' : 'a-tred', 'middle'));
    });
    return svg(W, H, out.join(''), o.label);
  }
  FP.rhythm = rhythm;

  function strum(pattern, counts, opts) {
    opts = opts || {};
    var strokes = pattern.split(' ');
    return rhythm({ counts: counts, strokes: strokes, accents: opts.accents, marks: opts.marks, cw: opts.cw, labels: opts.labels, label: opts.label });
  }
  var C8 = ['1', '&', '2', '&', '3', '&', '4', '&'];
  var C16 = ['1', 'e', '&', 'a', '2', 'e', '&', 'a', '3', 'e', '&', 'a', '4', 'e', '&', 'a'];
  var C68 = ['1', '2', '3', '4', '5', '6'];

  /* ── tab staff with marks ───────────────────────────── */
  function tab(o) {
    var ev = o.events; // {s, f, mark, pick, arc}
    var cw = o.cw || 34, left = 30, top = 30, gap = 14;
    var W = Math.max(o.minW || 0, left + 14 + ev.length * cw), H = top + gap * 5 + 30;
    var out = [];
    var names = ['e', 'B', 'G', 'D', 'A', 'E'];
    for (var s = 1; s <= 6; s++) {
      out.push(line(left, top + (s - 1) * gap, W - 10, top + (s - 1) * gap, 'a-thin'));
      out.push(text(left - 12, top + (s - 1) * gap + 4, names[s - 1], 'a-ts', 'middle'));
    }
    var pos = {};
    ev.forEach(function (e, i) {
      var x = left + 20 + (e.col != null ? e.col : i) * cw;
      var y = top + (e.s - 1) * gap;
      pos[i] = [x, y];
      out.push(rect(x - 8, y - 7, 16, 14, 'a-paper', 2));
      out.push(text(x, y + 4.5, String(e.f), e.hl ? 'a-tred b' : 'a-tb', 'middle'));
      if (e.pick === 'D') out.push(path('M' + (x - 5) + ' ' + (top - 10) + 'v-8h10v8', 'a-ink'));
      if (e.pick === 'U') out.push(path('M' + (x - 5) + ' ' + (top - 18) + 'l5 9l5 -9', 'a-ink'));
      if (e.mark) out.push(text(x, top + gap * 5 + 18, e.mark, 'a-tred', 'middle'));
    });
    (o.arcs || []).forEach(function (a) {
      var p = pos[a[0]], q = pos[a[1]];
      var my = Math.min(p[1], q[1]) - 14;
      out.push(path('M' + p[0] + ' ' + (p[1] - 8) + ' Q' + ((p[0] + q[0]) / 2) + ' ' + my + ' ' + q[0] + ' ' + (q[1] - 8), 'a-red-s'));
      if (a[2]) out.push(text((p[0] + q[0]) / 2, my - 3, a[2], 'a-tred a-halo', 'middle'));
    });
    (o.sweeps || []).forEach(function (a) {
      var p = pos[a[0]], q = pos[a[1]];
      out.push(arrow(p[0] - 6, top + gap * 5 + 16, q[0] + 6, top + gap * 5 + 16, 'a-red-s', 7));
    });
    return svg(W, H, out.join(''), o.label);
  }
  FP.tab = tab;

  /* note strip: one octave of named notes, some highlighted */
  function strip(notes, o) {
    o = o || {};
    var cw = 54, left = 10, W = left * 2 + notes.length * cw, H = o.steps ? 92 : 70;
    var out = [];
    notes.forEach(function (nt, i) {
      var x = left + i * cw + cw / 2;
      var cls = nt.hl ? 'a-red' : nt.dim ? 'a-hollow' : 'a-dot';
      out.push(circle(x, 30, 19, cls));
      out.push(text(x, 35, nt.n, nt.dim ? 'a-tdot-ink big' : 'a-tdot big', 'middle'));
      if (nt.d) out.push(text(x, 64, nt.d, nt.hl ? 'a-tred' : 'a-ts', 'middle'));
      if (o.steps && i < notes.length - 1) out.push(text(x + cw / 2, 84, o.steps[i], o.steps[i] === 'H' || o.steps[i] === 'S' ? 'a-tred' : 'a-ts', 'middle'));
    });
    return svg(W, H, out.join(''), o.label);
  }

  /* ── one-off drawings ───────────────────────────────── */
  function anatomy() {
    var b = [];
    // body (figure eight), neck, headstock — acoustic guitar lying on its side
    b.push(path('M120 40 C60 34 22 58 24 96 C26 132 62 156 112 152 C138 150 150 136 168 134 C186 132 198 148 226 150 C268 152 290 126 290 96 C290 66 268 42 228 44 C200 46 188 60 168 60 C148 60 140 42 120 40 Z', 'a-ink a-body'));
    b.push(circle(204, 96, 22, 'a-ink'));
    b.push(circle(204, 96, 26, 'a-thin'));
    b.push(rect(70, 84, 10, 26, 'a-inkf', 2)); // bridge saddle
    b.push(rect(62, 80, 26, 34, 'a-ink', 4));
    b.push(rect(286, 84, 196, 24, 'a-ink a-neck'));
    for (var f = 0; f < 12; f++) { var x = 476 - f * 15.5 + f * f * 0.32; b.push(line(x, 84, x, 108, 'a-thin')); }
    [3, 5, 7, 9].forEach(function (k) { var x = 476 - (k - 0.5) * 15.5 + (k - 0.5) * (k - 0.5) * 0.32; b.push(circle(x, 96, 2.5, 'a-inkf')); });
    b.push(rect(482, 82, 6, 28, 'a-inkf')); // nut
    b.push(path('M488 80 L560 70 L566 122 L488 112 Z', 'a-ink a-head'));
    [500, 520, 540].forEach(function (x, i) { var y1 = 78 - i * 3.3, y2 = 114 + i * 3.2; b.push(circle(x, y1 - 10, 6, 'a-ink')); b.push(circle(x, y2 + 10, 6, 'a-ink')); b.push(line(x, y1 - 4, x, y1 + 2, 'a-thin')); b.push(line(x, y2 - 2, x, y2 + 4, 'a-thin')); });
    for (var s = 0; s < 6; s++) b.push(line(80, 87 + s * 3.6, 486, 87 + s * 3.6, 'a-str'));
    b.push(callout(596, 30, 530, 58, T('headstock'), 'end'));
    b.push(callout(588, 150, 548, 128, T('tuners'), 'end'));
    b.push(callout(470, 150, 485, 110, T('nut'), 'end'));
    b.push(callout(400, 40, 420, 84, T('frets'), 'middle'));
    b.push(callout(330, 150, 340, 108, T('neck'), 'middle'));
    b.push(callout(250, 182, 214, 118, T('soundhole'), 'middle'));
    b.push(callout(150, 182, 120, 150, T('body'), 'middle'));
    b.push(callout(40, 182, 74, 114, T('bridge'), 'middle'));
    return svg(600, 196, b.join(''), T('anatomyCap'));
  }

  function stringsFig() {
    var b = [];
    var names = ['E', 'A', 'D', 'G', 'B', 'E'];
    var words = T('mnemonic').split(' ');
    for (var i = 0; i < 6; i++) {
      var y = 26 + i * 24;
      var sw = 4.2 - i * 0.6;
      b.push('<line x1="110" y1="' + y + '" x2="430" y2="' + y + '" class="a-str-big" style="stroke-width:' + sw.toFixed(1) + '"/>');
      b.push(text(70, y + 5, String(6 - i), 'a-tb big', 'middle'));
      b.push(circle(450, y, 11, i === 0 || i === 5 ? 'a-red' : 'a-dot'));
      b.push(text(450, y + 4.5, names[i], 'a-tdot', 'middle'));
      b.push(text(472, y + 5, words[i] || '', 'a-serif', 'start'));
    }
    b.push(text(70, 176, T('stringNo'), 'a-ts', 'middle'));
    b.push(text(270, 176, T('thickToThin'), 'a-ts', 'middle'));
    return svg(600, 186, b.join(''), T('stringsCap'));
  }

  function tuningFig() {
    var b = [];
    b.push(path('M80 150 L80 60 Q80 20 120 18 L200 18 Q240 20 240 60 L240 150', 'a-ink a-head'));
    b.push(rect(74, 150, 172, 8, 'a-inkf'));
    for (var i = 0; i < 3; i++) {
      var y = 46 + i * 36;
      b.push(circle(54, y, 12, 'a-ink')); b.push(line(66, y, 92, y, 'a-ink'));
      b.push(circle(266, y, 12, 'a-ink')); b.push(line(228, y, 254, y, 'a-ink'));
      b.push(circle(102, y, 5, 'a-inkf')); b.push(circle(218, y, 5, 'a-inkf'));
    }
    for (var s = 0; s < 6; s++) { var x = 110 + s * 20; b.push(line(x, 158, x, 186, 'a-str')); }
    b.push(path('M292 30 A24 24 0 0 1 300 72', 'a-red-s')); b.push(arrow(300, 60, 300, 74, 'a-red-s', 8));
    b.push(text(320, 44, T('tighten'), 'a-tb', 'start'));
    b.push(text(320, 62, T('higher'), 'a-t', 'start'));
    b.push(text(320, 112, T('loosen'), 'a-tb', 'start'));
    b.push(text(320, 130, T('lower'), 'a-t', 'start'));
    b.push(textLines(320, 164, T('tuneUp'), 'a-serif', 'start', 30, 19));
    return svg(600, 196, b.join(''), T('tuningCap'));
  }

  /* Sitting posture, seen from the front. Plan (head = 1 unit = 44px): seated figure about
     5 units tall; shoulders 2.3 units wide; the guitar body across the lap with its waist on the
     player's right leg, the neck rising a little to the viewer's right. Order back to front:
     chair, shins, torso, head, fretting arm, guitar, fretting hand, strumming arm on top. */
  function postureFig() {
    var b = [];
    // id chair: legs and seat edge showing under the player
    b.push(line(126, 176, 274, 176, 'a-ink')); b.push(line(132, 176, 124, 238, 'a-ink')); b.push(line(268, 176, 276, 238, 'a-ink'));
    // id shins and feet
    b.push(tube([[164, 172], [158, 228]], 20, 3)); b.push(tube([[236, 172], [242, 228]], 20, 3));
    b.push(path('M144 228 Q158 220 172 230 L170 238 L142 238 Z', 'a-ink a-inkf')); b.push(path('M228 230 Q242 220 256 228 L258 238 L230 238 Z', 'a-ink a-inkf'));
    // id thighs: seen end-on, knees toward the viewer
    b.push(path('M144 150 L144 176 Q164 186 184 176 L184 150 Z', 'a-ink a-body')); b.push(path('M216 150 L216 176 Q236 186 256 176 L256 150 Z', 'a-ink a-body'));
    // id torso: shoulders to hips, a shirt
    b.push(path('M150 70 Q200 58 250 70 Q258 74 258 90 L246 160 L154 160 L142 90 Q142 74 150 70 Z', 'a-ink a-body'));
    // id head and neck
    b.push(rect(192, 52, 16, 14, 'a-skin'));
    b.push(circle(200, 34, 20, 'a-skin'));
    b.push(path('M181 30 Q186 12 202 13 Q218 13 220 30 Q210 22 196 24 Q186 26 181 30 Z', 'a-inkf'));
    // id fretting arm: upper arm down from the left shoulder, forearm up to the neck
    b.push(tube([[250, 80], [278, 134], [352, 96]], 18));
    // id guitar body: figure eight lying across the lap, lower bout on the player's right leg
    b.push(path('M140 150 C124 124 140 100 168 104 C182 106 186 114 196 112 C206 110 212 98 232 100 C254 102 262 124 254 140 C248 152 238 154 236 164 C234 180 214 196 186 194 C150 192 132 172 140 150 Z', 'a-ink a-body2'));
    b.push(circle(208, 132, 12, 'a-ink'));
    b.push(rect(158, 158, 26, 7, 'a-inkf', 2));
    // id neck and headstock: rising to the right
    b.push(path('M236 112 L432 64 L436 76 L240 126 Z', 'a-ink a-neck'));
    b.push(path('M432 64 L470 56 L476 70 L436 76 Z', 'a-ink a-head'));
    b.push(line(240, 119, 434, 70, 'a-str'));
    // id fretting hand: wraps the neck, fingers over the top
    b.push(path('M340 84 Q352 72 368 78 Q372 90 362 100 Q348 104 340 96 Z', 'a-skin'));
    // id strumming arm: shoulder, elbow out to the side, forearm resting on the top edge, hand over the sound hole
    b.push(tube([[150, 80], [126, 122], [196, 134]], 18));
    b.push(circle(200, 136, 10, 'a-skin'));
    b.push(callout(590, 30, 468, 58, T('neckUp'), 'end'));
    b.push(callout(20, 40, 152, 72, T('shoulders'), 'start'));
    b.push(callout(20, 112, 128, 122, T('forearm'), 'start', 14));
    b.push(callout(300, 214, 236, 164, T('waistOnLeg'), 'start'));
    b.push(callout(400, 120, 356, 98, T('thumbBehind'), 'start'));
    return svg(600, 246, b.join(''), T('postureCap'));
  }

  /* Where to press, seen from the side of the neck (headstock to the left). Plan: a strip of
     fretboard wood with raised metal frets every 170px and one string above them; three
     fingers come down from above, each bent at two joints with the nail on the far side.
     Left: too far behind the fret. Middle: just behind the fret (right). Right: on the fret. */
  function fretPressFig() {
    var b = [];
    var FR = [10, 160, 310, 460, 610];
    // id fretboard: the wood under the strings
    b.push(rect(0, 96, 600, 24, 'a-ink a-neck'));
    // id frets: raised metal wires standing up out of the wood
    FR.forEach(function (x) { b.push(path('M' + (x - 6) + ' 97 Q' + (x - 6) + ' 86 ' + x + ' 86 Q' + (x + 6) + ' 86 ' + (x + 6) + ' 97 Z', 'a-ink a-fretwire')); });
    // id string: rests on the fret tops
    b.push(line(0, 84, 600, 84, 'a-ink'));
    function finger(x, ok, lbl) {
      // id finger: three segments, tip resting on the string at x
      var pts = [[x + 118, -16], [x + 50, 14], [x + 14, 42], [x + 2, 70]];
      b.push(tube(pts, 26));
      b.push(crease(pts[1], pts[0], pts[2], 18));
      b.push(crease(pts[2], pts[1], pts[3], 16));
      // id nail: on the back of the fingertip
      b.push(path('M' + (x + 10) + ' 56 Q' + (x + 18) + ' 60 ' + (x + 15) + ' 72', 'a-thin'));
      // id contact: where the tip pushes the string down
      b.push(circle(x, 84, 3, ok ? 'a-dot' : 'a-red'));
      b.push(mark(x, 144, ok));
      b.push(textLines(x, 166, lbl, ok ? 'a-tb' : 'a-t', 'middle', 16, 15));
    }
    finger(76, false, T('middleGap'));
    finger(294, true, T('justBehind'));
    finger(460, false, T('onTop'));
    return svg(600, 200, b.join(''), T('pressCap'));
  }

  /* a drawn check mark (right) or cross (wrong), so it shows in any font */
  function mark(x, y, ok) {
    return ok ? path('M' + (x - 7) + ' ' + y + ' L' + (x - 2) + ' ' + (y + 6) + ' L' + (x + 8) + ' ' + (y - 7), 'a-green-s')
      : line(x - 6, y - 6, x + 6, y + 6, 'a-red-s thick') + line(x + 6, y - 6, x - 6, y + 6, 'a-red-s thick');
  }
  /* a finger or arm drawn as a tube: dark outline first, then the skin fill on top.
     pts: [[x,y],...] joints; w: width; tone: 1 = skin, 2 = deeper skin (the near thumb) */
  function tube(pts, w, tone) {
    var d = 'M' + pts.map(function (p) { return n(p[0]) + ' ' + n(p[1]); }).join(' L');
    return '<path d="' + d + '" class="a-tube-o" style="stroke-width:' + (w + 4) + 'px"/>' +
      '<path d="' + d + '" class="a-tube-f' + (tone > 1 ? tone : '') + '" style="stroke-width:' + w + 'px"/>';
  }
  /* a short crease across a finger at joint p, at right angles to the finger direction a->b */
  function crease(p, a, b, len) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / l * len / 2, ny = dx / l * len / 2;
    return line(p[0] - nx, p[1] - ny, p[0] + nx, p[1] + ny, 'a-thin');
  }

  /* Pick grip, seen from the thumb side. The right hand hangs over the strings, fingers
     pointing left, forearm rising to the top right. Plan (index finger = 1 unit = 100px):
     palm about 1 unit; index segments 0.45 / 0.3 / 0.25; thumb 2 segments, wide at the base.
     Order back to front: forearm and palm, middle finger tucked behind, index finger curled
     into a hook, the pick on the side of its last segment, the thumb lying flat on top. */
  function pickGripFig() {
    var b = [];
    // id strings: three guitar strings under the hand
    [214, 224, 234].forEach(function (y) { b.push(line(20, y, 300, y, 'a-str')); });
    // id forearm+palm: one skin shape; only the outer edges get a line, the arm runs off the top
    b.push(path('M120 60 C160 48 220 50 250 58 L300 -2 L404 -2 L292 118 C262 150 200 162 160 150 C134 140 112 104 120 60 Z', 'a-skinf'));
    b.push(path('M120 60 C160 48 220 50 250 58 L300 -2', 'a-ink'));
    b.push(path('M404 -2 L292 118 C262 150 206 160 176 154', 'a-ink'));
    // id middle finger: curled in behind the index, its tip tucked against the palm
    b.push(tube([[160, 70], [122, 110], [126, 152], [156, 158]], 24));
    // id index finger: knuckle, middle joint, last joint, tip: a hook that opens to the right
    var ix = [[140, 64], [90, 104], [86, 148], [122, 162]];
    b.push(tube(ix, 28));
    b.push(crease(ix[1], ix[0], ix[2], 18));
    // id pick: a rounded triangle on the side of the last index segment, tip down to the strings
    b.push(path('M90 148 Q112 141 133 148 Q126 176 106 200 Q99 207 93 199 Q83 176 90 148 Z', 'a-red'));
    // id thumb: its top edge runs back into the heel of the palm; it lies flat across the pick
    b.push(path('M110 136 C150 128 206 118 248 112 C266 110 280 118 285 126 C262 148 206 160 176 154 C150 158 126 162 108 164 C90 162 92 140 110 136 Z', 'a-skinf2'));
    b.push(path('M285 126 C280 118 266 110 248 112 C206 118 150 128 110 136 C92 140 90 162 108 164 C126 162 150 158 176 154', 'a-ink'));
    // id thumb joint and thumbnail
    b.push(path('M172 128 Q176 140 174 152', 'a-thin'));
    b.push(path('M104 140 Q116 134 132 136 Q130 144 112 146 Z', 'a-thin'));
    b.push(callout(20, 24, 76, 116, T('sideOfIndex'), 'start', 24));
    b.push(callout(330, 150, 214, 142, T('thumbFlat'), 'start'));
    b.push(callout(330, 196, 106, 190, T('tipShows'), 'start'));
    return svg(600, 244, b.join(''), T('pickCap'));
  }

  function chordBoxGuide() {
    var chord = FP.chords && FP.chords.D;
    var b = [];
    b.push(embed(FP.chordSVG(chord, { width: 150 }), 225, 10, 150));
    b.push(callout(200, 34, 233, 30, T('xMute'), 'end'));
    b.push(callout(400, 22, 294, 26, T('oOpen'), 'start'));
    b.push(callout(400, 50, 340, 38, T('nutLine'), 'start'));
    b.push(callout(200, 70, 243, 62, T('fretLine'), 'end'));
    b.push(callout(400, 100, 342, 95, T('fingerNum'), 'start'));
    b.push(callout(200, 162, 243, 150, T('low6'), 'end'));
    b.push(callout(400, 162, 357, 150, T('high1'), 'start'));
    return svg(600, 170, b.join(''), T('chordBoxCap'));
  }

  function tabGuide() {
    var t = tab({ events: [{ s: 6, f: 0 }, { s: 5, f: 2 }, { s: 4, f: 2 }, { s: 3, f: 0 }, { s: 2, f: 3, col: 5 }, { s: 1, f: 2, col: 5 }, { s: 3, f: 2, col: 5 }], cw: 46, minW: 340 });
    var b = [embed(t, 0, 6)];
    b.push(callout(360, 34, 334, 36, T('thinTop'), 'start'));
    b.push(callout(360, 112, 334, 106, T('thickBottom'), 'start'));
    b.push(callout(360, 74, 292, 64, T('together'), 'start'));
    b.push(text(30, 128, T('fretNumbers'), 'a-ts', 'start'));
    return svg(600, 136, b.join(''), T('tabCap'));
  }

  /* Palm muting, seen from the side of the guitar (bridge on the right). Plan: the guitar top
     as a slab, a bridge with its saddle, strings running over the saddle; the picking hand
     seen from the little-finger side, its outer edge lying on the strings right at the saddle,
     fingers curled with the pick touching the strings. Under it, a green zone (at the bridge)
     and a red zone (too far in toward the neck). */
  function palmMuteFig() {
    var b = [];
    // id guitar top
    b.push(rect(0, 132, 600, 16, 'a-ink a-body'));
    // id bridge and saddle
    b.push(rect(396, 112, 84, 20, 'a-ink a-head', 4));
    b.push(rect(408, 100, 8, 12, 'a-ink a-paper'));
    // id strings: over the saddle, then down into the bridge
    b.push(path('M0 100 L412 100 L462 116', 'a-ink'));
    // id forearm+hand: outer edge of the palm lies on the strings at the saddle
    b.push(path('M330 52 C346 40 400 38 466 34 L500 -2 L604 -2 L604 40 L502 86 C480 96 446 99 404 99 L350 99 Z', 'a-skinf'));
    b.push(path('M330 52 C346 40 400 38 466 34 L500 -2', 'a-ink'));
    b.push(path('M604 40 L502 86 C480 96 446 99 404 99 L352 99', 'a-ink'));
    // id curled fingers: ring and little finger folded in, seen from the little-finger side
    b.push(tube([[356, 58], [318, 66], [312, 88], [334, 96]], 18));
    b.push(tube([[372, 74], [344, 80], [340, 94], [360, 99]], 16));
    // id pick: held under the thumb tip, point on the strings
    b.push(path('M292 78 L316 80 L301 100 Z', 'a-red'));
    // id thumb: lies along the top, its tip over the pick
    b.push(tube([[404, 46], [346, 42], [306, 74]], 18, 2));
    // id zones: where the hand edge should and should not rest
    function zone(x1, x2, ok, lbl) {
      var y = 164;
      b.push(line(x1, y, x2, y, ok ? 'a-green-s' : 'a-red-s'));
      b.push(line(x1, y - 6, x1, y + 6, ok ? 'a-green-s' : 'a-red-s'));
      b.push(line(x2, y - 6, x2, y + 6, ok ? 'a-green-s' : 'a-red-s'));
      b.push(mark((x1 + x2) / 2 - 70, 186, ok));
      b.push(text((x1 + x2) / 2 - 56, 191, lbl, ok ? 'a-tb' : 'a-t', 'start'));
    }
    zone(392, 446, true, T('atBridge'));
    zone(170, 330, false, T('tooFar'));
    b.push(callout(20, 124, 380, 99, T('handEdge'), 'start'));
    return svg(600, 204, b.join(''), T('palmCap'));
  }

  function pimaFig() {
    var b = [];
    var map = ['a', 'm', 'i', 'p', 'p', 'p'];
    var cls = { p: 'a-red', i: 'a-dot', m: 'a-blue', a: 'a-green' };
    for (var s = 1; s <= 6; s++) {
      var y = 22 + (s - 1) * 22;
      b.push(line(40, y, 330, y, 'a-str'));
      b.push(text(26, y + 4, s === 1 ? 'e' : OPEN[s - 1], 'a-ts', 'middle'));
      b.push(circle(360, y, 10, cls[map[s - 1]]));
      b.push(text(360, y + 4, map[s - 1], 'a-tdot', 'middle'));
    }
    var legend = [['p', T('thumb')], ['i', T('index')], ['m', T('middle')], ['a', T('ring')]];
    legend.forEach(function (l, i) {
      b.push(circle(420, 28 + i * 30, 9, cls[l[0]]));
      b.push(text(420, 32 + i * 30, l[0], 'a-tdot', 'middle'));
      b.push(text(438, 32 + i * 30, l[1], 'a-t', 'start'));
    });
    return svg(600, 150, b.join(''), T('pimaCap'));
  }

  function metronomeFig() {
    var b = [];
    b.push(path('M70 170 L100 30 L140 30 L170 170 Z', 'a-ink a-body'));
    b.push(rect(62, 170, 116, 10, 'a-inkf'));
    b.push(line(120, 158, 150, 44, 'a-ink thick'));
    b.push(rect(134, 92, 14, 12, 'a-red', 2));
    for (var i = 0; i < 6; i++) b.push(line(104 + i * 2, 60 + i * 16, 136 - i * 2, 60 + i * 16, 'a-thin'));
    var bx = 230;
    [0, 1, 2, 3].forEach(function (k) { b.push(circle(bx + k * 50, 86, k === 0 ? 14 : 10, k === 0 ? 'a-red' : 'a-dot')); b.push(text(bx + k * 50, 120, String(k + 1), 'a-tb', 'middle')); });
    b.push(textLines(bx - 14, 150, T('metroNote'), 'a-serif', 'start', 40, 20));
    return svg(600, 190, b.join(''), T('metroCap'));
  }

  function capoFig() {
    var fb = fretboard({ from: 0, to: 7, width: 560, dots: [{ s: 1, f: 4, label: '2' }, { s: 2, f: 5, label: '3' }, { s: 3, f: 4, label: '1' }], label: T('capoCap'), bottom: 44,
      extra: [function (fx, sy) { return rect(fx(2) + 14, sy(1) - 14, 14, sy(6) - sy(1) + 28, 'a-capo', 4) + text(fx(2) + 21, sy(6) + 30, T('capo'), 'a-tred', 'middle'); }] });
    return fb.svg;
  }

  function omcFig() {
    var b = [];
    b.push(embed(FP.chordSVG(FP.chords.D, { width: 120 }), 70, 6, 120));
    b.push(embed(FP.chordSVG(FP.chords.A, { width: 120 }), 400, 6, 120));
    b.push(path('M200 60 Q290 20 370 60', 'a-red-s')); b.push(arrow(362, 55, 372, 62, 'a-red-s', 8));
    b.push(path('M370 120 Q290 160 200 120', 'a-red-s')); b.push(arrow(208, 125, 198, 118, 'a-red-s', 8));
    b.push(circle(285, 90, 26, 'a-ink')); b.push(text(285, 96, '60s', 'a-tb big', 'middle'));
    b.push(text(285, 176, T('omcCount'), 'a-serif', 'middle'));
    return svg(600, 190, b.join(''), T('omcCap'));
  }

  function stairsFig(steps, cap) {
    var b = [];
    steps.forEach(function (s, i) {
      var x = 30 + i * 136, y = 150 - i * 34;
      b.push(path('M' + x + ' ' + (y + 0) + ' h136 v' + (34) + '', 'a-ink'));
      b.push(rect(x, y, 136, 190 - y, 'a-step', 0));
      b.push(text(x + 12, y + 22, String(i + 1), 'a-tred big', 'start'));
      b.push(textLines(x + 34, y + 20, s, 'a-tb', 'start', 11, 15));
    });
    return svg(600, 196, b.join(''), cap);
  }

  function dynamicsFig() {
    var b = [];
    b.push(path('M40 90 L560 60 M40 90 L560 120', 'a-ink thick'));
    b.push(text(40, 50, T('verseQuiet'), 'a-tb', 'start'));
    b.push(text(560, 40, T('chorusLoud'), 'a-tb', 'end'));
    b.push(text(60, 140, 'pp', 'a-serif big', 'start')); b.push(text(540, 150, 'ff', 'a-serif big', 'end'));
    return svg(600, 160, b.join(''), T('dynCap'));
  }

  function interleaveFig() {
    var b = [];
    var rows = [[T('blocked'), 'AAAABBBBCCCC'], [T('mixed'), 'ABCABCABCABC']];
    var cls = { A: 'a-red', B: 'a-mustard', C: 'a-blue' };
    rows.forEach(function (r, ri) {
      var y = 20 + ri * 60;
      b.push(text(20, y + 26, r[0], 'a-tb', 'start'));
      r[1].split('').forEach(function (c, i) { b.push(rect(150 + i * 36, y + 8, 32, 28, cls[c], 2)); b.push(text(166 + i * 36, y + 27, c, 'a-tdot', 'middle')); });
    });
    b.push(text(300, 146, T('mixedNote'), 'a-serif', 'middle'));
    return svg(600, 156, b.join(''), T('mixCap'));
  }

  function twelveBarFig() {
    var bars = ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'];
    var deg = { A7: 'I', D7: 'IV', E7: 'V' };
    var cls = { A7: 'a-cell-1', D7: 'a-cell-4', E7: 'a-cell-5' };
    var b = [];
    bars.forEach(function (c, i) {
      var x = 20 + (i % 4) * 140, y = 14 + Math.floor(i / 4) * 52;
      b.push(rect(x, y, 134, 44, cls[c], 0));
      b.push(text(x + 12, y + 28, c, 'a-tb big', 'start'));
      b.push(text(x + 122, y + 28, deg[c], 'a-ts', 'end'));
      b.push(text(x + 6, y + 12, String(i + 1), 'a-tiny', 'start'));
    });
    return svg(600, 176, b.join(''), T('blues12Cap'));
  }

  function tempoLadderFig() {
    var b = [];
    var pts = [70, 74, 78, 74, 78, 82, 86, 82, 86, 90, 94];
    b.push(line(40, 170, 580, 170, 'a-thin')); b.push(line(40, 20, 40, 170, 'a-thin'));
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + (60 + i * 50) + ' ' + (170 - (p - 60) * 4); }).join(' ');
    b.push(path(d, 'a-red-s'));
    pts.forEach(function (p, i) { b.push(circle(60 + i * 50, 170 - (p - 60) * 4, 4, 'a-inkf')); b.push(text(60 + i * 50, 186, p + '', 'a-ts', 'middle')); });
    b.push(text(50, 30, 'bpm', 'a-ts', 'start'));
    b.push(text(250, 50, T('ladderNote'), 'a-serif', 'middle'));
    return svg(600, 196, b.join(''), T('ladderCap'));
  }

  function songMapFig() {
    var parts = [[T('intro'), 1.5], [T('verse'), 2], [T('chorus'), 2], [T('verse'), 2], [T('chorus'), 2], [T('bridgeSec'), 1.7], [T('chorus'), 2]];
    var b = [], x = 20, unit = 40;
    parts.forEach(function (p) {
      var w = p[1] * unit;
      var hard = p[0] === T('bridgeSec');
      b.push(rect(x, 30, w - 4, 40, hard ? 'a-red' : p[0] === T('chorus') ? 'a-mustard' : 'a-cellp', 0));
      b.push(text(x + (w - 4) / 2, 55, p[0], hard ? 'a-tdot big' : 'a-tb', 'middle'));
      x += w;
    });
    b.push(text(20, 100, T('hardFirst'), 'a-serif', 'start'));
    return svg(600, 110, b.join(''), T('mapCap'));
  }

  function bendFig() {
    var fb = fretboard({ from: 5, to: 11, width: 560, top: 40, dots: [{ s: 3, f: 7, label: '7', cls: 'red' }, { s: 3, f: 9, cls: 'ghost', label: '9' }], label: T('bendCap'),
      extra: [function (fx, sy) {
        var x0 = fx(7), y0 = sy(3), x1 = fx(9), y1 = sy(3) - 34;
        // the string pushed up: it leaves its line at the finger and arcs upward, ending in an arrow level with the target
        return path('M' + n(x0) + ' ' + n(y0 - 10) + ' C' + n(x0) + ' ' + n(y1) + ' ' + n(x0 + 20) + ' ' + n(y1) + ' ' + n(x1 - 16) + ' ' + n(y1), 'a-red-s thick') +
          '<polygon points="' + n(x1 - 4) + ',' + n(y1) + ' ' + n(x1 - 16) + ',' + n(y1 - 6) + ' ' + n(x1 - 16) + ',' + n(y1 + 6) + '" class="a-red"/>' +
          line(x1, y1 + 6, x1, y0 - 11, 'a-thin dash') +
          text(556, 14, T('matchFirst'), 'a-ts', 'end');
      }] });
    return fb.svg;
  }

  function powerFig() {
    function one(name, root, rootS, fifthS, f, oct) {
      var fb = fretboard({ from: 1, to: 6, width: 290, left: 26, top: 40, bottom: 46, label: name, names: false,
        dots: [{ s: rootS, f: f, label: root, cls: 'red' }, { s: fifthS, f: f + 2, label: '5' }, { s: fifthS - 1, f: f + 2, label: root, cls: 'ghost' }],
        extra: [function (fx, sy) {
          var muted = [];
          for (var s = 1; s <= 6; s++) {
            var off = s !== rootS && s !== fifthS && s !== fifthS - 1;
            muted.push(text(12, sy(s) + 4, off ? '×' : (s === 1 ? 'e' : OPEN[s - 1]), off ? 'a-tred' : 'a-ts', 'middle'));
          }
          return text(145, 22, name, 'a-tb big', 'middle') + muted.join('') + text(fx(f), sy(6) + 36, T('rootNames'), 'a-tred', 'middle');
        }] });
      return fb.svg.replace('<svg ', '<svg ');
    }
    var g = one('G5', 'G', 6, 5, 3), c = one('C5', 'C', 5, 4, 3);
    return svg(600, 186, embed(g, 0, 0, 290) + embed(c, 310, 0, 290), T('powerCap'));
  }

  function slashFig() {
    // a bass walk up the low strings: G, then G with B in the bass, then C
    var fb = fretboard({ from: 0, to: 4, width: 560, top: 44, bottom: 60, label: T('slashCap'),
      dots: [{ s: 6, f: 3, label: 'G', cls: 'red' }, { s: 5, f: 2, label: 'B', cls: 'red' }, { s: 5, f: 3, label: 'C', cls: 'red' }],
      extra: [function (fx, sy) {
        var G = [fx(3), sy(6)], B = [fx(2), sy(5)], C = [fx(3), sy(5)];
        var names = ['G', 'G/B', 'C'], out = [];
        out.push(arrow(G[0] - 9, G[1] - 4, B[0] + 10, B[1] + 4, 'a-red-s thick', 9));
        out.push(arrow(B[0] + 11, B[1], C[0] - 11, C[1], 'a-red-s thick', 9));
        [[G, 1, 1], [B, 2, -1], [C, 3, 1]].forEach(function (d) {
          var x = d[0][0] + d[2] * 20, y = d[0][1];
          out.push(circle(x, y, 7, 'a-card-c') + text(x, y + 4, String(d[1]), 'a-ts', 'middle'));
        });
        var bx = [150, 300, 450];
        names.forEach(function (nm, i) {
          out.push(text(bx[i], 22, (i + 1) + '  ' + nm, 'a-tb big', 'middle'));
          if (i < 2) out.push(arrow(bx[i] + 42, 17, bx[i + 1] - 42, 17, 'a-thin', 6));
        });
        return out.join('');
      }] });
    return fb.svg;
  }

  function shuffleFig() {
    // straight eighths above, shuffle (long-short) below, same four beats
    var left = 110, bw = 112, out = [];
    function row(y, ratio, cls, label) {
      out.push(text(left - 16, y + 9, label, 'a-tb', 'end'));
      for (var b = 0; b < 4; b++) {
        var x = left + b * bw, a = bw * ratio;
        out.push(rect(x + 2, y, a - 6, 12, cls, 6));
        out.push(rect(x + a + 2, y, bw - a - 6, 12, cls, 6));
      }
    }
    row(30, 0.5, 'a-ghostbar', T('straight'));
    row(80, 2 / 3, 'a-inkbar', T('swing'));
    for (var b = 0; b < 4; b++) {
      var x = left + b * bw;
      out.push(line(x, 20, x, 112, 'a-thin dash'));
      out.push(text(x + 4, 134, String(b + 1), 'a-tb', 'start'));
      out.push(text(x + bw * 1 / 3, 108, T('long'), 'a-tred', 'middle'));
      out.push(text(x + bw * 5 / 6, 108, T('short'), 'a-ts', 'middle'));
    }
    out.push(line(left + 4 * bw, 20, left + 4 * bw, 112, 'a-thin dash'));
    return svg(600, 144, out.join(''), T('shuffleCap'));
  }

  function vibratoFig() {
    var b = [];
    var d = 'M30 70';
    for (var i = 0; i < 14; i++) d += ' q 18 ' + (i % 2 ? 22 : -22) + ' 36 0';
    b.push(line(30, 70, 560, 70, 'a-faint'));
    b.push(path(d, 'a-red-s'));
    b.push(text(30, 130, T('vibNote'), 'a-serif', 'start'));
    return svg(600, 140, b.join(''), T('vibCap'));
  }

  function harmonicsFig() {
    var fb = fretboard({ from: 0, to: 12, width: 560, label: T('harmCap'),
      dots: [{ s: 3, f: 5, cls: 'hollow', label: '◇' }, { s: 3, f: 7, cls: 'hollow', label: '◇' }, { s: 3, f: 12, cls: 'red', label: '◇' }],
      extra: [function (fx, sy) {
        var x5 = fx(5) + 0, out = '';
        [[5, T('h5')], [7, T('h7')], [12, T('h12')]].forEach(function (p) { out += p[0] === 12 ? text(fx(12) + 14, sy(6) + 44, p[1], 'a-ts', 'end') : text(fx(p[0]), sy(6) + 44, p[1], 'a-ts', 'middle'); });
        return out + text(fx(1), sy(1) - 8, T('touchLightly'), 'a-ts', 'start') + (x5 ? '' : '');
      }], bottom: 52 });
    return fb.svg;
  }

  function guideTonesFig() {
    var b = [];
    var chords = ['Dm7', 'G7', 'Cmaj7'];
    var top = ['C', 'B', 'B'], low = ['F', 'F', 'E'];
    chords.forEach(function (c, i) {
      var x = 90 + i * 200;
      b.push(text(x, 150, c, 'a-tb big', 'middle'));
      b.push(circle(x, 50, 16, 'a-red')); b.push(text(x, 55, top[i], 'a-tdot', 'middle'));
      b.push(circle(x, 100, 16, 'a-dot')); b.push(text(x, 105, low[i], 'a-tdot', 'middle'));
      if (i < 2) { b.push(arrow(x + 20, 50, x + 180, 50, 'a-red-s', 7)); b.push(arrow(x + 20, 100, x + 180, 100, 'a-ink', 7)); }
    });
    b.push(text(300, 182, T('guideNote'), 'a-serif', 'middle'));
    return svg(600, 192, b.join(''), T('guideCap'));
  }

  function callResponseFig() {
    var b = [];
    for (var i = 0; i < 4; i++) { b.push(rect(20 + i * 140, 40, 136, 60, 'a-cellp', 0)); b.push(text(28 + i * 140, 56, String(i + 1), 'a-tiny', 'start')); }
    b.push(path('M30 86 q 20 -30 40 -10 t 40 -14 t 30 10', 'a-ink thick'));
    b.push(path('M310 86 q 20 -30 40 -10 q 22 16 42 2 q 18 -12 38 14', 'a-red-s thick'));
    b.push(text(90, 126, T('call'), 'a-tb', 'middle'));
    b.push(text(230, 126, T('space'), 'a-ts', 'middle'));
    b.push(text(370, 126, T('response'), 'a-tred', 'middle'));
    b.push(text(510, 126, T('space'), 'a-ts', 'middle'));
    return svg(600, 140, b.join(''), T('crCap'));
  }

  /* ── figures per lesson ─────────────────────────────── */
  var FIGS = {
    anatomy: function () { return fig(anatomy(), T('anatomyCap'), true); },
    strings: function () { return fig(stringsFig(), T('stringsCap'), true); },
    tuning: function () { return fig(tuningFig(), T('tuningCap'), true); },
    posture: function () { return fig(postureFig(), T('postureCap'), true); },
    press: function () { return fig(fretPressFig(), T('pressCap'), true); },
    pick: function () { return fig(pickGripFig(), T('pickCap'), true); },
    chordBox: function () { return fig(chordBoxGuide(), T('chordBoxCap'), true); },
    tabRead: function () { return fig(tabGuide(), T('tabCap'), true); },
    omc: function () { return fig(omcFig(), T('omcCap'), true); },
    fourDowns: function () { return fig(strum('D d D d D d D d', C8), T('fourDownsCap')); },
    footTap: function () { return fig(rhythm({ counts: ['1', '2', '3', '4', '1', '2', '3', '4'], strokes: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'], labels: ['D', 'D', 'D', 'D', 'A', 'A', 'A', 'A'], marks: ['', '', '', '', T('change'), '', '', ''] }), T('footCap')); },
    pendulum: function () { return fig(strum('D d D U D d D U', C8), T('pendulumCap')); },
    capo: function () { return fig(capoFig(), T('capoCap'), true); },
    commonStrum: function () { return fig(strum('D d D U d U D U', C8, { marks: ['', '', '', '', T('miss'), '', '', ''] }), T('commonCap')); },
    metronome: function () { return fig(metronomeFig(), T('metroCap'), true); },
    levelUp: function () { return fig(stairsFig([T('lu1'), T('lu2'), T('lu3'), T('lu4')], T('luCap')), T('luCap'), true); },
    altPick: function () { return fig(tab({ events: [{ s: 6, f: 0, pick: 'D' }, { s: 6, f: 0, pick: 'U' }, { s: 6, f: 0, pick: 'D' }, { s: 6, f: 0, pick: 'U' }, { s: 5, f: 0, pick: 'D' }, { s: 5, f: 0, pick: 'U' }, { s: 5, f: 2, pick: 'D' }, { s: 5, f: 3, pick: 'U' }] }), T('altCap')); },
    sixEight: function () { return fig(strum('D D U D D U', C68, { cw: 52 }), T('sixEightCap')); },
    dynamics: function () { return fig(dynamicsFig(), T('dynCap'), true); },
    interleave: function () { return fig(interleaveFig(), T('mixCap'), true); },
    anchors: function () { return fig(fretboard({ from: 0, to: 4, width: 520, dots: [{ s: 1, f: 3, label: '4', cls: 'red' }, { s: 2, f: 3, label: '3', cls: 'red' }, { s: 5, f: 2, label: '1' }, { s: 6, f: 3, label: '2' }], label: T('anchorCap') }).svg, T('anchorCap'), true); },
    fClimb: function () {
      var parts = ['Fmaj7', 'Fsmall', 'F'].map(function (k) { return FP.chordSVG(FP.chords[k], { width: 120 }); });
      var b = '';
      parts.forEach(function (p, i) { b += embed(p, 30 + i * 200, 0, 120) + text(90 + i * 200, 170, [T('step1'), T('step2'), T('step3')][i], 'a-tb', 'middle'); if (i < 2) b += arrow(160 + i * 200, 80, 220 + i * 200, 80, 'a-red-s', 8); });
      return fig(svg(600, 180, b, T('fCap')), T('fCap'), true);
    },
    sixteenths: function () { return fig(strum('D U D U D U D U D U D U D U D U', C16, { cw: 34, accents: [0, 4, 8, 12] }), T('sixteenCap'), true); },
    hammerPull: function () { return fig(tab({ events: [{ s: 3, f: 0 }, { s: 3, f: 2, hl: true }, { s: 3, f: 2 }, { s: 3, f: 0, hl: true }, { s: 2, f: 0 }, { s: 2, f: 3, hl: true }, { s: 2, f: 3 }, { s: 2, f: 0, hl: true }], arcs: [[0, 1, 'h'], [2, 3, 'p'], [4, 5, 'h'], [6, 7, 'p']] }), T('hpCap')); },
    push: function () { return fig(rhythm({ counts: C8.concat(['1', '&']), strokes: ['D', 'd', 'D', 'U', 'd', 'U', 'D', 'U', 'D', 'U'], accents: [7], marks: ['C', '', '', '', '', '', '', 'G!', '', ''] }), T('pushCap')); },
    pima: function () { return fig(pimaFig(), T('pimaCap'), true); },
    power: function () { return '<figure class="art wide">' + powerFig() + '<figcaption>' + esc(T('powerCap')) + '</figcaption></figure>'; },
    palmMute: function () { return fig(palmMuteFig(), T('palmCap'), true); },
    blues12: function () { return fig(twelveBarFig(), T('blues12Cap'), true); },
    shuffle: function () { return fig(shuffleFig(), T('shuffleCap'), true); },
    slash: function () { return fig(slashFig(), T('slashCap'), true); },
    percussive: function () { return fig(strum('D U x U D U x U', C8), T('percCap')); },
    barres: function () {
      var e = fretboard({ from: 1, to: 5, width: 280, left: 26, barres: [{ f: 1, s1: 1, s2: 6 }], dots: [{ s: 6, f: 1, label: 'F', cls: 'red' }, { s: 5, f: 3, label: '3' }, { s: 4, f: 3, label: '4' }, { s: 3, f: 2, label: '2' }], label: T('eShape') });
      var a = fretboard({ from: 1, to: 5, width: 280, left: 26, barres: [{ f: 2, s1: 1, s2: 5 }], dots: [{ s: 5, f: 2, label: 'B', cls: 'red' }, { s: 4, f: 4, label: '3' }, { s: 3, f: 4, label: '4' }, { s: 2, f: 3, label: '2' }], label: T('aShape') });
      return '<div class="art-pair">' + fig(e.svg, T('eShape')) + fig(a.svg, T('aShape')) + '</div>';
    },
    travis: function () { return fig(rhythm({ counts: C8, strokes: ['T', '', 'T', 'o', 'T', '', 'T', 'o'], labels: ['5', '', '4', '', '5', '', '4', ''], marks: [T('thumb'), '', T('thumb'), 'i', T('thumb'), '', T('thumb'), 'm'] }), T('travisCap')); },
    bend: function () { return fig(bendFig(), T('bendCap'), true); },
    vibrato: function () { return fig(vibratoFig(), T('vibCap'), true); },
    pentaNeck: function () {
      var dots = [];
      var penta = { 1: [0, 3, 5, 8, 10, 12, 15, 17], 2: [1, 3, 5, 8, 10, 13, 15, 17], 3: [0, 2, 5, 7, 9, 12, 14, 17], 4: [0, 2, 5, 7, 10, 12, 14, 17], 5: [0, 3, 5, 7, 10, 12, 15, 17], 6: [0, 3, 5, 8, 10, 12, 15, 17] };
      Object.keys(penta).forEach(function (s) { penta[s].forEach(function (f) { var nn = noteAt(Number(s), f); dots.push({ s: Number(s), f: f, r: 7, cls: nn === 'A' ? 'red' : 'dot' }); }); });
      return fig(fretboard({ from: 0, to: 17, width: 600, gap: 18, left: 26, dots: dots, label: T('pentaCap'),
        brackets: [{ from: 5, to: 8, label: '1', row: 1, cls: 'b1' }, { from: 7, to: 10, label: '2', row: 0, cls: 'b2' }, { from: 9, to: 13, label: '3', row: 1, cls: 'b1' }, { from: 12, to: 15, label: '4', row: 0, cls: 'b2' }, { from: 14, to: 17, label: '5', row: 1, cls: 'b1' }], top: 60 }).svg, T('pentaCap'), true);
    },
    notesMap: function () {
      var dots = [];
      for (var f = 0; f <= 12; f++) { [6, 5].forEach(function (s) { var nn = noteAt(s, f); if (nn.length === 1) dots.push({ s: s, f: f, label: nn, cls: nn === 'C' ? 'red' : 'dot', r: 8 }); }); }
      return fig(fretboard({ from: 0, to: 12, width: 600, left: 26, dots: dots, label: T('notesCap') }).svg, T('notesCap'), true);
    },
    octave: function () { return fig(fretboard({ from: 1, to: 7, width: 520, dots: [{ s: 6, f: 3, label: 'G', cls: 'red' }, { s: 4, f: 5, label: 'G', cls: 'red' }, { s: 5, f: 3, label: 'C', cls: 'mustard' }, { s: 3, f: 5, label: 'C', cls: 'mustard' }], links: [[6, 3, 4, 5], [5, 3, 3, 5]], label: T('octCap') }).svg, T('octCap'), true); },
    majorSteps: function () { return fig(strip([{ n: 'G', hl: true }, { n: 'A' }, { n: 'B' }, { n: 'C' }, { n: 'D' }, { n: 'E' }, { n: 'F♯' }, { n: 'G', hl: true }], { steps: [T('W'), T('W'), T('H'), T('W'), T('W'), T('W'), T('H')], label: T('stepsCap') }), T('stepsCap'), true); },
    funk: function () { return fig(rhythm({ counts: C16, strokes: ['x', 'u', 'x', 'u', 'D', 'u', 'x', 'u', 'x', 'u', 'x', 'u', 'D', 'u', 'x', 'u'], accents: [4, 12], cw: 34 }), T('funkCap'), true); },
    ladder: function () { return fig(tempoLadderFig(), T('ladderCap'), true); },
    songMap: function () { return fig(songMapFig(), T('mapCap'), true); },
    caged: function () {
      var dots = [];
      for (var s = 1; s <= 6; s++) for (var f = 0; f <= 13; f++) if (noteAt(s, f) === 'C') dots.push({ s: s, f: f, label: 'C', cls: 'red', r: 8 });
      return fig(fretboard({ from: 0, to: 13, width: 600, left: 26, top: 62, dots: dots, label: T('cagedCap'),
        brackets: [{ from: 0, to: 3, label: 'C', row: 1, cls: 'b1' }, { from: 3, to: 5, label: 'A', row: 0, cls: 'b2' }, { from: 5, to: 8, label: 'G', row: 1, cls: 'b1' }, { from: 8, to: 10, label: 'E', row: 0, cls: 'b2' }, { from: 10, to: 13, label: 'D', row: 1, cls: 'b1' }] }).svg, T('cagedCap'), true);
    },
    triads: function () { return fig(fretboard({ from: 0, to: 10, width: 600, left: 26, dots: [
      { s: 3, f: 0, label: 'G' }, { s: 2, f: 1, label: 'C', cls: 'red' }, { s: 1, f: 0, label: 'E' },
      { s: 3, f: 5, label: 'C', cls: 'red' }, { s: 2, f: 5, label: 'E' }, { s: 1, f: 3, label: 'G' },
      { s: 3, f: 9, label: 'E' }, { s: 2, f: 8, label: 'G' }, { s: 1, f: 8, label: 'C', cls: 'red' }],
      bands: [{ from: 0, to: 1, label: T('inv2'), cls: 'b2' }, { from: 3, to: 5, label: T('rootPos'), cls: 'b1' }, { from: 8, to: 9, label: T('inv1'), cls: 'b2' }], top: 32, label: T('triadCap') }).svg, T('triadCap'), true); },
    arpeggio: function () { return fig(fretboard({ from: 1, to: 7, width: 520, dots: [{ s: 5, f: 3, label: 'C', cls: 'red' }, { s: 4, f: 2, label: 'E' }, { s: 4, f: 5, label: 'G' }, { s: 3, f: 4, label: 'B', cls: 'mustard' }, { s: 3, f: 5, label: 'C', cls: 'red' }], label: T('arpCap') }).svg, T('arpCap'), true); },
    modes: function () {
      return '<div class="art-stack">' +
        fig(strip([{ n: 'A', d: '1' }, { n: 'B', d: '2' }, { n: 'C', d: '♭3' }, { n: 'D', d: '4' }, { n: 'E', d: '5' }, { n: 'F♯', d: '6', hl: true }, { n: 'G', d: '♭7' }], { label: T('dorianCap') }), T('dorianCap'), true) +
        fig(strip([{ n: 'A', d: '1' }, { n: 'B', d: '2' }, { n: 'C♯', d: '3' }, { n: 'D', d: '4' }, { n: 'E', d: '5' }, { n: 'F♯', d: '6' }, { n: 'G', d: '♭7', hl: true }], { label: T('mixoCap') }), T('mixoCap'), true) + '</div>';
    },
    callResponse: function () { return fig(callResponseFig(), T('crCap'), true); },
    chordTones: function () { return fig(fretboard({ from: 4, to: 10, width: 520, dots: [{ s: 3, f: 6, label: 'C♯', cls: 'red' }, { s: 2, f: 7, label: 'F♯', cls: 'mustard' }, { s: 1, f: 4, label: 'G♯', cls: 'blue' }],
      extra: [function (fx, sy) { return text(fx(6), sy(6) + 34, 'A7 → C♯   D7 → F♯   E7 → G♯', 'a-tb', 'start'); }], bottom: 44, label: T('thirdsCap') }).svg, T('thirdsCap'), true); },
    legato: function () { return fig(tab({ events: [{ s: 1, f: 5 }, { s: 1, f: 7 }, { s: 1, f: 8 }, { s: 1, f: 7 }, { s: 1, f: 5 }, { s: 2, f: 5 }, { s: 2, f: 7 }, { s: 2, f: 8 }], arcs: [[0, 1, 'h'], [1, 2, 'h'], [2, 3, 'p'], [3, 4, 'p'], [5, 6, 'h'], [6, 7, 'h']] }), T('legatoCap')); },
    hybrid: function () { return fig(tab({ events: [{ s: 4, f: 2, pick: 'D' }, { s: 2, f: 3, mark: 'm' }, { s: 4, f: 2, pick: 'D' }, { s: 2, f: 3, mark: 'm' }, { s: 3, f: 2, pick: 'D' }, { s: 1, f: 3, mark: 'a' }, { s: 3, f: 2, pick: 'D' }, { s: 1, f: 3, mark: 'a' }] }), T('hybridCap')); },
    harmonicMinor: function () { return fig(strip([{ n: 'A', d: '1' }, { n: 'B', d: '2' }, { n: 'C', d: '♭3' }, { n: 'D', d: '4' }, { n: 'E', d: '5' }, { n: 'F', d: '♭6' }, { n: 'G♯', d: '7', hl: true }, { n: 'A', d: '1' }], { label: T('hmCap') }), T('hmCap'), true); },
    economy: function () { return fig(tab({ events: [{ s: 3, f: 5, pick: 'D' }, { s: 3, f: 7, pick: 'U' }, { s: 2, f: 5, pick: 'D', hl: true }, { s: 2, f: 6, pick: 'U' }, { s: 2, f: 8, pick: 'D' }, { s: 1, f: 5, pick: 'D', hl: true }, { s: 1, f: 7, pick: 'U' }, { s: 1, f: 8, pick: 'D' }] }), T('econCap')); },
    sweep: function () { return fig(tab({ events: [{ s: 3, f: 14 }, { s: 2, f: 13 }, { s: 1, f: 12 }, { s: 1, f: 15 }, { s: 1, f: 12 }, { s: 2, f: 13 }, { s: 3, f: 14 }], sweeps: [[0, 2]], arcs: [[2, 3, 'h'], [3, 4, 'p']] }), T('sweepCap')); },
    tapping: function () { return fig(tab({ events: [{ s: 2, f: 12, mark: 'T', hl: true }, { s: 2, f: 5 }, { s: 2, f: 8 }, { s: 2, f: 12, mark: 'T', hl: true }, { s: 2, f: 5 }, { s: 2, f: 8 }], arcs: [[0, 1, 'p'], [1, 2, 'h'], [3, 4, 'p'], [4, 5, 'h']] }), T('tapCap')); },
    harmonics: function () { return fig(harmonicsFig(), T('harmCap'), true); },
    guideTones: function () { return fig(guideTonesFig(), T('guideCap'), true); },
    tremolo: function () { return fig(rhythm({ counts: ['1', 'e', '&', 'a', '2', 'e', '&', 'a'], strokes: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'], labels: ['p', 'a', 'm', 'i', 'p', 'a', 'm', 'i'] }), T('tremCap')); }
  };

  FP.lessonArt = {
    '0-1': ['anatomy', 'strings', 'tuning'],
    '0-2': ['posture', 'press', 'pick'],
    '0-3': ['chordBox', 'tabRead'],
    '1-1': ['omc', 'fourDowns'],
    '1-2': ['footTap'],
    '1-3': ['pendulum', 'capo'],
    '1-4': ['metronome', 'commonStrum'],
    '1-5': ['levelUp'],
    '1-6': ['altPick', 'sixEight'],
    '1-7': ['interleave', 'dynamics'],
    '2-1': ['anchors'],
    '2-2': ['fClimb', 'sixteenths'],
    '2-3': ['hammerPull', 'push'],
    '2-4': ['pima'],
    '2-5': ['power', 'palmMute'],
    '2-6': ['blues12', 'shuffle'],
    '2-7': ['slash', 'percussive'],
    '3-1': ['barres'],
    '3-2': ['travis'],
    '3-3': ['bend', 'vibrato'],
    '3-4': ['pentaNeck'],
    '3-5': ['notesMap', 'octave', 'majorSteps'],
    '3-6': ['funk'],
    '3-7': ['songMap', 'ladder'],
    '4-1': ['caged'],
    '4-2': ['triads'],
    '4-3': ['arpeggio'],
    '4-4': ['modes'],
    '4-5': ['callResponse', 'chordTones'],
    '4-6': ['legato', 'hybrid'],
    '4-7': ['harmonicMinor'],
    '5-1': ['economy'],
    '5-2': ['sweep', 'tapping'],
    '5-3': ['harmonics'],
    '5-4': ['guideTones'],
    '5-5': ['tremolo']
  };

  FP.art = function (name) { return FIGS[name] ? FIGS[name]() : ''; };
  FP.artNames = Object.keys(FIGS);

  /* the masthead illustration: a guitar headstock and neck in ink */
  FP.heroArt = function () {
    var b = [];
    b.push(path('M30 40 L250 40 L250 80 L30 80 Z', 'a-ink a-neck'));
    for (var f = 0; f < 9; f++) { var x = 250 - 26 * f + f * f * 0.6; b.push(line(x, 40, x, 80, 'a-thin')); }
    [2.5, 4.5, 6.5].forEach(function (k) { b.push(circle(250 - 26 * k + k * k * 0.6, 60, 3, 'a-inkf')); });
    b.push(rect(250, 38, 8, 44, 'a-inkf'));
    b.push(path('M258 36 L360 20 Q380 18 380 40 L380 80 Q380 102 360 100 L258 84 Z', 'a-ink a-head'));
    [290, 322, 354].forEach(function (x, i) { b.push(circle(x, 26 - i * 2 - 12, 8, 'a-ink')); b.push(circle(x, 94 + i * 2 + 12, 8, 'a-ink')); b.push(circle(x, 34 - i * 2, 3, 'a-inkf')); b.push(circle(x, 86 + i * 2, 3, 'a-inkf')); });
    for (var s = 0; s < 6; s++) b.push(line(0, 44 + s * 6.4, 258, 44 + s * 6.4, 'a-str'));
    b.push(circle(172, 50.4, 7, 'a-red')); b.push(circle(120, 63.2, 7, 'a-red')); b.push(circle(146, 56.8, 7, 'a-red'));
    return svg(400, 120, b.join(''), 'FretPath');
  };
})(typeof window !== 'undefined' ? window : globalThis);
