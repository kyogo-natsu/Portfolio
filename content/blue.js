const image = (name, alt, width, height, responsive = false) => ({
  type: 'image',
  src: `/media/blue/${name}.webp`,
  width,
  height,
  alt,
  ...(responsive ? { srcset: `/media/blue/${name}-mobile.webp 720w, /media/blue/${name}.webp ${width}w` } : {}),
});
const archiveCrop = (name, alt, x, y, width, height) => ({
  ...image(name, alt, 1440, 810),
  crop: { x, y, width, height },
});

export const archiveCover = image('archive', 'The complete travel archive in a clear case, with a yellow ring-bound book and blue printed fragments.', 1600, 900, true);
export const archiveRollover = image('archive-rollover', 'The yellow ring-bound book laid out with photo cards, tickets, and translucent blue pockets.', 1448, 1086, true);

export const blueCaseStudy = {
  overview: [
    'The Blue I Can’t Keep began with SATORI, a personal narrative I wrote about a solo journey through Japan and the emotional shifts I experienced along the way.',
    'From this writing, I extracted recurring places, emotional states, and symbols, translating them into a visual language through typography, imagery, and composition. I wanted to bring together concrete memories of the journey and the more abstract feelings attached to them—to express how memory fragments, overlaps, and slips out of sequence.',
    'This exploration took shape as a physical archive and an interactive digital archive. Across print and screen, the narrative becomes something readers can handle, navigate, and piece together. Through reading and interaction, I invite them to experience the shifting relationship between place, memory, and emotion.',
  ],
  archiveText: [
    'The physical archive brings photographs, maps, tickets, literary fragments, and a printed zine into a collection of related objects. Different formats preserve the character of each fragment while allowing them to be read together.',
    'Editorial sequencing, typography, and the contrast between blue and yellow connect the materials across the collection. The ring-bound format allows readers to pause, move between pages, and return to individual moments.',
  ],
  archiveImages: [
    image('archive-open', 'The yellow ring-bound book and loose travel fragments arranged across a pale surface.', 1600, 900, true),
    archiveCrop('book-and-tickets', 'The yellow ring-bound book held in one hand.', 0, 0, 982, 810),
    archiveCrop('book-and-tickets', 'An open blue and white spread.', 1018, 0, 422, 231),
    archiveCrop('book-and-tickets', 'A hand holds a blue archival ticket.', 1018, 234, 422, 297),
    archiveCrop('book-and-tickets', 'The Revelation spread opened to a photograph of the sea.', 1018, 534, 422, 276),
    image('book-spread', 'An open ring-bound spread with blue typography and a photograph of water.', 1360, 1020),
    image('moon-spread', 'A yellow printed book spread showing the phases of the moon.', 1440, 810),
    archiveCrop('book-spreads', 'The Displacement spread on a dark wooden surface.', 0, 138, 707, 529),
    archiveCrop('book-spreads', 'An open spread with the words “I felt alive” on a dark wooden surface.', 734, 138, 706, 529),
    archiveCrop('book-details', 'An open blue spread with large lettering on wood.', 0, 143, 708, 530),
    archiveCrop('book-details', 'Blue photographic pages on a dark wooden surface.', 736, 143, 704, 530),
    {
      type: 'video', src: '/media/blue/zine-walkthrough.mp4', mime: 'video/mp4',
      poster: '/media/blue/zine-walkthrough.webp', width: 1440, height: 810,
      alt: 'Silent walkthrough of the physical ring-bound book and its printed pages.',
      caption: 'Printed zine walkthrough',
    },
  ],
  website: {
    href: 'https://nit-plasma-40024783.figma.site/',
    text: [
      'The website extends the archive into an interactive narrative. Photographs, text, and visual fragments unfold through movement and interaction, giving the memories a different rhythm from the printed collection.',
      'A shared visual language connects the physical and digital experiences, while the screen offers another way to encounter the material through pacing, transitions, and exploration.',
    ],
    development: 'Designed and developed through AI-assisted coding, with iterative refinement of layout, motion, and interaction.',
    preview: image('website-devices', 'The digital archive shown on a phone and a laptop, with the Satori landing screen and Revelation chapter.', 1600, 900, true),
    walkthrough: {
      ...image('website-walkthrough-wide', 'SATORI walkthrough: selecting Begin opens the map, then the first marker opens a preview of the Constriction chapter.', 1152, 648),
      still: '/media/blue/website-walkthrough-wide-still.webp',
    },
  },
  book: {
    slug: 'interactive-book',
    href: 'https://kyogo-natsu.github.io/the-blue-i-cant-keep/',
    source: 'https://github.com/kyogo-natsu/the-blue-i-cant-keep',
    text: 'A 3D reading experiment based on the printed archive, exploring page movement, materiality, and on-screen reading.',
    cover: image('interactive-book-cover', 'Yellow cover of the interactive ring-bound zine on the viewer’s dark tabletop.', 1120, 630),
    preview: {
      type: 'image', src: '/media/blue/interactive-book-flip.gif',
      still: '/media/blue/interactive-book-cover.webp', width: 1280, height: 720,
      alt: 'The interactive ring-bound book opens from its cover and turns through the first spreads.',
    },
  },
};
