/* FretPath app: views, routing and interaction. Depends on core.js, metronome.js and the data files. */
(function (root) {
  var FP = root.FP;
  var doc = root.document;
  var esc = FP.esc;
  var store = FP.createStore(root.localStorage);
  var metro = new FP.Metronome();
  var tapper = new FP.TapTempo();
  metro.bpm = store.state.settings.bpm || 70;

  var KIND_LABEL = { warmup: 'Warm-up', omc: 'Measure', skill: 'Skill', song: 'Song', free: 'Free play' };
  var STATUS_LABEL = { '': 'Not started', learning: 'Learning', learned: 'Learned' };

  /* ── icons ─────────────────────────────────────────── */
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    path: '<path d="M5 3v4M5 17v4M19 3v4M19 17v4M5 7c0 5 14 5 14 10M19 7c0 5-14 5-14 10"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
    next: '<path d="M5 4l10 8-10 8zM17 4h2v16h-2z"/>',
    ext: '<path d="M14 3h7v7M21 3l-9 9M19 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  FP.icon = icon;

  var NAV = [
    { route: '', label: 'Home', icon: 'home' },
    { route: 'path', label: 'Path', icon: 'path' },
    { route: 'practice', label: 'Practice', icon: 'timer' },
    { route: 'songs', label: 'Songs', icon: 'music' },
    { route: 'goals', label: 'Goals', icon: 'target' },
    { route: 'chords', label: 'Chords', icon: 'grid' },
    { route: 'method', label: 'Method', icon: 'book' },
    { route: 'settings', label: 'Settings', icon: 'gear' }
  ];

  /* ── small render helpers ──────────────────────────── */
  function lessonById(id) { return FP.lessons.find(function (l) { return l.id === id; }); }
  function levelById(id) { return FP.levels.find(function (l) { return l.id === id; }); }
  function num(id) { return FP.lessonNumber(FP.lessons, id); }
  function prog() { return FP.progress(store.state, FP.lessons, FP.levels); }

  function ring(pct, size, color) {
    size = size || 120;
    var r = size / 2 - 9;
    var c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + pct + '% complete">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="ring-bg"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="ring-fg" style="stroke:' + (color || 'var(--accent)') + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
      '<text x="50%" y="50%" dy="0.35em" text-anchor="middle" class="ring-text">' + pct + '%</text></svg>';
  }

  function bar(pct, color) {
    return '<div class="bar"><span style="width:' + pct + '%;background:' + (color || 'var(--accent)') + '"></span></div>';
  }

  function difficultyDots(score) {
    var n = Math.max(1, Math.ceil(score / 20));
    var out = '';
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return '<span class="diff" title="Difficulty ' + score + ' of 100">' + out + '</span>';
  }

  function chordCard(key) {
    var c = FP.chords[key];
    if (!c) return '';
    return '<figure class="chord-card">' + FP.chordSVG(c) + '<figcaption>' + esc(c.name) + '</figcaption></figure>';
  }

  function scaleCard(key) {
    var s = FP.scales[key];
    if (!s) return '';
    return '<figure class="scale-card">' + FP.scaleSVG(s) + '<figcaption>' + esc(s.name) + ' <span class="muted">· filled dots are root notes</span></figcaption></figure>';
  }

  function levelBadge(levelId) {
    var lv = levelById(levelId);
    return '<span class="badge" style="--c:' + lv.color + '">L' + lv.id + ' · ' + esc(lv.name) + '</span>';
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }

  function toast(msg) {
    var el = doc.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.classList.remove('show'); }, 2600);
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
    var readySongs = FP.songs.filter(function (s) { return FP.songReady(s, st) && st.songs[s.id] !== 'learned'; }).slice(0, 4);
    var nextSongs = readySongs.length ? readySongs : FP.songs.filter(function (s) { return s.level <= Math.max(1, p.currentLevel); }).slice(0, 4);

    var hero = cur
      ? '<div class="hero card glow" style="--c:' + lv.color + '">' +
          '<div class="hero-text">' +
            '<p class="eyebrow">Your next step · Lesson ' + num(cur.id) + ' of ' + FP.lessons.length + '</p>' +
            '<h1>' + esc(cur.title) + '</h1>' +
            '<p class="lead">' + esc(cur.summary) + '</p>' +
            '<p class="goal-line">' + icon('target') + '<span><strong>Goal:</strong> ' + esc(cur.goal) + '</span></p>' +
            '<div class="row gap">' +
              '<a class="btn primary" href="#/lesson/' + cur.id + '">Open lesson ' + icon('arrow') + '</a>' +
              '<a class="btn" href="#/practice">Start today\'s practice</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-ring">' + ring(p.pct, 150, lv.color) + '<p class="muted center">' + p.done + ' of ' + p.total + ' lessons</p></div>' +
        '</div>'
      : '<div class="hero card glow"><div class="hero-text"><p class="eyebrow">Path complete</p><h1>You finished every lesson.</h1><p class="lead">Keep climbing the song ladder and keep making music. The Method page still applies at every level.</p></div><div class="hero-ring">' + ring(100, 150) + '</div></div>';

    var stats =
      '<div class="stats">' +
        '<div class="card stat"><div class="stat-icon flame">' + icon('flame') + '</div><div><b>' + streak + '</b><span>day streak</span></div></div>' +
        '<div class="card stat"><div class="stat-icon">' + icon('timer') + '</div><div><b>' + weekTotal + '</b><span>minutes this week</span></div></div>' +
        '<div class="card stat"><div class="stat-icon">' + icon('music') + '</div><div><b>' + Object.keys(st.songs).filter(function (k) { return st.songs[k] === 'learned'; }).length + '</b><span>songs learned</span></div></div>' +
        '<div class="card stat"><div class="stat-icon">' + icon('check') + '</div><div><b>' + p.done + '</b><span>lessons done</span></div></div>' +
      '</div>';

    var milestone =
      '<div class="card">' +
        '<div class="card-head"><h2>Level milestone</h2>' + levelBadge(lv.id) + '</div>' +
        '<p>' + esc(lv.milestone) + '</p>' + bar(lvProg.pct, lv.color) +
        '<p class="muted small">' + lvProg.done + ' of ' + lvProg.total + ' lessons in ' + esc(lv.name) + '</p>' +
      '</div>';

    var weekChart = '<div class="card"><div class="card-head"><h2>This week</h2><a href="#/practice" class="link">Log practice</a></div>' + weekBars(week) + '</div>';

    var songs =
      '<div class="card"><div class="card-head"><h2>' + (readySongs.length ? 'Songs you are ready for' : 'Songs coming up') + '</h2><a href="#/songs" class="link">Song ladder</a></div>' +
      '<ul class="song-mini">' + nextSongs.map(function (s) {
        return '<li><span class="rank">#' + s.rank + '</span><div><b>' + esc(s.title) + '</b><span class="muted"> · ' + esc(s.artist) + '</span></div>' + difficultyDots(s.score) + '</li>';
      }).join('') + '</ul></div>';

    return hero + stats + '<div class="grid-2">' + milestone + weekChart + '</div>' + songs;
  }

  function weekBars(week) {
    var max = Math.max(30, Math.max.apply(null, week.map(function (d) { return d.minutes; })));
    var days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    return '<div class="week">' + week.map(function (d) {
      var parts = d.date.split('-').map(Number);
      var dow = new Date(parts[0], parts[1] - 1, parts[2]).getDay();
      var h = Math.round((d.minutes / max) * 100);
      return '<div class="wk"><div class="wk-bar"><span style="height:' + h + '%"></span></div><small>' + days[dow] + '</small><small class="muted">' + (d.minutes || '') + '</small></div>';
    }).join('') + '</div>';
  }

  function viewPath() {
    var st = store.state;
    var p = prog();
    var html = '<header class="page-head"><h1>The path</h1><p class="lead">Every lesson, in order, from your first day to advanced. Each one has a single measurable goal. Tick the checks, then mark it done.</p></header>';
    FP.levels.forEach(function (lv) {
      var lp = p.byLevel[lv.id];
      var lessons = FP.lessons.filter(function (l) { return l.level === lv.id; });
      html += '<section class="level" style="--c:' + lv.color + '">' +
        '<div class="level-head">' +
          '<div><p class="eyebrow">Level ' + lv.id + ' · ' + esc(lv.span) + '</p><h2>' + esc(lv.name) + '</h2><p class="muted">' + esc(lv.tagline) + '</p></div>' +
          '<div class="level-meter">' + ring(lp.pct, 72, lv.color) + '</div>' +
        '</div>' +
        '<ol class="timeline">' + lessons.map(function (l) {
          var done = !!st.lessonsDone[l.id];
          var isCur = p.current && p.current.id === l.id;
          return '<li class="' + (done ? 'done' : '') + (isCur ? ' current' : '') + '">' +
            '<a href="#/lesson/' + l.id + '" class="tl-item">' +
              '<span class="tl-num">' + (done ? icon('check') : num(l.id)) + '</span>' +
              '<span class="tl-body"><b>' + esc(l.title) + '</b><span class="muted">' + esc(l.summary) + '</span></span>' +
              '<span class="tl-min">' + l.minutes + ' min/day</span>' +
            '</a></li>';
        }).join('') + '</ol>' +
        '<div class="milestone-box">' + icon('target') + '<span><strong>Milestone:</strong> ' + esc(lv.milestone) + '</span></div>' +
      '</section>';
    });
    return html;
  }

  function viewLesson(id) {
    var l = lessonById(id);
    if (!l) return '<div class="card"><h1>Lesson not found</h1><a href="#/path" class="btn">Back to the path</a></div>';
    var lv = levelById(l.level);
    var idx = FP.lessons.indexOf(l);
    var prev = FP.lessons[idx - 1];
    var next = FP.lessons[idx + 1];
    var done = store.isLessonDone(l.id);
    var checksDone = l.checks.filter(function (_, i) { return store.isChecked(l.id, i); }).length;
    var songs = FP.songs.filter(function (s) { return s.unlock === l.id; });
    var total = l.practice.reduce(function (a, b) { return a + b.min; }, 0);

    return '<a href="#/path" class="crumb">' + icon('back') + ' The path</a>' +
      '<article class="lesson" style="--c:' + lv.color + '">' +
        '<header class="lesson-head card glow">' +
          '<p class="eyebrow">Lesson ' + num(l.id) + ' · ' + esc(lv.name) + '</p>' +
          '<h1>' + esc(l.title) + '</h1>' +
          '<p class="lead">' + esc(l.summary) + '</p>' +
          '<div class="goal-card">' + icon('target') + '<div><small>Goal for this lesson</small><b>' + esc(l.goal) + '</b></div></div>' +
        '</header>' +
        '<div class="lesson-grid">' +
          '<div class="lesson-main">' +
            '<section class="card prose">' + FP.md(l.body) + '</section>' +
            (l.chords.length ? '<section class="card"><h2>Chords in this lesson</h2><div class="chord-row">' + l.chords.map(chordCard).join('') + '</div></section>' : '') +
            (l.scales.length ? '<section class="card"><h2>Scale shapes</h2><div class="scale-list">' + l.scales.map(scaleCard).join('') + '</div></section>' : '') +
            '<section class="card"><h2>Do this</h2><ol class="steps">' + l.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>' +
          '</div>' +
          '<aside class="lesson-side">' +
            '<section class="card"><div class="card-head"><h2>Checks</h2><span class="muted small">' + checksDone + '/' + l.checks.length + '</span></div>' +
              '<ul class="checklist">' + l.checks.map(function (c, i) {
                var on = store.isChecked(l.id, i);
                return '<li><label class="check' + (on ? ' on' : '') + '"><input type="checkbox" data-action="check" data-lesson="' + l.id + '" data-idx="' + i + '"' + (on ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span>' + esc(c) + '</span></label></li>';
              }).join('') + '</ul>' +
              '<button class="btn ' + (done ? '' : 'primary') + ' block" data-action="lesson-done" data-lesson="' + l.id + '">' + (done ? 'Completed ✓ (undo)' : 'Mark lesson complete') + '</button>' +
              (!done && checksDone < l.checks.length ? '<p class="muted small center">Tip: tick every check first. You can still mark it complete any time.</p>' : '') +
            '</section>' +
            '<section class="card"><div class="card-head"><h2>Daily routine</h2><span class="muted small">' + total + ' min</span></div>' +
              '<ul class="routine-list">' + l.practice.map(function (b) {
                return '<li><span class="kind k-' + b.kind + '">' + KIND_LABEL[b.kind] + '</span><span>' + esc(b.label) + '</span><b>' + b.min + '\'</b></li>';
              }).join('') + '</ul>' +
              '<button class="btn block" data-action="start-routine" data-lesson="' + l.id + '">' + icon('play') + ' Practise this now</button>' +
            '</section>' +
            (songs.length ? '<section class="card"><h2>Songs this unlocks</h2><ul class="song-mini">' + songs.map(function (s) {
              return '<li><span class="rank">#' + s.rank + '</span><div><b>' + esc(s.title) + '</b><span class="muted"> · ' + esc(s.artist) + '</span></div><a class="icon-link" target="_blank" rel="noopener" href="' + FP.searchLink(s) + '" title="Find a lesson video">' + icon('ext') + '</a></li>';
            }).join('') + '</ul></section>' : '') +
          '</aside>' +
        '</div>' +
        '<nav class="pager">' +
          (prev ? '<a class="btn" href="#/lesson/' + prev.id + '">' + icon('back') + ' ' + esc(prev.title) + '</a>' : '<span></span>') +
          (next ? '<a class="btn" href="#/lesson/' + next.id + '">' + esc(next.title) + ' ' + icon('arrow') + '</a>' : '') +
        '</nav>' +
      '</article>';
  }

  var songFilter = { level: 'all', status: 'all', q: '' };
  function viewSongs() {
    var st = store.state;
    var counts = { learned: 0, learning: 0 };
    Object.keys(st.songs).forEach(function (k) { counts[st.songs[k]] = (counts[st.songs[k]] || 0) + 1; });
    var head = '<header class="page-head"><h1>The song ladder</h1><p class="lead">' + FP.songs.length + ' songs ordered from easiest to hardest guitar part. Each one lists the skills it needs and the lesson after which you are ready. Links search for a lesson video; no tabs or lyrics are copied here.</p>' +
      '<div class="chips"><span class="chip">' + counts.learned + ' learned</span><span class="chip">' + counts.learning + ' learning</span></div></header>';
    var filters = '<div class="filters card">' +
      '<input type="search" placeholder="Search title, artist or skill" value="' + esc(songFilter.q) + '" data-action="song-q" aria-label="Search songs">' +
      '<select data-action="song-level" aria-label="Filter by level"><option value="all">All levels</option>' + FP.levels.filter(function (l) { return l.id > 0; }).map(function (l) {
        return '<option value="' + l.id + '"' + (String(songFilter.level) === String(l.id) ? ' selected' : '') + '>L' + l.id + ' · ' + esc(l.name) + '</option>';
      }).join('') + '</select>' +
      '<select data-action="song-status" aria-label="Filter by status">' + ['all', 'ready', 'learning', 'learned', 'todo'].map(function (v) {
        var label = { all: 'Any status', ready: 'Ready for me', learning: 'Learning', learned: 'Learned', todo: 'Not started' }[v];
        return '<option value="' + v + '"' + (songFilter.status === v ? ' selected' : '') + '>' + label + '</option>';
      }).join('') + '</select></div>';
    return head + filters + '<div id="song-list">' + songListHTML() + '</div>';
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
    if (!list.length) return '<p class="muted center pad">No songs match those filters.</p>';
    var html = '';
    var lastLevel = null;
    list.forEach(function (s) {
      if (s.level !== lastLevel) {
        var lv = levelById(s.level);
        html += '<h3 class="ladder-level" style="--c:' + lv.color + '">Level ' + lv.id + ' · ' + esc(lv.name) + '</h3>';
        lastLevel = s.level;
      }
      var status = st.songs[s.id] || '';
      var ready = FP.songReady(s, st);
      var unlock = lessonById(s.unlock);
      html += '<div class="song card' + (status === 'learned' ? ' learned' : '') + '">' +
        '<div class="song-rank">#' + s.rank + '</div>' +
        '<div class="song-main">' +
          '<div class="song-title"><b>' + esc(s.title) + '</b><span class="muted">' + esc(s.artist) + '</span></div>' +
          '<p class="song-why">' + esc(s.why) + '</p>' +
          '<div class="chips">' + s.skills.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div>' +
          '<p class="small muted">' + (ready ? '<span class="ok">Ready</span> · ' : '') + 'Needs Lesson ' + num(s.unlock) + ': <a href="#/lesson/' + s.unlock + '">' + esc(unlock.title) + '</a></p>' +
        '</div>' +
        '<div class="song-side">' + difficultyDots(s.score) +
          '<div class="seg" role="group" aria-label="Status for ' + esc(s.title) + '">' + ['', 'learning', 'learned'].map(function (v) {
            return '<button class="' + (status === v ? 'on' : '') + '" data-action="song-status-set" data-song="' + s.id + '" data-status="' + v + '">' + STATUS_LABEL[v] + '</button>';
          }).join('') + '</div>' +
          '<a class="btn small" target="_blank" rel="noopener" href="' + FP.searchLink(s) + '">' + icon('ext') + ' Find a lesson</a>' +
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
      '<section class="card routine" id="routine">' +
        '<div class="card-head"><h2>Today\'s routine</h2><span class="muted small">' + total + ' min · Lesson ' + num(l.id) + '</span></div>' +
        '<p class="muted">' + esc(l.title) + '</p>' +
        '<ol class="blocks">' + l.practice.map(function (b, i) {
          var cls = routine.lessonId === l.id && (routine.running || routine.elapsed) ? (i < routine.idx ? 'done' : i === routine.idx ? 'active' : '') : '';
          return '<li class="' + cls + '"><span class="kind k-' + b.kind + '">' + KIND_LABEL[b.kind] + '</span><span>' + esc(b.label) + '</span><b>' + b.min + '\'</b></li>';
        }).join('') + '</ol>' +
        '<div class="routine-ctrl">' +
          '<div class="big-time" id="routine-time">' + fmtTime(routine.lessonId === l.id && routine.left ? routine.left : l.practice[0].min * 60) + '</div>' +
          '<div class="row gap">' +
            '<button class="btn primary" data-action="routine-toggle" data-lesson="' + l.id + '">' + (routine.running ? icon('pause') + ' Pause' : icon('play') + (routine.elapsed ? ' Resume' : ' Start')) + '</button>' +
            '<button class="btn" data-action="routine-next">' + icon('next') + ' Next block</button>' +
            (routine.elapsed ? '<button class="btn ghost" data-action="routine-finish">Finish &amp; log</button>' : '') +
          '</div>' +
        '</div>' +
      '</section>';

    var pairs = omcPairs();
    var hist = FP.omcHistory(st.omc, omc.pair);
    var best = hist.reduce(function (a, o) { return Math.max(a, o.count); }, 0);
    var omcCard =
      '<section class="card" id="omc">' +
        '<div class="card-head"><h2>One-Minute Changes</h2><span class="muted small">best ' + best + '</span></div>' +
        '<p class="muted small">Switch between two chords for 60 seconds. Every arrival counts as one change.</p>' +
        '<div class="row gap wrap">' +
          '<select data-action="omc-pair" aria-label="Chord pair">' + pairs.map(function (k) {
            var parts = k.split('|');
            return '<option value="' + k + '"' + (k === omc.pair ? ' selected' : '') + '>' + esc(FP.chords[parts[0]].name) + ' ↔ ' + esc(FP.chords[parts[1]].name) + '</option>';
          }).join('') + '</select>' +
          '<button class="btn primary" data-action="omc-start">' + (omc.running ? 'Stop' : icon('play') + ' Start 60s') + '</button>' +
        '</div>' +
        '<div class="omc-chords">' + omc.pair.split('|').map(chordCard).join('<span class="swap">⇄</span>') + '</div>' +
        '<div class="big-time" id="omc-time">' + fmtTime(omc.running ? omc.left : 60) + '</div>' +
        '<form class="row gap" data-action="omc-save"><input type="number" min="0" max="300" name="count" placeholder="How many changes?" required aria-label="Number of changes"' + (omc.awaiting ? ' autofocus' : '') + '><button class="btn">Save</button></form>' +
        lineChart(hist) +
      '</section>';

    var metroCard =
      '<section class="card metro" id="metro">' +
        '<div class="card-head"><h2>Metronome</h2>' + (l.bpm ? '<span class="muted small">lesson target ' + l.bpm + ' bpm</span>' : '') + '</div>' +
        '<div class="beats" id="beats">' + [0, 1, 2, 3].map(function (i) { return '<i data-b="' + i + '"></i>'; }).join('') + '</div>' +
        '<div class="bpm"><button class="round" data-action="bpm" data-d="-5" aria-label="Slower by 5">−5</button><button class="round" data-action="bpm" data-d="-1" aria-label="Slower by 1">−1</button><div><b id="bpm-val">' + metro.bpm + '</b><small>bpm</small></div><button class="round" data-action="bpm" data-d="1" aria-label="Faster by 1">+1</button><button class="round" data-action="bpm" data-d="5" aria-label="Faster by 5">+5</button></div>' +
        '<input type="range" min="30" max="240" value="' + metro.bpm + '" data-action="bpm-range" aria-label="Tempo">' +
        '<div class="row gap center-row"><button class="btn primary" data-action="metro-toggle">' + (metro.running ? icon('pause') + ' Stop' : icon('play') + ' Start') + '</button><button class="btn" data-action="tap">Tap tempo</button></div>' +
      '</section>';

    var week = FP.weekMinutes(st.practice);
    var logCard =
      '<section class="card">' +
        '<div class="card-head"><h2>Practice log</h2><span class="streak">' + icon('flame') + ' ' + FP.streak(st.practice) + ' day streak</span></div>' +
        weekBars(week) +
        '<form class="row gap wrap" data-action="log-save"><input type="number" name="minutes" min="1" max="600" placeholder="Minutes" required aria-label="Minutes practised"><input type="text" name="note" placeholder="What did you work on? (optional)" aria-label="Note"><button class="btn">Log</button></form>' +
        '<ul class="log-list">' + st.practice.slice(-5).reverse().map(function (pr) {
          return '<li><span class="muted">' + pr.date + '</span><b>' + pr.minutes + ' min</b><span>' + esc(pr.note) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';

    var tmpl = '<section class="card"><h2>A good session</h2><p class="muted small">The shape every routine follows. See the Method page for why.</p><ul class="routine-list">' + FP.sessionTemplate.map(function (t) {
      return '<li><span class="kind">' + esc(t.label) + '</span><span>' + esc(t.note) + '</span><b>' + t.min + '\'</b></li>';
    }).join('') + '</ul></section>';

    return '<header class="page-head"><h1>Practice</h1><p class="lead">A guided routine for your current lesson, a timer for One-Minute Changes, a metronome and your log.</p></header>' +
      '<div class="grid-2">' + routineCard + omcCard + metroCard + logCard + '</div>' + tmpl;
  }

  function lineChart(hist) {
    if (hist.length < 2) return '<p class="muted small">' + (hist.length ? 'One session logged. Your chart appears after the second.' : 'No sessions logged for this pair yet.') + '</p>';
    var pts = hist.slice(-20);
    var w = 300, h = 90, pad = 8;
    var max = Math.max.apply(null, pts.map(function (p) { return p.count; }).concat([10]));
    var step = (w - pad * 2) / (pts.length - 1);
    var coords = pts.map(function (p, i) { return [pad + i * step, h - pad - (p.count / max) * (h - pad * 2)]; });
    var d = coords.map(function (c, i) { return (i ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }).join(' ');
    var area = d + ' L' + coords[coords.length - 1][0].toFixed(1) + ' ' + (h - pad) + ' L' + pad + ' ' + (h - pad) + ' Z';
    return '<svg class="line-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="One-Minute Changes history"><path d="' + area + '" class="area"/><path d="' + d + '" class="line"/>' +
      coords.map(function (c) { return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="3"/>'; }).join('') + '</svg>' +
      '<p class="muted small">Last ' + pts.length + ' sessions · latest ' + pts[pts.length - 1].count + '</p>';
  }

  function viewGoals() {
    var st = store.state;
    var p = prog();
    var lv = FP.levels.map(function (l) {
      var lp = p.byLevel[l.id];
      return '<li class="' + (lp.pct === 100 ? 'done' : '') + '" style="--c:' + l.color + '"><div class="ms-ring">' + ring(lp.pct, 56, l.color) + '</div><div><b>Level ' + l.id + ' · ' + esc(l.name) + '</b><p>' + esc(l.milestone) + '</p><small class="muted">' + esc(l.span) + '</small></div></li>';
    }).join('');
    var goals = st.goals.map(function (g) {
      return '<li class="' + (g.done ? 'done' : '') + '"><label class="check' + (g.done ? ' on' : '') + '"><input type="checkbox" data-action="goal-toggle" data-id="' + g.id + '"' + (g.done ? ' checked' : '') + '><span class="box">' + icon('check') + '</span><span>' + esc(g.text) + (g.due ? ' <small class="muted">· by ' + esc(g.due) + '</small>' : '') + '</span></label><button class="icon-btn" data-action="goal-remove" data-id="' + g.id + '" aria-label="Remove goal">' + icon('x') + '</button></li>';
    }).join('');
    var ideas = ['Play my first full song start to finish', 'Reach 40 One-Minute Changes on G ↔ C', 'Practise 20 days this month', 'Play a song for a friend', 'Record myself every Sunday'];
    return '<header class="page-head"><h1>Goals</h1><p class="lead">Milestones for each level come from the path. Add your own goals too: specific, measurable and with a date work best.</p></header>' +
      '<div class="grid-2">' +
        '<section class="card"><h2>Level milestones</h2><ol class="milestones">' + lv + '</ol></section>' +
        '<section class="card"><h2>My goals</h2>' +
          '<form class="row gap wrap" data-action="goal-add"><input type="text" name="text" placeholder="e.g. Play Let It Be by March" required maxlength="200" aria-label="New goal"><input type="date" name="due" aria-label="Target date"><button class="btn primary">' + icon('plus') + ' Add</button></form>' +
          (goals ? '<ul class="checklist goals">' + goals + '</ul>' : '<p class="muted small">No goals yet. Some ideas:</p><div class="chips">' + ideas.map(function (i) { return '<button class="chip btn-chip" data-action="goal-idea" data-text="' + esc(i) + '">' + esc(i) + '</button>'; }).join('') + '</div>') +
        '</section>' +
      '</div>';
  }

  function viewChords() {
    var groups = {};
    Object.keys(FP.chords).forEach(function (k) {
      var g = FP.chords[k].group;
      (groups[g] = groups[g] || []).push(k);
    });
    var html = '<header class="page-head"><h1>Chord & scale library</h1><p class="lead">Every shape used in the path. Numbers are fingers: 1 index, 2 middle, 3 ring, 4 pinky. × means don\'t play that string, ○ means play it open.</p></header>';
    Object.keys(groups).forEach(function (g) {
      html += '<section class="card"><h2>' + esc(g) + '</h2><div class="chord-row">' + groups[g].map(chordCard).join('') + '</div></section>';
    });
    html += '<section class="card"><h2>Scales</h2><div class="scale-list">' + Object.keys(FP.scales).map(scaleCard).join('') + '</div></section>';
    return html;
  }

  function viewMethod() {
    return '<header class="page-head"><h1>The method</h1><p class="lead">How FretPath is built and how to practise. Each idea is backed by research or by well-established teaching practice, with the source linked.</p></header>' +
      '<div class="method-grid">' + FP.method.map(function (m, i) {
        return '<article class="card method"><span class="method-num">' + (i + 1) + '</span><h2>' + esc(m.title) + '</h2><p>' + esc(m.text) + '</p><p class="do">' + icon('arrow') + '<span>' + esc(m.action) + '</span></p><a class="source" target="_blank" rel="noopener" href="' + esc(m.source.url) + '">' + icon('ext') + ' ' + esc(m.source.label) + '</a></article>';
      }).join('') + '</div>';
  }

  function viewSettings() {
    return '<header class="page-head"><h1>Settings</h1><p class="lead">Your progress is saved in this browser only. Export a backup to move it to another device.</p></header>' +
      '<div class="grid-2">' +
        '<section class="card"><h2>Backup</h2><p class="muted small">Download a JSON file with all your progress, or restore one.</p>' +
          '<div class="row gap wrap"><button class="btn primary" data-action="export">Export progress</button><label class="btn">Import<input type="file" accept="application/json,.json" data-action="import" hidden></label></div></section>' +
        '<section class="card"><h2>Start over</h2><p class="muted small">Clears every lesson, song, goal and log in this browser. This cannot be undone.</p><button class="btn danger" data-action="reset">Reset all progress</button></section>' +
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
      store.logPractice(mins, l ? 'Routine: ' + l.title : 'Routine');
      toast('Logged ' + mins + ' minutes. Nice work.');
    } else {
      toast('Routine stopped. Less than a minute, so nothing was logged.');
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
      case 'lesson-done': {
        var id = t.getAttribute('data-lesson');
        var was = store.isLessonDone(id);
        store.setLessonDone(id, !was);
        if (!was) {
          var unlocked = FP.songs.filter(function (s) { return s.unlock === id; }).length;
          toast('Lesson complete.' + (unlocked ? ' ' + unlocked + ' new song' + (unlocked > 1 ? 's' : '') + ' unlocked.' : ''));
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
            toast('Time! Enter how many changes you made.');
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
          if (!(root.AudioContext || root.webkitAudioContext)) toast('This browser cannot play audio.');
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
        if (root.confirm('Reset all FretPath progress in this browser? This cannot be undone.')) {
          store.reset();
          toast('Progress reset.');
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
        try { store.importJSON(String(reader.result)); toast('Progress restored.'); rerender(); }
        catch (err) { toast(err.message || 'Could not read that file.'); }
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
      if (store.logOMC(omc.pair.split('|'), data.get('count'))) { omc.awaiting = false; toast('Saved: ' + data.get('count') + ' changes.'); rerender(true); }
      else toast('Enter a number between 0 and 300.');
    }
    if (a === 'log-save') {
      if (store.logPractice(data.get('minutes'), data.get('note'))) { toast('Practice logged.'); rerender(true); }
      else toast('Enter minutes between 1 and 600.');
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
  function buildNav() {
    var side = NAV.map(function (n) {
      return '<a href="#/' + n.route + '" data-nav="' + n.route + '">' + icon(n.icon) + '<span>' + n.label + '</span></a>';
    }).join('');
    doc.getElementById('nav').innerHTML = side;
    var mobile = NAV.filter(function (n) { return ['', 'path', 'practice', 'songs', 'goals'].indexOf(n.route) !== -1; }).map(function (n) {
      return '<a href="#/' + n.route + '" data-nav="' + n.route + '">' + icon(n.icon) + '<span>' + n.label + '</span></a>';
    }).join('');
    doc.getElementById('tabbar').innerHTML = mobile;
  }

  buildNav();
  root.addEventListener('hashchange', function () { route(); root.scrollTo(0, 0); });
  route();

  FP.app = { store: store, route: route, metro: metro };
})(window);
