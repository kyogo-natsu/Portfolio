const photo = (folder, name, alt, { width = 1600, height = 900, responsive = false, caption, crop } = {}) => ({
  type: 'image',
  src: `/media/${folder}/${name}.webp`,
  width,
  height,
  alt,
  ...(responsive ? { srcset: `/media/${folder}/${name}-mobile.webp 720w, /media/${folder}/${name}.webp ${width}w` } : {}),
  ...(caption ? { caption } : {}),
  ...(crop ? { crop } : {}),
});

const text = (heading, ...paragraphs) => ({ type: 'text', heading, text: paragraphs });
const carepath = (name, alt, options) => photo('carepath', name, alt, options);
const uiScreen = (id, width, height, alt) => carepath(`ui-${id}`, alt, { width, height });
const uiDemo = (caption, ...items) => ({ type: 'ui-demo', caption: `Surface Designs · ${caption}`, items });
const zodiac = (name, alt, options) => photo('new-chinese-zodiac', name, alt, options);
const weed = (name, alt, options) => photo('weed-museum', name, alt, options);
const where = (name, alt, options) => photo('where-we-live', name, alt, options);

export const carepathPortfolio = {
  cover: carepath('two-phone-mockup', 'Two overlapping phones show the CarePath launch screen and patient dashboard.', { width: 1920, height: 1080, responsive: true }),
  detailCover: {
    ...carepath('handheld-phone', 'A person holds up a phone displaying the CarePath launch screen.', { width: 1920, height: 1080 }),
    srcset: '/media/carepath/handheld-phone-960.webp 960w, /media/carepath/handheld-phone.webp 1920w',
    entrance: true,
    sizes: '(min-width: 1044px) 960px, 92vw',
  },
  featuredCovers: { alternate: carepath('featured-app-icon', 'The CarePath app icon on a phone against an orange backdrop.', { width: 1440, height: 1080, responsive: true }) },
  team: true,
  contributions: ['CarePath is a team project. My contributions included concept development, logo design, and UI design for the patient-facing interface.'],
  showSummary: false,
  blocks: [
    text('Context',
      'During our research into emergency room visits, we identified two sources of stress for patients: uncertain wait times and limited information about what would happen next. These communication gaps can heighten anxiety and contribute to tension between patients and healthcare staff.'),
    {
      type: 'image',
      src: '/media/carepath/logo-spin.gif',
      still: '/media/carepath/logo-spin-still.webp',
      width: 1920,
      height: 1080,
      alt: 'The CarePath symbol spins before the CarePath wordmark appears.',
    },
    text('The concept',
      'CarePath is designed to support clearer communication between patients and care teams throughout an emergency room visit.'),
    carepath('brand-lockups', 'CarePath wordmarks on cream and indigo backgrounds.', { width: 1920, height: 1080 }),
    {
      type: 'icon-cycle',
      label: 'CarePath app icon in cream and indigo',
      items: [
        carepath('app-icon-colors-black-still', 'CarePath app icon on a cream tile.', { width: 960, height: 540 }),
        carepath('app-icon-indigo-black', 'CarePath app icon on an indigo tile.', { width: 960, height: 540 }),
      ],
    },
    carepath('brand-palette-trimmed', 'CarePath’s updated palette with six named brand colors and the Gradual Health gradient.', { width: 1920, height: 1078 }),
    carepath('brand-type', 'The CarePath typography specimen shows Poppins in three weights.', { width: 1920, height: 1080 }),
    carepath('brand-icons-black', 'CarePath interface icons for navigation, symptoms, treatment, and care.', { width: 1920, height: 1080 }),
    text('Two interfaces',
      'CarePath has two components: a patient interface and a staff interface. Patients can navigate symptoms, treatment, and care decisions. Staff can use their interface to coordinate care and share updates throughout the visit.'),
    carepath('two-phone-transparent', 'Two overlapping phones show the CarePath launch screen and patient dashboard.', { width: 1920, height: 1190, responsive: true }),
    text('Patient perspective'),
    uiDemo('Onboarding Process',
      uiScreen('20-1', 383, 769, 'CarePath launch screen on a phone.'),
      uiScreen('24-1', 305, 651, 'Choose the patient or staff interface.'),
      uiScreen('24-2', 305, 651, 'Choose to log in or sign up.'),
      uiScreen('24-3', 304, 649, 'Patient login form.'),
      uiScreen('24-4', 304, 649, 'Patient login form with example credentials.')),
    uiDemo('Home & Symptom Process',
      uiScreen('19-1', 383, 768, 'Patient dashboard on a phone.'),
      uiScreen('23-1', 301, 675, 'Start the symptom assessment.'),
      uiScreen('23-2', 300, 673, 'Describe the symptoms.'),
      uiScreen('23-3', 307, 673, 'Answer follow-up questions about symptoms.'),
      uiScreen('23-4', 301, 675, 'Review the symptom assessment.')),
    uiDemo('Check-in Process',
      uiScreen('18-1', 374, 751, 'The patient is notified that it is their turn.'),
      uiScreen('25-1', 317, 677, 'The patient sees that lab work has been ordered.'),
      uiScreen('25-2', 317, 678, 'Lab results are pending.'),
      uiScreen('25-3', 317, 678, 'The patient continues to track lab results.'),
      uiScreen('25-4', 317, 671, 'The patient sees the completed visit.')),
    text('Staff perspective'),
    uiDemo('Onboarding Process',
      uiScreen('14-1', 339, 680, 'CarePath launch screen on a phone.'),
      uiScreen('14-2', 294, 659, 'Staff welcome and account options.'),
      uiScreen('14-3', 301, 675, 'Staff login form.')),
    uiDemo('Shift Process',
      uiScreen('11-1', 368, 737, 'The staff dashboard on a phone.'),
      uiScreen('11-2', 300, 675, 'Staff shift dashboard.'),
      uiScreen('11-3', 301, 675, 'Staff shift details.'),
      uiScreen('11-4', 300, 675, 'Shift schedule.')),
    uiDemo('New Patients Process',
      uiScreen('new-1', 361, 749, 'The new-patient workflow on a phone.'),
      uiScreen('new-2', 291, 662, 'List of new patients.'),
      uiScreen('new-3', 291, 662, 'New patient overview and tasks.'),
      uiScreen('new-4', 291, 662, 'New patient history and health information.')),
    uiDemo('Current Patients Process',
      uiScreen('13-1', 374, 748, 'The current-patient workflow on a phone.'),
      uiScreen('13-2', 301, 675, 'List of current patients.'),
      uiScreen('13-3', 300, 675, 'Current patient treatment and status.'),
      uiScreen('13-4', 301, 675, 'Patient tasks and basic information.'),
      uiScreen('13-5', 301, 675, 'Detailed patient health history.')),
    uiDemo('Completing Tasks',
      uiScreen('15-1', 378, 759, 'The task workflow on a phone.'),
      uiScreen('15-2', 301, 675, 'Review outstanding patient tasks.'),
      uiScreen('15-3', 301, 674, 'Choose a task for the patient.'),
      uiScreen('15-4', 301, 675, 'Review treatment options for the task.')),
    carepath('ui-app-icon-photo', 'The CarePath app icon on a phone’s home screen.', { width: 1920, height: 1080 }),
    carepath('ui-screen-overview', 'An overview of CarePath interface screens on multiple phones.', { width: 1920, height: 1335 }),
    text('Conclusion', 'By connecting patient and staff perspectives, the project explores how digital design can make healthcare experiences more transparent and supportive, helping patients navigate care with greater clarity and confidence.'),
  ],
};

