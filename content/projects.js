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
const sleepCover = sleepPhoto('full-foldout', 'The sleep booklet fully unfolded, showing its accordion structure and illustrated data panels.');
const sleepHover = sleepPhoto('standing-foldout', 'The accordion booklet standing up, with data panels on age, geography, and social structures.');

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
        heading: 'Research question',
        text: [
          'Sleep advice often starts with a number. I began this project with the familiar recommendation of seven to nine hours for most adults and asked what that range could tell us about how people actually sleep. As I compared public health guidance with historical accounts and time-use research, I became interested in a second question. How do work schedules, social expectations, and the environments we live in shape the time we have available for rest?',
        ],
      },
      {
        type: 'text',
        heading: 'Selected spreads',
        text: [
          'The booklet opens with a clock-inspired graphic that introduces the recommended sleep range, followed by a contents page and a bar chart comparing average sleep duration across age groups. A two-panel historical collage traces different ways of organizing sleep, from medieval devotional practices to industrial night shifts and contemporary office life. A world map then brings together examples from different communities. The final panels look at work schedules and everyday conditions such as room light, bedroom temperature, and screen use, before inviting readers to keep a one-week sleep diary.',
        ],
      },
      sleepPhoto('recommended-sleep', 'An open spread on recommended sleep for adults, illustrated with a clock diagram.'),
      sleepPhoto('sleep-across-ages', 'The table of contents beside a bar chart comparing sleep duration across age groups.'),
      sleepPhoto('sleep-through-history', 'A hand holds the pink Sleep Through History spread with an illustrated timeline.'),
      sleepPhoto('sleep-around-the-world', 'The folded booklet transitions from the sleep-history timeline to a world map of sleep practices.'),
      {
        type: 'text',
        heading: 'The folded form',
        text: [
          'I combined data visualization with photographic collage, using deep blue to evoke nighttime and soft, hazy lettering to suggest the visual quality of dreams. The shaped cover opens to reveal the first square panel. From there, readers can move through the accordion one spread at a time or unfold several panels to compare them side by side. The historical collage and world map each run across a fold, so opening the spread reveals the full image and the relationships within it.',
        ],
      },
      sleepPhoto('booklet-cover', 'The closed blue and lilac sleep booklet with bold die-cut cover lettering.'),
      sleepPhoto('accordion-cover', 'The blue and pink sleep booklet unfolded into a long accordion on a light backdrop.', 1707),
      sleepHover,
      {
        type: 'text',
        heading: 'A week of observing sleep',
        text: [
          'The project is designed for general readers who want to understand their own sleep patterns. By putting individual experiences alongside examples from different times, places, and working conditions, the booklet gives readers a way to think about both the habits they can adjust and the circumstances that shape their opportunities for rest. The closing diary turns that broader story into something they can observe in their own lives.',
        ],
      },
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
