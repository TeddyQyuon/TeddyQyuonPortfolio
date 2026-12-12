// Runs before first paint. Light is the default; a saved choice wins.
(function () {
  var theme = 'light';
  try {
    var saved = localStorage.getItem('tq-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (e) {
    // Storage can be blocked (private mode, sandboxed frames). Keep default.
  }
  document.documentElement.setAttribute('data-theme', theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#101216' : '#f5f7fa');
})();