const zodiacHighRes = { width: 3200, height: 1800, responsive: true };
const zodiacCover = zodiac('dictionary-in-hand-fill', 'A reader holds the illustrated zodiac dictionary open to the Malou spread.', zodiacHighRes);
const zodiacDictionaryCovers = zodiac('dictionary-covers-hd', 'Two overlapping blue covers of the ring-bound zodiac dictionary.', zodiacHighRes);

export const zodiacPortfolio = {
  cover: zodiacCover,
  featuredCovers: {
    alternate: { ...zodiacDictionaryCovers, fit: 'contain' },
  },
  blocks: [
    text('Character design and visual extension',
      'Contemporary young audiences frequently use animals to symbolize personal identity and emotional states. This project reinterprets the traditional zodiac system to reflect modern psychological archetypes rather than inherited mythology.',
      'Twelve new animal symbols were selected through cultural observation and behavioral research. Each character was designed as a scalable vector system adaptable across multiple applications. The identity was extended into stamps, a visual dictionary, and a calendar series to demonstrate system flexibility and cross-media consistency.'),
    zodiac('stamps-hd', 'The full set of twelve character stamps arranged in three rows.', zodiacHighRes),
    {
      type: 'image',
      src: '/media/new-chinese-zodiac/malou-motion.gif',
      still: '/media/new-chinese-zodiac/malou-motion-still.webp',
      nativeSize: true,
      width: 660,
      height: 660,
      alt: 'Malou character animation featuring two monkeys and a ringing phone.',
    },
    zodiac('identity-applications-original', 'Zodiac illustrations applied across the calendar, printed cards, and other objects.', { width: 1920, height: 1080, responsive: true }),
    zodiacDictionaryCovers,
    zodiac('dictionary-photo-board', 'Photos of the illustrated zodiac dictionary, with its fanned pages and three open spreads.', zodiacHighRes),
    text('Conclusion', 'The project translates the shared pressures and emotional experiences of contemporary Chinese youth into a recognizable visual language. By reframing animal memes within the traditional zodiac, it offers a playful way to express difficult feelings, recognize shared experiences, and reflect on the social conditions behind them. It also connects an inherited cultural form with contemporary self-expression, inviting viewers to consider how traditions can evolve to reflect the lives of new generations.'),
  ],
};

