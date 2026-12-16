// Pointer tilt for [data-tilt] cards + hero stage follows the pointer. Off when reduced motion or "still" mode.
(function () {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-still');
  if (!matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (still()) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg');
      card.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
      card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(0) + '%');
      card.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(0) + '%');
    });
    card.addEventListener('pointerleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });
  const stage = document.querySelector('.stage');
  if (stage) window.addEventListener('pointermove', function (e) {
    if (still()) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    stage.style.setProperty('--tx', (y * -10).toFixed(2) + 'deg');
    stage.style.setProperty('--ty', (x * 16).toFixed(2) + 'deg');
  });
})();
