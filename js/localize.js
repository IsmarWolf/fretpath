/* Applies the chosen language to the course data.
 * The English data is kept untouched in FP.base; FP.localize(lang) rebuilds
 * FP.levels, FP.lessons, FP.songs, FP.method, FP.sessionTemplate, FP.chords and
 * FP.scales as copies with the translation from FP.pt laid over them.
 * Ids never change, so saved progress works in either language.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});
  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  FP.base = {
    levels: clone(FP.levels), lessons: clone(FP.lessons), songs: clone(FP.songs),
    method: clone(FP.method), sessionTemplate: clone(FP.sessionTemplate),
    chords: clone(FP.chords), scales: clone(FP.scales)
  };

  function pick(src, keys, dst) {
    if (!src) return;
    keys.forEach(function (k) { if (src[k] !== undefined && src[k] !== '') dst[k] = src[k]; });
  }

  FP.localize = function (lang) {
    var b = FP.base;
    var levels = clone(b.levels), lessons = clone(b.lessons), songs = clone(b.songs);
    var method = clone(b.method), tmpl = clone(b.sessionTemplate), chords = clone(b.chords), scales = clone(b.scales);
    var pt = FP.pt;
    if (lang === 'pt' && pt) {
      levels.forEach(function (lv) { pick(pt.levels && pt.levels[lv.id], ['name', 'span', 'tagline', 'milestone'], lv); });
      lessons.forEach(function (l) {
        var t = pt.lessons && pt.lessons[l.id];
        if (!t) return;
        pick(t, ['title', 'summary', 'body', 'goal'], l);
        if (t.steps && t.steps.length === l.steps.length) l.steps = t.steps.slice();
        if (t.checks && t.checks.length === l.checks.length) l.checks = t.checks.slice();
        if (t.practice && t.practice.length === l.practice.length) l.practice.forEach(function (p, i) { p.label = t.practice[i]; });
      });
      songs.forEach(function (s, i) {
        var t = pt.songs && pt.songs[i];
        if (t && t[0] === s.title) s.why = t[1];
        s.skills = s.skills.map(function (k) { return (pt.skills && pt.skills[k]) || k; });
      });
      method.forEach(function (m) { pick(pt.method && pt.method[m.id], ['title', 'text', 'action'], m); });
      tmpl.forEach(function (t, i) { pick(pt.sessionTemplate && pt.sessionTemplate[i], ['label', 'note'], t); });
      Object.keys(chords).forEach(function (k) {
        if (pt.chordNames && pt.chordNames[k]) chords[k].name = pt.chordNames[k];
        if (pt.chordGroups && pt.chordGroups[chords[k].group]) chords[k].group = pt.chordGroups[chords[k].group];
      });
      Object.keys(scales).forEach(function (k) { if (pt.scaleNames && pt.scaleNames[k]) scales[k].name = pt.scaleNames[k]; });
    }
    FP.levels = levels; FP.lessons = lessons; FP.songs = songs; FP.method = method;
    FP.sessionTemplate = tmpl; FP.chords = chords; FP.scales = scales;
  };

  FP.localize(FP.i18n ? FP.i18n.lang : 'en');
})(typeof window !== 'undefined' ? window : globalThis);
