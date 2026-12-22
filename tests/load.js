// Loads the browser scripts into a plain object so Node tests can use them.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DATA = ['js/data/chords.js', 'js/data/lessons.js', 'js/data/songs.js', 'js/data/method.js', 'js/core.js'];

function loadFP() {
  const ctx = { console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of DATA) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  return ctx.FP;
}

module.exports = { loadFP, ROOT };
