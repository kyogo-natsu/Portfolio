function measureArtwork(image) {
  const sample = document.createElement('canvas');
  const scale = Math.min(1, 640 / Math.max(image.naturalWidth, image.naturalHeight));
  sample.width = Math.max(1, Math.round(image.naturalWidth * scale));
  sample.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = sample.getContext('2d', { willReadFrequently: true });
  const { width, height } = sample;
  if (!context) return { x: 0, y: 0, w: 1, h: 1 };
  context.drawImage(image, 0, 0, width, height);
  const data = context.getImageData(0, 0, width, height).data;
  let left = width;
  let right = -1;
  let top = height;
  let bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] < 8) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < left) return { x: 0, y: 0, w: 1, h: 1 };
  const x = Math.max(0, left - 1);
  const y = Math.max(0, top - 1);
  return {
    x: x / width,
    y: y / height,
    w: (Math.min(width, right + 2) - x) / width,
    h: (Math.min(height, bottom + 2) - y) / height,
  };
}

function sizeArtwork(artwork, image) {
  const frame = artwork.querySelector('.wordmark-image');
  if (frame.hasAttribute('data-sized')) return;
  // Read alpha to measure the artwork; display the untouched PNG rather than the measurement buffer.
  const { x, y, w, h } = measureArtwork(image);
  frame.style.setProperty('--art-ratio', (image.naturalWidth * w) / (image.naturalHeight * h));
  frame.style.setProperty('--image-width', `${100 / w}%`);
  frame.style.setProperty('--image-height', `${100 / h}%`);
  frame.style.setProperty('--image-left', `${-100 * x / w}%`);
  frame.style.setProperty('--image-top', `${-100 * y / h}%`);
  frame.style.setProperty('--image-bg-x', `${w === 1 ? 0 : 100 * x / (1 - w)}%`);
  frame.style.setProperty('--image-bg-y', `${h === 1 ? 0 : 100 * y / (1 - h)}%`);
  frame.style.setProperty('--image-url', `url("${image.currentSrc}")`);
  frame.setAttribute('data-sized', '');
}

export function setupWordmark(hero) {
  const stage = hero.querySelector('[data-name-art]');
  const artworks = [...stage.querySelectorAll('[data-name-variant]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hold = Number(hero.dataset.wordmarkHoldMs);
  stage.style.setProperty('--wordmark-hold', `${hold}ms`);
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
    const artwork = artworks[index];
    const image = artwork.querySelector('img');
    image.loading = 'eager';
    return image.decode().then(() => {
      sizeArtwork(artwork, image);
      return true;
    }, () => false);
  }

  function syncTimer() {
    hero.toggleAttribute('data-wordmark-paused', !canPlay());
    if (!canPlay()) {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(0, remaining - (performance.now() - start));
      }
      return;
    }

    if (artworks.length < 2) return;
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
      artworks[active].classList.remove('is-playing');
      artworks[active].hidden = true;
      artwork.hidden = false;
      artwork.classList.add('is-playing');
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
  document.addEventListener('visibilitychange', syncTimer);
  motion.addEventListener('change', syncTimer);
  preload(active).then((decoded) => {
    initialReady = decoded;
    if (decoded) artworks[active].classList.add('is-playing');
    syncTimer();
  });
}
