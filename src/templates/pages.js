import { home } from '../../content/home.js';
import { profile } from '../../content/profile.js';
import { actionLink, arrow, card, contactList, esc, featuredStrip, filters, marquee, media, nameVisual, pageTitle, projectTags, shell } from './components.js';

const paragraphs = (lines = []) => lines.map((line) => `<p>${esc(line)}</p>`).join('');
const detailTheme = { bodyClass: 'project-detail-page' };

export function homePage(featured) {
  const variants = Object.entries(home.nameVisuals);
  return shell({
    current: 'home',
    body: `
      <div class="home-screen">
        <section class="hero" aria-label="Introduction" data-wordmark data-wordmark-hold-ms="${esc(home.nameVisualHoldMs)}"><div class="wrap hero-content">
          <h1 class="hero-art" data-name-art>
            <span class="sr-only">${esc(profile.name)}</span>
            ${variants.map(([id, visual]) => nameVisual(id, visual, id === home.activeNameVisual)).join('')}
          </h1>
          <p>${esc(profile.intro)}</p>
        </div></section>
        <section id="work" class="featured-section" data-home-strips aria-labelledby="work-title">
          <h2 id="work-title" class="sr-only">Selected Work</h2>
          ${marquee('Selected Work')}
          ${featured.length ? featuredStrip(featured, { placeholders: home.featuredCoverPlaceholders }) : ''}
        </section>
      </div>
      <div class="featured-actions">${actionLink('/work/', 'View my work', '→')}</div>`,
  });
}

export function workPage(projects) {
  return shell({
    title: 'Work',
    current: 'work',
    body: `<section class="wrap inner-page" data-work-list data-index-entrance aria-labelledby="work-page-title">
      <header class="work-heading">${pageTitle('Work', { src: '/media/titles/work.png', width: 1968, height: 538 }, 'work-page-title')}</header>
      ${filters()}
      <div class="card-grid">${projects.map((project, index) => card(project, { index, heading: 'h2' })).join('')}</div>
      <p class="empty" data-work-empty${projects.length ? ' hidden' : ''}>No projects in this category yet.</p>
    </section>`,
  });
}

function detailText(heading, text, id) {
  const title = `<h2${id ? ` id="${esc(id)}"` : ''}>${esc(heading)}</h2>`;
  return `<section class="detail-text">
    ${title}${text?.length ? `<div>${paragraphs(text)}</div>` : ''}
  </section>`;
}

function detailBlock(block) {
  if (block.type === 'flipbook') {
    return `<section class="detail-media blue-zine-reader" aria-label="${esc(block.title)}">
      ${projectFlipbook(block.items, `<h3 class="blue-zine-title">${esc(block.title)}</h3>`, true)}
    </section>`;
  }
  if (block.type === 'placeholder') {
    return `<div class="detail-media detail-preview-placeholder">
      <span class="placeholder-corner" aria-hidden="true"></span>
      <p class="placeholder-label">${esc(block.label)} · Preview pending</p>
    </div>`;
  }
  if (block.type === 'link') {
    return `<div class="detail-media">${actionLink(block.href, block.label)}</div>`;
  }
  if (block.type === 'icon-cycle') {
    return `<figure class="detail-media icon-cycle" role="img" aria-label="${esc(block.label)}" data-icon-cycle>
      ${block.items.map((item) => media({ ...item, alt: '' })).join('')}
    </figure>`;
  }
  if (block.type === 'image-grid') {
    const layout = block.layout === 'spreads' || block.layout === 'pair' ? ` detail-image-grid--${block.layout}` : '';
    const sizes = block.layout === 'pair' ? '(min-width: 1280px) 560px, (min-width: 760px) 45vw, 92vw' : '(min-width: 760px) 24vw, 46vw';
    return `<ul class="detail-media detail-image-grid${layout}" aria-label="${esc(block.label)}" role="list">
      ${block.items.map((item) => `<li>${media(item, { sizes })}</li>`).join('')}
    </ul>`;
  }
  if (block.type === 'ui-demo') {
    return `<figure class="detail-media ui-demo" data-ui-demo>
      <ol class="ui-demo-screens" role="list" style="--screen-count: ${block.items.length}">
        ${block.items.map((item, index) => `<li style="--screen-delay: ${index === 0 ? 0 : 280 + (index - 1) * 140}ms">
          ${media(item)}
        </li>`).join('')}
      </ol>
      <figcaption>${esc(block.caption)}</figcaption>
    </figure>`;
  }
  if (block.type === 'text') {
    return detailText(block.heading, block.text);
  }
  const image = media(block, { sizes: '(min-width: 1280px) 1152px, 92vw' });
  const { crop } = block;
  const artworkWidth = crop?.width ?? block.width;
  const artworkHeight = crop?.height ?? block.height;
  const frame = crop ? `<div class="detail-media-frame" style="aspect-ratio: ${esc(artworkWidth)} / ${esc(artworkHeight)}; --art-width: ${esc(100 * block.width / artworkWidth)}%; --art-left: ${esc(-100 * crop.x / artworkWidth)}%; --art-top: ${esc(-100 * crop.y / artworkHeight)}%;">${image}</div>` : image;
  return `<figure class="detail-media${artworkHeight > artworkWidth ? ' detail-media--portrait' : ''}${block.nativeSize ? ' detail-media--native' : ''}">
    ${frame}
    ${block.caption ? `<figcaption>${esc(block.caption)}</figcaption>` : ''}
  </figure>`;
}

