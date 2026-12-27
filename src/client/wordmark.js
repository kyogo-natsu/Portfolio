import { renderPixelWordmark } from './pixel-wordmark.js';

export function setupWordmark(hero) {
  const stage = hero.querySelector('[data-name-art]');
  const artworks = [...stage.querySelectorAll('[data-name-variant]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hold = Number(hero.dataset.wordmarkHoldMs);
  const matrixSize = Number(hero.dataset.bayerSize);
  let active = artworks.findIndex((item) => !item.hidden);
  let inView = false;
  let initialReady = false;
  let remaining = hold;
  let start = 0;
  let timer = null;
  let waiting = false;
  let nextImage;

  const nextIndex = () => (active + 1) % artworks.length;
  const canPlay = () => initialReady && inView && !document.hidden && !motion.matches;

  function preload(index) {
    const image = artworks[index].querySelector('img');
    image.loading = 'eager';
    return image.decode().then(() => true, () => false);
  }

  function updatePixel(artwork = artworks[active]) {
    if (artwork.dataset.nameVariant === 'pixel') renderPixelWordmark(artwork, matrixSize);
  }

  function syncTimer() {
    if (!canPlay()) {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(0, remaining - (performance.now() - start));
      }
      return;
    }

    nextImage ??= preload(nextIndex());
    if (timer !== null || waiting) return;
    start = performance.now();
    timer = setTimeout(advance, remaining);
  }

  async function advance() {
    timer = null;
    remaining = 0;
    waiting = true;
    const decoded = await nextImage;
    waiting = false;
    if (!canPlay()) return;

    if (decoded) {
      const next = nextIndex();
      const artwork = artworks[next];
      artwork.hidden = false;
      updatePixel(artwork);
      artworks[active].hidden = true;
      active = next;
    }
    nextImage = null;
    remaining = hold;
    syncTimer();
  }

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncTimer();
  });
  visibility.observe(stage);
  new ResizeObserver(() => updatePixel()).observe(stage);
  document.addEventListener('visibilitychange', syncTimer);
  motion.addEventListener('change', syncTimer);
  preload(active).then((decoded) => {
    initialReady = decoded;
    if (decoded) updatePixel();
    syncTimer();
  });
}
