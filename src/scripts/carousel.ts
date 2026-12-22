// A row of cards that scrolls sideways. Scrolling is the browser's own, so touch, trackpad and keyboard all work
// with scripts off; this script only adds the previous and next buttons and the position text.
//
// Markup it expects:
//   <div data-carousel>
//     <span data-carousel-count></span>
//     <button type="button" data-carousel-prev>...</button> <button type="button" data-carousel-next>...</button>
//     <div data-carousel-track tabindex="0"> ...cards... </div>
//   </div>

function setUp(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const count = root.querySelector<HTMLElement>('[data-carousel-count]');
  if (!track || !track.children.length) return;

  const total = track.children.length;
  const step = () => {
    const first = track.children[0] as HTMLElement;
    return first.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
  };

  const update = () => {
    let i = Math.round(track.scrollLeft / step());
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) i = total - 1;
    i = Math.max(0, Math.min(total - 1, i));
    if (count) count.textContent = `${i + 1} of ${total}`;
    // aria-disabled, not disabled, so a button keeps keyboard focus when it reaches the end.
    prev?.setAttribute('aria-disabled', String(i === 0));
    next?.setAttribute('aria-disabled', String(i === total - 1));
  };

  const go = (direction: number) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * step(), behavior: calm ? 'auto' : 'smooth' });
  };

  prev?.addEventListener('click', () => prev.getAttribute('aria-disabled') !== 'true' && go(-1));
  next?.addEventListener('click', () => next.getAttribute('aria-disabled') !== 'true' && go(1));

  let queued = false;
  track.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    },
    { passive: true },
  );
  new ResizeObserver(update).observe(track);
  update();
}

export function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    if (root.dataset.carouselReady) return;
    root.dataset.carouselReady = 'true';
    setUp(root);
  });
}
