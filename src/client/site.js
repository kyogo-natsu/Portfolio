import { setupWordmark } from './wordmark.js';
import { setupHomeStrips } from './home-strips.js';

const work = document.querySelector('[data-work-list]');
const returnLinks = document.querySelectorAll('[data-work-return]');
const snapshotKey = 'mingqing-work-return';

function savedWork() {
  try {
    return JSON.parse(sessionStorage.getItem(snapshotKey));
  } catch {
    return null;
  }
}

if (work) {
  const filters = work.querySelector('.filters');
  const options = [...filters.querySelectorAll('input')];
  const cards = [...work.querySelectorAll('[data-categories]')];
  const count = work.querySelector('.work-count');
  const empty = work.querySelector('[data-work-empty]');
  const url = new URL(location.href);
  let selected = 'all';

  function showCategory(category) {
    selected = options.some((option) => option.value === category) ? category : 'all';
    for (const option of options) option.checked = option.value === selected;
    let published = 0;
    let visible = 0;
    for (const card of cards) {
      card.hidden = selected !== 'all' && !card.dataset.categories.split(' ').includes(selected);
      if (card.hidden) continue;
      visible += 1;
      if (!card.classList.contains('card--placeholder')) published += 1;
    }
    count.textContent = `${published} ${published === 1 ? 'project' : 'projects'}`;
    empty.hidden = visible > 0;
  }

  function snapshot() {
    return { category: selected, scroll: window.scrollY };
  }

  function restorePosition(y) {
    if (typeof y === 'number') requestAnimationFrame(() => window.scrollTo(0, y));
  }

  const restore = url.searchParams.get('return') === 'work' ? savedWork() : null;
  const isHistoryReturn = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (restore || isHistoryReturn) work.removeAttribute('data-index-entrance');
  showCategory(restore?.category ?? url.searchParams.get('category'));
  filters.hidden = false;

  if (url.searchParams.has('return')) {
    url.searchParams.delete('return');
    history.replaceState(history.state, '', url);
    restorePosition(restore?.scroll);
  } else if (isHistoryReturn) {
    restorePosition(history.state?.work?.scroll);
  }

  filters.addEventListener('change', (event) => {
    showCategory(event.target.value);
    const next = new URL(location.href);
    if (selected === 'all') next.searchParams.delete('category');
    else next.searchParams.set('category', selected);
    history.replaceState({ ...history.state, work: snapshot() }, '', next);
  });

  work.addEventListener('click', (event) => {
    const link = event.target.closest('[data-project-link]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const detail = new URL(link.href);
    const state = snapshot();
    try {
      sessionStorage.setItem(snapshotKey, JSON.stringify(state));
      detail.searchParams.set('from', 'work');
    } catch {
      // Browser history still provides a return path when storage is unavailable.
    }
    history.replaceState({ ...history.state, work: state }, '');
    event.preventDefault();
    location.assign(detail);
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      showCategory(new URL(location.href).searchParams.get('category'));
      restorePosition(history.state?.work?.scroll);
    }
  });
}

const detailSource = new URL(location.href).searchParams.get('from');
if (returnLinks.length && detailSource === 'work') {
  const state = savedWork();
  if (state) {
    for (const link of returnLinks) {
      const url = new URL(link.href);
      if (state.category !== 'all') url.searchParams.set('category', state.category);
      url.searchParams.set('return', 'work');
      link.href = url.href;
    }
  }
}

const pixelTitle = document.querySelector('[data-pixel-page-title]');
if (pixelTitle && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const titleReady = pixelTitle.querySelector('img').decode();
  const aboutIntro = document.querySelector('.info-intro');
  const indexIntro = pixelTitle.closest('[data-index-entrance]');
  if (aboutIntro && !location.hash) {
    Promise.allSettled([titleReady, aboutIntro.querySelector('img').decode()]).then(([title]) => {
      if (title.status === 'fulfilled') pixelTitle.setAttribute('data-title-revealing', '');
      aboutIntro.setAttribute('data-about-entering', '');
    });
  } else if (indexIntro) {
    Promise.allSettled([titleReady]).then(([title]) => {
      if (title.status === 'fulfilled') pixelTitle.setAttribute('data-title-revealing', '');
      indexIntro.setAttribute('data-index-entering', '');
      const contentAnimations = indexIntro.getAnimations({ subtree: true })
        .filter((animation) => animation.animationName === 'about-enter');
      Promise.allSettled(contentAnimations.map((animation) => animation.finished)).then(() => {
        indexIntro.removeAttribute('data-index-entrance');
        indexIntro.removeAttribute('data-index-entering');
      });
    });
  } else {
    titleReady.then(
      () => pixelTitle.setAttribute('data-title-revealing', ''),
      () => {},
    );
  }
}

