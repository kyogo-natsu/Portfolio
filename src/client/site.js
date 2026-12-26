const work = document.querySelector('[data-work-list]');
const returnLink = document.querySelector('[data-work-return]');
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
if (returnLink && detailSource === 'home') {
  returnLink.href = '/#work';
  returnLink.querySelector('span:last-child').textContent = 'Back to selected work';
}

if (returnLink && detailSource === 'work') {
  const state = savedWork();
  if (state) {
    const url = new URL(returnLink.href);
    if (state.category !== 'all') url.searchParams.set('category', state.category);
    url.searchParams.set('return', 'work');
    returnLink.href = url.href;
  }
}

const picker = document.querySelector('[data-name-picker]');
if (picker) {
  const artwork = document.querySelector('[data-name-art]');
  const variants = [...document.querySelectorAll('[data-name-variant]')];
  picker.closest('label').hidden = false;
  picker.addEventListener('change', () => {
    const visual = variants.find((variant) => variant.dataset.nameVariant === picker.value);
    if (visual) artwork.replaceChildren(visual.content.cloneNode(true));
  });
}

const marquee = document.querySelector('.marquee');
if (marquee) {
  const toggle = marquee.querySelector('.marquee-toggle');
  let pausedByUser = false;
  let inView = true;
  const setPlayState = () => marquee.classList.toggle('is-paused', pausedByUser || !inView);
  marquee.classList.add('is-enabled');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    toggle.setAttribute('aria-pressed', String(pausedByUser));
    setPlayState();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setPlayState();
    });
    observer.observe(marquee);
  }
}