export const weedPortfolio = {
  cover: weed('museum-sign', 'Green Weed Museum exhibition sign mounted on a ribbed wall.', { width: 1920, height: 1080, responsive: true }),
  featuredCovers: { alternate: weed('museum-applications', 'The Weed Museum identity on signage, bags, and printed materials.', { width: 1920, height: 1080 }) },
  blocks: [
    text('Museum concept', 'The Weed Museum is a public museum with a core focus on weed. The museum spans four floors, showcasing themes such as the natural growth patterns of wild grass, the impact of human activities on it, and the relationship between future cities and nature. The aim is to inspire visitors to reflect on anthropocentric thinking. Who defines what constitutes “weed”? Can plants be categorized as good or bad? How should we coexist with nature?'),
    text('Visual identity',
      'The project institutionalizes weeds within a museum framework to shift their cultural status from marginal to central.',
      'Visually, the identity system derives from formal observation of weed morphology. The curved contours of leaves and the linear structures of stems were abstracted to construct a custom typeface. Simplified flower forms were reduced into fan-like geometric elements to enrich typographic rhythm and modularity.'),
    weed('logo-and-color', 'Weed Museum logo variations and color swatches.', { width: 1920, height: 1080 }),
    weed('type-system', 'A grid showing the Weed Museum’s custom type system.', { width: 1920, height: 1080 }),
    weed('icons-and-patterns', 'Plant-inspired icons and modular patterns.', { width: 1920, height: 1080 }),
    weed('gallery-guide', 'Museum guide with floor plans and green typographic treatments.', { width: 1918, height: 1080 }),
    weed('printed-guide', 'Three photographs of the finished folded museum guide.', { width: 1920, height: 1080 }),
    weed('exhibition-graphics', 'Museum exhibition graphics and printed pieces shown in context.', { width: 1920, height: 1080 }),
    weed('museum-applications', 'Museum brand applications on bags, signage, and printed materials.', { width: 1920, height: 1080 }),
    weed('digital-guide', 'Mobile screens and printed elements for the museum guide.', { width: 1920, height: 1080 }),
    text('Conclusion',
      'By placing weeds within a formal museum structure, the project challenges anthropocentric classification systems that determine value based on human utility.',
      'It reframes weeds as agents of resilience and ecological intelligence rather than urban intrusions. Through visual institutionalization, the project invites audiences to reconsider how cities might coexist with spontaneous natural systems rather than suppress them.'),
  ],
};