const wordmark = document.querySelector('[data-wordmark]');
if (wordmark) setupWordmark(wordmark);

const detail = document.querySelector('.project-detail-page .detail');
if (detail && !location.hash && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const blocks = detail.querySelectorAll(`
    :scope > :not(.blue-project-section, .interaction-walkthrough, .project-gallery-tiles, [aria-labelledby="interaction-demo"]),
    :scope > .blue-project-section > :not(.blue-project-gallery),
    .blue-project-gallery > *,
    :scope > [aria-labelledby="interaction-demo"] > *,
    :scope > .interaction-walkthrough > :not(.interaction-clips),
    .interaction-clips > *,
    .project-gallery-tiles > .card > .project-gallery-trigger
  `);
  const restoredPosition = window.scrollY > 0
    || performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const observer = new IntersectionObserver((entries) => {
    const entering = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    for (const [index, { target }] of entering.entries()) {
      target.style.setProperty('--detail-reveal-delay', `${Math.min(index, 4) * 85}ms`);
      target.dataset.detailReveal = 'shown';
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px 24px 0px' });

  for (const block of blocks) {
    const bounds = block.getBoundingClientRect();
    if (bounds.bottom <= 0 || (restoredPosition && bounds.top < window.innerHeight)) continue;
    block.dataset.detailReveal = 'pending';
    observer.observe(block);
  }
}

for (const trigger of document.querySelectorAll('[data-project-open]')) {
  const viewer = document.getElementById(trigger.dataset.projectOpen);
  const scroller = viewer.querySelector('.project-viewer-scroll');
  const gallery = viewer.querySelector('[data-project-gallery]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  trigger.addEventListener('click', () => {
    const tile = trigger.getBoundingClientRect();
    viewer.showModal();
    scroller.scrollTop = 0;
    for (const image of viewer.querySelectorAll('[data-book-stage] img')) image.loading = 'eager';
    if (!reducedMotion.matches) {
      const frame = viewer.getBoundingClientRect();
      const edges = [tile.top - frame.top, frame.right - tile.right, frame.bottom - tile.bottom, tile.left - frame.left];
      const inset = edges.map((edge) => `${Math.max(0, edge)}px`).join(' ');
      viewer.animate([{ clipPath: `inset(${inset})` }, { clipPath: 'inset(0px)' }], {
        duration: 410,
        easing: 'cubic-bezier(.22, 1, .36, 1)',
      });
    }
  });
  viewer.querySelector('[data-project-jump]')?.addEventListener('click', () => {
    gallery.focus({ preventScroll: true });
    scroller.scrollTo({ top: gallery.offsetTop, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
}

for (const book of document.querySelectorAll('[data-project-book]')) {
  const stage = book.querySelector('[data-book-stage]');
  const sheets = [...stage.children];
  const [previous, nextButton] = book.querySelectorAll('[data-book-turn]');
  const position = book.querySelector('[data-book-position]');
  const viewer = book.closest('dialog');
  const crossfade = book.hasAttribute('data-book-crossfade');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let page = 0;
  let turning = false;
  let touchStart;

  function preloadNext() {
    const image = sheets[page + 1]?.querySelector('img');
    if (image) image.loading = 'eager';
  }

  if (!viewer) {
    const first = sheets[0].querySelector('img');
    if (first.complete) preloadNext();
    else first.addEventListener('load', preloadNext, { once: true });
  }

  async function turn(delta) {
    const next = page + delta;
    if (turning || next < 0 || next >= sheets.length) return;
    turning = true;
    await sheets[next].querySelector('img').decode().catch(() => {});
    if (viewer && !viewer.open) {
      turning = false;
      return;
    }
    const outgoing = sheets[page];
    const incoming = sheets[next];
    page = next;
    incoming.hidden = false;
    if (!viewer) preloadNext();
    position.textContent = `${page + 1} / ${sheets.length}`;
    previous.setAttribute('aria-disabled', String(page === 0));
    nextButton.setAttribute('aria-disabled', String(page === sheets.length - 1));
    if (reducedMotion.matches) {
      outgoing.hidden = true;
      turning = false;
      return;
    }

    outgoing.setAttribute('data-book-turning', '');
    outgoing.setAttribute('aria-hidden', 'true');
    const origin = delta > 0 ? 'left center' : 'right center';
    const timing = { duration: crossfade ? 420 : 340, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' };
    let animations;
    if (crossfade) {
      stage.setAttribute('data-book-crossfading', '');
      animations = [
        outgoing.animate({ opacity: [1, 0] }, timing),
        incoming.animate({ opacity: [0, 1] }, timing),
      ];
    } else {
      animations = [outgoing.animate([
        { transform: 'perspective(1250px) rotateY(0deg)', transformOrigin: origin, opacity: 1 },
        { transform: `perspective(1250px) rotateY(${delta * -82}deg)`, transformOrigin: origin, opacity: 0 },
      ], timing)];
    }
    await Promise.allSettled(animations.map((animation) => animation.finished));
    outgoing.hidden = true;
    outgoing.removeAttribute('data-book-turning');
    outgoing.removeAttribute('aria-hidden');
    stage.removeAttribute('data-book-crossfading');
    for (const animation of animations) animation.cancel();
    turning = false;
  }

  previous.addEventListener('click', () => turn(-1));
  nextButton.addEventListener('click', () => turn(1));
  (viewer ?? book).addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      turn(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' && event.isPrimary) touchStart = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener('pointerup', (event) => {
    if (!touchStart || !event.isPrimary) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => { touchStart = undefined; });
}

const homeStrips = document.querySelector('[data-home-strips]');
if (homeStrips) setupHomeStrips(homeStrips);

const iconCycle = document.querySelector('[data-icon-cycle]');
if (iconCycle && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    iconCycle.toggleAttribute('data-icon-playing', entry.isIntersecting);
  });
  observer.observe(iconCycle);
}

const uiDemos = document.querySelectorAll('[data-ui-demo]');
if (uiDemos.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .15) continue;
      observer.unobserve(entry.target);
      const screens = [...entry.target.querySelectorAll('img')];
      for (const screen of screens) screen.loading = 'eager';
      Promise.allSettled(screens.map((screen) => screen.decode())).then(() => {
        entry.target.setAttribute('data-ui-revealed', '');
      });
    }
  }, { threshold: .15 });

  for (const demo of uiDemos) {
    // For restored scroll positions, leave artwork already above the viewport visible.
    if (demo.getBoundingClientRect().bottom <= 0) continue;
    demo.setAttribute('data-ui-ready', '');
    observer.observe(demo);
  }
}

const loopingVideos = document.querySelectorAll('[data-looping-video], [data-viewport-autoplay]');
if (loopingVideos.length) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const userPaused = new WeakSet();
  const syncVideo = (video) => {
    if (document.hidden || !visible.has(video)) video.pause();
    else if (video.paused && !reducedMotion.matches && !userPaused.has(video)) video.play().catch(() => {});
  };
  const syncVideos = () => loopingVideos.forEach(syncVideo);
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target;
      const threshold = video.hasAttribute('data-viewport-autoplay') ? 0.2 : 0;
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) visible.add(video);
      else visible.delete(video);
      syncVideo(video);
    }
  }, { threshold: [0, 0.2] });
  for (const video of loopingVideos) {
    if (video.hasAttribute('data-viewport-autoplay')) {
      video.addEventListener('pause', () => {
        if (visible.has(video) && !document.hidden && !reducedMotion.matches) userPaused.add(video);
      });
      video.addEventListener('play', () => userPaused.delete(video));
    }
    observer.observe(video);
  }
  document.addEventListener('visibilitychange', syncVideos);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) for (const video of loopingVideos) video.pause();
    else syncVideos();
  });
}
