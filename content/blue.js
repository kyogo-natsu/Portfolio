const image = (name, alt, width, height, responsive = false) => ({
  type: 'image',
  src: `/media/blue/${name}.webp`,
  width,
  height,
  alt,
  ...(responsive ? { srcset: `/media/blue/${name}-mobile.webp 720w, /media/blue/${name}.webp ${width}w` } : {}),
});

export const archiveCover = image('archive', 'The complete travel archive in a clear case, with a yellow ring-bound book and blue printed fragments.', 1600, 900, true);
export const archiveRollover = image('archive-rollover', 'The yellow ring-bound book laid out with photo cards, tickets, and translucent blue pockets.', 1448, 1086, true);

export const blueCaseStudy = {
  introduction: 'The Blue I Can’t Keep transforms a solo journey through Japan into a visual narrative built from fragments of place, memory, and emotion.',
  archiveText: 'The project combines a physical archive of maps, tickets, photographs, a zine, and literary fragments with an interactive digital experience. Across both formats, typography, imagery, color, motion, and interaction create a visual language around the idea of “blue” as a symbol of distance, longing, memory, and change.',
  archiveImages: [
    image('archive-open', 'The yellow ring-bound book and loose travel fragments arranged across a pale surface.', 1600, 900, true),
    image('book-and-tickets', 'The yellow book cover beside close-up photographs of a ticket and blue pages.', 1440, 810),
    image('book-spread', 'An open ring-bound spread with blue typography and a photograph of water.', 1360, 1020),
    image('moon-spread', 'A yellow printed book spread showing the phases of the moon.', 1440, 810),
    image('book-spreads', 'Two views of blue and yellow editorial spreads on a dark wooden surface.', 1440, 810),
    image('book-details', 'Two blue spreads with photography and large lettering, shown on a wooden surface.', 1440, 810),
    {
      type: 'video', src: '/media/blue/zine-walkthrough.mp4', mime: 'video/mp4',
      poster: '/media/blue/zine-walkthrough.webp', width: 1440, height: 810,
      alt: 'Silent walkthrough of the physical ring-bound book and its printed pages.',
      caption: 'Printed zine walkthrough',
    },
  ],
  website: {
    href: 'https://nit-plasma-40024783.figma.site/',
    text: 'The digital experience was developed through AI-assisted coding and vibecoding, allowing me to explore interactive storytelling and motion beyond the limitations of a static editorial format.',
    preview: image('website-devices', 'The digital archive shown on a phone and a laptop, with the Satori landing screen and Revelation chapter.', 1600, 900, true),
  },
  book: {
    text: [
      'The web edition brings the ring-bound book into a 3D viewer. Readers can turn the pages, zoom into the artwork, or switch to a reading view.',
      'The final cover has a cutout that reveals the water image beneath it. Reading view preserves that reveal.',
    ],
    cover: image('interactive-book-cover', 'Yellow cover of the interactive ring-bound zine on the viewer’s dark tabletop.', 1120, 630),
    preview: {
      type: 'video', src: '/media/blue/interactive-book-flip.mp4', mime: 'video/mp4',
      poster: '/media/blue/interactive-book-flip-poster.webp', width: 1280, height: 720,
      alt: 'The interactive ring-bound book opens from its cover and turns through the first spreads.',
    },
  },
  reflection: 'The project connects a physical journey with an inner emotional journey, translating personal feelings into a visual narrative that others can explore and interpret. The physical archive preserves traces of the trip, while the digital experience reconnects these fragments through motion and interaction, extending the narrative across tangible and screen-based encounters. Together, they invite viewers to reflect on how places become memories and how those memories shape our understanding of ourselves.',
};
