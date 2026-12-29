import { categories, categoryLabels } from '../../content/categories.js';
import { profile } from '../../content/profile.js';
import { navLabels } from './nav-labels.js';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => entities[char]);
export const categoryText = (ids = []) => esc(ids.map((id) => categoryLabels[id]).join(' / '));
export const projectTags = (item) => item.tags ? esc(item.tags.join(' · ')) : categoryText(item.categories);
const arrowDirections = { '→': 'right', '←': 'left', '↑': 'up', '↓': 'down', '↗': 'diagonal' };
export const arrow = (glyph) => `<span class="arrow arrow--${arrowDirections[glyph]}" aria-hidden="true"></span>`;

function navLabel(label) {
  const artwork = navLabels[label];
  return `<svg class="nav-label" width="${artwork.width}" height="1000" viewBox="0 0 ${artwork.width} 1000" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="${artwork.path}"/>
  </svg>`;
}

export function contactList() {
  const { email, linkedin, resume } = profile.contact;
  const contacts = [
    [email || 'Email', email && `mailto:${email}`],
    ['LinkedIn', linkedin],
    ['Resume', resume],
  ];

  return `<ul class="contact-list" role="list">${contacts.map(([label, href]) =>
    href
      ? `<li><a class="contact-link" href="${esc(href)}">${esc(label)} ${arrow('↗')}</a></li>`
      : `<li>${esc(label)} <span class="contact-status">Pending</span></li>`,
  ).join('')}</ul>`;
}

