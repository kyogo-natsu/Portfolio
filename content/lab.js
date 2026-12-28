import { blueCaseStudy } from './blue.js';

const { book } = blueCaseStudy;

export const experiments = [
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
  {
    slug: 'beyond-the-page',
    title: 'Beyond the Page',
    tags: ['TouchDesigner', 'Interaction Experiment'],
    summary: 'Gesture-controlled reading and responsive typography.',
    showCardSummary: true,
    previewLabel: 'Short demo · 10–15 sec',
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
        title: 'Prototype demonstration',
        label: 'Full demo · 45–60 sec',
        caption: 'Retrieve text → Navigate the text → Select a command → Release the text',
      },
      research: 'This experiment grew from a collaborative investigation into machine reading and typographic hierarchy. I shifted my focus from how machines recognize text to how text might respond to a reader’s intent, movement, and attention.',
      inputs: [
        { name: 'Symbols', role: 'Communicate intent', detail: 'Left-hand keyboard with Delete, Emotion, Save, and Restore.' },
        { name: 'Gestures', role: 'Support manipulation', detail: 'Right-hand pinch and drag gestures reveal text and control navigation.' },
        { name: 'Gaze', role: 'Proposed input', detail: 'Visual emphasis could follow the reader’s attention. Gaze alignment still needs verification.' },
      ],
      notes: [
        { title: 'Machine reading', text: 'I compared how machines access text in HTML, PDFs, and images before focusing on words available only as pixels. The literature review and collaborative studies explored the difference between recognizing words and recovering their visual hierarchy.' },
        { title: 'Pictographic studies', text: 'Early studies of pictographic forms, including oracle-bone script, led me to ask how a graphic communicates an action. Save and Restore depend on convention and context. I used familiar interface references, labels, and feedback to build the command vocabulary.' },
      ],
      studies: [
        { title: 'Particles to text', label: 'Retrieve text', caption: 'A right-hand pinch gathers particles into readable words.' },
        { title: 'Gesture navigation', label: 'Navigate the text', caption: 'Pinch and move vertically to scroll. Release the gesture to return the words to particles.' },
        { title: 'Symbol commands & feedback', label: 'Select a command', caption: 'A fingertip activates a symbol on the left-hand keyboard. The visual response makes the selection visible.' },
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
];
export const labIntro = 'Explorations in TouchDesigner, interaction prototypes, creative coding, and motion typography.';
