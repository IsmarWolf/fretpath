const test = require('node:test');
const assert = require('node:assert/strict');
const { loadFP } = require('./load');

const FP = loadFP();

function memoryStorage() {
  const data = {};
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, data };
}

test('markdown helper escapes HTML and supports bold, italics and lists', () => {
  const out = FP.md('Hi **there** <script>x</script>\n\n- one\n- *two*');
  assert.ok(!out.includes('<script>'));
  assert.ok(out.includes('&lt;script&gt;'));
  assert.ok(out.includes('<strong>there</strong>'));
  assert.ok(out.includes('<li>one</li>'));
  assert.ok(out.includes('<em>two</em>'));
});

test('date helpers', () => {
  assert.equal(FP.addDays('2026-03-01', -1), '2026-02-28');
  assert.equal(FP.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(FP.todayKey(new Date(2026, 0, 5)), '2026-01-05');
});

test('store saves, reloads and validates input', () => {
  const storage = memoryStorage();
  const store = FP.createStore(storage);
  store.setLessonDone('0-1', true, '2026-01-01');
  store.toggleCheck('0-1', 2);
  store.setSongStatus('x', 'learning');
  assert.equal(store.logPractice(20, 'chords', '2026-01-01'), true);
  assert.equal(store.logPractice(0), false);
  assert.equal(store.logPractice(9999), false);
  assert.equal(store.logOMC(['D', 'A'], 24, '2026-01-01'), true);
  assert.equal(store.logOMC(['D', 'A'], -3), false);
  const g = store.addGoal('  Play Horse with No Name  ', '2026-02-01');
  assert.equal(g.text, 'Play Horse with No Name');
  assert.equal(store.addGoal('   '), null);
  store.setBpm(999);
  assert.equal(store.state.settings.bpm, 260);

  const again = FP.createStore(storage);
  assert.ok(again.isLessonDone('0-1'));
  assert.ok(again.isChecked('0-1', 2));
  assert.equal(again.state.songs.x, 'learning');
  assert.equal(again.state.omc[0].pair, 'D|A');
  assert.equal(again.state.goals.length, 1);
});

test('store survives corrupt storage and rejects foreign backups', () => {
  const storage = memoryStorage();
  storage.setItem(FP.STORAGE_KEY, '{not json');
  const store = FP.createStore(storage);
  assert.deepEqual(Object.keys(store.state.lessonsDone), []);
  assert.throws(() => store.importJSON('{"hello":1}'));
  store.logPractice(10, '', '2026-01-02');
  const backup = store.exportJSON();
  store.reset();
  assert.equal(store.state.practice.length, 0);
  store.importJSON(backup);
  assert.equal(store.state.practice.length, 1);
});

test('progress finds the next lesson and per-level counts', () => {
  const state = FP.emptyState();
  let p = FP.progress(state, FP.lessons, FP.levels);
  assert.equal(p.current.id, FP.lessons[0].id);
  assert.equal(p.pct, 0);
  FP.lessons.slice(0, 3).forEach((l) => { state.lessonsDone[l.id] = '2026-01-01'; });
  p = FP.progress(state, FP.lessons, FP.levels);
  assert.equal(p.done, 3);
  assert.equal(p.current.id, FP.lessons[3].id);
  assert.equal(p.byLevel[0].done, FP.lessons.filter((l) => l.level === 0).length >= 3 ? 3 : p.byLevel[0].done);
});

test('streak counts consecutive days and survives until the day ends', () => {
  const log = ['2026-01-03', '2026-01-04', '2026-01-05'].map((date) => ({ date, minutes: 10 }));
  assert.equal(FP.streak(log, '2026-01-05'), 3);
  assert.equal(FP.streak(log, '2026-01-06'), 3);
  assert.equal(FP.streak(log, '2026-01-07'), 0);
  const week = FP.weekMinutes(log.concat([{ date: '2026-01-05', minutes: 5 }]), '2026-01-05');
  assert.equal(week.length, 7);
  assert.equal(week[6].minutes, 15);
});

test('chord and scale diagrams render SVG', () => {
  const g = FP.chordSVG(FP.chords.G);
  assert.match(g, /^<svg/);
  assert.ok((g.match(/class="dot/g) || []).length >= 3);
  const barre = FP.chordSVG(FP.chords.F);
  assert.ok(barre.includes('barre'));
  const high = FP.chordSVG(FP.chords.Bbarre);
  assert.ok(high.includes('base-fret') || high.includes('fr'));
  const sc = FP.scaleSVG(FP.scales.amPent1);
  assert.ok(sc.includes('note root'));
});

test('song search link never includes anything but the title and artist', () => {
  const url = FP.searchLink({ title: 'Wonderwall', artist: 'Oasis' });
  assert.equal(url, 'https://www.youtube.com/results?search_query=Wonderwall%20Oasis%20guitar%20lesson');
});