export function shell({ title, description, current, body, bodyClass = current === 'home' ? 'home-page' : '', themeColor = '#080808' }) {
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
  <meta name="theme-color" content="${esc(themeColor)}">
  <title>${esc(title ? `${title} — ${profile.name}` : `${profile.name} — Design Portfolio`)}</title>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/src/styles/site.css">
  <script type="module" src="/src/client/site.js"></script>
</head>
<body id="top"${bodyClass ? ` class="${esc(bodyClass)}"` : ''}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="header">
    <nav class="nav wrap" aria-label="Main navigation">
      <a class="nav-brand" href="${current === 'home' ? '#top' : '/#top'}" aria-label="${esc(profile.name)}">${navLabel('Mingqing')}</a>
      <ul class="nav-links">${links.map(([label, href]) =>
        `<li><a href="${href}" aria-label="${label}"${current === label.toLowerCase() ? ' aria-current="page"' : ''}>${navLabel(label)}</a></li>`,
      ).join('')}</ul>
    </nav>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer class="site-footer">
    <div class="wrap footer">
      <a href="/#top">${esc(profile.fullName)}<span class="footer-divider"> |</span> <span class="footer-line">Portfolio</span></a>
      <a class="footer-about" href="/info/#contact">About &amp; <span class="footer-line">Contact</span></a>
    </div>
  </footer>
</body>
</html>`;
}

const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function pixelRevealMask() {
  const cell = 6;
  const tile = bayerMatrix.length * cell;
  const squares = bayerMatrix.flatMap((row, y) => row.map((rank, x) =>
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

function pageTitleRevealMask({ width, height }) {
  const rows = 5;
  const rowHeight = 1 / rows;
  const tileWidth = rowHeight * height / width;
  const cellWidth = tileWidth / bayerMatrix.length;
  const cellHeight = rowHeight / bayerMatrix.length;
  const patterns = Array.from({ length: rows }, (_, row) => {
    const cells = bayerMatrix.flatMap((ranks, y) => ranks.map((rank, x) =>
      `<rect x="${x * cellWidth}" y="${y * cellHeight}" width="${cellWidth}" height="${cellHeight}" style="--piece-delay: ${row * 115 + rank * 15}ms"/>`,
    )).join('');
    return `<pattern id="page-title-bayer-${row}" data-bayer-row width="${tileWidth}" height="${rowHeight}" patternUnits="userSpaceOnUse" fill="white">${cells}</pattern>`;
  }).join('');
  const bands = Array.from({ length: rows }, (_, row) =>
    `<rect y="${row * rowHeight}" width="1" height="${rowHeight}" fill="url(#page-title-bayer-${row})"/>`,
  ).join('');

  return `<svg class="wordmark-mask" width="0" height="0" aria-hidden="true">
    <defs>
      ${patterns}
      <mask id="page-title-pixel-mask" x="0" y="0" width="1" height="1" maskContentUnits="objectBoundingBox">${bands}</mask>
    </defs>
  </svg>`;
}

export function pageTitle(label, artwork, id) {
  const idAttribute = id ? ` id="${esc(id)}"` : '';
  return `<h1${idAttribute} class="page-title-art" data-pixel-page-title>
    <span class="sr-only">${esc(label)}</span>
    <img src="${esc(artwork.src)}" width="${esc(artwork.width)}" height="${esc(artwork.height)}" alt="" fetchpriority="high" decoding="async">
    ${pageTitleRevealMask(artwork)}
  </h1>`;
}

function collageRevealMask() {
  // Trace the joins in the 720 × 242 artwork, keeping the star in its own region.
  const seams = [
    [[0, 0], [0, 242]],
    [[174, 0], [176, 94], [175, 154], [167, 175], [171, 242]],
    [[210, 0], [214, 76], [224, 94], [250, 100], [250, 138], [245, 169], [249, 242]],
    [[355, 0], [353, 73], [335, 97], [309, 119], [277, 147], [286, 191], [286, 242]],
    [[438, 0], [439, 97], [421, 118], [419, 173], [435, 188], [438, 242]],
    [[458, 0], [461, 109], [469, 121], [473, 174], [468, 188], [475, 242]],
    [[542, 0], [540, 60], [531, 102], [515, 157], [527, 178], [530, 242]],
    [[584, 0], [591, 62], [624, 70], [624, 123], [592, 150], [579, 174], [565, 242]],
    [[720, 0], [720, 242]],
  ];
  const delays = [0, 215, 105, 365, 485, 590, 455, 780];
  const pieces = delays.map((delay, i) => {
    const points = [...seams[i], ...seams[i + 1].slice().reverse()]
      .map(([x, y]) => `${(x / 720).toFixed(5)},${(y / 242).toFixed(5)}`).join(' ');
    return `<polygon points="${points}" style="--piece-delay: ${delay}ms"/>`;
  }).join('');

  return `<svg class="wordmark-mask" width="0" height="0" aria-hidden="true">
    <defs>
      <mask id="wordmark-collage-mask" x="0" y="0" width="1" height="1" maskContentUnits="objectBoundingBox" fill="white">
        ${pieces}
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
      ${id === 'collage' ? collageRevealMask() : ''}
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
          const cover = item.featuredCovers?.default ?? (!placeholders ? item.cover : null);
          const showCover = cover && (cover.type !== 'video' || cover.poster);
          const alternate = showCover ? item.featuredCovers?.alternate : null;
          const alternateFit = alternate?.fit === 'contain' ? ' featured-media-alternate--contain' : '';
          const alternateBackdrop = alternate?.backdrop === 'dark' ? ' featured-media-alternate--dark' : '';
          const alternatePosition = alternate?.position
            ? ` style="--featured-alternate-position: ${esc(alternate.position)}"`
            : '';
          const coverSizes = { sizes: '(min-width: 760px) 75vh, 92vw' };
          const tags = item.tags ?? item.categories.map((id) => categoryLabels[id]);
          return `<article class="featured-card">
          <a class="featured-link" href="${projectUrl(item, true, 'home')}">
            <div class="featured-caption">
              <h3>${esc(item.title)}</h3>
              <ul class="featured-tags" role="list">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>
            </div>
            <div class="featured-media"${showCover ? '' : ' aria-hidden="true"'}>
              ${showCover ? cardMedia(cover, coverSizes) : ''}
              ${alternate ? `<span class="featured-media-alternate${alternateFit}${alternateBackdrop}" aria-hidden="true"${alternatePosition}>${cardMedia({ ...alternate, alt: '' }, coverSizes)}</span>` : ''}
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
    const autoplay = item.autoplay ? ' data-viewport-autoplay' : item.loop !== false ? ' data-looping-video' : '';
    return `<video controls muted playsinline${item.loop === false ? '' : ' loop'}${autoplay} preload="none" width="${esc(item.width)}" height="${esc(item.height)}"
      ${item.poster ? `poster="${esc(item.poster)}"` : ''} aria-label="${esc(item.alt)}">
      <source src="${esc(item.src)}"${item.mime ? ` type="${esc(item.mime)}"` : ''}>
      ${item.captions ? `<track kind="captions" src="${esc(item.captions.src)}" srclang="${esc(item.captions.lang || 'en')}" label="${esc(item.captions.label || 'English')}">` : ''}
    </video>`;
  }
  const image = `<img src="${esc(item.src)}" width="${esc(item.width)}" height="${esc(item.height)}" alt="${esc(item.alt)}"
    ${item.srcset ? `srcset="${esc(item.srcset)}" sizes="${esc(sizes)}"` : ''}
    ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  if (!item.still) return image;
  return `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${esc(item.still)}">${image}</picture>`;
}

