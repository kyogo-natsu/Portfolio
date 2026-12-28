import { blueCaseStudy } from './blue.js';

const { book } = blueCaseStudy;

export const experiments = [
  {
    slug: book.slug,
    title: 'The Blue I Can’t Keep — Interactive Book',
    summary: book.text,
    cover: book.cover,
    demo: book.href,
    source: book.source,
    blocks: [
      {
        type: 'text',
        heading: 'Reading modes',
        text: [
          'The web edition brings the ring-bound book into a 3D viewer. Readers can turn the pages, zoom into the artwork, or switch to a reading view.',
          'The final cover has a cutout that reveals the water image beneath it. Reading view preserves that reveal.',
        ],
      },
      { ...book.preview, caption: 'Opening the cover and turning through the first spreads' },
      { type: 'link', href: '/projects/the-blue-i-could-not-keep/', label: 'View the original project' },
    ],
  },
];
export const labIntro = 'Explorations in TouchDesigner, interaction prototypes, creative coding, and motion typography.';
