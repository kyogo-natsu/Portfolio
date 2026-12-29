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
  overview: [
    'The Blue I Can’t Keep began with SATORI, a personal narrative I wrote about a solo journey through Japan and the emotional shifts I experienced along the way.',
    'From this writing, I extracted recurring places, emotional states, and symbols, translating them into a visual language through typography, imagery, and composition. I wanted to bring together concrete memories of the journey and the more abstract feelings attached to them—to express how memory fragments, overlaps, and slips out of sequence.',
    'This exploration took shape as a physical archive and an interactive digital archive. Across print and screen, the narrative becomes something readers can handle, navigate, and piece together. Through reading and interaction, I invite them to experience the shifting relationship between place, memory, and emotion.',
  ],
  research: {
    text: 'Threads of Memory traces how passages from SATORI became a visual language. Select a memory to see how places, emotions, and symbols connect the writing to the imagery.',
    embed: '/media/blue/satori-blue-threads.html',
  },
  archiveText: [
    'The physical archive brings photographs, maps, tickets, literary fragments, and a printed zine into a collection of related objects. Different formats preserve the character of each fragment while allowing them to be read together.',
    'Editorial sequencing, typography, and the contrast between blue and yellow connect the materials across the collection. The ring-bound format allows readers to pause, move between pages, and return to individual moments.',
  ],
  archiveImages: [
    image('archive-open', 'The yellow ring-bound book and loose travel fragments arranged across a pale surface.', 1600, 900, true),
    {
      type: 'image-grid',
      layout: 'pair',
      label: 'The printed book cover and travel tickets',
      items: [
        image('studio-book-cover', 'A hand holds the yellow ring-bound book against a softly lit neutral backdrop.', 1440, 1800),
        image('studio-travel-tickets', 'A hand fans out three blue printed travel tickets.', 1440, 1800),
      ],
    },
    {
      type: 'flipbook',
      title: 'Printed Zine',
      items: [
        image('zine-05', 'The Displacement spread with a blue image of the Golden Pavilion.', 2560, 1440),
        image('zine-06', 'The “I felt alive” spread juxtaposes a close-up of an eye and a train interior.', 2560, 1440),
        image('zine-08', 'A blue spread with oversized lettering and a pixelated image.', 2560, 1440),
        image('zine-09', 'A spread pairing yellow text with blue photographs of a forest path.', 2560, 1440),
        image('studio-immersion-spread', 'The open Immersion spread with layered blue typography.', 2080, 1300),
        image('studio-revelation-spread', 'A close-up of the Revelation spread with its binding rings and photograph of sunlight on water.', 2080, 1300),
        image('moon-spread', 'A yellow printed book spread showing the phases of the moon.', 1440, 810),
        image('book-spread', 'The closing blue spread with metallic rings, blue typography, and a photograph of water.', 1360, 1020),
      ],
    },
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
