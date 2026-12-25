// The array order is the display order in every category.
export const projects = [
  {
    slug: 'the-blue-i-could-not-keep',
    title: 'The Blue I Could Not Keep',
    categories: ['digital', 'editorial'],
    summary: 'An interactive zine about a journey I took, self-doubt, and finding a little room to exist.',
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
    title: 'Branding project',
    categories: ['branding'],
    status: 'placeholder',
  },
];
