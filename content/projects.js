import { archiveCover, archiveRollover, blueCaseStudy } from './blue.js';
import {
  carepathPortfolio, marriagePortfolio, miningPortfolio, otherPortfolio,
  pixelAnimationPortfolio, weedPortfolio, wherePortfolio, zodiacPortfolio,
} from './legacy-projects.js';

const sleepPhoto = (name, alt, height = 1440) => ({
  type: 'image',
  src: `/media/enough-hours-enough-rest/${name}.webp`,
  srcset: `/media/enough-hours-enough-rest/${name}-mobile.webp 800w, /media/enough-hours-enough-rest/${name}.webp 2560w`,
  width: 2560,
  height,
  alt,
});
const sleepCover = sleepPhoto('accordion-cover', 'The blue and pink sleep booklet unfolded into a long accordion on a light backdrop.', 1707);
const sleepHover = sleepPhoto('accordion-hover', 'The sleep booklet standing open with its pink history spread in front of blue panels.', 1707);
const sleepFoldout = sleepPhoto('full-foldout', 'The sleep booklet fully unfolded, showing its accordion structure and illustrated data panels.');

// The array order is the display order in every category.
export const projects = [
  {
    slug: 'carepath',
    title: 'CarePath',
    categories: ['branding', 'digital', 'editorial'],
    tags: ['Brand Identity', 'UI/UX Design', 'Information Design'],
    summary: 'Patient-facing information about the emergency department journey, supported by a brand identity and an interface prototype.',
    ...carepathPortfolio,
  },
  {
    slug: 'the-blue-i-could-not-keep',
    title: 'The Blue I Can’t Keep',
    categories: ['digital', 'editorial'],
    tags: ['Editorial Design', 'Web Design', 'Creative Coding', 'Photography'],
    summary: 'A physical archive of memories from a trip to Japan, explored through editorial design and an interactive website.',
    featuredCovers: { default: archiveCover, alternate: { ...archiveRollover, position: 'center 75%' } },
    workCover: archiveCover,
    caseStudy: blueCaseStudy,
    cover: {
      type: 'image',
      src: '/media/blue/preview.webp',
      srcset: '/media/blue/preview-mobile.webp 640w, /media/blue/preview.webp 1200w',
      width: 1200,
      height: 630,
      alt: 'A ring-bound zine opened to a yellow page and a blue collage of a building, waves, and moon phases.',
    },
  },
  {
    slug: 'new-chinese-zodiac',
    title: 'New Chinese Zodiac',
    categories: ['branding', 'editorial'],
    tags: ['Brand Identity', 'Character Design', 'Editorial Design'],
    summary: 'A character and visual system for the twelve Chinese zodiac animals, extended into stamps, a visual dictionary, and a calendar.',
    ...zodiacPortfolio,
  },
  {
    slug: 'weed-museum',
    title: 'Weed Museum',
    categories: ['branding', 'editorial'],
    tags: ['Brand Identity', 'Wayfinding', 'Exhibition Graphics'],
    summary: 'A museum identity and wayfinding system that starts from a non-anthropocentric perspective.',
    ...weedPortfolio,
  },
  {
    slug: 'enough-hours-enough-rest',
    title: 'Enough Hours, Enough Rest?',
    showSummary: false,
    categories: ['editorial'],
    tags: ['Data Visualization', 'Information Design', 'Editorial Design'],
    summary: 'A foldout publication about how long we sleep and what shapes the quality of our rest.',
    cover: sleepCover,
    featuredCovers: { alternate: sleepHover },
    blocks: [
      {
        type: 'text',
        heading: 'About the booklet',
        text: [
          'How many hours of sleep did you get last night? Enough Hours, Enough Rest? is a foldout booklet that starts with this familiar question and looks at what shapes the way we sleep. It moves from recommended sleep duration to sleep across different ages, historical periods, and places, then brings the focus back to the social conditions and everyday experiences that influence our own rest.',
          'The folded format lets readers move through the booklet one panel at a time or open several panels to see them side by side. Charts, maps, and archival collage give each topic a distinct visual form, while deep blue, lilac, and turquoise tie the panels together. The booklet closes with a prompt to consider one’s own sleep, bringing the wider story back to a routine we experience every night.',
        ],
      },
      { type: 'text', heading: 'The physical foldout' },
      sleepPhoto('booklet-cover', 'The closed blue and lilac sleep booklet with bold die-cut cover lettering.'),
      sleepFoldout,
      { type: 'text', heading: 'Selected spreads' },
      sleepPhoto('sleep-across-ages', 'The table of contents beside a bar chart comparing sleep duration across age groups.'),
      sleepPhoto('recommended-sleep', 'An open spread on recommended sleep for adults, illustrated with a clock diagram.'),
      sleepPhoto('sleep-through-history', 'A hand holds the pink Sleep Through History spread with an illustrated timeline.'),
      sleepPhoto('sleep-around-the-world', 'The folded booklet transitions from the sleep-history timeline to a world map of sleep practices.'),
      { type: 'text', heading: 'The folded form' },
      sleepPhoto('standing-foldout', 'The accordion booklet standing up, with data panels on age, geography, and social structures.'),
      sleepPhoto('booklet-in-the-round', 'A close-up of the standing booklet with pink Good Night lettering and overlapping blue panels.'),
    ],
  },
  {
    slug: 'where-we-live',
    title: 'Where We Live',
    showSummary: false,
    categories: ['editorial'],
    tags: ['Data Visualization', 'Information Design', 'Poster Design'],
    summary: 'Three posters visualizing scale from Earth to the Solar System and the Milky Way.',
    ...wherePortfolio,
  },
  {
    slug: 'pre-made-marriage',
    title: 'Pre-made Marriage',
    categories: ['editorial'],
    tags: ['Graphic Design', 'Installation', 'Editorial Design'],
    summary: 'A graphic installation that uses the rituals of ordering and serving pre-made meals to examine pressure around marriage.',
    ...marriagePortfolio,
  },
  {
    slug: 'a-silent-mining-disaster',
    title: 'A Silent Mining Disaster',
    categories: ['editorial'],
    tags: ['Experimental Publication', 'Editorial Design'],
    summary: 'An experimental publication that makes the progression of black lung disease tangible through material and sequencing.',
    ...miningPortfolio,
  },
  {
    slug: 'pixel-style-animation-project',
    title: 'Pixel-style Animation Project',
    categories: ['digital'],
    tags: ['Motion Design', 'Pixel Art'],
    summary: 'Two pixel-style animated advertisements for YayaLe Children’s Toothpaste and Pop Mart.',
    ...pixelAnimationPortfolio,
  },
  {
    slug: 'other-projects',
    title: 'Other Projects',
    categories: ['branding', 'editorial'],
    tags: ['Brand Design', 'Magazine Design'],
    summary: 'Selected work from the Echo Bites visual identity and a team magazine design project.',
    ...otherPortfolio,
  },
];
