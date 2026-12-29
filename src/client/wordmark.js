const exitDurationMs = 420;

export function setupWordmark(hero) {
  const stage = hero.querySelector('[data-name-art]');
  const artworks = [...stage.querySelectorAll('[data-name-variant]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hold = Number(hero.dataset.wordmarkHoldMs);
  const entrance = stage.getAnimations().find((animation) => animation.animationName === 'home-section-enter');
  let introPending = Boolean(entrance);
  if (introPending) hero.setAttribute('data-wordmark-sequencing', '');
  let active = artworks.findIndex((item) => !item.hidden);
  let inView = false;
  let initialReady = false;
  let entranceStarted = !entrance || entrance.currentTime >= entrance.effect.getTiming().delay;
  let remaining = hold;
  let start = 0;
  let timer = null;
  let waiting = false;
  let nextImage;
  let exitAnimation = null;

  const nextIndex = () => (active + 1) % artworks.length;
  const canPlay = () => entranceStarted && initialReady && inView && !document.hidden && !motion.matches;
  const showIntro = () => hero.setAttribute('data-wordmark-intro-ready', '');

  function preload(index) {
    const image = artworks[index].querySelector('img');
    image.loading = 'eager';
    return image.decode().then(() => true, () => false);
  }

  function syncTimer() {
    const playing = canPlay();
    hero.toggleAttribute('data-wordmark-playing', playing);
    if (!playing) {
      if (exitAnimation && motion.matches) {
        exitAnimation.cancel();
        exitAnimation = null;
      } else if (exitAnimation?.playState === 'running') {
        exitAnimation.pause();
      }
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(0, remaining - (performance.now() - start));
      }
      if (motion.matches) {
        artworks[active].removeAttribute('data-wordmark-entering');
        remaining = hold;
      }
      return;
    }

    if (exitAnimation) {
      if (exitAnimation.playState === 'finished') showNext();
      else if (exitAnimation.playState === 'paused') exitAnimation.play();
      return;
    }

    nextImage ??= preload(nextIndex());
    if (timer !== null || waiting) return;

    const artwork = artworks[active];
    if (!artwork.hasAttribute('data-wordmark-entering')) {
      artwork.setAttribute('data-wordmark-entering', '');
      const entranceAnimations = artwork.getAnimations({ subtree: true });
      const entranceEndTimes = entranceAnimations.map((animation) => animation.effect.getComputedTiming().endTime);
      if (introPending) {
        introPending = false;
        Promise.allSettled(entranceAnimations.map((animation) => animation.finished)).then(showIntro);
      }
      remaining = Math.max(0, ...entranceEndTimes) + hold;
    }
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

    if (!artworks[active].hasAttribute('data-wordmark-entering')) {
      syncTimer();
      return;
    }

    if (!decoded) {
      nextImage = null;
      remaining = hold;
      syncTimer();
      return;
    }

    exitAnimation = artworks[active].animate([
      { filter: 'blur(0px)', opacity: 1 },
      { filter: 'blur(3px)', opacity: .86, offset: .42 },
      { filter: 'blur(9px)', opacity: 0 },
    ], { duration: exitDurationMs, easing: 'ease-in-out', fill: 'forwards' });
    exitAnimation.finished.then(syncTimer, () => {});
  }

  function showNext() {
    const outgoing = artworks[active];
    outgoing.hidden = true;
    outgoing.removeAttribute('data-wordmark-entering');
    exitAnimation.cancel();
    exitAnimation = null;
    active = nextIndex();
    artworks[active].hidden = false;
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
  if (!entranceStarted) {
    stage.addEventListener('animationstart', () => {
      entranceStarted = true;
      syncTimer();
    }, { once: true });
  }
  preload(active).then((decoded) => {
    initialReady = decoded;
    if (!decoded && introPending) {
      introPending = false;
      entrance.finished.then(showIntro, showIntro);
    }
    syncTimer();
  });
}
