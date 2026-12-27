const photo = (folder, name, alt, { width = 1600, height = 900, responsive = false, caption } = {}) => ({
  type: 'image',
  src: `/media/${folder}/${name}.webp`,
  width,
  height,
  alt,
  ...(responsive ? { srcset: `/media/${folder}/${name}-mobile.webp 720w, /media/${folder}/${name}.webp ${width}w` } : {}),
  ...(caption ? { caption } : {}),
});

const text = (heading, ...paragraphs) => ({ type: 'text', heading, text: paragraphs });
const carepath = (name, alt, options) => photo('carepath', name, alt, options);
const zodiac = (name, alt, options) => photo('new-chinese-zodiac', name, alt, options);
const weed = (name, alt, options) => photo('weed-museum', name, alt, options);
const where = (name, alt, options) => photo('where-we-live', name, alt, options);

export const carepathPortfolio = {
  cover: carepath('interface-overview', 'A collection of CarePath patient screens displayed across phone mockups.', { responsive: true }),
  team: true,
  contributions: ['Carepath is a team project. My contributions included concept development, logo design, and UI design for the patient-facing interface.'],
  blocks: [
    text('Context',
      'Emergency room visits can place a significant emotional burden on patients, as uncertain wait times and limited information make the care journey difficult to navigate. Gaps in communication can heighten anxiety and contribute to tension between patients and healthcare staff.',
      'Carepath is a dual-interface app designed to support clearer communication throughout this experience. The patient interface helps people navigate symptoms, treatment, and care decisions, while the staff interface supports communication and coordination along the care journey.'),
    carepath('logo-variants', 'CarePath wordmarks and app icons on cream and indigo.'),
    carepath('palette', 'CarePath color palette with named orange, indigo, yellow, cream, red, and brown swatches.'),
    carepath('typography-and-icons', 'CarePath visual system showing typography, UI icons, and colors.'),
    carepath('app-icon', 'CarePath app icon shown on a phone home screen.'),
    text('Patient perspective'),
    carepath('patient-onboarding', 'Patient onboarding screens.'),
    carepath('patient-home', 'Patient home and symptom navigation screens.'),
    carepath('patient-check-in', 'Patient check-in screens.'),
    text('Staff perspective'),
    carepath('staff-onboarding', 'Staff onboarding screens.'),
    carepath('staff-shift', 'Staff shift workflow screens.'),
    carepath('staff-new-patients', 'Staff workflow for new patients.'),
    carepath('staff-current-patients', 'Staff workflow for current patients.'),
    carepath('staff-tasks', 'Staff screens for completing tasks.'),
    text('Reflection', 'By connecting patient and staff perspectives, the project explores how digital design can make healthcare experiences more transparent and supportive, helping patients navigate care with greater clarity and confidence.'),
  ],
};

export const zodiacPortfolio = {
  cover: zodiac('visual-dictionary', 'A person holding the illustrated ring-bound zodiac visual dictionary.', { responsive: true }),
  blocks: [
    text('Character design and visual extension',
      'Contemporary young audiences frequently use animals to symbolize personal identity and emotional states. This project reinterprets the traditional zodiac system to reflect modern psychological archetypes rather than inherited mythology.',
      'Twelve new animal symbols were selected through cultural observation and behavioral research. Each character was designed as a scalable vector system adaptable across multiple applications. The identity was extended into stamps, a visual dictionary, and a calendar series to demonstrate system flexibility and cross-media consistency.'),
    zodiac('characters', 'The twelve animal characters displayed together as a set.'),
    zodiac('identity-applications', 'Zodiac illustrations applied across the calendar, printed cards, and other objects.'),
    zodiac('printed-details', 'Close-up views of the illustrated ring-bound visual dictionary.'),
    text('Reflection', 'The project translates the shared pressures and emotional experiences of contemporary Chinese youth into a recognizable visual language. By reframing animal memes within the traditional zodiac, it offers a playful way to express difficult feelings, recognize shared experiences, and reflect on the social conditions behind them. It also connects an inherited cultural form with contemporary self-expression, inviting viewers to consider how traditions can evolve to reflect the lives of new generations.'),
  ],
};

export const weedPortfolio = {
  cover: weed('museum-sign', 'Green Weed Museum exhibition sign mounted on a ribbed wall.', { responsive: true }),
  blocks: [
    text('Museum concept', 'The Weed Museum is a public museum with a core focus on weed. The museum spans four floors, showcasing themes such as the natural growth patterns of wild grass, the impact of human activities on it, and the relationship between future cities and nature. The aim is to inspire visitors to reflect on anthropocentric thinking. Who defines what constitutes “weed”? Can plants be categorized as good or bad? How should we coexist with nature?'),
    text('Visual identity',
      'The project institutionalizes weeds within a museum framework to shift their cultural status from marginal to central.',
      'Visually, the identity system derives from formal observation of weed morphology. The curved contours of leaves and the linear structures of stems were abstracted to construct a custom typeface. Simplified flower forms were reduced into fan-like geometric elements to enrich typographic rhythm and modularity.'),
    weed('logo-and-color', 'Weed Museum logo variations and color swatches.'),
    weed('type-system', 'A grid showing the Weed Museum’s custom type system.'),
    weed('icons-and-patterns', 'Plant-inspired icons and modular patterns.'),
    weed('gallery-guide', 'Museum guide with floor plans and green typographic treatments.'),
    weed('printed-guide', 'Three photographs of the finished folded museum guide.'),
    weed('exhibition-graphics', 'Museum exhibition graphics and printed pieces shown in context.'),
    weed('museum-applications', 'Museum brand applications on bags, signage, and printed materials.'),
    weed('digital-guide', 'Mobile screens and printed elements for the museum guide.'),
    text('Reflection',
      'By placing weeds within a formal museum structure, the project challenges anthropocentric classification systems that determine value based on human utility.',
      'It reframes weeds as agents of resilience and ecological intelligence rather than urban intrusions. Through visual institutionalization, the project invites audiences to reconsider how cities might coexist with spontaneous natural systems rather than suppress them.'),
  ],
};

export const wherePortfolio = {
  cover: where('series-in-context', 'Earth, The Solar System, and The Milky Way posters installed together on an outdoor wall.', { height: 1112, responsive: true }),
  blocks: [
    text('Astronomical data visualization series', 'Where We Live begins with a simple question: Where does Earth fit within the universe? Through three connected data visualization posters, the series progressively zooms out from Earth to the Solar System and the Milky Way. Each poster centers on its subject, combining astronomical imagery with diagrams, comparisons, and annotations to explain its characteristics and our place within it.'),
    where('earth', 'Earth poster with land and ocean coverage, the planet’s interior, and its relationship to the Moon.', { height: 2133, caption: 'Earth — The Planet We Call Home' }),
    where('solar-system', 'Solar System poster comparing planetary sizes, planet types, and orbital distances.', { height: 2133, caption: 'The Solar System — Our Place Around the Sun' }),
    where('milky-way', 'Milky Way poster showing the Solar System’s location, the galaxy from the side, and its formation timeline.', { height: 2133, caption: 'The Milky Way — Our Place Among the Stars' }),
    text('Reading across scales', 'Designed for curious audiences without a background in astronomy, the series makes complex information more approachable through a consistent visual language and a clear sequence of scales. From the structure of our planet to planetary orbits and our location within the galaxy, familiar reference points help viewers navigate increasingly unfamiliar territory. A brief reference to the Local Group extends the story beyond the Milky Way, turning the abstract vastness of space into a more tangible understanding of where we live.'),
  ],
};