function workDetailHeading(item) {
  return `<a class="back-link" href="/work/" data-work-return>${arrow('←')} <span>Back to work</span></a>
    <header class="detail-heading">
      <h1>${esc(item.title)}</h1>
      <p class="eyebrow">${projectTags(item)}</p>
    </header>`;
}

function blueDetailPage(item) {
  const { overview, research, archiveText, archiveImages, website, book } = item.caseStudy;
  const fullImage = { sizes: '(min-width: 1280px) 1152px, 92vw' };
  const bookImage = { sizes: '(min-width: 1280px) 560px, (min-width: 760px) 45vw, 92vw' };
  return shell({
    title: item.title,
    description: overview[0],
    ...detailTheme,
    body: `<article class="detail wrap blue-project">
      ${workDetailHeading(item)}
      <div class="detail-media">${media(item.featuredCovers.default, { ...fullImage, priority: true })}</div>
      ${detailText('Overview', overview, 'blue-overview')}
      <section class="blue-project-section" aria-labelledby="blue-research">
        ${detailText('Research', [research.text], 'blue-research')}
        <iframe class="blue-project-research" src="${esc(research.embed)}" title="SATORI — Threads of Memory"
          loading="lazy" sandbox="allow-scripts"></iframe>
      </section>
      <section class="blue-project-section" aria-labelledby="physical-archive">
        ${detailText('Physical Archive', archiveText, 'physical-archive')}
        <div class="blue-project-gallery">${archiveImages.map(detailBlock).join('')}</div>
      </section>
      <section class="blue-project-section" aria-labelledby="digital-website">
        ${detailText('Digital Experience', website.text, 'digital-website')}
        <figure class="blue-project-website-preview">
          ${media(website.preview, fullImage)}
          ${media(website.walkthrough, fullImage)}
          <figcaption class="blue-project-development"><strong>Development</strong><br>${esc(website.development)}</figcaption>
        </figure>
        ${actionLink(website.href, 'Explore the Digital Experience', '↗')}
      </section>
      <section class="blue-project-section" aria-labelledby="interactive-book">
        ${detailText('Related Experiment — Interactive Book', [book.text], 'interactive-book')}
        <div class="blue-project-book-media">
          ${media(book.cover, bookImage)}
          ${media(book.preview, bookImage)}
        </div>
        ${actionLink(`/lab/${book.slug}/`, 'View the Experiment in Lab', '↗')}
      </section>
      <div class="blue-project-return">
        <a class="back-link" href="/work/" data-work-return>${arrow('←')} <span>Back to work</span></a>
      </div>
    </article>`,
  });
}

