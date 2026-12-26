const bayer = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];
const yellow = [245, 252, 71];
const lime = [193, 248, 49];
const green = [79, 232, 35];

function createPixelSweep(panel, direction, degrees, duration) {
  const canvas = panel.querySelector('canvas');
  const image = panel.querySelector('img');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return () => {};

  const { width, height } = canvas;
  const slope = Math.tan(degrees * Math.PI / 180);
  let pixels;
  let mask;
  let loading;
  let enabled = false;
  let frame = null;
  let start = null;
  let lastPaint = null;

  function paint(time) {
    frame = null;
    if (!enabled) return;
    if (start === null) start = time;
    if (lastPaint === null || time - lastPaint >= 62) {
      const phase = ((time - start) % duration) / duration;
      const center = (phase * 1.72 - .36) * width;
      const angled = direction.value === 'horizontal' ? 0 : slope;
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const index = (y * width + x) * 4;
          if (!mask[index + 3]) continue;
          const position = x + (y - height / 2) * angled;
          const distance = Math.max(0, 1 - Math.abs(position - center) / (width * .32));
          const density = distance * distance;
          const threshold = (bayer[(y % 4) * 4 + x % 4] + .5) / 16;
          const color = threshold < density * .18 ? green : threshold < density * .68 ? lime : yellow;
          pixels.data[index] = color[0];
          pixels.data[index + 1] = color[1];
          pixels.data[index + 2] = color[2];
          pixels.data[index + 3] = mask[index + 3];
        }
      }
      context.putImageData(pixels, 0, 0);
      canvas.hidden = false;
      lastPaint = time;
    }
    frame = requestAnimationFrame(paint);
  }

  direction.addEventListener('change', () => {
    start = null;
    lastPaint = null;
  });

  return async (play) => {
    enabled = play;
    if (!play) {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      start = null;
      lastPaint = null;
      canvas.hidden = true;
      return;
    }
    loading ??= image.decode().then(() => {
      context.drawImage(image, 0, 0, width, height);
      mask = context.getImageData(0, 0, width, height).data;
      pixels = context.createImageData(width, height);
    }).catch(() => {});
    await loading;
    if (enabled && pixels && frame === null) frame = requestAnimationFrame(paint);
  };
}

export function setupWordmark(hero) {
  const controls = hero.querySelector('[data-name-controls]');
  const sweepControl = hero.querySelector('[data-sweep-control]');
  const direction = hero.querySelector('[data-sweep]');
  const artworks = [...hero.querySelectorAll('[data-name-variant]')];
  const options = [...controls.querySelectorAll('input[name="wordmark"]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const runPixels = createPixelSweep(
    artworks.find((item) => item.dataset.nameVariant === 'pixel'),
    direction,
    Number(hero.dataset.sweepDegrees),
    Number(hero.dataset.sweepDuration),
  );

  let active = artworks.find((item) => !item.hidden);
  let inView = true;
  let ticket = 0;
  let transition;

  function updateEffects() {
    const isPixel = active.dataset.nameVariant === 'pixel';
    sweepControl.toggleAttribute('data-inactive', !isPixel);
    runPixels(isPixel && inView && !document.hidden && !motion.matches);
  }

  async function select(next) {
    const selection = ++ticket;
    transition?.cancel();
    if (next === active) return;
    const image = next.querySelector('img');
    image.loading = 'eager';
    try {
      await image.decode();
    } catch {
      if (selection === ticket) {
        options.find(({ value }) => value === active.dataset.nameVariant).checked = true;
      }
      return;
    }
    if (selection !== ticket) return;

    if (!motion.matches) {
      transition = active.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, fill: 'forwards' });
      await transition.finished.catch(() => {});
      if (selection !== ticket) return;
    }

    active.hidden = true;
    active.classList.remove('is-entering');
    transition?.cancel();
    active = next;
    active.hidden = false;
    if (!motion.matches) {
      active.classList.add('is-entering');
      transition = active.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 230, easing: 'ease-out' });
    }
    updateEffects();
  }

  controls.hidden = false;
  controls.addEventListener('change', (event) => {
    if (event.target.name !== 'wordmark') return;
    select(artworks.find((item) => item.dataset.nameVariant === event.target.value));
  });
  const viewport = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateEffects();
  });
  viewport.observe(hero.querySelector('[data-name-art]'));
  motion.addEventListener('change', () => {
    if (motion.matches) transition?.finish();
    updateEffects();
  });
  document.addEventListener('visibilitychange', updateEffects);
  updateEffects();
}
