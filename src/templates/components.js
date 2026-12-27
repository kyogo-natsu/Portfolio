import { categories, categoryLabels } from '../../content/categories.js';
import { profile } from '../../content/profile.js';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => entities[char]);
export const categoryText = (ids = []) => esc(ids.map((id) => categoryLabels[id]).join(' / '));
export const projectTags = (item) => item.tags ? esc(item.tags.join(' · ')) : categoryText(item.categories);
const arrowDirections = { '→': 'right', '←': 'left', '↑': 'up', '↓': 'down', '↗': 'diagonal' };
export const arrow = (glyph) => `<span class="arrow arrow--${arrowDirections[glyph]}" aria-hidden="true"></span>`;

export function shell({ title, description, current, body }) {
  const links = [
    ['Work', '/work/'],
    ['Lab', '/lab/'],
    ['Info', '/info/'],
  ];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(description || profile.intro)}">
  <meta name="theme-color" content="#faf9f6">
  <title>${esc(title ? `${title} — ${profile.name}` : `${profile.name} — Design Portfolio`)}</title>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/src/styles/site.css">
  <script type="module" src="/src/client/site.js"></script>
</head>
<body id="top"${current === 'home' ? ' class="home-page"' : ''}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <nav class="nav wrap" aria-label="Main navigation">
      <a class="nav-brand" href="${current === 'home' ? '#top' : '/#top'}">${esc(profile.name)}</a>
      <ul class="nav-links">${links.map(([label, href]) =>
        `<li><a href="${href}"${current === label.toLowerCase() ? ' aria-current="page"' : ''}>${label}</a></li>`,
      ).join('')}</ul>
    </nav>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer class="site-footer">
    <div class="wrap footer">
      <a href="/#top">${esc(profile.fullName)}<span class="footer-divider"> |</span> <span class="footer-line">Portfolio</span></a>
      <a href="/info/">About &amp; <span class="footer-line">Contact</span></a>
    </div>
  </footer>
</body>
</html>`;
}

function pixelRevealMask() {
  const bayer = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];
  const cell = 6;
  const tile = bayer.length * cell;
  const squares = bayer.flatMap((row, y) => row.map((rank, x) =>
    `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" style="--bayer-rank: ${rank}"/>`,
  )).join('');

  return `<svg class="wordmark-mask" width="0" height="0" aria-hidden="true">
    <defs>
      <pattern id="wordmark-pixel-pattern" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse" fill="white">${squares}</pattern>
      <mask id="wordmark-pixel-mask" x="0" y="0" width="1" height="1" maskContentUnits="userSpaceOnUse">
        <rect width="100vw" height="100vh" fill="url(#wordmark-pixel-pattern)"/>
      </mask>
    </defs>
  </svg>`;
}

export function nameVisual(id, visual, active) {
  return `<span class="wordmark-layer" data-name-variant="${esc(id)}"${active ? '' : ' hidden'} aria-hidden="true">
    <span class="wordmark-image">
      <img src="${esc(visual.src)}" width="${esc(visual.width)}" height="${esc(visual.height)}" alt=""
        ${visual.small ? `srcset="${esc(visual.small)} 720w, ${esc(visual.src)} ${esc(visual.width)}w" sizes="(min-width: 760px) min(82vw, 65rem), 84vw"` : ''}
        ${active ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      ${id === 'pixel' ? pixelRevealMask() : ''}
    </span>
  </span>`;
}

export function marquee(label) {
  const group = `<div class="marquee-group" data-scroll-group>${Array.from({ length: 6 }, () =>
    `<span>${esc(label)}</span>`,
  ).join('')}</div>`;
  return `<div class="marquee">
    <div class="marquee-viewport strip-viewport" data-scroll-direction="right" aria-hidden="true">
      <div class="strip-track">${group}</div>
    </div>
  </div>`;
}

