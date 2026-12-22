/* FretPath core: pure logic with no DOM access, so it can be unit tested in Node.
 * Progress is stored in localStorage under one key.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});
  var STORAGE_KEY = 'fretpath.v1';

  /* ── helpers ─────────────────────────────────────────── */
  function tr(key, vars, fallback) { return FP.t ? FP.t(key, vars) : fallback; }
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  FP.esc = esc;

  function inline(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }

  /* Tiny markdown: paragraphs, "- " bullet lists, **bold**, *italic*. Input is escaped. */
  FP.md = function (text) {
    var blocks = String(text || '').split(/\n\s*\n/);
    return blocks
      .map(function (block) {
        var lines = block.split('\n').filter(function (l) { return l.trim() !== ''; });
        if (!lines.length) return '';
        var allBullets = lines.every(function (l) { return /^\s*- /.test(l); });
        if (allBullets) {
          return '<ul>' + lines.map(function (l) { return '<li>' + inline(l.replace(/^\s*- /, '')) + '</li>'; }).join('') + '</ul>';
        }
        var html = '';
        var list = [];
        var para = [];
        function flushPara() { if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } }
        function flushList() { if (list.length) { html += '<ul>' + list.map(function (l) { return '<li>' + inline(l) + '</li>'; }).join('') + '</ul>'; list = []; } }
        lines.forEach(function (l) {
          if (/^\s*- /.test(l)) { flushPara(); list.push(l.replace(/^\s*- /, '')); }
          else { flushList(); para.push(l.trim()); }
        });
        flushPara();
        flushList();
        return html;
      })
      .join('');
  };

  FP.todayKey = function (d) {
    d = d || new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  };

  function addDays(key, n) {
    var parts = key.split('-').map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + n);
    return FP.todayKey(d);
  }
  FP.addDays = addDays;

  /* ── chord and scale diagrams (SVG strings) ──────────── */
  FP.chordSVG = function (chord, opts) {
    opts = opts || {};
    var w = opts.width || 120;
    var strings = 6;
    var frets = 5;
    var padX = 18;
    var padTop = 30;
    var gridW = w - padX * 2;
    var stepX = gridW / (strings - 1);
    var stepY = 22;
    var h = padTop + stepY * frets + 16;

    var fretted = chord.frets.filter(function (f) { return typeof f === 'number' && f > 0; });
    var maxF = fretted.length ? Math.max.apply(null, fretted) : 0;
    var minF = fretted.length ? Math.min.apply(null, fretted) : 0;
    var base = maxF > frets ? minF : 1;

    var out = [];
    out.push('<svg class="chord-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(tr('svg.chord', { name: chord.name }, chord.name + ' chord diagram')) + '">');
    // nut or base fret label
    if (base === 1) {
      out.push('<rect x="' + padX + '" y="' + (padTop - 4) + '" width="' + gridW + '" height="4" rx="1" class="nut"/>');
    } else {
      out.push('<text x="' + (padX - 6) + '" y="' + (padTop + stepY * 0.65) + '" class="base-fret" text-anchor="end">' + base + esc(tr('svg.fr', null, 'fr')) + '</text>');
    }
    // frets
    for (var f = 0; f <= frets; f++) {
      var y = padTop + f * stepY;
      out.push('<line x1="' + padX + '" y1="' + y + '" x2="' + (padX + gridW) + '" y2="' + y + '" class="fret"/>');
    }
    // strings
    for (var s = 0; s < strings; s++) {
      var x = padX + s * stepX;
      out.push('<line x1="' + x + '" y1="' + padTop + '" x2="' + x + '" y2="' + (padTop + stepY * frets) + '" class="string"/>');
    }
    // barre
    if (chord.barre) {
      var fromIdx = 6 - chord.barre.from;
      var toIdx = 6 - chord.barre.to;
      var by = padTop + (chord.barre.fret - base + 0.5) * stepY;
      var bx1 = padX + fromIdx * stepX;
      var bx2 = padX + toIdx * stepX;
      out.push('<rect x="' + (bx1 - 7) + '" y="' + (by - 7) + '" width="' + (bx2 - bx1 + 14) + '" height="14" rx="7" class="barre"/>');
    }
    // markers
    chord.frets.forEach(function (fret, i) {
      var x = padX + i * stepX;
      if (fret === 'x') {
        out.push('<text x="' + x + '" y="' + (padTop - 10) + '" class="mute" text-anchor="middle">×</text>');
      } else if (fret === 0) {
        out.push('<circle cx="' + x + '" cy="' + (padTop - 14) + '" r="4.5" class="open"/>');
      } else {
        var cy = padTop + (fret - base + 0.5) * stepY;
        var finger = chord.fingers && chord.fingers[i];
        out.push('<circle cx="' + x + '" cy="' + cy + '" r="8" class="dot"/>');
        if (finger) out.push('<text x="' + x + '" y="' + (cy + 4) + '" class="finger" text-anchor="middle">' + finger + '</text>');
      }
    });
    out.push('</svg>');
    return out.join('');
  };

  FP.scaleSVG = function (scale) {
    var all = [];
    scale.notes.forEach(function (row) { all = all.concat(row); });
    var lo = Math.min.apply(null, all);
    var hi = Math.max.apply(null, all);
    var start = Math.max(0, lo === 0 ? 0 : lo - 1);
    var end = Math.max(hi, start + 4);
    var count = end - start + 1; // number of fret cells shown (cell for fret 0 = open)
    var cellW = 40;
    var padL = 28;
    var padT = 22;
    var stepY = 20;
    var w = padL + count * cellW + 10;
    var h = padT + stepY * 5 + 26;
    var out = ['<svg class="scale-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(tr('svg.scale', { name: scale.name }, scale.name + ' diagram')) + '">'];
    var names = ['E', 'A', 'D', 'G', 'B', 'e'];
    // strings: draw high e at top like tab
    for (var r = 0; r < 6; r++) {
      var y = padT + r * stepY;
      out.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (w - 10) + '" y2="' + y + '" class="string"/>');
      out.push('<text x="' + (padL - 10) + '" y="' + (y + 4) + '" class="string-name" text-anchor="middle">' + names[5 - r] + '</text>');
    }
    for (var c = 0; c <= count; c++) {
      var x = padL + c * cellW;
      var cls = start === 0 && c === 1 ? 'nut-line' : 'fret';
      out.push('<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (padT + stepY * 5) + '" class="' + cls + '"/>');
    }
    for (var fn = start; fn <= end; fn++) {
      if (fn === 0) continue;
      var fx = padL + (fn - start + 0.5) * cellW;
      out.push('<text x="' + fx + '" y="' + (padT + stepY * 5 + 18) + '" class="fret-num" text-anchor="middle">' + fn + '</text>');
    }
    scale.notes.forEach(function (row, sIdx) {
      var y = padT + (5 - sIdx) * stepY;
      row.forEach(function (fret) {
        var x = padL + (fret - start + 0.5) * cellW;
        var isRoot = scale.roots && scale.roots[sIdx] && scale.roots[sIdx].indexOf(fret) !== -1;
        out.push('<circle cx="' + x + '" cy="' + y + '" r="7" class="' + (isRoot ? 'note root' : 'note') + '"/>');
      });
    });
    out.push('</svg>');
    return out.join('');
  };

  /* ── state ───────────────────────────────────────────── */
  function emptyState() {
    return {
      version: 1,
      lessonsDone: {},      // lessonId -> date key
      checks: {},           // lessonId -> [indexes]
      songs: {},            // songId -> 'learning' | 'learned'
      practice: [],         // { date, minutes, note }
      omc: [],              // { date, pair: 'D|A', count }
      goals: [],            // { id, text, due, done }
      settings: { bpm: 70 }
    };
  }
  FP.emptyState = emptyState;

  function normalise(raw) {
    var base = emptyState();
    if (!raw || typeof raw !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (raw[k] !== undefined && typeof raw[k] === typeof base[k] && Array.isArray(raw[k]) === Array.isArray(base[k])) {
        base[k] = raw[k];
      }
    });
    return base;
  }
  FP.normalise = normalise;

  FP.createStore = function (storage) {
    var state;
    try {
      state = normalise(JSON.parse((storage && storage.getItem(STORAGE_KEY)) || 'null'));
    } catch (e) {
      state = emptyState();
    }
    var listeners = [];

    function save() {
      try { storage && storage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
      listeners.forEach(function (fn) { fn(state); });
    }

    var api = {
      get state() { return state; },
      onChange: function (fn) { listeners.push(fn); },

      toggleCheck: function (lessonId, idx) {
        var arr = state.checks[lessonId] || [];
        var pos = arr.indexOf(idx);
        if (pos === -1) arr.push(idx); else arr.splice(pos, 1);
        state.checks[lessonId] = arr;
        save();
      },
      isChecked: function (lessonId, idx) {
        return (state.checks[lessonId] || []).indexOf(idx) !== -1;
      },
      setLessonDone: function (lessonId, done, today) {
        if (done) state.lessonsDone[lessonId] = today || FP.todayKey();
        else delete state.lessonsDone[lessonId];
        save();
      },
      isLessonDone: function (lessonId) { return !!state.lessonsDone[lessonId]; },

      setSongStatus: function (songId, status) {
        if (!status) delete state.songs[songId];
        else state.songs[songId] = status;
        save();
      },

      logPractice: function (minutes, note, today) {
        minutes = Math.round(Number(minutes));
        if (!(minutes > 0) || minutes > 600) return false;
        state.practice.push({ date: today || FP.todayKey(), minutes: minutes, note: String(note || '').slice(0, 200) });
        save();
        return true;
      },

      logOMC: function (pair, count, today) {
        count = Math.round(Number(count));
        if (!(count >= 0) || count > 300 || !pair || pair.length !== 2) return false;
        state.omc.push({ date: today || FP.todayKey(), pair: pair[0] + '|' + pair[1], count: count });
        save();
        return true;
      },

      addGoal: function (text, due) {
        text = String(text || '').trim().slice(0, 200);
        if (!text) return null;
        var goal = { id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text: text, due: due || '', done: false };
        state.goals.push(goal);
        save();
        return goal;
      },
      toggleGoal: function (id) {
        state.goals.forEach(function (g) { if (g.id === id) g.done = !g.done; });
        save();
      },
      removeGoal: function (id) {
        state.goals = state.goals.filter(function (g) { return g.id !== id; });
        save();
      },

      setBpm: function (bpm) {
        state.settings.bpm = Math.max(30, Math.min(260, Math.round(bpm)));
        save();
      },

      exportJSON: function () { return JSON.stringify(state, null, 2); },
      importJSON: function (text) {
        var parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) throw new Error(tr('err.notBackup', null, 'This file is not a FretPath backup.'));
        state = normalise(parsed);
        save();
      },
      reset: function () { state = emptyState(); save(); }
    };
    return api;
  };

  /* ── derived progress ────────────────────────────────── */
  FP.progress = function (state, lessons, levels) {
    var done = lessons.filter(function (l) { return state.lessonsDone[l.id]; });
    var current = lessons.find(function (l) { return !state.lessonsDone[l.id]; }) || null;
    var byLevel = levels.map(function (lv) {
      var ls = lessons.filter(function (l) { return l.level === lv.id; });
      var d = ls.filter(function (l) { return state.lessonsDone[l.id]; }).length;
      return { level: lv.id, done: d, total: ls.length, pct: ls.length ? Math.round((d / ls.length) * 100) : 0 };
    });
    return {
      done: done.length,
      total: lessons.length,
      pct: lessons.length ? Math.round((done.length / lessons.length) * 100) : 0,
      current: current,
      currentLevel: current ? current.level : levels[levels.length - 1].id,
      byLevel: byLevel
    };
  };

  FP.streak = function (practice, today) {
    today = today || FP.todayKey();
    var days = {};
    practice.forEach(function (p) { days[p.date] = true; });
    var count = 0;
    var cursor = days[today] ? today : addDays(today, -1); // a streak survives until the day is over
    while (days[cursor]) {
      count++;
      cursor = addDays(cursor, -1);
    }
    return count;
  };

  FP.weekMinutes = function (practice, today) {
    today = today || FP.todayKey();
    var result = [];
    for (var i = 6; i >= 0; i--) {
      var key = addDays(today, -i);
      var total = practice.filter(function (p) { return p.date === key; }).reduce(function (a, p) { return a + p.minutes; }, 0);
      result.push({ date: key, minutes: total });
    }
    return result;
  };

  FP.omcHistory = function (omc, pairKey) {
    return omc.filter(function (o) { return o.pair === pairKey; });
  };

  FP.songReady = function (song, state) {
    return !!state.lessonsDone[song.unlock];
  };

  FP.lessonNumber = function (lessons, id) {
    for (var i = 0; i < lessons.length; i++) if (lessons[i].id === id) return i + 1;
    return 0;
  };

  FP.searchLink = function (song) {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(song.title + ' ' + song.artist + ' ' + tr('search.suffix', null, 'guitar lesson'));
  };

  FP.STORAGE_KEY = STORAGE_KEY;
})(typeof window !== 'undefined' ? window : globalThis);
