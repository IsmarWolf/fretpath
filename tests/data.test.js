const test = require('node:test');
const assert = require('node:assert/strict');
const { loadFP } = require('./load');

const FP = loadFP();
const KINDS = ['warmup', 'omc', 'skill', 'song', 'free'];

test('levels are numbered 0..n and have the fields the UI needs', () => {
  FP.levels.forEach((lv, i) => {
    assert.equal(lv.id, i);
    for (const k of ['name', 'span', 'tagline', 'milestone', 'color']) assert.ok(lv[k], `level ${i} missing ${k}`);
  });
});

test('every lesson is complete and points at real chords and scales', () => {
  const ids = new Set();
  for (const l of FP.lessons) {
    assert.ok(!ids.has(l.id), `duplicate lesson id ${l.id}`);
    ids.add(l.id);
    assert.ok(FP.levels.some((lv) => lv.id === l.level), `${l.id} has unknown level`);
    for (const k of ['title', 'summary', 'body', 'goal']) assert.ok(l[k] && String(l[k]).length > 5, `${l.id} missing ${k}`);
    assert.ok(l.minutes > 0, `${l.id} minutes`);
    assert.ok(Array.isArray(l.steps) && l.steps.length >= 2, `${l.id} steps`);
    assert.ok(Array.isArray(l.checks) && l.checks.length >= 1, `${l.id} checks`);
    assert.ok(Array.isArray(l.practice) && l.practice.length >= 1, `${l.id} practice`);
    (l.chords || []).forEach((c) => assert.ok(FP.chords[c], `${l.id} uses unknown chord ${c}`));
    (l.scales || []).forEach((s) => assert.ok(FP.scales[s], `${l.id} uses unknown scale ${s}`));
    l.practice.forEach((p) => {
      assert.ok(KINDS.includes(p.kind), `${l.id} practice kind ${p.kind}`);
      assert.ok(p.min > 0 && p.label, `${l.id} practice block`);
      if (p.pair) p.pair.forEach((c) => assert.ok(FP.chords[c], `${l.id} OMC chord ${c}`));
    });
  }
});

test('lessons are in level order', () => {
  for (let i = 1; i < FP.lessons.length; i++) assert.ok(FP.lessons[i].level >= FP.lessons[i - 1].level, FP.lessons[i].id);
});

test('chord shapes are well formed', () => {
  for (const [key, c] of Object.entries(FP.chords)) {
    assert.equal(c.frets.length, 6, key);
    assert.equal(c.fingers.length, 6, key);
    c.frets.forEach((f) => assert.ok(f === 'x' || (Number.isInteger(f) && f >= 0 && f <= 15), `${key} fret ${f}`));
    assert.ok(c.name, key);
  }
});

test('scale diagrams have six strings and their roots are notes in the scale', () => {
  for (const [key, s] of Object.entries(FP.scales)) {
    assert.equal(s.notes.length, 6, key);
    assert.equal(s.roots.length, 6, key);
    s.roots.forEach((frets, str) => frets.forEach((f) => assert.ok(s.notes[str].includes(f), `${key} root ${str}:${f}`)));
    assert.ok(s.roots.some((r) => r.length), `${key} has no root marked`);
  }
});

test('song ladder runs from easiest to hardest and each song unlocks after a real lesson', () => {
  const ids = new Set();
  const lessonIndex = Object.fromEntries(FP.lessons.map((l, i) => [l.id, l]));
  FP.songs.forEach((s, i) => {
    assert.equal(s.rank, i + 1);
    assert.ok(!ids.has(s.id), `duplicate song id ${s.id}`);
    ids.add(s.id);
    if (i > 0) {
      assert.ok(s.score >= FP.songs[i - 1].score, `${s.title} out of order`);
      assert.ok(s.level >= FP.songs[i - 1].level, `${s.title} level out of order`);
    }
    const l = lessonIndex[s.unlock];
    assert.ok(l, `${s.title} unlock ${s.unlock} missing`);
    assert.ok(l.level <= s.level, `${s.title} unlocks at a later level than its own`);
    assert.ok(s.why && s.why.length > 10, `${s.title} needs a reason`);
    assert.ok(Array.isArray(s.skills) && s.skills.length, `${s.title} skills`);
  });
  assert.ok(FP.songs.length >= 100, 'at least 100 songs');
});

test('method principles each cite a source', () => {
  assert.ok(FP.method.length >= 6);
  FP.method.forEach((m) => {
    assert.ok(m.title && m.text && m.action, m.id);
    assert.match(m.source.url, /^https:\/\//, m.id);
  });
});