export const wherePortfolio = {
  cover: where('series-in-context', 'Earth, The Solar System, and The Milky Way posters installed together on an outdoor wall.', { height: 1112, responsive: true }),
  workCover: where('work-cover', 'A view of the Earth and Solar System posters mounted outdoors.', { width: 1600, height: 1200 }),
  featuredCovers: {
    alternate: {
      ...where('earth', 'The Earth poster from the Where We Live series.', { height: 2133 }),
      fit: 'contain',
    },
  },
  blocks: [
    text('Astronomical data visualization series', 'Where We Live begins with a simple question: Where does Earth fit within the universe? Through three connected data visualization posters, the series progressively zooms out from Earth to the Solar System and the Milky Way. Each poster centers on its subject, combining astronomical imagery with diagrams, comparisons, and annotations to explain its characteristics and our place within it.'),
    where('earth', 'Earth poster with land and ocean coverage, the planet’s interior, and its relationship to the Moon.', { height: 2133, caption: 'Earth — The Planet We Call Home' }),
    where('solar-system', 'Solar System poster comparing planetary sizes, planet types, and orbital distances.', { height: 2133, caption: 'The Solar System — Our Place Around the Sun' }),
    where('milky-way', 'Milky Way poster showing the Solar System’s location, the galaxy from the side, and its formation timeline.', { height: 2133, caption: 'The Milky Way — Our Place Among the Stars' }),
    text('Reading across scales', 'Designed for curious audiences without a background in astronomy, the series makes complex information more approachable through a consistent visual language and a clear sequence of scales. From the structure of our planet to planetary orbits and our location within the galaxy, familiar reference points help viewers navigate increasingly unfamiliar territory. A brief reference to the Local Group extends the story beyond the Milky Way, turning the abstract vastness of space into a more tangible understanding of where we live.'),
  ],
};

const marriage = (name, alt, options) =>
  photo('pre-made-marriage', name, alt, { width: 1920, height: 1080, ...options });
const mining = (name, alt, width = 1920, height = 1080, responsive = false) =>
  photo('a-silent-mining-disaster', name, alt, { width, height, responsive });
const pixel = (name, alt, width = 1920, height = 1080, options = {}) =>
  photo('pixel-style-animation-project', name, alt, { width, height, ...options });
const other = (name, alt, width = 1920, height = 1080, options = {}) =>
  photo('other-projects', name, alt, { width, height, ...options });

