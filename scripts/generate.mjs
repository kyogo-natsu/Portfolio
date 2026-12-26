import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home } from '../content/home.js';
import { experiments, labIntro } from '../content/lab.js';
import { projects } from '../content/projects.js';
import { detailPage, homePage, infoPage, labPage, notFoundPage, workPage } from '../src/templates/pages.js';

export async function generatePages() {
  const projectsBySlug = new Map(projects
    .filter((project) => project.slug && project.status !== 'placeholder')
    .map((project) => [project.slug, project]));
  const featured = home.featuredProjectSlugs.map((slug) => projectsBySlug.get(slug)).filter(Boolean);
  const pages = new Map([
    ['index.html', homePage(featured)],
    ['work/index.html', workPage(projects)],
    ['info/index.html', infoPage()],
    ['lab/index.html', labPage(experiments, labIntro)],
    ['404.html', notFoundPage()],
  ]);

  for (const [items, directory, section] of [
    [projects, 'projects', 'work'],
    [experiments, 'lab', 'lab'],
  ]) {
    for (const item of items) {
      if (!item.slug || item.status === 'placeholder') continue;
      if (item.team && !item.contributions?.length) {
        throw new Error(`Add personal contributions for team project: ${item.title}`);
      }
      const path = `${directory}/${item.slug}/index.html`;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || pages.has(path)) {
        throw new Error(`Invalid or duplicate page slug: ${item.slug}`);
      }
      pages.set(path, detailPage(item, section));
    }
  }

  return Promise.all([...pages].map(async ([page, html]) => {
    const path = fileURLToPath(new URL(`../${page}`, import.meta.url));
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, html);
    return path;
  }));
}
