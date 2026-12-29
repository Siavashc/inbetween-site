// Liquid-glass pointer sheen. Sets --mx/--my on .btn so the highlight follows the cursor.
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function bind(el) {
    if (el.__glass) return;
    el.__glass = true;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    el.addEventListener('pointerleave', function () {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    });
  }
  function scan() {
    document.querySelectorAll('.btn').forEach(bind);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  } else {
    scan();
  }
})();
