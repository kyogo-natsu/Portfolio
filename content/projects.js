import { archiveCover, archiveRollover, blueCaseStudy } from './blue.js';

// The array order is the display order in every category.
export const projects = [
  {
    slug: 'carepath',
    title: 'CarePath',
    categories: ['branding', 'digital', 'editorial'],
    tags: ['Brand Identity', 'UI/UX Design', 'Information Design'],
    summary: 'Patient-facing information about the emergency department journey, supported by a brand identity and an interface prototype.',
  },
  {
    slug: 'the-blue-i-could-not-keep',
    title: 'The Blue I Can’t Keep',
    categories: ['digital', 'editorial'],
    tags: ['Editorial Design', 'Web Design', 'Creative Coding', 'Photography'],
    summary: 'A physical archive of memories from a trip to Japan, explored through editorial design and an interactive website.',
    featuredCoverFit: 'contain',
    featuredCovers: { default: archiveCover, alternate: archiveRollover },
    caseStudy: blueCaseStudy,
    cover: {
      type: 'image',
      src: '/media/blue/preview.webp',
      srcset: '/media/blue/preview-mobile.webp 640w, /media/blue/preview.webp 1200w',
      width: 1200,
      height: 630,
      alt: 'A ring-bound zine opened to a yellow page and a blue collage of a building, waves, and moon phases.',
    },
    demo: 'https://kyogo-natsu.github.io/the-blue-i-cant-keep/',
    source: 'https://github.com/kyogo-natsu/the-blue-i-cant-keep',
    blocks: [
      {
        type: 'text',
        heading: 'Format & interaction',
        text: [
          'The web edition brings the ring-bound book into a 3D viewer. Readers can turn the pages, zoom into the artwork, or switch to a reading view.',
          'The final cover has a cutout that reveals the water image beneath it. Reading view preserves that reveal.',
        ],
      },
      {
        type: 'image',
        src: '/media/blue/immersion.webp',
        width: 1200,
        height: 630,
        alt: 'Two open pages from the zine, with a turquoise gradient and large blue lettering about going to see the sea.',
        caption: 'Immersion spread from the interactive edition',
      },
    ],
  },
  {
    slug: 'new-chinese-zodiac',
    title: 'New Chinese Zodiac',
    categories: ['branding', 'editorial'],
    tags: ['Brand Identity', 'Character Design', 'Editorial Design'],
    summary: 'A character and visual system for the twelve Chinese zodiac animals, extended into stamps, a visual dictionary, and a calendar.',
  },
  {
    slug: 'weed-museum',
    title: 'Weed Museum',
    categories: ['branding', 'editorial'],
    tags: ['Brand Identity', 'Wayfinding', 'Exhibition Graphics'],
    summary: 'A museum identity and wayfinding system that starts from a non-anthropocentric perspective.',
  },
  {
    slug: 'enough-hours-enough-rest',
    title: 'Enough Hours, Enough Rest?',
    categories: ['editorial'],
    tags: ['Data Visualization', 'Information Design', 'Editorial Design'],
    summary: 'A data story about sleep duration and quality of rest, presented through a foldout and a handmade book.',
  },
  {
    slug: 'where-we-live',
    title: 'Where We Live',
    categories: ['editorial'],
    tags: ['Data Visualization', 'Information Design', 'Poster Design'],
    summary: 'Three posters visualizing scale from Earth to the Solar System and the Milky Way.',
  },
];
