/* FretPath app: views, routing and interaction.
 * Depends on core.js, metronome.js, i18n.js, art.js and the data files.
 * Every visible string goes through T() so the page follows the chosen language.
 */
(function (root) {
  var FP = root.FP;
  var doc = root.document;
  var esc = FP.esc;
  var T = FP.t;
  var store = FP.createStore(root.localStorage);
  var metro = new FP.Metronome();
  var tapper = new FP.TapTempo();
  metro.bpm = store.state.settings.bpm || 70;

  function kindLabel(k) { return T('kind.' + k); }
  function statusLabel(v) { return T(v ? 'status.' + v : 'status.none'); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /* ── icons: plain ink strokes ──────────────────────── */
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8v10H15v-7H9v7H3z"/>',
    path: '<path d="M4 4h16M4 9h16M4 14h10M4 19h7"/><circle cx="19" cy="18" r="2"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    book: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z"/>',
    grid: '<path d="M6 3v18M10 3v18M14 3v18M18 3v18M4 3h16M4 8h16M4 13h16"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
    next: '<path d="M5 4l10 8-10 8zM17 4h2v16h-2z"/>',
    ext: '<path d="M14 3h7v7M21 3l-9 9M19 14v6H4V5h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    back: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  FP.icon = icon;

  var NAV = [
    { route: '', key: 'nav.home', icon: 'home' },
    { route: 'path', key: 'nav.path', icon: 'path' },
    { route: 'practice', key: 'nav.practice', icon: 'timer' },
    { route: 'songs', key: 'nav.songs', icon: 'music' },
    { route: 'goals', key: 'nav.goals', icon: 'target' },
    { route: 'chords', key: 'nav.chords', icon: 'grid' },
    { route: 'method', key: 'nav.method', icon: 'book' },
    { route: 'settings', key: 'nav.settings', icon: 'gear' }
  ];

  /* ── small render helpers ──────────────────────────── */
  function lessonById(id) { return FP.lessons.find(function (l) { return l.id === id; }); }
  function levelById(id) { return FP.levels.find(function (l) { return l.id === id; }); }
  function num(id) { return FP.lessonNumber(FP.lessons, id); }
  function prog() { return FP.progress(store.state, FP.lessons, FP.levels); }

  /* a strip that fills in like a fret ruler */
  function bar(pct, color) {
    return '<div class="bar" role="img" aria-label="' + esc(T('pct.complete', { n: pct })) + '"><span style="width:' + pct + '%;' + (color ? 'background:' + color : '') + '"></span></div>';
  }

  /* progress drawn as a guitar neck: one fret per lesson */
  function neckProgress(p) {
    var st = store.state;
    var n = FP.lessons.length;
    var W = 1000, H = 92, left = 34, right = 54, top = 18, h = 50;
    var cw = (W - left - right) / n;
    var out = ['<svg class="neck" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T('home.lessonsOf', { done: p.done, total: p.total })) + '">'];
    out.push('<rect x="' + left + '" y="' + top + '" width="' + (W - left - right) + '" height="' + h + '" class="neck-wood"/>');
    FP.lessons.forEach(function (l, i) {
      var x = left + i * cw;
      var done = !!st.lessonsDone[l.id];
      var cur = p.current && p.current.id === l.id;
      if (done) out.push('<rect x="' + (x + 1.5).toFixed(1) + '" y="' + (top + 1.5) + '" width="' + (cw - 3).toFixed(1) + '" height="' + (h - 3) + '" class="neck-done" style="fill:' + levelById(l.level).color + '"/>');
      if (cur) out.push('<rect x="' + (x + 2).toFixed(1) + '" y="' + (top + 2) + '" width="' + (cw - 4).toFixed(1) + '" height="' + (h - 4) + '" class="neck-cur"/>');
      out.push('<line x1="' + (x + cw).toFixed(1) + '" y1="' + top + '" x2="' + (x + cw).toFixed(1) + '" y2="' + (top + h) + '" class="neck-fret"/>');
      if (i > 0 && FP.lessons[i - 1].level !== l.level) {
        out.push('<text x="' + (x + 3).toFixed(1) + '" y="' + (top + h + 16) + '" class="neck-lv">' + esc(T('level.short', { n: l.level })) + '</text>');
      }
    });
    out.push('<text x="' + (left + 3) + '" y="' + (top + h + 16) + '" class="neck-lv">' + esc(T('level.short', { n: 0 })) + '</text>');
    for (var s = 0; s < 6; s++) {
      var y = top + 5 + s * ((h - 10) / 5);
      out.push('<line x1="0" y1="' + y.toFixed(1) + '" x2="' + (W - right + 30) + '" y2="' + y.toFixed(1) + '" class="neck-str" style="stroke-width:' + (0.7 + (s * 0.28)).toFixed(2) + '"/>');
    }
    out.push('<rect x="' + (left - 6) + '" y="' + (top - 2) + '" width="6" height="' + (h + 4) + '" class="neck-nut"/>');
    out.push('<path d="M' + (W - right) + ' ' + (top - 4) + ' L' + (W - 6) + ' ' + (top - 14) + ' L' + (W - 6) + ' ' + (top + h + 14) + ' L' + (W - right) + ' ' + (top + h + 4) + ' Z" class="neck-head"/>');
    out.push('</svg>');
    return out.join('');
  }

  function difficulty(score) {
    var n = Math.max(1, Math.ceil(score / 20));
    var out = '';
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return '<span class="diff" title="' + esc(T('diff.title', { n: score })) + '">' + out + '</span>';
  }

  function chordCard(key) {
    var c = FP.chords[key];
    if (!c) return '';
    return '<figure class="chord-card">' + FP.chordSVG(c) + '<figcaption>' + esc(c.name) + '</figcaption></figure>';
  }

  function scaleCard(key) {
    var s = FP.scales[key];
    if (!s) return '';
    return '<figure class="scale-card">' + FP.scaleSVG(s) + '<figcaption>' + esc(s.name) + ' <span class="muted">· ' + esc(T('scale.roots')) + '</span></figcaption></figure>';
  }

  function levelTag(levelId) {
    var lv = levelById(levelId);
    return '<span class="lvtag" style="--c:' + lv.color + '">' + esc(T('level.short', { n: lv.id })) + ' · ' + esc(lv.name) + '</span>';
  }

  function head(title, lead, extra) {
    return '<header class="page-head"><h1>' + esc(title) + '</h1>' + (lead ? '<p class="lead">' + esc(lead) + '</p>' : '') + (extra || '') + '</header>';
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60);
  }

  function toast(msg) {
    var el = doc.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function songLine(s, withLink) {
    return '<li><span class="rank">' + s.rank + '</span><span class="sl-t"><b>' + esc(s.title) + '</b> <span class="muted">' + esc(s.artist) + '</span></span><span class="leader"></span>' +
      (withLink ? '<a class="icon-link" target="_blank" rel="noopener" href="' + FP.searchLink(s) + '" title="' + esc(T('lesson.find')) + '">' + icon('ext') + '</a>' : difficulty(s.score)) + '</li>';
  }

  /* ── views ─────────────────────────────────────────── */
  function viewHome() {
    var p = prog();
    var st = store.state;
    var streak = FP.streak(st.practice);
    var week = FP.weekMinutes(st.practice);
    var weekTotal = week.reduce(function (a, d) { return a + d.minutes; }, 0);
    var cur = p.current;
    var lv = levelById(p.currentLevel);
    var lvProg = p.byLevel[p.currentLevel];
    var learned = Object.keys(st.songs).filter(function (k) { return st.songs[k] === 'learned'; }).length;
    var readySongs = FP.songs.filter(function (s) { return FP.songReady(s, st) && st.songs[s.id] !== 'learned'; }).slice(0, 5);
    var nextSongs = readySongs.length ? readySongs : FP.songs.filter(function (s) { return s.level <= Math.max(1, p.currentLevel); }).slice(0, 5);

    var art = '<div class="hero-art" role="img" aria-label="' + esc(T('home.artAlt')) + '"></div>';
    var hero = cur
      ? '<section class="hero" style="--c:' + lv.color + '">' +
          '<div class="hero-body">' +
            '<p class="hero-next"><span class="hero-n">' + pad2(num(cur.id)) + '</span><span class="hero-next-t"><b>' + esc(T('home.next')) + '</b><small>' + esc(T('home.lessonOf', { n: num(cur.id), total: FP.lessons.length })) + '</small></span></p>' +
            '<p class="kicker">' + levelTag(lv.id) + '</p>' +
            '<h1>' + esc(cur.title) + '</h1>' +
            '<p class="lead">' + esc(cur.summary) + '</p>' +
            '<p class="goalbox"><span class="tag">' + esc(T('home.goal')) + '</span><span>' + esc(cur.goal) + '</span></p>' +
            '<div class="row gap wrap">' +
              '<a class="btn primary" href="#/lesson/' + cur.id + '">' + esc(T('home.open')) + ' ' + icon('arrow') + '</a>' +
              '<a class="btn" href="#/practice">' + esc(T('home.practise')) + '</a>' +
            '</div>' +
          '</div>' + art +
        '</section>'
      : '<section class="hero"><div class="hero-body"><p class="hero-next"><span class="hero-n">' + icon('check') + '</span></p><p class="kicker">' + esc(T('home.done.eyebrow')) + '</p><h1>' + esc(T('home.done.title')) + '</h1><p class="lead">' + esc(T('home.done.lead')) + '</p></div>' + art + '</section>';

    var neck = '<section class="neck-wrap"><div class="neck-head-row"><h2 class="label">' + esc(T('home.neck')) + '</h2><span class="mono">' + esc(T('home.lessonsOf', { done: p.done, total: p.total })) + '</span></div>' + neckProgress(p) + '</section>';

    var stats =
      '<section class="ledger">' +
        '<div><b>' + streak + '</b><span>' + icon('flame') + esc(T('home.streak')) + '</span></div>' +
        '<div><b>' + weekTotal + '</b><span>' + esc(T('home.week')) + '</span></div>' +
        '<div><b>' + learned + '</b><span>' + esc(T('home.songs')) + '</span></div>' +
        '<div><b>' + p.done + '</b><span>' + esc(T('home.lessons')) + '</span></div>' +
      '</section>';

    var milestone =
      '<section class="panel" style="--c:' + lv.color + '">' +
        '<div class="panel-head"><h2>' + esc(T('home.milestone')) + '</h2>' + levelTag(lv.id) + '</div>' +
        '<p class="serif-big">' + esc(lv.milestone) + '</p>' + bar(lvProg.pct, lv.color) +
        '<p class="muted small">' + esc(T('home.inLevel', { done: lvProg.done, total: lvProg.total, name: lv.name })) + '</p>' +
      '</section>';

    var weekChart = '<section class="panel"><div class="panel-head"><h2>' + esc(T('home.thisWeek')) + '</h2><a href="#/practice" class="link">' + esc(T('home.log')) + '</a></div>' + weekBars(week) + '</section>';

    var songs =
      '<section class="panel"><div class="panel-head"><h2>' + esc(T(readySongs.length ? 'home.ready' : 'home.coming')) + '</h2><a href="#/songs" class="link">' + esc(T('home.ladder')) + '</a></div>' +
      '<ul class="setlist">' + nextSongs.map(function (s) { return songLine(s, false); }).join('') + '</ul></section>';

    return hero + neck + stats + '<div class="grid-2">' + milestone + weekChart + '</div>' + songs;
  }

  function weekBars(week) {
    var max = Math.max(30, Math.max.apply(null, week.map(function (d) { return d.minutes; })));
    var days = T('days').split(',');
    return '<div class="week">' + week.map(function (d) {
      var parts = d.date.split('-').map(Number);
      var dow = new Date(parts[0], parts[1] - 1, parts[2]).getDay();
      var h = Math.round((d.minutes / max) * 100);
      return '<div class="wk"><div class="wk-bar"><span style="height:' + h + '%"></span></div><small>' + days[dow] + '</small><small class="muted">' + (d.minutes || '·') + '</small></div>';
    }).join('') + '</div>';
  }

  function viewPath() {
    var st = store.state;
    var p = prog();
    var html = head(T('path.title'), T('path.lead'));
    FP.levels.forEach(function (lv) {
      var lp = p.byLevel[lv.id];
      var lessons = FP.lessons.filter(function (l) { return l.level === lv.id; });
      html += '<section class="level" data-lv="' + lv.id + '" style="--c:' + lv.color + '">' +
        '<div class="level-head">' +
          '<span class="level-num">' + lv.id + '</span>' +
          '<div class="level-title"><p class="kicker mono">' + esc(T('level.n', { n: lv.id })) + ' · ' + esc(lv.span) + '</p><h2>' + esc(lv.name) + '</h2><p class="muted">' + esc(lv.tagline) + '</p></div>' +
          '<div class="level-meter"><span class="mono">' + lp.done + '/' + lp.total + '</span>' + bar(lp.pct, lv.color) + '</div>' +
        '</div>' +
        '<ol class="toc">' + lessons.map(function (l) {
          var done = !!st.lessonsDone[l.id];
          var isCur = p.current && p.current.id === l.id;
          return '<li class="' + (done ? 'done' : '') + (isCur ? ' current' : '') + '">' +
            '<a href="#/lesson/' + l.id + '">' +
              '<span class="toc-num">' + (done ? icon('check') : pad2(num(l.id))) + '</span>' +
              '<span class="toc-body"><b>' + esc(l.title) + '</b><span class="muted">' + esc(l.summary) + '</span></span>' +
              '<span class="leader"></span>' +
              '<span class="toc-min">' + esc(T('minPerDay', { n: l.minutes })) + '</span>' +
            '</a></li>';
        }).join('') + '</ol>' +
        '<p class="milestone-box"><span class="tag">' + esc(T('path.milestone')) + '</span><span>' + esc(lv.milestone) + '</span></p>' +
      '</section>';
    });
    return html;
  }

  /* place the lesson's illustrations between the paragraphs of its text */
  function bodyWithArt(l) {
    var body = FP.md(l.body);
    var names = (FP.lessonArt && FP.lessonArt[l.id]) || [];
    if (!names.length) return body;
    var blocks = body.split(/(?<=<\/p>|<\/ul>)/);
    var figs = names.map(function (n) { return FP.art(n); });
    var out = [];
    var slots = figs.map(function (_, k) { return Math.max(1, Math.round(((k + 1) * blocks.length) / (figs.length + 1))); });
    blocks.forEach(function (b, i) {
      out.push(b);
      slots.forEach(function (s, k) { if (s === i + 1) out.push(figs[k]); });
    });
    slots.forEach(function (s, k) { if (s > blocks.length) out.push(figs[k]); });
    return out.join('');
  }

  function viewLesson(id) {
    var l = lessonById(id);
    if (!l) return '<section class="panel"><h1>' + esc(T('lesson.notFound')) + '</h1><a href="#/path" class="btn">' + esc(T('lesson.backBtn')) + '</a></section>';
    var lv = levelById(l.level);
    var idx = FP.lessons.indexOf(l);
    var prev = FP.lessons[idx - 1];
    var next = FP.lessons[idx + 1];
    var done = store.isLessonDone(l.id);
    var checksDone = l.checks.filter(function (_, i) { return store.isChecked(l.id, i); }).length;
    var songs = FP.songs.filter(function (s) { return s.unlock === l.id; });
    var total = l.practice.reduce(function (a, b) { return a + b.min; }, 0);

    return '<a href="#/path" class="crumb">' + icon('back') + ' ' + esc(T('lesson.back')) + '</a>' +
      '<article class="lesson" data-lv="' + lv.id + '" style="--c:' + lv.color + '">' +
        '<header class="lesson-head">' +
          '<span class="lesson-num">' + pad2(num(l.id)) + '</span>' +
          '<div>' +
            '<p class="kicker">' + levelTag(lv.id) + '</p>' +
            '<h1>' + esc(l.title) + '</h1>' +
            '<p class="lead">' + esc(l.summary) + '</p>' +
            '<p class="goalbox"><span class="tag">' + esc(T('lesson.goal')) + '</span><span>' + esc(l.goal) + '</span></p>' +
          '</div>' +
        '</header>' +
        '<div class="lesson-grid">' +
          '<div class="lesson-main">' +
            '<section class="prose">' + bodyWithArt(l) + '</section>' +
            (l.chords.length ? '<section class="panel"><h2>' + esc(T('lesson.chords')) + '</h2><div class="chord-row">' + l.chords.map(chordCard).join('') + '</div></section>' : '') +
            (l.scales.length ? '<section class="panel"><h2>' + esc(T('lesson.scales')) + '</h2><div class="scale-list">' + l.scales.map(scaleCard).join('') + '</div></section>' : '') +
            '<section class="panel"><h2>' + esc(T('lesson.do')) + '</h2><ol class="steps">' + l.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>' +
          '</div>' +
          '<aside class="lesson-side">' +
            '<section class="panel"><div class="panel-head"><h2>' + esc(T('lesson.checks')) + '</h2><span class="mono small">' + checksDone + '/' + l.checks.length + '</span></div>' +
              '<ul class="checklist">' + l.checks.map(function (c, i) {
                var on = store.isChecked(l.id, i);
                return '<li><label class="check' + (on ? ' on' : '') + '"><input type="checkbox" data-action="check" data-lesson="' + l.id + '" data-idx="' + i + '"' + (on ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span>' + esc(c) + '</span></label></li>';
              }).join('') + '</ul>' +
              '<button class="btn ' + (done ? 'done' : 'primary') + ' block" data-action="lesson-done" data-lesson="' + l.id + '">' + esc(T(done ? 'lesson.completed' : 'lesson.complete')) + '</button>' +
              (!done && checksDone < l.checks.length ? '<p class="muted small center">' + esc(T('lesson.tip')) + '</p>' : '') +
            '</section>' +
            '<section class="panel"><div class="panel-head"><h2>' + esc(T('lesson.routine')) + '</h2><span class="mono small">' + total + ' ' + esc(T('min')) + '</span></div>' +
              '<ul class="routine-list">' + l.practice.map(function (b) {
                return '<li><span class="kind k-' + b.kind + '">' + esc(kindLabel(b.kind)) + '</span><span>' + esc(b.label) + '</span><b>' + b.min + '\'</b></li>';
              }).join('') + '</ul>' +
              '<button class="btn block" data-action="start-routine" data-lesson="' + l.id + '">' + icon('play') + ' ' + esc(T('lesson.practise')) + '</button>' +
            '</section>' +
            (songs.length ? '<section class="panel"><h2>' + esc(T('lesson.unlocks')) + '</h2><ul class="setlist">' + songs.map(function (s) { return songLine(s, true); }).join('') + '</ul></section>' : '') +
          '</aside>' +
        '</div>' +
        '<nav class="pager">' +
          (prev ? '<a class="btn" href="#/lesson/' + prev.id + '">' + icon('back') + ' <span>' + esc(prev.title) + '</span></a>' : '<span></span>') +
          (next ? '<a class="btn" href="#/lesson/' + next.id + '"><span>' + esc(next.title) + '</span> ' + icon('arrow') + '</a>' : '') +
        '</nav>' +
      '</article>';
  }

  var songFilter = { level: 'all', status: 'all', q: '' };
  function viewSongs() {
    var st = store.state;
    var counts = { learned: 0, learning: 0 };
    Object.keys(st.songs).forEach(function (k) { counts[st.songs[k]] = (counts[st.songs[k]] || 0) + 1; });
    var top = head(T('songs.title'), T('songs.lead', { n: FP.songs.length }),
      '<div class="chips"><span class="chip">' + esc(T('songs.learned', { n: counts.learned })) + '</span><span class="chip">' + esc(T('songs.learning', { n: counts.learning })) + '</span></div>');
    var statusOpts = { all: 'songs.any', ready: 'songs.readyForMe', learning: 'status.learning', learned: 'status.learned', todo: 'status.none' };
    var filters = '<div class="filters">' +
      '<input type="search" placeholder="' + esc(T('songs.search')) + '" value="' + esc(songFilter.q) + '" data-action="song-q" aria-label="' + esc(T('songs.searchLabel')) + '">' +
      '<select data-action="song-level" aria-label="' + esc(T('songs.byLevel')) + '"><option value="all">' + esc(T('songs.allLevels')) + '</option>' + FP.levels.filter(function (l) { return l.id > 0; }).map(function (l) {
        return '<option value="' + l.id + '"' + (String(songFilter.level) === String(l.id) ? ' selected' : '') + '>' + esc(T('level.short', { n: l.id })) + ' · ' + esc(l.name) + '</option>';
      }).join('') + '</select>' +
      '<select data-action="song-status" aria-label="' + esc(T('songs.byStatus')) + '">' + Object.keys(statusOpts).map(function (v) {
        return '<option value="' + v + '"' + (songFilter.status === v ? ' selected' : '') + '>' + esc(T(statusOpts[v])) + '</option>';
      }).join('') + '</select></div>';
    return top + filters + '<div id="song-list">' + songListHTML() + '</div>';
  }

  function songListHTML() {
    var st = store.state;
    var q = songFilter.q.trim().toLowerCase();
    var list = FP.songs.filter(function (s) {
      if (songFilter.level !== 'all' && String(s.level) !== String(songFilter.level)) return false;
      var status = st.songs[s.id] || '';
      if (songFilter.status === 'ready' && !(FP.songReady(s, st) && status !== 'learned')) return false;
      if (songFilter.status === 'learning' && status !== 'learning') return false;
      if (songFilter.status === 'learned' && status !== 'learned') return false;
      if (songFilter.status === 'todo' && status) return false;
      if (q && (s.title + ' ' + s.artist + ' ' + s.skills.join(' ')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (!list.length) return '<p class="muted center pad">' + esc(T('songs.none')) + '</p>';
    var html = '';
    var lastLevel = null;
    list.forEach(function (s) {
      if (s.level !== lastLevel) {
        var lv = levelById(s.level);
        html += '<h3 class="ladder-level" style="--c:' + lv.color + '"><span>' + esc(T('level.n', { n: lv.id })) + '</span> ' + esc(lv.name) + '</h3>';
        lastLevel = s.level;
      }
      var status = st.songs[s.id] || '';
      var ready = FP.songReady(s, st);
      var unlock = lessonById(s.unlock);
      html += '<div class="song' + (status === 'learned' ? ' learned' : '') + '">' +
        '<div class="song-rank">' + s.rank + '</div>' +
        '<div class="song-main">' +
          '<div class="song-title"><b>' + esc(s.title) + '</b><span>' + esc(s.artist) + '</span></div>' +
          '<p class="song-why">' + esc(s.why) + '</p>' +
          '<div class="chips">' + s.skills.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div>' +
          '<p class="small muted">' + (ready ? '<span class="ok">' + esc(T('songs.ready')) + '</span> · ' : '') + esc(T('songs.needs', { n: num(s.unlock) })) + ' <a href="#/lesson/' + s.unlock + '">' + esc(unlock.title) + '</a></p>' +
        '</div>' +
        '<div class="song-side">' + difficulty(s.score) +
          '<div class="seg" role="group" aria-label="' + esc(T('songs.statusFor', { title: s.title })) + '">' + ['', 'learning', 'learned'].map(function (v) {
            return '<button class="' + (status === v ? 'on' : '') + '" data-action="song-status-set" data-song="' + s.id + '" data-status="' + v + '">' + esc(statusLabel(v)) + '</button>';
          }).join('') + '</div>' +
          '<a class="btn small" target="_blank" rel="noopener" href="' + FP.searchLink(s) + '">' + icon('ext') + ' ' + esc(T('songs.find')) + '</a>' +
        '</div>' +
      '</div>';
    });
    return html;
  }

  /* practice state lives outside the view so timers survive re-renders */
  var routine = { lessonId: null, idx: 0, left: 0, running: false, elapsed: 0, timer: null };
  var omc = { pair: null, left: 0, running: false, timer: null, awaiting: false };

  function currentLessonForPractice() {
    return lessonById(routine.lessonId) || prog().current || FP.lessons[FP.lessons.length - 1];
  }

  function omcPairs() {
    var pairs = [];
    FP.lessons.forEach(function (l) {
      l.practice.forEach(function (b) {
        if (b.kind === 'omc' && b.pair) {
          var key = b.pair.join('|');
          if (pairs.indexOf(key) === -1) pairs.push(key);
        }
      });
    });
    return pairs;
  }

  function viewPractice() {
    var st = store.state;
    var l = currentLessonForPractice();
    if (!omc.pair) {
      var b = l.practice.find(function (x) { return x.kind === 'omc' && x.pair; });
      omc.pair = b ? b.pair.join('|') : omcPairs()[0];
    }
    var total = l.practice.reduce(function (a, b) { return a + b.min; }, 0);
    var routineCard =
      '<section class="panel routine" id="routine">' +
        '<div class="panel-head"><h2>' + esc(T('pr.routine')) + '</h2><span class="mono small">' + esc(T('pr.routineMeta', { min: total, n: num(l.id) })) + '</span></div>' +
        '<p class="muted">' + esc(l.title) + '</p>' +
        '<ol class="blocks">' + l.practice.map(function (b, i) {
          var cls = routine.lessonId === l.id && (routine.running || routine.elapsed) ? (i < routine.idx ? 'done' : i === routine.idx ? 'active' : '') : '';
          return '<li class="' + cls + '"><span class="kind k-' + b.kind + '">' + esc(kindLabel(b.kind)) + '</span><span>' + esc(b.label) + '</span><b>' + b.min + '\'</b></li>';
        }).join('') + '</ol>' +
        '<div class="routine-ctrl">' +
          '<div class="big-time" id="routine-time">' + fmtTime(routine.lessonId === l.id && routine.left ? routine.left : l.practice[0].min * 60) + '</div>' +
          '<div class="row gap wrap">' +
            '<button class="btn primary" data-action="routine-toggle" data-lesson="' + l.id + '">' + (routine.running ? icon('pause') + ' ' + esc(T('pr.pause')) : icon('play') + ' ' + esc(T(routine.elapsed ? 'pr.resume' : 'pr.start'))) + '</button>' +
            '<button class="btn" data-action="routine-next">' + icon('next') + ' ' + esc(T('pr.next')) + '</button>' +
            (routine.elapsed ? '<button class="btn ghost" data-action="routine-finish">' + esc(T('pr.finish')) + '</button>' : '') +
          '</div>' +
        '</div>' +
      '</section>';

    var pairs = omcPairs();
    var hist = FP.omcHistory(st.omc, omc.pair);
    var best = hist.reduce(function (a, o) { return Math.max(a, o.count); }, 0);
    var omcCard =
      '<section class="panel" id="omc">' +
        '<div class="panel-head"><h2>' + esc(T('pr.omc')) + '</h2><span class="mono small">' + esc(T('pr.best', { n: best })) + '</span></div>' +
        '<p class="muted small">' + esc(T('pr.omcHelp')) + '</p>' +
        '<div class="row gap wrap">' +
          '<select data-action="omc-pair" aria-label="' + esc(T('pr.pair')) + '">' + pairs.map(function (k) {
            var parts = k.split('|');
            return '<option value="' + k + '"' + (k === omc.pair ? ' selected' : '') + '>' + esc(FP.chords[parts[0]].name) + ' ↔ ' + esc(FP.chords[parts[1]].name) + '</option>';
          }).join('') + '</select>' +
          '<button class="btn primary" data-action="omc-start">' + (omc.running ? esc(T('pr.stop')) : icon('play') + ' ' + esc(T('pr.start60'))) + '</button>' +
        '</div>' +
        '<div class="omc-chords">' + omc.pair.split('|').map(chordCard).join('<span class="swap">⇄</span>') + '</div>' +
        '<div class="big-time" id="omc-time">' + fmtTime(omc.running ? omc.left : 60) + '</div>' +
        '<form class="row gap" data-action="omc-save"><input type="number" min="0" max="300" name="count" placeholder="' + esc(T('pr.howMany')) + '" required aria-label="' + esc(T('pr.changes')) + '"' + (omc.awaiting ? ' autofocus' : '') + '><button class="btn">' + esc(T('pr.save')) + '</button></form>' +
        lineChart(hist) +
      '</section>';

    var metroCard =
      '<section class="panel metro" id="metro">' +
        '<div class="panel-head"><h2>' + esc(T('pr.metro')) + '</h2>' + (l.bpm ? '<span class="mono small">' + esc(T('pr.target', { n: l.bpm })) + '</span>' : '') + '</div>' +
        '<div class="beats" id="beats">' + [0, 1, 2, 3].map(function (i) { return '<i data-b="' + i + '"></i>'; }).join('') + '</div>' +
        '<div class="bpm"><button class="sq" data-action="bpm" data-d="-5" aria-label="' + esc(T('pr.slower', { n: 5 })) + '">−5</button><button class="sq" data-action="bpm" data-d="-1" aria-label="' + esc(T('pr.slower', { n: 1 })) + '">−1</button><div><b id="bpm-val">' + metro.bpm + '</b><small>bpm</small></div><button class="sq" data-action="bpm" data-d="1" aria-label="' + esc(T('pr.faster', { n: 1 })) + '">+1</button><button class="sq" data-action="bpm" data-d="5" aria-label="' + esc(T('pr.faster', { n: 5 })) + '">+5</button></div>' +
        '<input type="range" min="30" max="240" value="' + metro.bpm + '" data-action="bpm-range" aria-label="' + esc(T('pr.tempo')) + '">' +
        '<div class="row gap center-row"><button class="btn primary" data-action="metro-toggle">' + (metro.running ? icon('pause') + ' ' + esc(T('pr.stop')) : icon('play') + ' ' + esc(T('pr.start'))) + '</button><button class="btn" data-action="tap">' + esc(T('pr.tap')) + '</button></div>' +
      '</section>';

    var week = FP.weekMinutes(st.practice);
    var logCard =
      '<section class="panel">' +
        '<div class="panel-head"><h2>' + esc(T('pr.log')) + '</h2><span class="streak">' + icon('flame') + ' ' + esc(T('pr.streak', { n: FP.streak(st.practice) })) + '</span></div>' +
        weekBars(week) +
        '<form class="row gap wrap" data-action="log-save"><input type="number" name="minutes" min="1" max="600" placeholder="' + esc(T('pr.minutes')) + '" required aria-label="' + esc(T('pr.minutesLabel')) + '"><input type="text" name="note" placeholder="' + esc(T('pr.note')) + '" aria-label="' + esc(T('pr.noteLabel')) + '"><button class="btn">' + esc(T('pr.logBtn')) + '</button></form>' +
        '<ul class="log-list">' + st.practice.slice(-5).reverse().map(function (pr) {
          return '<li><span class="mono muted">' + pr.date + '</span><b>' + pr.minutes + ' ' + esc(T('min')) + '</b><span>' + esc(pr.note) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';

    var tmpl = '<section class="panel"><h2>' + esc(T('pr.session')) + '</h2><p class="muted small">' + esc(T('pr.sessionHelp')) + '</p><ul class="routine-list">' + FP.sessionTemplate.map(function (t) {
      return '<li><span class="kind">' + esc(t.label) + '</span><span>' + esc(t.note) + '</span><b>' + t.min + '\'</b></li>';
    }).join('') + '</ul></section>';

    return head(T('pr.title'), T('pr.lead')) +
      '<div class="grid-2">' + routineCard + omcCard + metroCard + logCard + '</div>' + tmpl;
  }

  function lineChart(hist) {
    if (hist.length < 2) return '<p class="muted small">' + esc(T(hist.length ? 'pr.chart1' : 'pr.chart0')) + '</p>';
    var pts = hist.slice(-20);
    var w = 300, h = 90, pad = 8;
    var max = Math.max.apply(null, pts.map(function (p) { return p.count; }).concat([10]));
    var step = (w - pad * 2) / (pts.length - 1);
    var coords = pts.map(function (p, i) { return [pad + i * step, h - pad - (p.count / max) * (h - pad * 2)]; });
    var d = coords.map(function (c, i) { return (i ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }).join(' ');
    return '<svg class="line-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(T('pr.chartLabel')) + '"><line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" class="axis"/><path d="' + d + '" class="line"/>' +
      coords.map(function (c) { return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="3.5"/>'; }).join('') + '</svg>' +
      '<p class="muted small">' + esc(T('pr.chartMeta', { n: pts.length, last: pts[pts.length - 1].count })) + '</p>';
  }

  function viewGoals() {
    var st = store.state;
    var p = prog();
    var lv = FP.levels.map(function (l) {
      var lp = p.byLevel[l.id];
      return '<li class="' + (lp.pct === 100 ? 'done' : '') + '" style="--c:' + l.color + '"><span class="ms-num">' + (lp.pct === 100 ? icon('check') : l.id) + '</span><div><b>' + esc(l.name) + '</b> <small class="mono muted">' + esc(l.span) + '</small><p>' + esc(l.milestone) + '</p>' + bar(lp.pct, l.color) + '</div></li>';
    }).join('');
    var goals = st.goals.map(function (g) {
      return '<li class="' + (g.done ? 'done' : '') + '"><label class="check' + (g.done ? ' on' : '') + '"><input type="checkbox" data-action="goal-toggle" data-id="' + g.id + '"' + (g.done ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span>' + esc(g.text) + (g.due ? ' <small class="mono muted">· ' + esc(T('goals.by', { d: g.due })) + '</small>' : '') + '</span></label><button class="icon-btn" data-action="goal-remove" data-id="' + g.id + '" aria-label="' + esc(T('goals.remove')) + '">' + icon('x') + '</button></li>';
    }).join('');
    var ideas = T('goals.ideas').split('|');
    return head(T('goals.title'), T('goals.lead')) +
      '<div class="grid-2">' +
        '<section class="panel"><h2>' + esc(T('goals.milestones')) + '</h2><ol class="milestones">' + lv + '</ol></section>' +
        '<section class="panel"><h2>' + esc(T('goals.mine')) + '</h2>' +
          '<form class="row gap wrap" data-action="goal-add"><input type="text" name="text" placeholder="' + esc(T('goals.placeholder')) + '" required maxlength="200" aria-label="' + esc(T('goals.new')) + '"><input type="date" name="due" aria-label="' + esc(T('goals.date')) + '"><button class="btn primary">' + icon('plus') + ' ' + esc(T('goals.add')) + '</button></form>' +
          (goals ? '<ul class="checklist goals">' + goals + '</ul>' : '<p class="muted small">' + esc(T('goals.none')) + '</p><div class="chips">' + ideas.map(function (i) { return '<button class="chip btn-chip" data-action="goal-idea" data-text="' + esc(i) + '">' + esc(i) + '</button>'; }).join('') + '</div>') +
        '</section>' +
      '</div>';
  }

  function viewChords() {
    var groups = {};
    var order = [];
    Object.keys(FP.chords).forEach(function (k) {
      var g = FP.chords[k].group;
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(k);
    });
    var html = head(T('chords.title'), T('chords.lead'));
    order.forEach(function (g) {
      html += '<section class="panel"><h2>' + esc(g) + '</h2><div class="chord-row">' + groups[g].map(chordCard).join('') + '</div></section>';
    });
    html += '<section class="panel"><h2>' + esc(T('chords.scales')) + '</h2><div class="scale-list">' + Object.keys(FP.scales).map(scaleCard).join('') + '</div></section>';
    return html;
  }

  function viewMethod() {
    return head(T('method.title'), T('method.lead')) +
      '<div class="method-grid">' + FP.method.map(function (m, i) {
        return '<article class="panel method"><span class="method-num">' + (i + 1) + '</span><h2>' + esc(m.title) + '</h2><p>' + esc(m.text) + '</p><p class="do">' + icon('arrow') + '<span>' + esc(m.action) + '</span></p><a class="source" target="_blank" rel="noopener" href="' + esc(m.source.url) + '">' + icon('ext') + ' ' + esc(m.source.label) + '</a></article>';
      }).join('') + '</div>';
  }

  function langSwitch(cls) {
    var cur = FP.i18n.lang;
    return '<div class="lang ' + (cls || '') + '" role="group" aria-label="' + esc(T('lang.label')) + '">' + ['en', 'pt'].map(function (l) {
      return '<button data-action="lang" data-lang="' + l + '" class="' + (cur === l ? 'on' : '') + '" aria-pressed="' + (cur === l) + '" lang="' + (l === 'pt' ? 'pt-BR' : 'en') + '">' + esc(T('lang.' + l)) + '</button>';
    }).join('') + '</div>';
  }

  function themeSwitch() {
    var cur = FP.theme ? FP.theme.choice : 'auto';
    return '<div class="lang big" role="group" aria-label="' + esc(T('theme.label')) + '">' + ['auto', 'light', 'dark'].map(function (k) {
      return '<button data-action="theme" data-theme-choice="' + k + '" class="' + (cur === k ? 'on' : '') + '" aria-pressed="' + (cur === k) + '">' + esc(T('theme.' + k)) + '</button>';
    }).join('') + '</div>';
  }
  function themeButton() {
    var b = doc.getElementById('theme-btn');
    if (!b || !FP.theme) return;
    var dark = FP.theme.current === 'dark';
    b.innerHTML = icon(dark ? 'sun' : 'moon');
    b.setAttribute('aria-label', T(dark ? 'theme.toLight' : 'theme.toDark'));
    b.setAttribute('title', T(dark ? 'theme.toLight' : 'theme.toDark'));
  }

  function viewSettings() {
    return head(T('set.title'), T('set.lead')) +
      '<div class="grid-2">' +
        '<section class="panel"><h2>' + esc(T('set.lang')) + '</h2><p class="muted small">' + esc(T('set.langHelp')) + '</p>' + langSwitch('big') + '</section>' +
        '<section class="panel"><h2>' + esc(T('set.theme')) + '</h2><p class="muted small">' + esc(T('set.themeHelp')) + '</p>' + themeSwitch() + '</section>' +
        '<section class="panel"><h2>' + esc(T('set.backup')) + '</h2><p class="muted small">' + esc(T('set.backupHelp')) + '</p>' +
          '<div class="row gap wrap"><button class="btn primary" data-action="export">' + esc(T('set.export')) + '</button><label class="btn">' + esc(T('set.import')) + '<input type="file" accept="application/json,.json" data-action="import" hidden></label></div></section>' +
        '<section class="panel"><h2>' + esc(T('set.over')) + '</h2><p class="muted small">' + esc(T('set.overHelp')) + '</p><button class="btn danger" data-action="reset">' + esc(T('set.reset')) + '</button></section>' +
      '</div>';
  }

  /* ── routing ───────────────────────────────────────── */
  function route() {
    var hash = (root.location.hash || '#/').replace(/^#\/?/, '');
    var parts = hash.split('/');
    var name = parts[0] || '';
    var html;
    switch (name) {
      case '': html = viewHome(); break;
      case 'path': html = viewPath(); break;
      case 'lesson': html = viewLesson(parts[1]); break;
      case 'songs': html = viewSongs(); break;
      case 'practice': html = viewPractice(); break;
      case 'goals': html = viewGoals(); break;
      case 'chords': html = viewChords(); break;
      case 'method': html = viewMethod(); break;
      case 'settings': html = viewSettings(); break;
      default: html = viewHome(); name = '';
    }
    var view = doc.getElementById('view');
    if (view.getAttribute('data-route') === 'practice' && name !== 'practice') stopSounds();
    view.innerHTML = html;
    view.setAttribute('data-route', name);
    doc.querySelectorAll('[data-nav]').forEach(function (a) {
      var active = a.getAttribute('data-nav') === (name === 'lesson' ? 'path' : name);
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    updateMini();
  }

  function rerender(keepScroll) {
    var y = root.scrollY;
    route();
    if (keepScroll) root.scrollTo(0, y);
  }

  /* Everything that can make a sound lives on the Practice screen. Leaving that
   * screen, or hiding the tab, stops the metronome and both timers, so nothing
   * keeps clicking or beeping where you can't see it. The routine keeps its place. */
  function stopSounds() {
    var any = metro.running || routine.running || omc.running;
    if (metro.running) metro.stop();
    if (routine.running) { routine.running = false; clearInterval(routine.timer); }
    if (omc.running) { omc.running = false; clearInterval(omc.timer); }
    updateMini();
    return any;
  }

  /* ── routine timer ─────────────────────────────────── */
  function routineTick() {
    routine.left -= 1;
    routine.elapsed += 1;
    if (routine.left <= 0) {
      metro.beep();
      advanceRoutine();
      return;
    }
    var el = doc.getElementById('routine-time');
    if (el) el.textContent = fmtTime(routine.left);
    updateMini();
  }

  function advanceRoutine() {
    var l = lessonById(routine.lessonId);
    routine.idx += 1;
    if (!l || routine.idx >= l.practice.length) { finishRoutine(); return; }
    routine.left = l.practice[routine.idx].min * 60;
    if (doc.getElementById('view').getAttribute('data-route') === 'practice') rerender(true);
  }

  function finishRoutine() {
    clearInterval(routine.timer);
    var mins = Math.round(routine.elapsed / 60);
    var l = lessonById(routine.lessonId);
    if (mins > 0) {
      store.logPractice(mins, l ? T('pr.routineNote', { title: l.title }) : T('pr.routineNoteShort'));
      toast(T('toast.logged', { n: mins }));
    } else {
      toast(T('toast.tooShort'));
    }
    routine = { lessonId: routine.lessonId, idx: 0, left: 0, running: false, elapsed: 0, timer: null };
    if (doc.getElementById('view').getAttribute('data-route') === 'practice') rerender(true);
    updateMini();
  }

  function updateMini() {
    var el = doc.getElementById('mini-timer');
    if (!el) return;
    if (routine.running) {
      el.hidden = false;
      el.innerHTML = icon('timer') + ' ' + fmtTime(routine.left);
    } else {
      el.hidden = true;
    }
  }

  /* ── events ────────────────────────────────────────── */
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-action]');
    if (!t || t.tagName === 'FORM' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && t.type !== 'checkbox')) return;
    var a = t.getAttribute('data-action');
    switch (a) {
      case 'theme-toggle':
        FP.theme.toggle();
        themeButton();
        if (doc.getElementById('view').getAttribute('data-route') === 'settings') rerender(true);
        break;
      case 'theme':
        FP.theme.set(t.getAttribute('data-theme-choice'));
        themeButton();
        rerender(true);
        break;
      case 'lang':
        FP.i18n.set(t.getAttribute('data-lang'));
        buildChrome();
        rerender(true);
        break;
      case 'lesson-done': {
        var id = t.getAttribute('data-lesson');
        var was = store.isLessonDone(id);
        store.setLessonDone(id, !was);
        if (!was) {
          var unlocked = FP.songs.filter(function (s) { return s.unlock === id; }).length;
          toast(T('toast.lessonDone') + (unlocked ? ' ' + (unlocked > 1 ? T('toast.unlockedN', { n: unlocked }) : T('toast.unlocked1')) : ''));
        }
        rerender(true);
        break;
      }
      case 'start-routine':
        clearInterval(routine.timer);
        routine = { lessonId: t.getAttribute('data-lesson'), idx: 0, left: 0, running: false, elapsed: 0, timer: null };
        root.location.hash = '#/practice';
        break;
      case 'routine-toggle': {
        var lid = t.getAttribute('data-lesson');
        if (routine.lessonId !== lid) routine = { lessonId: lid, idx: 0, left: 0, running: false, elapsed: 0, timer: null };
        if (routine.running) {
          routine.running = false;
          clearInterval(routine.timer);
        } else {
          if (!routine.left) routine.left = lessonById(lid).practice[routine.idx].min * 60;
          routine.running = true;
          routine.timer = setInterval(routineTick, 1000);
        }
        rerender(true);
        break;
      }
      case 'routine-next':
        if (!routine.lessonId) routine.lessonId = currentLessonForPractice().id;
        if (!routine.left) routine.left = 1;
        advanceRoutine();
        break;
      case 'routine-finish':
        finishRoutine();
        break;
      case 'omc-start':
        if (omc.running) {
          clearInterval(omc.timer);
          omc.running = false;
          rerender(true);
          break;
        }
        omc.running = true;
        omc.left = 60;
        rerender(true);
        omc.timer = setInterval(function () {
          omc.left -= 1;
          var el = doc.getElementById('omc-time');
          if (el) el.textContent = fmtTime(omc.left);
          if (omc.left <= 0) {
            clearInterval(omc.timer);
            omc.running = false;
            omc.awaiting = true;
            metro.beep();
            toast(T('toast.time'));
            if (doc.getElementById('view').getAttribute('data-route') === 'practice') {
              rerender(true);
              var input = doc.querySelector('[data-action="omc-save"] input');
              if (input) input.focus();
            }
          }
        }, 1000);
        break;
      case 'metro-toggle':
        if (!metro.toggle() && !metro.running) {
          if (!(root.AudioContext || root.webkitAudioContext)) toast(T('toast.noAudio'));
        }
        rerender(true);
        break;
      case 'bpm':
        setBpm(metro.bpm + Number(t.getAttribute('data-d')));
        break;
      case 'tap': {
        var bpm = tapper.tap();
        if (bpm) setBpm(bpm);
        break;
      }
      case 'song-status-set':
        store.setSongStatus(t.getAttribute('data-song'), t.getAttribute('data-status'));
        doc.getElementById('song-list').innerHTML = songListHTML();
        break;
      case 'goal-remove':
        store.removeGoal(t.getAttribute('data-id'));
        rerender(true);
        break;
      case 'goal-idea':
        store.addGoal(t.getAttribute('data-text'));
        rerender(true);
        break;
      case 'export': {
        var blob = new Blob([store.exportJSON()], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var link = doc.createElement('a');
        link.href = url;
        link.download = 'fretpath-progress-' + FP.todayKey() + '.json';
        doc.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        break;
      }
      case 'reset':
        if (root.confirm(T('confirm.reset'))) {
          store.reset();
          toast(T('toast.reset'));
          rerender();
        }
        break;
    }
  });

  doc.addEventListener('change', function (e) {
    var t = e.target;
    var a = t.getAttribute && t.getAttribute('data-action');
    if (!a) return;
    if (a === 'check') { store.toggleCheck(t.getAttribute('data-lesson'), Number(t.getAttribute('data-idx'))); rerender(true); }
    if (a === 'goal-toggle') { store.toggleGoal(t.getAttribute('data-id')); rerender(true); }
    if (a === 'song-level') { songFilter.level = t.value; doc.getElementById('song-list').innerHTML = songListHTML(); }
    if (a === 'song-status') { songFilter.status = t.value; doc.getElementById('song-list').innerHTML = songListHTML(); }
    if (a === 'omc-pair') { omc.pair = t.value; rerender(true); }
    if (a === 'bpm-range') setBpm(Number(t.value));
    if (a === 'import' && t.files && t.files[0]) {
      var reader = new FileReader();
      reader.onload = function () {
        try { store.importJSON(String(reader.result)); toast(T('toast.restored')); rerender(); }
        catch (err) { toast(err.message || T('toast.badFile')); }
      };
      reader.readAsText(t.files[0]);
    }
  });

  doc.addEventListener('input', function (e) {
    var t = e.target;
    var a = t.getAttribute && t.getAttribute('data-action');
    if (a === 'song-q') { songFilter.q = t.value; doc.getElementById('song-list').innerHTML = songListHTML(); }
    if (a === 'bpm-range') { metro.bpm = Number(t.value); var v = doc.getElementById('bpm-val'); if (v) v.textContent = t.value; }
  });

  doc.addEventListener('submit', function (e) {
    var f = e.target;
    var a = f.getAttribute('data-action');
    if (!a) return;
    e.preventDefault();
    var data = new FormData(f);
    if (a === 'omc-save') {
      if (store.logOMC(omc.pair.split('|'), data.get('count'))) { omc.awaiting = false; toast(T('toast.saved', { n: data.get('count') })); rerender(true); }
      else toast(T('toast.omcRange'));
    }
    if (a === 'log-save') {
      if (store.logPractice(data.get('minutes'), data.get('note'))) { toast(T('toast.practice')); rerender(true); }
      else toast(T('toast.minRange'));
    }
    if (a === 'goal-add') {
      if (store.addGoal(data.get('text'), data.get('due'))) rerender(true);
    }
  });

  function setBpm(v) {
    store.setBpm(v);
    metro.bpm = store.state.settings.bpm;
    var el = doc.getElementById('bpm-val');
    if (el) el.textContent = metro.bpm;
    var r = doc.querySelector('[data-action="bpm-range"]');
    if (r) r.value = metro.bpm;
  }

  metro.onBeat = function (b) {
    var dots = doc.querySelectorAll('#beats i');
    dots.forEach(function (d, i) { d.classList.toggle('on', i === b); d.classList.toggle('accent', i === 0 && b === 0); });
  };

  /* ── boot ──────────────────────────────────────────── */
  function buildChrome() {
    doc.getElementById('nav').innerHTML = NAV.map(function (n) {
      return '<a href="#/' + n.route + '" data-nav="' + n.route + '">' + esc(T(n.key)) + '</a>';
    }).join('');
    doc.getElementById('tabbar').innerHTML = NAV.filter(function (n) { return ['', 'path', 'practice', 'songs', 'goals'].indexOf(n.route) !== -1; }).map(function (n) {
      return '<a href="#/' + n.route + '" data-nav="' + n.route + '">' + icon(n.icon) + '<span>' + esc(T(n.key)) + '</span></a>';
    }).join('');
    doc.getElementById('lang').innerHTML = langSwitch();
    themeButton();
    doc.getElementById('tagline').textContent = T('brand.tag');
    doc.getElementById('foot-saved').textContent = T('foot.saved');
    var skip = doc.querySelector('.skip');
    if (skip) skip.textContent = T('skip');
  }

  if (FP.theme) FP.theme.onChange = function () { themeButton(); if (doc.getElementById('view').getAttribute('data-route') === 'settings') rerender(true); };
  buildChrome();
  root.addEventListener('hashchange', function () { route(); root.scrollTo(0, 0); });
  doc.addEventListener('visibilitychange', function () {
    if (doc.hidden && stopSounds() && doc.getElementById('view').getAttribute('data-route') === 'practice') rerender(true);
  });
  root.addEventListener('pagehide', stopSounds);
  route();

  FP.app = { store: store, route: route, metro: metro, rebuild: function () { buildChrome(); route(); } };
})(window);