function interactionStudyPage(item) {
  const { subtitle, introduction, context, demonstration, research, inputs, notes, walkthrough, reflection, credits } = item.interactionStudy;
  return shell({
    current: 'lab',
    title: item.title,
    description: item.summary,
    ...detailTheme,
    body: `<article class="detail wrap interaction-study">
      <a class="back-link" href="/lab/">${arrow('←')} <span>Back to Lab</span></a>
      <header class="detail-heading">
        <h1>${esc(item.title)}</h1>
        <p class="interaction-subtitle">${esc(subtitle)}</p>
        <p class="lede">${esc(introduction)}</p>
      </header>
      <section aria-labelledby="interaction-demo">
        <h2 id="interaction-demo">${esc(demonstration.title)}</h2>
        <figure class="interaction-demo detail-media">
          ${media(demonstration.media)}
          <figcaption>${esc(demonstration.caption)}</figcaption>
        </figure>
      </section>
      <section class="detail-text" aria-labelledby="interaction-research">
        <h2 id="interaction-research">Research → Experiment</h2>
        <div>
          <h3>From Machine Reading to Responsive Text</h3>
          ${paragraphs(research)}
          <dl class="interaction-inputs" aria-label="Three inputs for responsive reading">
            ${inputs.map(({ name, role, detail }) => `<div><dt>${esc(name)}</dt><dd><strong>${esc(role)}</strong> ${esc(detail)}</dd></div>`).join('')}
          </dl>
          <details class="interaction-notes">
            <summary>Research Notes</summary>
            ${notes.map(({ title, text }) => `<h3>${esc(title)}</h3>${paragraphs([text])}`).join('')}
          </details>
        </div>
      </section>
      <section class="interaction-walkthrough" aria-labelledby="interaction-walkthrough">
        <h2 id="interaction-walkthrough">How It Works</h2>
        <div class="interaction-clips">
          ${walkthrough.map((step) => `<figure class="detail-media">
            ${media(step.media)}
            <figcaption><h3>${esc(step.title)}</h3><p>${esc(step.caption)}</p></figcaption>
          </figure>`).join('')}
        </div>
      </section>
      ${detailText('Reflection', reflection)}
      <section class="detail-text" aria-labelledby="interaction-credits">
        <h2 id="interaction-credits">Credits</h2>
        <div>
          ${paragraphs(credits)}
          <dl class="interaction-inputs interaction-context">
            ${context.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
          </dl>
        </div>
      </section>
    </article>`,
  });
}

function projectFlipbook(images, copy, inline = false) {
  return `<div class="project-book" data-project-book${inline ? ' data-book-crossfade' : ''}>
    <div class="project-book-stage" data-book-stage${inline ? ' tabindex="0" role="group" aria-label="Pages. Use the left and right arrow keys to turn pages."' : ''}>
      ${images.map((image, index) => {
        const { width, height } = image.crop ?? image;
        return `<div class="project-book-sheet" style="--sheet-ratio: ${width / height}"${index ? ' hidden' : ''}>${detailBlock(image)}</div>`;
      }).join('')}
    </div>
    <div class="project-book-footer wrap">
      ${copy}
      <div class="project-book-controls">
        <button class="button-face" type="button" data-book-turn="-1" aria-disabled="true">${arrow('←')} Previous<span class="sr-only"> page</span></button>
        <output aria-live="polite" data-book-position>1 / ${images.length}</output>
        <button class="button-face" type="button" data-book-turn="1">Next<span class="sr-only"> page</span> ${arrow('→')}</button>
      </div>
    </div>
  </div>`;
}

function projectGalleryPage(item) {
  return shell({
    title: item.title,
    description: item.summary,
    ...detailTheme,
    body: `<article class="detail wrap">
      ${workDetailHeading(item)}
      <div class="project-gallery-tiles">
        ${item.projectGallery.map((project, index) => {
          const id = esc(project.id);
          const dialogId = `viewer-${id}`;
          const copy = `<header class="project-viewer-copy wrap">
            <div>
              <h2 class="project-viewer-title" id="${id}-title">${esc(project.title)}</h2>
              <p>${esc(project.summary)}</p>
              <span class="project-gallery-tags">${esc(project.tags)}</span>
            </div>
            ${project.flipbook ? '' : `<button class="button-face project-viewer-jump" type="button" data-project-jump>View details ${arrow('↓')}</button>`}
          </header>`;
          return `<section class="card">
            <button class="project-gallery-trigger${project.flipbook ? ' project-gallery-trigger--book' : ''}" type="button" aria-haspopup="dialog" aria-controls="${dialogId}"
              data-project-open="${dialogId}">
              <span class="card-media">${media({ ...project.cover, alt: '' }, {
                priority: index === 0, sizes: '(min-width: 760px) min(46vw, 576px), 92vw',
              })}</span>
              <span class="card-caption">
                <span><span class="card-title">${esc(project.title)}</span><span class="project-gallery-tags">${esc(project.tags)}</span></span>
                <span class="project-gallery-icon">${arrow('↗')}</span>
              </span>
            </button>
            <dialog class="project-viewer${project.flipbook ? ' project-viewer--book' : ''}" id="${dialogId}" aria-labelledby="${id}-title">
              <form method="dialog" class="project-viewer-close"><button class="button-face" autofocus>Close <span aria-hidden="true">×</span></button></form>
              <div class="project-viewer-scroll">
                ${project.flipbook ? projectFlipbook(project.images, copy) : `
                  <div class="project-viewer-hero">
                    ${media(project.cover, { sizes: '100vw' })}
                    ${copy}
                  </div>
                  <div class="project-viewer-gallery wrap" tabindex="-1" data-project-gallery>
                    ${project.images.map(detailBlock).join('')}
                  </div>`}
              </div>
            </dialog>
          </section>`;
        }).join('')}
      </div>
    </article>`,
  });
}