function cardMedia(item, options) {
  if (item?.type === 'video' && item.poster) {
    return media({ ...item, type: 'image', src: item.poster, srcset: null }, options);
  }
  return media(item, options);
}

export function projectArtwork(artwork, layers, options) {
  const main = cardMedia(artwork, options);
  if (!layers?.length) return main;
  return `<span class="project-art-stack">
    <span class="project-art-front">${main}</span>
    ${layers.map((layer) => `<span class="project-art-layer" aria-hidden="true"><img src="/media/work-layers/${esc(layer)}.webp" alt="" loading="lazy" decoding="async"></span>`).join('')}
  </span>`;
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
  const meta = isWork || item.tags ? projectTags(item) : esc(item.summary);
  const description = `<div class="card-caption">
    <div><${heading} class="card-title">${esc(item.title)}</${heading}>
      ${item.showCardSummary ? `<p class="card-summary">${esc(item.summary)}</p>` : ''}
      ${meta ? `<p>${meta}</p>` : ''}
    </div>
    ${href ? arrow('↗') : placeholder ? '<span class="card-status">Placeholder</span>' : ''}
  </div>`;
  const artwork = isWork ? item.workCover ?? item.cover : item.cover;
  const layers = isWork ? item.workLayers : null;
  const artRatio = isWork && !layers?.length && item.preserveCoverRatio && artwork?.width && artwork?.height
    ? ` style="--card-ratio: ${esc(artwork.width)} / ${esc(artwork.height)}"`
    : '';
  const cover = artwork?.type === 'video' && !artwork.poster && href
    ? `<div class="card-media">${media(artwork)}</div>`
    : null;
  const artworkOptions = { priority: isWork && index === 0, sizes: layers ? '(min-width: 760px) min(32vw, 520px), 65vw' : undefined };
  const inside = `${cover ? '' : `<div class="card-media"${artRatio}>${projectArtwork(artwork, layers, artworkOptions) || (item.previewLabel ? `<div class="interaction-media-slot">${esc(item.previewLabel)}</div>` : '')}</div>`}${description}`;

  return `<article class="card${placeholder ? ' card--placeholder' : ''}"${isWork ? ` data-categories="${esc(item.categories.join(' '))}"` : ''}>
    ${cover || ''}
    ${href ? `<a class="card-link" href="${esc(href)}"${isWork ? ' data-project-link' : ''}>${inside}</a>` : inside}
  </article>`;
}

export function actionLink(href, label, glyph = '↗', attrs = '') {
  return href ? `<a class="action button-face" href="${esc(href)}"${attrs}>${esc(label)} ${arrow(glyph)}</a>` : '';
}
