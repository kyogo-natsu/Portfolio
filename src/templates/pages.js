import { home } from '../../content/home.js';
import { profile } from '../../content/profile.js';
import { actionLink, arrow, card, categoryText, esc, filters, marquee, media, nameVisual, shell } from './components.js';

const paragraphs = (lines = []) => lines.map((line) => `<p>${esc(line)}</p>`).join('');

export function homePage(projects) {
  const variants = Object.entries(home.nameVisuals);
  const visualPicker = variants.length > 1 ? `<label class="visual-picker" hidden>Name artwork
    <select data-name-picker>${variants.map(([id, visual]) => `<option value="${esc(id)}"${id === home.activeNameVisual ? ' selected' : ''}>${esc(visual.label ?? id)}</option>`).join('')}</select>
  </label>` : '';
  return shell({
    current: 'home',
    body: `
      <section class="hero wrap" aria-label="Introduction">
        <div class="hero-art" data-name-art>${nameVisual(profile.name, home.nameVisuals[home.activeNameVisual])}</div>
        <p>${esc(profile.intro)}</p>
        ${visualPicker}
        ${visualPicker ? variants.map(([id, visual]) =>
          `<template data-name-variant="${esc(id)}">${nameVisual(profile.name, visual)}</template>`,
        ).join('') : ''}
      </section>
      <section id="work" class="work" aria-labelledby="work-title">
        <h2 id="work-title" class="sr-only">Selected Work</h2>
        ${marquee('Selected Work')}
        <div class="wrap work-content">
          ${filters()}
          <div class="card-grid">${projects.map((project, index) => card(project, { index })).join('')}</div>
          <p class="empty" data-work-empty${projects.length ? ' hidden' : ''}>No projects in this category yet.</p>
        </div>
      </section>`,
  });
}

function detailBlock(block) {
  if (block.type === 'text') {
    return `<section class="detail-text">
      <h2>${esc(block.heading)}</h2><div>${paragraphs(block.text)}</div>
    </section>`;
  }
  return `<figure class="detail-media">
    ${media(block, { sizes: '(min-width: 1280px) 1152px, 92vw' })}
    ${block.caption ? `<figcaption>${esc(block.caption)}</figcaption>` : ''}
  </figure>`;
}

export function detailPage(item, section = 'work') {
  const isWork = section === 'work';
  return shell({
    current: isWork ? null : 'lab',
    title: item.title,
    description: item.summary,
    body: `<article class="detail wrap">
      <a class="back-link" href="${isWork ? '/#work' : '/lab/'}"${isWork ? ' data-work-return' : ''}>${arrow('←')} Back to ${isWork ? 'work' : 'Lab'}</a>
      <header class="detail-heading">
        ${isWork ? `<p class="eyebrow">${categoryText(item.categories)}</p>` : ''}
        <h1>${esc(item.title)}</h1>
        ${item.summary ? `<p class="lede">${esc(item.summary)}</p>` : ''}
        <div class="actions">
          ${actionLink(item.demo, 'Try It Live')}
          ${actionLink(item.source, 'Source on GitHub')}
        </div>
      </header>
      ${item.cover ? `<div class="detail-media">${media(item.cover, { priority: true, sizes: '(min-width: 1280px) 1152px, 92vw' })}</div>` : ''}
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
    body: `<section class="wrap inner-page">
      <header class="inner-heading"><h1>Lab</h1><p class="lede">${esc(intro)}</p></header>
      ${experiments.length
        ? `<div class="card-grid">${experiments.map((item) => card(item, { section: 'lab' })).join('')}</div>`
        : '<p class="empty">No experiments published yet.</p>'}
    </section>`,
  });
}

export function infoPage() {
  const { email, linkedin, instagram, resume } = profile.contact;
  const contactActions = [
    actionLink(email && `mailto:${email}`, 'Email'),
    actionLink(linkedin, 'LinkedIn'),
    actionLink(instagram, 'Instagram'),
    actionLink(resume, 'Download résumé', '↓', ' download'),
  ].filter(Boolean);
  return shell({
    title: 'Info',
    current: 'info',
    body: `<section class="wrap inner-page">
      <header class="inner-heading"><h1>About me</h1></header>
      <div class="info-copy">${paragraphs(profile.about)}</div>
      <div class="info-grid">
        <section>
          <h2>Education &amp; design background</h2>
          ${profile.education.length
            ? `<ul class="education">${profile.education.map((entry) => `<li>${esc(entry)}</li>`).join('')}</ul>`
            : '<p>Education details are pending.</p>'}
        </section>
        <section>
          <h2>Contact &amp; résumé</h2>
          ${contactActions.length ? `<div class="actions">${contactActions.join('')}</div>` : '<p>Contact details and résumé are pending.</p>'}
        </section>
      </div>
    </section>`,
  });
}

export function notFoundPage() {
  return shell({
    title: 'Page not found',
    body: `<section class="wrap inner-page"><h1>Page not found</h1>${actionLink('/', 'Go to homepage', '→')}</section>`,
  });
}