export function detailPage(item, section = 'work') {
  if (item.caseStudy) return blueDetailPage(item);
  if (item.interactionStudy) return interactionStudyPage(item);
  if (item.projectGallery) return projectGalleryPage(item);
  const isWork = section === 'work';
  const cover = item.detailCover ?? item.cover;
  const summary = item.summary && item.showSummary !== false ? detailText('Overview', [item.summary]) : '';
  const actions = item.demo || item.source ? `<div class="actions">
    ${actionLink(item.demo, 'Try It Live')}
    ${actionLink(item.source, 'Source on GitHub')}
  </div>` : '';
  return shell({
    current: isWork ? null : 'lab',
    title: item.title,
    description: item.summary,
    ...detailTheme,
    body: `<article class="detail wrap">
      ${isWork ? workDetailHeading(item) : `
        <a class="back-link" href="/lab/">${arrow('←')} <span>Back to Lab</span></a>
        <header class="detail-heading">
          <h1>${esc(item.title)}</h1>
        </header>`}
      ${cover
        ? `<div class="detail-media${cover.entrance ? ' detail-media--entrance' : ''}">${media(cover, { priority: true, sizes: cover.sizes ?? '(min-width: 1280px) 1152px, 92vw' })}</div>`
        : item.coverPlaceholder ? detailBlock({ type: 'placeholder', label: item.coverPlaceholder }) : ''}
      ${summary}
      ${actions ? `<div class="detail-introduction">${actions}</div>` : ''}
      ${item.contributions?.length ? detailBlock({
        type: 'text', heading: 'My role & contributions', text: item.contributions,
      }) : ''}
      ${(item.blocks ?? []).map(detailBlock).join('')}
    </article>`,
  });
}

export function labPage(experiments, intro) {
  return shell({
    title: 'Lab',
    current: 'lab',
    description: intro,
    body: `<section class="wrap inner-page lab-index" data-index-entrance>
      <header class="inner-heading">${pageTitle('Lab', { src: '/media/titles/lab.png', width: 1345, height: 534 })}<p class="lede">${esc(intro)}</p></header>
      ${experiments.length
        ? `<div class="card-grid">${experiments.map((item) => card(item, { section: 'lab', heading: 'h2' })).join('')}</div>`
        : '<p class="empty">No experiments published yet.</p>'}
    </section>`,
  });
}

export function infoPage() {
  const [opening, ...about] = profile.about;
  return shell({
    title: 'Info',
    current: 'info',
    body: `<section class="wrap inner-page about-page">
      <header class="inner-heading">${pageTitle('About me', { src: '/media/titles/about-me.png', width: 3634, height: 534 })}</header>
      <div class="info-intro">
        ${media({
          type: 'image',
          src: '/media/info/portrait.webp',
          srcset: '/media/info/portrait-mobile.webp 640w, /media/info/portrait.webp 1000w',
          width: 1000,
          height: 1250,
          alt: 'Portrait of Mingqing in fluorescent yellow and pink.',
        }, { sizes: '(max-width: 759px) min(100vw, 20rem), 25rem', priority: true })}
        <div class="info-copy">
          <p class="info-opening">${esc(opening)}</p>
          ${paragraphs(about)}
        </div>
      </div>
      <div class="info-grid">
        <section class="info-section">
          <h2>Tools</h2>
          <ul class="info-list" role="list">${profile.tools.map((tool) => `<li>${esc(tool)}</li>`).join('')}</ul>
        </section>
        <section class="info-section">
          <h2>Design Approach</h2>
          <ul class="info-list" role="list">${profile.approach.map((approach) => `<li>${esc(approach)}</li>`).join('')}</ul>
        </section>
        <section class="info-section">
          <h2>Selected Awards</h2>
          <ul class="award-list" role="list">${profile.awards.map(({ name, distinction, year }) => `<li>
            <h3>${esc(name)}</h3>
            <p class="award-year">${esc(year)}</p>
            <p class="award-distinction">${esc(distinction)}</p>
          </li>`).join('')}</ul>
        </section>
      </div>
      <section class="info-section info-contact" id="contact">
        <h2>Resume &amp; Contact</h2>
        ${contactList()}
      </section>
    </section>`,
  });
}

export function notFoundPage() {
  return shell({
    title: 'Page not found',
    body: `<section class="wrap inner-page"><h1>Page not found</h1>${actionLink('/', 'Go to homepage', '→')}</section>`,
  });
}