export const marriagePortfolio = {
  cover: marriage('table-setting', 'A hand holds the green order menu over a table of brightly printed packaging and dishes.', { responsive: true }),
  blocks: [
    text('Concept',
      'Pre-made Marriage examines the increasing commodification of marriage within contemporary society, where relationships are often shaped by social pressure, economic structures, and transactional expectations. The project investigates how intimacy can become standardized and pre-packaged within modern cultural systems.',
      'The project visualizes marriage as a manufactured product through a structured graphic system. By combining symbolic imagery, restrained typography, and controlled composition, the work frames emotional relationships within commercial logic. The design language intentionally balances warmth and rigidity, reinforcing the tension between personal choice and systemic expectation.'),
    marriage('poster-series', 'Eight illustrated Pre-made Marriage posters arranged in two rows.', { width: 1919 }),
    marriage('order-menu', 'Printed menu cover next to the yellow and green order form.', { width: 1918, height: 1079 }),
    text('Installation',
      'I presented the processes of ordering dishes, preparing pre-made meals, serving, and consuming them, each symbolizing a stage in Chinese blind date process. These stages include the matchmaker introducing young men and women to each other, mutual selection, and eventually entering into marriage.'),
    marriage('installation', 'The installation with a dining table and a row of illustrated posters.', { width: 1919 }),
    marriage('dining-sequence', 'Four views of the table in use during the dining sequence.'),
    marriage('menu-in-use', 'A participant holds the illustrated menu at the table.', { width: 1616, height: 1079 }),
    marriage('packaging-detail', 'Close-up of a plate with colorful printed Pre-made Marriage packaging.', { width: 1616, height: 1074 }),
    marriage('performance', 'A participant stands behind the table and holds a prepared dish.', { width: 1616 }),
    text('Conclusion',
      'The project translated the social pressure surrounding arranged dating and accelerated marriage into a symbolic visual language. By visualizing the psychological and structural burden placed on young adults, it encourages viewers to reconsider the normalization of rushed marriage expectations and invites broader discussion about generational pressure and autonomy.'),
  ],
};

export const miningPortfolio = {
  cover: mining('book-overview', 'A hand-bound book surrounded by dark coal-like fragments, with three photographs of its open spreads.', 1920, 1080, true),
  workCover: mining('work-cover', 'Hands holding the Mica spread over dark coal-like fragments.', 1440, 1080),
  blocks: [
    text('Experimental publication design',
      'Pneumoconiosis, or “black lung disease,” remains a severe occupational illness affecting miners, but public awareness of its long-term consequences is limited. This book project seeks to communicate the physical and psychological weight of the disease through material-driven storytelling.',
      'The book transforms industrial dust into a visual and tactile metaphor. Clay, plaster cloth, and textured paper were integrated to echo the accumulation of coal particles in the lungs. The sequencing gradually increases visual density, mirroring the progression of illness. An immersive exhibition installation incorporating projected dust extended the narrative into space, reinforcing the invisible yet persistent presence of the disease.'),
    mining('cover-and-spreads', 'Publication cover and selected monochrome spreads.'),
    mining('page-sequence', 'Nine images showing the publication’s increasingly dense page sequence.'),
    mining('book-in-hand', 'The physical book photographed closed and held open to several spreads.'),
    mining('coal-details', 'Detail of the book’s textured pages alongside coal-like fragments.', 1607, 1078),
    mining('mica-spread', 'Hands holding the spread titled Mica.', 1658),
    text('Conclusion',
      'The project made the invisible progression of pneumoconiosis physically perceptible through material and spatial storytelling. By transforming industrial dust into tactile and visual metaphors, it increases public awareness of occupational health risks and fosters greater empathy toward affected labor communities.'),
  ],
};

const pixelLoop = (name, alt) => ({
  type: 'image',
  src: `/media/pixel-style-animation-project/${name}.gif`,
  still: `/media/pixel-style-animation-project/${name}-still.webp`,
  width: 960,
  height: 540,
  alt,
});

