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

  function postureFig() {
    var b = [];
    // chair
    b.push(line(150, 170, 270, 170, 'a-ink')); b.push(line(160, 170, 150, 236, 'a-ink')); b.push(line(262, 170, 272, 236, 'a-ink')); b.push(line(150, 170, 140, 80, 'a-ink'));
    // figure: head, back, thigh, shin
    b.push(circle(176, 50, 20, 'a-ink'));
    b.push(path('M170 72 Q160 120 166 166', 'a-ink thick'));
    b.push(path('M166 166 L262 162', 'a-ink thick'));
    b.push(path('M262 162 L270 232 L292 234', 'a-ink thick'));
    // guitar on the thigh, neck slightly up
    b.push(path('M206 112 C188 112 182 132 192 146 C198 154 196 162 206 170 C222 184 250 178 256 160 C262 144 252 136 254 126 C258 108 238 96 226 104 C218 110 214 112 206 112 Z', 'a-ink a-body'));
    b.push(circle(226, 142, 7, 'a-ink'));
    b.push(path('M240 112 L390 64 L394 74 L246 124 Z', 'a-ink a-neck'));
    b.push(path('M390 64 L420 54 L428 66 L394 74 Z', 'a-ink a-head'));
    // arms
    b.push(path('M172 86 Q196 120 228 130', 'a-ink thick'));
    b.push(path('M176 84 Q250 92 340 84', 'a-ink thick'));
    b.push(circle(342, 84, 6, 'a-ink'));
    // labels
    b.push(callout(590, 30, 410, 60, T('neckUp'), 'end'));
    b.push(callout(40, 40, 160, 64, T('shoulders'), 'start'));
    b.push(callout(14, 112, 196, 116, T('forearm'), 'start', 16));
    b.push(callout(330, 200, 236, 166, T('waistOnLeg'), 'start'));
    b.push(callout(430, 120, 344, 88, T('thumbBehind'), 'start'));
    return svg(600, 246, b.join(''), T('postureCap'));
  }

  function fretPressFig() {
    var b = [];
    b.push(rect(30, 120, 540, 20, 'a-ink a-neck'));
    [20, 320, 520].forEach(function (x) { b.push(path('M' + (x - 5) + ' 120 Q' + x + ' 108 ' + (x + 5) + ' 120', 'a-ink a-fretwire')); });
    b.push(line(30, 106, 570, 106, 'a-str'));
    function tip(x, ok, lbl) {
      b.push(path('M' + (x - 14) + ' 40 L' + (x - 14) + ' 84 Q' + x + ' 112 ' + (x + 14) + ' 84 L' + (x + 14) + ' 40', 'a-ink a-skin'));
      b.push(text(x, 30, ok ? '✓' : '✗', ok ? 'a-tgreen big' : 'a-tred big', 'middle'));
      b.push(textLines(x, 158, lbl, ok ? 'a-tb' : 'a-t', 'middle', 18, 15));
    }
    tip(302, true, T('justBehind'));
    tip(140, false, T('middleGap'));
    tip(520, false, T('onTop'));
    return svg(600, 190, b.join(''), T('pressCap'));
  }

  function pickGripFig() {
    var b = [];
    // curled index finger (side)
    b.push(path('M60 150 Q70 70 150 64 Q210 62 222 100 Q228 126 200 132 Q176 136 170 116 Q164 98 140 104 Q112 112 112 150', 'a-ink a-skin'));
    // pick
    b.push(path('M196 112 Q232 120 246 140 Q228 156 206 150 Q194 132 196 112 Z', 'a-red'));
    // thumb on top
    b.push(path('M120 96 Q150 70 200 80 Q226 88 222 108 Q218 122 196 118 Q160 110 130 118', 'a-ink a-skin2'));
    b.push(callout(300, 150, 238, 144, T('tipShows'), 'start'));
    b.push(callout(300, 70, 210, 90, T('thumbFlat'), 'start'));
    b.push(callout(300, 110, 186, 128, T('sideOfIndex'), 'start'));
    return svg(600, 180, b.join(''), T('pickCap'));
  }

  function chordBoxGuide() {
    var chord = FP.chords && FP.chords.D;
    var b = [];
    b.push(embed(FP.chordSVG(chord, { width: 150 }), 225, 10, 150));
    b.push(callout(200, 34, 240, 28, T('xMute'), 'end'));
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

  function palmMuteFig() {
    var b = [];
    b.push(rect(20, 120, 560, 14, 'a-ink a-body'));
    b.push(rect(420, 96, 18, 24, 'a-inkf', 2));
    b.push(line(20, 100, 438, 100, 'a-str'));
    b.push(path('M330 60 Q380 40 440 70 Q460 84 446 96 Q400 106 340 96 Z', 'a-ink a-skin'));
    b.push(rect(280, 80, 60, 30, 'a-band red', 0));
    b.push(rect(400, 80, 56, 30, 'a-band green', 0));
    b.push(text(310, 150, T('tooFar'), 'a-t', 'middle'));
    b.push(text(428, 172, T('atBridge'), 'a-tb', 'middle'));
    b.push(text(118, 92, T('handEdge'), 'a-serif', 'middle'));
    return svg(600, 182, b.join(''), T('palmCap'));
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
    var fb = fretboard({ from: 5, to: 11, width: 560, dots: [{ s: 3, f: 9, cls: 'ghost', label: '9' }], label: T('bendCap'),
      extra: [function (fx, sy) {
        return path('M' + (fx(5) - 30) + ' ' + sy(3) + ' L' + (fx(7) - 18) + ' ' + sy(3) + ' Q' + fx(7) + ' ' + (sy(3) - 30) + ' ' + (fx(7) + 18) + ' ' + sy(3), 'a-red-s') +
          circle(fx(7), sy(3) - 18, 8.5, 'a-dot') + text(fx(7), sy(3) - 14, '7', 'a-tdot', 'middle') +
          arrow(fx(7) + 26, sy(3) + 4, fx(7) + 26, sy(3) - 30, 'a-red-s', 7) +
          text(556, sy(1) - 6, T('matchFirst'), 'a-ts', 'end');
      }] });
    return fb.svg;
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
    b.push(path('M310 86 q 20 -30 40 -10 t 40 -14 t 30 18', 'a-red-s thick'));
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
    power: function () { return fig(fretboard({ from: 1, to: 7, width: 560, dots: [{ s: 6, f: 3, label: 'G', cls: 'red' }, { s: 5, f: 5, label: '3' }, { s: 4, f: 5, label: '4' }, { s: 5, f: 3, label: 'C', cls: 'mustard' }, { s: 4, f: 5, label: '' , cls: 'ghost' }], label: T('powerCap'),
      extra: [function (fx, sy) { return text(fx(3), sy(6) + 34, T('rootNames'), 'a-tred', 'middle'); }], bottom: 44 }).svg, T('powerCap'), true); },
    palmMute: function () { return fig(palmMuteFig(), T('palmCap'), true); },
    blues12: function () { return fig(twelveBarFig(), T('blues12Cap'), true); },
    shuffle: function () { return fig(rhythm({ counts: ['1', '', '2', '', '3', '', '4', ''], strokes: ['L', 's', 'L', 's', 'L', 's', 'L', 's'].map(function (s, i) { return i % 2 ? '' : 'L'; }), cw: 44, label: T('shuffleCap'),
      marks: [T('long'), T('short'), T('long'), T('short'), T('long'), T('short'), T('long'), T('short')] }), T('shuffleCap')); },
    slash: function () { return fig(fretboard({ from: 0, to: 4, width: 520, dots: [{ s: 6, f: 3, label: 'G', cls: 'red' }, { s: 5, f: 2, label: 'B', cls: 'red' }, { s: 5, f: 3, label: 'C', cls: 'red' }], links: [[6, 3, 5, 2], [5, 2, 5, 3]], label: T('slashCap') }).svg, T('slashCap'), true); },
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
      var penta = { 1: [0, 3, 5, 8, 10, 12, 15, 17], 2: [1, 3, 5, 8, 10, 13, 15], 3: [0, 2, 5, 7, 9, 12, 14, 17], 4: [0, 2, 5, 7, 10, 12, 14, 17], 5: [0, 3, 5, 7, 10, 12, 15, 17], 6: [0, 3, 5, 8, 10, 12, 15, 17] };
      Object.keys(penta).forEach(function (s) { penta[s].forEach(function (f) { var nn = noteAt(Number(s), f); dots.push({ s: Number(s), f: f, r: 7, cls: nn === 'A' ? 'red' : 'dot' }); }); });
      return fig(fretboard({ from: 0, to: 17, width: 600, gap: 18, left: 26, dots: dots, label: T('pentaCap'),
        bands: [{ from: 5, to: 8, label: '1', cls: 'b1' }, { from: 8, to: 10, label: '2', cls: 'b2' }, { from: 10, to: 13, label: '3', cls: 'b1' }, { from: 12, to: 15, label: '4', cls: 'b2' }, { from: 15, to: 17, label: '5', cls: 'b1' }], top: 30 }).svg, T('pentaCap'), true);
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
      return fig(fretboard({ from: 0, to: 13, width: 600, left: 26, top: 32, dots: dots, label: T('cagedCap'),
        bands: [{ from: 0, to: 3, label: 'C', cls: 'b1' }, { from: 3, to: 5, label: 'A', cls: 'b2' }, { from: 5, to: 8, label: 'G', cls: 'b1' }, { from: 8, to: 10, label: 'E', cls: 'b2' }, { from: 10, to: 13, label: 'D', cls: 'b1' }] }).svg, T('cagedCap'), true);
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
