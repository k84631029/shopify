/**
 * TR Store app UI: keeps promo carousel dots in sync with the slide in view and lets
 * each dot bring its slide into view. Safe to run again after a section re-render.
 */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const initCarousel = (carousel) => {
    if (carousel.dataset.appBound) return;
    carousel.dataset.appBound = 'true';
    const track = carousel.querySelector('[data-app-track]');
    const dots = [...carousel.querySelectorAll('[data-app-dot]')];
    const slides = track ? [...track.children] : [];
    if (!track || slides.length < 2 || dots.length !== slides.length) return;

    const setCurrent = (index) => {
      dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(slides.indexOf(entry.target));
        }
      },
      { root: track, threshold: 0.6 }
    );
    slides.forEach((slide) => observer.observe(slide));

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        const slide = slides[i];
        const start = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
        track.scrollTo({ left: start, behavior: reduce.matches ? 'auto' : 'smooth' });
      });
    });
  };

  const init = (root) => root.querySelectorAll('[data-app-carousel]').forEach(initCarousel);
  init(document);
  document.addEventListener('shopify:section:load', (event) => init(event.target));
})();