export const pixelAnimationPortfolio = {
  cover: pixel('title-art', 'Pixel-style Animation Project title art with a character and two stacked screens.', 1920, 1080, { responsive: true }),
  workCover: pixel('work-cover', 'A Pop Mart pixel character in a forest clearing.', 1440, 1080),
  blocks: [
    text('Yayale Wormhole Adventure',
      'This first work is a video advertisement designed for Yayale Children\'s Toothpaste. The target audience for the product includes children under 12 years old and their parents. I drew inspiration from the brand\'s strategy guide, specifically the keyword “Wormhole Battle.” I chose a pixel art game style for the design, as it resonates with children\'s curiosity and interests. Moreover, this art style is easier for children to understand. For parents, pixel art evokes a sense of nostalgia, adding an emotional connection to the advertisement.'),
    {
      type: 'image-grid',
      layout: 'pair',
      label: 'YayaLe character animation loops',
      items: [
        pixelLoop('yayale-walk', 'The YayaLe character walks as the pixel landscape scrolls behind them.'),
        pixelLoop('yayale-attack', 'The YayaLe character swings a toothbrush at a pink germ.'),
      ],
    },
    pixel('yayale-character', 'Pipi, the YayaLe mascot, with three pixel-art poses against a gradient background.'),
    pixel('yayale-sprites-transparent', 'Three pixel-art germ enemies inspired by Streptococcus, Lactobacillus, and Actinomyces.', 2560, 1000),
    {
      type: 'video',
      src: '/media/pixel-style-animation-project/yayale-full-animation.mp4',
      poster: '/media/pixel-style-animation-project/yayale-walk-still.webp',
      mime: 'video/mp4',
      width: 1906,
      height: 1080,
      autoplay: true,
      loop: false,
      alt: 'Full Yayale Wormhole Adventure pixel-art animation.',
      caption: 'Full Yayale Wormhole Adventure animation',
    },
    text('Zsiga’s Adventure'),
    pixel('pop-mart-character', 'Pop Mart character design and sample settings for the pixel animation.'),
    {
      type: 'video',
      src: '/media/pixel-style-animation-project/pop-mart-full-animation.mp4',
      poster: '/media/pixel-style-animation-project/pop-mart-full-animation.webp',
      mime: 'video/mp4',
      width: 1920,
      height: 1080,
      autoplay: true,
      loop: false,
      alt: 'Full Pop Mart pixel-art animation.',
      caption: 'Full Pop Mart animation',
    },
    {
      type: 'image-grid',
      layout: 'pair',
      label: 'Pop Mart character animation loops',
      items: [
        pixelLoop('pop-mart-walk', 'The Pop Mart character walks through a pixel-art forest.'),
        pixelLoop('pop-mart-balloon-rise', 'A red balloon lifts the Pop Mart character into the air.'),
      ],
    },
  ],
};

const echoCover = other('echo-bites-identity', 'The Echo Bites bilingual wordmark in green, yellow, and pink.', 1920, 1080, { responsive: true });
const magazineCover = other('work-cover', 'The Paper-Based Notes magazine cover.', 1440, 1080);
const trimmedMagazineCover = other('magazine-cover-trimmed', 'Paper-Based Notes magazine cover.', 774, 1003);

export const otherPortfolio = {
  cover: echoCover,
  workCover: magazineCover,
  projectGallery: [
    {
      id: 'echo-bites',
      title: 'Echo Bites',
      tags: 'Brand Identity · Packaging · Digital Design',
      summary: 'A bilingual visual identity for a Chinese cake brand, applied across packaging, merchandise, and digital layouts.',
      cover: echoCover,
      images: [
        other('echo-bites-style', 'Echo Bites moodboard, palette, and typography.'),
        other('echo-bites-packaging', 'Echo Bites packaging and merchandise.'),
        other('echo-bites-digital', 'Echo Bites layouts shown on a phone and desktop.'),
      ],
    },
    {
      id: 'paper-based-notes',
      title: 'Paper-Based Notes',
      tags: 'Editorial Design · Team Project',
      summary: 'A magazine design collaboration, presented through the cover, editorial spreads, and a close-up of the First Brain page.',
      cover: trimmedMagazineCover,
      flipbook: true,
      images: [
        trimmedMagazineCover,
        other('magazine-brain-spread-trimmed', 'Monochrome editorial spread featuring a brain illustration.', 1599, 1034),
        other('magazine-editorial-spread-trimmed', 'Black-and-white magazine spread with a close-up of an eye.', 1581, 1023),
        other('magazine-first-brain-trimmed', 'Magazine page titled First Brain.', 788, 1022),
      ],
    },
  ],
};
