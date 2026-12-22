// Checks the Brazilian Portuguese mode: the translation is complete and every
// screen renders in either language, without losing saved progress.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT } = require('./load');

let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch (e) { JSDOM = null; }
const skip = !JSDOM && 'jsdom is not installed (run npm install)';

function loadData() {
  const ctx = { console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of ['js/data/chords.js', 'js/data/lessons.js', 'js/data/songs.js', 'js/data/method.js', 'js/i18n.js', 'js/data/pt-lessons.js', 'js/data/pt-songs.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  }
  return ctx.FP;
}

function boot(opts) {
  opts = opts || {};
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) =>
    '<script>' + fs.readFileSync(path.join(ROOT, src.split('?')[0]), 'utf8') + '</script>');
  const errors = [];
  const dom = new JSDOM(html, {
    url: 'https://fretpath.test/index.html',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(win) {
      win.scrollTo = () => {};
      win.addEventListener('error', (e) => errors.push(e.message));
      if (opts.lang) win.localStorage.setItem('fretpath.lang', opts.lang);
      if (opts.state) win.localStorage.setItem('fretpath.v1', JSON.stringify(opts.state));
    }
  });
  dom.errors = errors;
  return dom;
}

function go(dom, hash) {
  dom.window.location.hash = hash;
  dom.window.FP.app.route();
  return dom.window.document.getElementById('view');
}

test('every lesson, level and method principle has a full Portuguese translation', () => {
  const FP = loadData();
  for (const lv of FP.levels) {
    const t = FP.pt.levels[lv.id];
    assert.ok(t, `level ${lv.id} missing`);
    for (const k of ['name', 'span', 'tagline', 'milestone']) assert.ok(t[k], `level ${lv.id} ${k}`);
  }
  for (const l of FP.lessons) {
    const t = FP.pt.lessons[l.id];
    assert.ok(t, `lesson ${l.id} missing`);
    for (const k of ['title', 'summary', 'body', 'goal']) assert.ok(t[k], `lesson ${l.id} ${k}`);
    assert.equal(t.steps.length, l.steps.length, `lesson ${l.id} steps`);
    assert.equal(t.checks.length, l.checks.length, `lesson ${l.id} checks`);
    assert.equal(t.practice.length, l.practice.length, `lesson ${l.id} practice`);
  }
  for (const m of FP.method) assert.ok(FP.pt.method[m.id] && FP.pt.method[m.id].text, `method ${m.id}`);
  assert.equal(FP.pt.sessionTemplate.length, FP.sessionTemplate.length);
  for (const k of Object.keys(FP.chords)) assert.ok(FP.pt.chordNames[k], `chord name ${k}`);
  for (const k of Object.keys(FP.scales)) assert.ok(FP.pt.scaleNames[k], `scale name ${k}`);
  const groups = new Set(Object.values(FP.chords).map((c) => c.group));
  for (const g of groups) assert.ok(FP.pt.chordGroups[g], `chord group ${g}`);
});

test('every song has a Portuguese note, in the same order', () => {
  const FP = loadData();
  assert.equal(FP.pt.songs.length, FP.songs.length);
  FP.songs.forEach((s, i) => {
    assert.equal(FP.pt.songs[i][0], s.title, `song ${i + 1} title`);
    assert.ok(FP.pt.songs[i][1], `song ${i + 1} note`);
  });
});

test('the English and Portuguese interface text have the same keys', () => {
  const FP = loadData();
  const en = Object.keys(FP.i18n.dicts.en).sort();
  const pt = Object.keys(FP.i18n.dicts.pt).sort();
  assert.deepEqual(en.filter((k) => !pt.includes(k)), [], 'keys missing in pt');
  assert.deepEqual(pt.filter((k) => !en.includes(k)), [], 'keys missing in en');
});

test('every screen and lesson renders in Portuguese', { skip }, () => {
  const dom = boot({ lang: 'pt' });
  const { FP, document } = dom.window;
  assert.equal(FP.i18n.lang, 'pt');
  assert.equal(document.documentElement.lang, 'pt-BR');
  const bad = /undefined|NaN|\b(art|nav|home|lesson|songs|set|pr|goals|chords|method|path|toast|status|kind)\.[a-z]/;
  for (const r of ['#/', '#/path', '#/practice', '#/songs', '#/goals', '#/chords', '#/method', '#/settings']) {
    const view = go(dom, r);
    assert.ok(view.innerHTML.length > 200, `${r} rendered almost nothing`);
    assert.ok(!bad.test(view.textContent), `${r} shows a raw key or undefined: ${(view.textContent.match(bad) || [])[0]}`);
  }
  for (const l of FP.lessons) {
    const view = go(dom, '#/lesson/' + l.id);
    assert.ok(view.textContent.includes(FP.pt.lessons[l.id].title), `lesson ${l.id} title`);
    assert.ok(!bad.test(view.textContent), `lesson ${l.id} shows a raw key: ${(view.textContent.match(bad) || [])[0]}`);
  }
  assert.ok(document.getElementById('nav').textContent.includes('Músicas'));
  assert.deepEqual(dom.errors, []);
});

test('the language switch changes the text and is remembered', { skip }, () => {
  const dom = boot();
  const { FP, document, localStorage } = dom.window;
  assert.equal(FP.i18n.lang, 'en');
  go(dom, '#/path');
  document.querySelector('#lang [data-lang="pt"]').click();
  assert.equal(localStorage.getItem('fretpath.lang'), 'pt');
  assert.equal(FP.i18n.lang, 'pt');
  assert.ok(document.getElementById('view').textContent.includes(FP.pt.levels[0].name));
  const again = boot({ lang: localStorage.getItem('fretpath.lang') });
  assert.equal(again.window.FP.i18n.lang, 'pt');
  document.querySelector('#lang [data-lang="en"]').click();
  assert.equal(localStorage.getItem('fretpath.lang'), 'en');
  assert.ok(document.getElementById('view').textContent.includes('Day One'));
  assert.deepEqual(dom.errors, []);
});

test('progress saved before the redesign still loads, in both languages', { skip }, () => {
  const state = { version: 1, lessonsDone: { '0-1': '2026-12-01', '0-2': '2026-12-02' }, checks: { '0-3': { 0: true } }, songs: { 'jambalaya-on-the-bayou-hank-williams': 'learned' }, practice: [{ date: '2026-12-01', minutes: 20, note: '' }], omc: [{ date: '2026-12-01', pair: 'D|A', count: 18 }], goals: [], settings: { bpm: 70 } };
  for (const lang of ['en', 'pt']) {
    const dom = boot({ lang, state });
    const { FP } = dom.window;
    assert.ok(FP.app.store.isLessonDone('0-1'));
    assert.ok(FP.app.store.isLessonDone('0-2'));
    const view = go(dom, '#/');
    assert.ok(view.textContent.includes(FP.lessons.find((l) => l.id === '0-3').title), `${lang}: home points at lesson 0-3`);
    assert.deepEqual(dom.errors, []);
  }
});
