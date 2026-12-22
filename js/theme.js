/* Light and dark theme. Loaded in <head> so the page never flashes the wrong colours.
 * The choice ('auto', 'light' or 'dark') is kept in its own localStorage key, separate
 * from progress. 'auto' follows the device setting and changes with it. */
(function (root) {
  var FP = (root.FP = root.FP || {});
  var KEY = 'fretpath.theme';
  var doc = root.document;
  var mq = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;
  var COLORS = { light: '#fbf8f1', dark: '#131626' };

  function read() {
    try { var v = root.localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : 'auto'; } catch (e) { return 'auto'; }
  }
  function resolve(choice) { return choice === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : choice; }
  function apply() {
    var t = resolve(theme.choice);
    theme.current = t;
    if (!doc) return;
    doc.documentElement.setAttribute('data-theme', t);
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[t]);
    var cs = doc.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', t);
  }

  var theme = FP.theme = {
    choice: read(),
    current: 'light',
    set: function (choice) {
      theme.choice = choice === 'light' || choice === 'dark' ? choice : 'auto';
      try {
        if (theme.choice === 'auto') root.localStorage.removeItem(KEY);
        else root.localStorage.setItem(KEY, theme.choice);
      } catch (e) { /* private mode: the choice lasts for this visit only */ }
      apply();
    },
    toggle: function () { theme.set(theme.current === 'dark' ? 'light' : 'dark'); },
    onChange: null
  };
  if (mq) {
    var listen = function () { if (theme.choice === 'auto') { apply(); if (theme.onChange) theme.onChange(); } };
    if (mq.addEventListener) mq.addEventListener('change', listen); else if (mq.addListener) mq.addListener(listen);
  }
  apply();
})(typeof window !== 'undefined' ? window : globalThis);
