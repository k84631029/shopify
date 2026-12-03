/**
 * TR Store pointer-driven 3D.
 * Sets --tr-px and --tr-py (from -1 to 1) on every [data-tr-tilt] element while a fine
 * pointer moves over it, and resets them when it leaves. CSS turns them into tilt and
 * parallax. Does nothing for touch or for visitors who prefer reduced motion.
 */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  const bind = (element) => {
    if (element.dataset.trTiltBound) return;
    element.dataset.trTiltBound = 'true';
    let frame = 0;

    element.addEventListener('pointermove', (event) => {
      if (reduce.matches || !finePointer.matches) return;
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--tr-px', x.toFixed(3));
        element.style.setProperty('--tr-py', y.toFixed(3));
      });
    });

    element.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      element.style.setProperty('--tr-px', '0');
      element.style.setProperty('--tr-py', '0');
    });
  };

  const init = (root) => root.querySelectorAll('[data-tr-tilt]').forEach(bind);

  init(document);
  document.addEventListener('shopify:section:load', (event) => init(event.target));
})();
