export const home = {
  featuredProjectSlugs: [
    'new-chinese-zodiac',
    'weed-museum',
    'carepath',
    'the-blue-i-could-not-keep',
    'enough-hours-enough-rest',
    'where-we-live',
  ],
  featuredCoverPlaceholders: true,
  activeNameVisual: 'collage',
  pixelSweep: { default: 'diagonal', diagonalDegrees: -16, duration: 6800 },
  nameVisuals: {
    collage: {
      label: 'Collage', src: '/media/wordmark/collage.webp', small: '/media/wordmark/collage-720.webp',
      width: 1440, height: 484,
    },
    pixel: { label: 'Pixel', src: '/media/wordmark/pixel.svg', width: 51, height: 10 },
    volume: {
      label: '3D', src: '/media/wordmark/volume.webp', small: '/media/wordmark/volume-720.webp',
      width: 1440, height: 345,
    },
  },
};
