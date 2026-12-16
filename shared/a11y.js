// Shared accessibility widget (Hebrew). Remembers choices in localStorage. Needs #a11y-toggle and #a11y-panel in the page.
(function () {
  const root = document.documentElement;
  const KEY = 'a11y-prefs';
  const sizes = [100, 115, 130];
  let prefs = { size: 0, contrast: false, links: false, still: false };
  try { prefs = Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}

  function apply() {
    root.style.fontSize = sizes[prefs.size] + '%';
    root.classList.toggle('a11y-contrast', prefs.contrast);
    root.classList.toggle('a11y-links', prefs.links);
    root.classList.toggle('a11y-still', prefs.still);
    document.querySelectorAll('[data-a11y]').forEach(function (b) {
      const k = b.dataset.a11y;
      if (k === 'size') { b.setAttribute('aria-pressed', String(prefs.size > 0)); b.querySelector('span').textContent = sizes[prefs.size] + '%'; }
      else if (k !== 'reset') b.setAttribute('aria-pressed', String(!!prefs[k]));
    });
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  const toggle = document.getElementById('a11y-toggle');
  const panel = document.getElementById('a11y-panel');
  if (!toggle || !panel) return;

  function open(v) {
    panel.hidden = !v;
    toggle.setAttribute('aria-expanded', String(v));
    if (v) panel.querySelector('button').focus();
  }
  toggle.addEventListener('click', function () { open(panel.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); toggle.focus(); } });
  panel.addEventListener('click', function (e) {
    const b = e.target.closest('[data-a11y]');
    if (!b) return;
    const k = b.dataset.a11y;
    if (k === 'size') prefs.size = (prefs.size + 1) % sizes.length;
    else if (k === 'reset') prefs = { size: 0, contrast: false, links: false, still: false };
    else prefs[k] = !prefs[k];
    apply();
  });
  apply();
})();
