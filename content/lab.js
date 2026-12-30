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
      inputs: [
        { name: 'Symbols', role: 'Communicate intent', detail: 'Left-hand keyboard with Delete, Emotion, Save, and Restore.' },
        { name: 'Gestures', role: 'Support manipulation', detail: 'Right-hand pinch and drag gestures reveal text and control navigation.' },
        { name: 'Gaze', role: 'Proposed input', detail: 'Visual emphasis could follow the reader’s attention. Gaze alignment still needs verification.' },
      ],
      notes: [
        { title: 'Machine reading', text: 'I compared how machines access text in HTML, PDFs, and images before focusing on words available only as pixels. The literature review and collaborative studies explored the difference between recognizing words and recovering their visual hierarchy.' },
        { title: 'Pictographic studies', text: 'Early studies of pictographic forms, including oracle-bone script, led me to ask how a graphic communicates an action. Save and Restore depend on convention and context. I used familiar interface references, labels, and feedback to build the command vocabulary.' },
      ],
      walkthrough: [
        {
          title: '01 · Find the active word',
          media: readingVideo('word-focus-study', 'The full prototype interface, with a passage above a set of command symbols and focus moving across individual words.'),
          caption: 'The passage stays in view above the symbol controls. As the focus point moves across the passage, individual words brighten. This recording uses the mouse to simulate the focus input.',
        },
        {
          title: '02 · See the feedback up close',
          media: readingVideo('word-focus-detail', 'Cropped view of the passage, showing the color and glow changing as focus moves from word to word.', 900, 270),
          caption: 'The close-up shows the glow shifting from word to word. The other lines stay visible as the active word changes, so readers can keep their place.',
        },
        {
          title: '03 · See the Cold Flame preset',
          media: readingVideo('cold-flame-study', 'A cool-toned glow on a passage of text.'),
          caption: 'A cool glow emphasizes part of the passage while the surrounding lines remain readable.',
        },
        {
          title: '04 · Follow the soft-ink effect in the interface',
          media: readingVideo('gaze-mouse-demo', 'The full reading interface and command symbols during the soft-ink demonstration.'),
          caption: 'This recording shows the soft-ink effect alongside the command symbols. A mouse simulates the reader’s gaze.',
        },
        {
          title: '05 · See soft ink at word scale',
          media: readingVideo('soft-ink-detail', 'Close-up of the soft-ink text effect.', 838, 168),
          caption: 'The close-up shows how the softer emphasis sits within a line of text.',
        },
        {
          title: '06 · Connect words',
          media: readingVideo('connected-words-detail', 'Close-up of the Connected Words preset in a passage.', 848, 218),
          caption: 'This preset explores how visual feedback can relate words across a passage.',
        },
        {
          title: '07 · Trace the fire transition',
          media: readingVideo('fire-transition-detail', 'Close-up of the fire transition moving through part of a passage.', 848, 218),
          caption: 'The fire transition is a preset study in how the emphasis around words can change over time.',
        },
        {
          title: '08 · Watch particles rise',
          media: readingVideo('dust-up-study', 'Text and interface in the upward dust particle study.'),
          caption: 'The upward Dust variant uses particles that drift above the text. The focus input is simulated with a mouse.',
        },
        {
          title: '09 · Watch particles fall',
          media: readingVideo('dust-down-study', 'Text and interface in the downward dust particle study.'),
          caption: 'The downward Dust variant reverses the direction of the particle motion. This recording also uses mouse-simulated focus.',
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
