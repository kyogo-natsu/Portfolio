import { blueCaseStudy } from './blue.js';

const { book } = blueCaseStudy;

export const experiments = [
  {
    slug: book.slug,
    title: 'The Blue I Can’t Keep — Interactive Book',
    tags: ['Creative Coding', '3D Interaction', 'Editorial Design'],
    summary: book.text,
    cover: book.preview,
    demo: book.href,
    source: book.source,
    blocks: [
      {
        type: 'text',
        heading: 'Technology',
        text: [
          'I built the browser-based reader in JavaScript with Three.js and WebGL. Custom page geometry models the thickness of each sheet and the holes around the two binding rings. As a page turns, the bound edge follows the rings while the rest of the sheet bends.',
        ],
      },
      {
        type: 'text',
        heading: 'Material & shadows',
        text: [
          'I used a matte black tabletop, soft studio lighting, and close contact shadows to give the book weight on screen. The rings and paper edges respond to light, while the printed images retain their original colors.',
        ],
      },
      {
        type: 'text',
        heading: 'Reading controls',
        text: [
          'Click or drag a page to turn it, or use the on-screen arrows or the left and right arrow keys to move backward and forward. The mouse wheel zooms in around the pointer. The magnifier opens a reading view with the original artwork at full resolution.',
        ],
      },
      {
        type: 'text',
        heading: 'The final cutout',
        text: [
          'The inside of the back cover is left blank. A rectangular opening through the yellow back cover reveals the water image on the page beneath it. The opening is built into the 3D geometry, so its edges catch light and cast a shadow. The reading view preserves the same reveal.',
        ],
      },
      { type: 'link', href: '/projects/the-blue-i-could-not-keep/', label: 'View the original project' },
    ],
  },
];
export const labIntro = 'Explorations in TouchDesigner, interaction prototypes, creative coding, and motion typography.';
