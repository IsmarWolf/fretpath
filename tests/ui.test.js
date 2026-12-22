// Renders the real index.html in jsdom and clicks through every screen.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');

let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch (e) { JSDOM = null; }

function boot(prestate) {
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  // inline the scripts so jsdom does not need a file server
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
      if (prestate) win.localStorage.setItem('fretpath.v1', JSON.stringify(prestate));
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

const skip = !JSDOM && 'jsdom is not installed (run npm install)';

test('every screen renders without errors', { skip }, () => {
  const dom = boot();
  const FP = dom.window.FP;
  const routes = ['#/', '#/path', '#/practice', '#/songs', '#/goals', '#/chords', '#/method', '#/settings'];
  for (const r of routes) {
    const view = go(dom, r);
    assert.ok(view.innerHTML.length > 200, `${r} rendered almost nothing`);
    assert.ok(!view.textContent.includes('undefined'), `${r} shows "undefined"`);
    assert.ok(!view.textContent.includes('NaN'), `${r} shows "NaN"`);
  }
  for (const l of FP.lessons) {
    const view = go(dom, '#/lesson/' + l.id);
    assert.ok(view.textContent.includes(l.title), `lesson ${l.id} title missing`);
    assert.ok(!view.textContent.includes('undefined'), `lesson ${l.id} shows "undefined"`);
  }
  assert.deepEqual(dom.errors, []);
  assert.equal(dom.window.document.querySelectorAll('#nav a').length, 8);
});

test('home starts at lesson 1 and the song ladder lists every song', { skip }, () => {
  const dom = boot();
  const FP = dom.window.FP;
  let view = go(dom, '#/');
  assert.ok(view.textContent.includes(FP.lessons[0].title));
  view = go(dom, '#/songs');
  assert.equal(view.querySelectorAll('.song').length, FP.songs.length);
});

test('marking a lesson complete, checking a goal box and setting a song status are saved', { skip }, () => {
  const dom = boot();
  const { FP, document } = dom.window;
  let view = go(dom, '#/lesson/' + FP.lessons[0].id);
  const check = view.querySelector('[data-action="check"]');
  assert.ok(check, 'lesson has checkboxes');
  check.checked = true;
  check.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  assert.ok(FP.app.store.isChecked(FP.lessons[0].id, Number(check.getAttribute('data-idx'))));

  const done = view.querySelector('[data-action="lesson-done"]');
  assert.ok(done, 'lesson has a complete button');
  done.click();
  assert.ok(FP.app.store.isLessonDone(FP.lessons[0].id));
  view = go(dom, '#/');
  assert.ok(view.textContent.includes(FP.lessons[1].title), 'home moves on to lesson 2');

  view = go(dom, '#/songs');
  const btn = view.querySelector('[data-action="song-status"][data-status="learned"], .seg button[data-status="learned"]');
  assert.ok(btn, 'song status buttons exist');
  btn.click();
  assert.equal(Object.values(FP.app.store.state.songs)[0], 'learned');

  const saved = JSON.parse(dom.window.localStorage.getItem('fretpath.v1'));
  assert.ok(saved.lessonsDone[FP.lessons[0].id]);
  assert.deepEqual(dom.errors, []);
  void document;
});

test('song search filters the ladder', { skip }, () => {
  const dom = boot();
  const view = go(dom, '#/songs');
  const q = view.querySelector('[data-action="song-q"]');
  q.value = 'wonderwall';
  q.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  const shown = dom.window.document.querySelectorAll('#song-list .song');
  assert.ok(shown.length >= 1 && shown.length < 5);
});

test('goals and practice log forms work', { skip }, () => {
  const dom = boot();
  const { FP } = dom.window;
  let view = go(dom, '#/goals');
  let form = view.querySelector('form[data-action="goal-add"]');
  form.querySelector('[name="text"]').value = 'Play a full song for a friend';
  form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }));
  assert.equal(FP.app.store.state.goals.length, 1);
  assert.ok(dom.window.document.getElementById('view').textContent.includes('Play a full song for a friend'));

  view = go(dom, '#/practice');
  form = view.querySelector('form[data-action="log-save"]');
  form.querySelector('[name="minutes"]').value = '25';
  form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }));
  assert.equal(FP.app.store.state.practice.length, 1);
  view = go(dom, '#/');
  assert.ok(view.textContent.includes('25'));
  assert.deepEqual(dom.errors, []);
});

test('a finished course and old saved data still render', { skip }, () => {
  const state = { version: 1, lessonsDone: {}, songs: {}, practice: [{ date: '2026-01-01', minutes: 30, note: '<b>x</b>' }], omc: [{ date: '2026-01-01', pair: 'D|A', count: 20 }], goals: [{ id: 'g1', text: '<img src=x>', due: '', done: true }], settings: { bpm: 80 } };
  const dom0 = boot();
  dom0.window.FP.lessons.forEach((l) => { state.lessonsDone[l.id] = '2026-01-01'; });
  const dom = boot(state);
  for (const r of ['#/', '#/path', '#/practice', '#/goals']) {
    const view = go(dom, r);
    assert.ok(!view.querySelector('img'), `${r} rendered user text as HTML`);
    assert.ok(!view.textContent.includes('undefined'), r);
  }
  assert.deepEqual(dom.errors, []);
});
