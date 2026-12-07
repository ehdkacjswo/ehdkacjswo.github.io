// Theme toggle: the system setting by default; a click saves the reader's choice.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function current() { return root.dataset.theme || (mq.matches ? 'dark' : 'light'); }
  function label() { btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
  mq.addEventListener('change', label);
  label();
})();

// Language switch on the home page: the click saves the reader's choice, so the next visit opens it.
document.querySelectorAll('[data-lang-set]').forEach(function (a) {
  a.addEventListener('click', function () { try { localStorage.setItem('lang', a.dataset.langSet); } catch (e) {} });
});