export function featuredStrip(projects, { placeholders = false } = {}) {
  return `<div class="featured-viewport strip-viewport" data-scroll-direction="left">
    <div class="strip-track">
      <div class="featured-group" data-scroll-group>
        ${projects.map((item) => {
          const cover = !placeholders && item.cover && (item.cover.type !== 'video' || item.cover.poster);
          const tags = item.tags ?? item.categories.map((id) => categoryLabels[id]);
          return `<article class="featured-card">
          <a class="featured-link" href="${projectUrl(item, true, 'home')}">
            <div class="featured-caption">
              <h3>${esc(item.title)}</h3>
              <ul class="featured-tags" role="list">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>
            </div>
            <div class="featured-media${item.featuredCoverFit === 'cover' ? ' featured-media--crop' : ''}"${cover ? '' : ' aria-hidden="true"'}>
              ${cover ? cardMedia(item.cover, { sizes: '(min-width: 760px) 75vh, 92vw' }) : ''}
            </div>
            ${arrow('↗')}
          </a>
        </article>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

export function filters() {
  const options = [{ id: 'all', label: 'All' }, ...categories];
  return `<div class="filter-bar">
    <fieldset class="filters" hidden>
      <legend class="sr-only">Filter work by category</legend>
      ${options.map(({ id, label }) => `<label class="filter">
        <input class="sr-only" type="radio" name="work-category" value="${esc(id)}"${id === 'all' ? ' checked' : ''}>
        <span class="button-face">${esc(label)}</span>
      </label>`).join('')}
    </fieldset>
    <p class="work-count" role="status" aria-live="polite"></p>
  </div>`;
}

export function media(item, { priority = false, sizes = '(min-width: 760px) 50vw, 100vw' } = {}) {
  if (!item) {
    return `<div class="media-placeholder">
      <span class="placeholder-corner" aria-hidden="true"></span>
      <span class="placeholder-label">Preview pending</span>
    </div>`;
  }
  if (item.type === 'video') {
    return `<video controls playsinline preload="none" width="${esc(item.width)}" height="${esc(item.height)}"
      ${item.poster ? `poster="${esc(item.poster)}"` : ''} aria-label="${esc(item.alt)}">
      <source src="${esc(item.src)}"${item.mime ? ` type="${esc(item.mime)}"` : ''}>
      ${item.captions ? `<track kind="captions" src="${esc(item.captions.src)}" srclang="${esc(item.captions.lang || 'en')}" label="${esc(item.captions.label || 'English')}">` : ''}
    </video>`;
  }
  return `<img src="${esc(item.src)}" width="${esc(item.width)}" height="${esc(item.height)}" alt="${esc(item.alt)}"
    ${item.srcset ? `srcset="${esc(item.srcset)}" sizes="${esc(sizes)}"` : ''}
    ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function cardMedia(item, options) {
  if (item?.type === 'video' && item.poster) {
    return media({ ...item, type: 'image', src: item.poster, srcset: null }, options);
  }
  return media(item, options);
}

function projectUrl(item, isWork, from) {
  return `/${isWork ? 'projects' : 'lab'}/${encodeURIComponent(item.slug)}/${from ? `?from=${from}` : ''}`;
}

export function card(item, { section = 'work', index = 0, heading = 'h3' } = {}) {
  const placeholder = item.status === 'placeholder';
  const isWork = section === 'work';
  const href = item.slug && !placeholder
    ? projectUrl(item, isWork)
    : (placeholder ? null : item.demo);
  const meta = isWork ? projectTags(item) : esc(item.summary);
  const description = `<div class="card-caption">
    <div><${heading} class="card-title">${esc(item.title)}</${heading}>${meta ? `<p>${meta}</p>` : ''}</div>
    ${href ? arrow('↗') : placeholder ? '<span class="card-status">Placeholder</span>' : ''}
  </div>`;
  const cover = item.cover?.type === 'video' && !item.cover.poster && href
    ? `<div class="card-media">${media(item.cover)}</div>`
    : null;
  const inside = `${cover ? '' : `<div class="card-media">${cardMedia(item.cover, { priority: isWork && index === 0 })}</div>`}${description}`;

  return `<article class="card${placeholder ? ' card--placeholder' : ''}"${isWork ? ` data-categories="${esc(item.categories.join(' '))}"` : ''}>
    ${cover || ''}
    ${href ? `<a class="card-link" href="${esc(href)}"${isWork ? ' data-project-link' : ''}>${inside}</a>` : inside}
  </article>`;
}

export function actionLink(href, label, glyph = '↗', attrs = '') {
  return href ? `<a class="action button-face" href="${esc(href)}"${attrs}>${esc(label)} ${arrow(glyph)}</a>` : '';
}
