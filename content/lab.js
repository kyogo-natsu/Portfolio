import { blueCaseStudy } from './blue.js';

const { book } = blueCaseStudy;

const readingVideo = (name, alt, width = 1280, height = 720) => ({
  type: 'video',
  src: `/media/beyond-the-page/${name}.mp4`,
  poster: `/media/beyond-the-page/${name}.webp`,
  mime: 'video/mp4',
  autoplay: true,
  width,
  height,
  alt,
});

export const experiments = [
  {
    slug: 'beyond-the-page',
    title: 'Beyond the Page',
    tags: ['TouchDesigner', 'Interaction Experiment'],
    summary: 'Gesture-controlled reading and responsive typography.',
    showCardSummary: true,
    cover: {
      type: 'image',
      src: '/media/beyond-the-page/burning-text-cover.gif',
      still: '/media/beyond-the-page/burning-text-cover-still.webp',
      width: 1024,
      height: 640,
      alt: 'Colorful flames flicker around words in the Beyond the Page reading prototype.',
    },
    interactionStudy: {
      subtitle: 'An experiment in responsive reading.',
      introduction: 'A TouchDesigner prototype exploring how symbols, hand gestures, and visual attention can shape the way we encounter text. Particles gather into words, gestures guide navigation, and visual feedback makes interaction visible.',
      context: [
        ['Context', 'RSCH 800 / SCADask, Fall 2026'],
        ['Focus', 'Interaction design, responsive typography, creative prototyping'],
        ['Tool', 'TouchDesigner'],
        ['Status', 'Exploratory prototype'],
      ],
      demonstration: {
        title: 'Full prototype walkthrough',
        media: readingVideo('prototype-walkthrough', 'Full demonstration of the Beyond the Page reading prototype, from particles to a scrollable passage and responsive visual effects.', 1920, 1066),
        caption: 'The full walkthrough shows particles resolving into readable text, navigation through the passage, and the transition to word-level visual feedback.',
      },
      research: [
        'I began with a preliminary investigation into how machine learning is used to read text. In a collaborative study of OCR and typographic hierarchy, I compared text in HTML, PDFs, and images. Text recognition could extract the words, while cues such as emphasis and reading order remained a separate design question.',
        'That inquiry led me to look at how people read with computers. In the interfaces I examined, readers mostly navigated and selected text using a familiar set of controls. I wanted to broaden that interaction, so I designed a TouchDesigner prototype in which symbols and gestures let readers act on a passage and the typography makes the response visible.',
      ],
      notes: [
        { title: 'Machine reading', text: 'I compared how machines access text in HTML, PDFs, and images before focusing on words available only as pixels. The literature review and collaborative studies explored the difference between recognizing words and recovering their visual hierarchy.' },
        { title: 'Pictographic studies', text: 'Early studies of pictographic forms, including oracle-bone script, led me to ask how a graphic communicates an action. Save and Restore depend on convention and context. I used familiar interface references, labels, and feedback to build the command vocabulary.' },
      ],
      walkthroughIntro: 'The experiment combines hand gestures, gaze, and symbols in one reading interface. The right hand reveals, moves, and selects text. The left hand operates a virtual symbol keyboard. Gaze acts as a locator, bringing the sentence or word the reader is looking at into focus.',
      walkthrough: [
        {
          title: '01 · Pull text out of the particle field',
          media: readingVideo('walkthrough-grab', 'A field of particles gathers at the center and resolves into a readable passage.', 1152, 648),
          caption: 'Pinch your right thumb and index finger together to grab the particles, then pull toward the center. The particles gather into a passage from Douglas Adams’s The Hitchhiker’s Guide to the Galaxy.',
        },
        {
          title: '02 · Scroll and select with the right index finger',
          media: {
            type: 'image',
            src: '/media/beyond-the-page/walkthrough-scroll-cropped.gif',
            still: '/media/beyond-the-page/walkthrough-scroll-cropped.webp',
            width: 960,
            height: 610,
            alt: 'The text scrolls vertically, then one paragraph is isolated for reading.',
          },
          caption: 'Move your right index finger up or down to scroll through the text. Point at the paragraph you want and keep pointing to confirm the selection. The paragraph opens on its own.',
        },
        {
          title: '03 · Bring a sentence or word into focus',
          media: readingVideo('walkthrough-gaze', 'A sentence brightens and a flame-like effect flickers around the word in focus.', 1128, 402),
          caption: 'In the single-paragraph view, gaze locates the text you are reading. The sentence in focus lights up, and a stronger flame effect draws attention to the individual word under your gaze. The walkthrough uses a mouse to simulate gaze input.',
        },
        {
          title: '04 · Open the symbol keyboard and choose Emotion',
          media: readingVideo('walkthrough-emotion', 'The virtual keyboard appears above the selected passage, which gains colored particle effects when Emotion is active.', 1152, 648),
          caption: 'Raise your left hand to bring up the virtual keyboard and select the Emotion symbol. The command explores how emotional tones in the selected passage can be analyzed and visualized. Each tone maps to a different particle color, and the effect appears directly in the text. The walkthrough shows preset colors.',
        },
        {
          title: '05 · Wave to release the text',
          media: readingVideo('walkthrough-release', 'The colored passage breaks apart and returns to a drifting field of particles.', 1152, 648),
          caption: 'Wave your hand to end the reading session. The words dissolve back into particles, carrying the colors from the passage into the surrounding field.',
        },
      ],
      reflection: [
        'The prototype brings command selection, gesture-based navigation, and expressive text effects into a shared reading environment. The effects that make an interaction visible may also compete with the text itself.',
        'The next stage is to test first-time learnability, accidental activation, and readability, while confirming gaze input alignment. The emotion effects are a visualization study.',
      ],
      credits: [
        'Within the collaborative research project, I investigated OCR and typographic hierarchy, developed the interaction framework, selected the command symbols, and built the Responsive Reading prototype in TouchDesigner.',
        'My work included the left-hand virtual keyboard, fingertip activation and feedback, right-hand reading controls, and visual response studies. I refined activation and release timing to make command selection more deliberate and its feedback clearer.',
      ],
    },
  },
  {
    slug: book.slug,
    title: 'The Blue I Can’t Keep — Interactive Book',
    tags: ['Creative Coding', '3D Interaction', 'Editorial Design'],
    summary: book.text,
    cover: book.preview,
    demo: book.href,
    source: book.source,
    blocks: [
      {
        type: 'text',
        heading: 'Technology',
        text: [
          'I built the browser-based reader in JavaScript with Three.js and WebGL. Custom page geometry models the thickness of each sheet and the holes around the two binding rings. As a page turns, the bound edge follows the rings while the rest of the sheet bends.',
        ],
      },
      {
        type: 'text',
        heading: 'Material & shadows',
        text: [
          'I used a matte black tabletop, soft studio lighting, and close contact shadows to give the book weight on screen. The rings and paper edges respond to light, while the printed images retain their original colors.',
        ],
      },
      {
        type: 'text',
        heading: 'Reading controls',
        text: [
          'Click or drag a page to turn it, or use the on-screen arrows or the left and right arrow keys to move backward and forward. The mouse wheel zooms in around the pointer. The magnifier opens a reading view with the original artwork at full resolution.',
        ],
      },
      {
        type: 'text',
        heading: 'The final cutout',
        text: [
          'The inside of the back cover is left blank. A rectangular opening through the yellow back cover reveals the water image on the page beneath it. The opening is built into the 3D geometry, so its edges catch light and cast a shadow. The reading view preserves the same reveal.',
        ],
      },
      { type: 'link', href: '/projects/the-blue-i-could-not-keep/', label: 'View the original project' },
    ],
  },
];
export const labIntro = 'Explorations in TouchDesigner, interaction prototypes, creative coding, and motion typography.';
