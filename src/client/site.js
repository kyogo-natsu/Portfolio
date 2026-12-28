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
