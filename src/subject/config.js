/**
 * subject/config.js: everything that makes this app about one subject.
 *
 * The engine (src/components, src/utils, src/questions, scripts/) reads these values and never
 * names a subject itself. To make a new subject app, change this file and the other files in
 * src/subject/, plus the icons in public/. Leave the engine alone, so an engine improvement can
 * be copied from one subject app to another without touching its content.
 *
 * This file is plain data (no imports): the app, the build (vite.config.js) and the content
 * check (scripts/check-content.mjs) all read it.
 */
export default {
  /* ------------------------------------------------------------------ */
  /* Identity                                                            */
  /* ------------------------------------------------------------------ */

  // Storage key for progress on the device. Every app needs its own: all your GitHub Pages
  // apps live on the same site (<user>.github.io), so two apps with the same id would share
  // one save. Lowercase letters, digits and dashes. Never change it after you start studying.
  id: 'philosophy-app',

  name: 'Philosophy Mastery', // home screen title, install name and browser tab
  shortName: 'Philosophy', // label under the Home Screen icon (12 characters or fewer)
  description: 'Philosophy as one long conversation, in time order. Short lessons, thought experiments you can handle and spaced review. Works fully offline.',
  tagline: 'from the first Greeks to today', // Path tab: "N modules in N phases, <tagline>"

  /* ------------------------------------------------------------------ */
  /* Look                                                                */
  /* ------------------------------------------------------------------ */

  theme: {
    // Status bar, splash screen and the install background. Matches ink-900 in src/subject/theme.css.
    background: '#17100a',
    // One color per phase on the Path and Progress tabs, named after old manuscript pigments:
    // red ink, ochre, verdigris, lapis, murex purple, rose madder.
    phaseColors: ['#e8704f', '#d9b25f', '#7fb08a', '#7a9fd6', '#b58cc9', '#dd8f9c'],
    // The accent color for buttons, progress bars and the active tab is set in
    // src/subject/theme.css, where Tailwind can see it.
    // Simulation canvas colors (src/utils/draw.js COLORS): the same pigments on dark brown ink.
    simColors: {
      panel: 'rgba(38, 28, 19, 0.94)',
      grid: 'rgba(236, 217, 184, 0.08)',
      gridMajor: 'rgba(236, 217, 184, 0.18)',
      axis: 'rgba(236, 217, 184, 0.55)',
      text: '#f4e8d0',
      muted: '#c2ae91',
      faint: '#8d7a62',
      cyan: '#7a9fd6',
      amber: '#d9b25f',
      pink: '#e8704f',
      lime: '#7fb08a',
      violet: '#b58cc9',
      green: '#7fb08a',
    },
    // Reference sheet diagram colors (src/components/diagrams/primitives.jsx C).
    diagramColors: {
      axis: '#8d7a62',
      text: '#c2ae91',
      cyan: '#7a9fd6',
      amber: '#d9b25f',
      pink: '#e8704f',
      violet: '#b58cc9',
      lime: '#7fb08a',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Words on screen                                                     */
  /* ------------------------------------------------------------------ */

  labels: {
    // The reference sheet that grows with every finished lesson (the Σ button in a lesson).
    // For a subject without equations call it "Key ideas", "Rules", "Glossary" and so on.
    reference: {
      tab: 'Key ideas', // bottom tab label
      title: 'Idea sheet', // sheet heading
      item: 'idea', // one entry, lower case
      items: 'ideas', // several entries, lower case
      pinned: 'Ideas on screen', // panel shown under a question
      pickTitle: 'Pick your ideas', // strategy step title
      buttonSymbol: 'scroll', // how the text refers to the header button
    },
    // The second reference tab: the thinking tools, each added when the thinker who made it famous
    // comes up (src/subject/data/mathMoves.json).
    skills: {
      enabled: true,
      tab: 'Thinking tools',
      title: 'Thinking tools',
      subtitle: 'Ways to test an idea',
      intro: 'The tools philosophers use to test an idea, each with what it is, why it works and a small example. They arrive in the order history found them.',
      item: 'Thinking tool',
      why: 'Why it works',
    },
    // The name shown on a question format, when the engine's own name does not fit.
    questions: { sort: 'Sort the claims' },
    // Field names shown when a module is opened on the Path tab (from src/subject/data/curriculum.json).
    module: {
      concepts: 'Core ideas',
      refresher: 'Thinking tool',
      simulation: 'Thought experiment',
    },
    // Text for a "preview" module that opens early (a module with "preview": true).
    previewNote: 'Preview module: open early so you can try it now.',
  },

  /* ------------------------------------------------------------------ */
  /* Teaching styles                                                     */
  /* ------------------------------------------------------------------ */

  // Every lesson plays the same card sequence. For philosophy: a storyteller's opening in the place
  // and year where the question came up, a thought experiment to handle before anyone names the
  // theory, Bertrand Russell's plain prose for the argument, and then the next thinker's objection.
  teaching: {
    hook: {
      label: 'The Question', // card 1: where and when the question came up
      wonder: 'Why it is puzzling',
      relational: 'Who it answers',
      begin: 'Begin',
    },
    picture: {
      label: 'Thought Experiment', // card 2: the case to handle, before any theory is named
      tryThis: 'Try this',
      locked: 'Try the case first',
      reveal: 'What does the case show?',
      shows: 'What the case shows',
    },
    explain: {
      label: 'The Argument', // card 3: plain words, one reason at a time
      toy: 'A simple version',
      what: 'What the claim is',
      measures: 'What it tries to explain',
      why: 'Why it matters',
      everyday: 'In everyday life',
      show: 'Show the key idea',
      formula: 'The key idea',
      names: 'Now it has a name',
    },
    sanity: {
      label: 'The Objection', // the reply, then the idea at an extreme and at another scale
      limit: 'Push it to the extreme',
      scaling: 'Change the scale',
      reveal: 'Decide first, then check',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Content rules (npm run check, which runs before every build)        */
  /* ------------------------------------------------------------------ */

  rules: {
    // Minimum derivation-first questions ("plan.derive") per lesson, per module and per exam,
    // by phase id. Phases not listed use "default". All 0 here: philosophy has no derivations.
    ramp: {
      default: { lesson: 0, module: 0, exam: 0 },
    },
    moduleExamMin: 6, // questions in every end-of-module exam
    phaseExamPerModule: 3, // questions per written module in every end-of-phase exam
    equationsPerLesson: 1, // sheet entries every lesson adds (0 turns the rule off)
    questionsShowEquations: true, // every graded question lists sheet entries or has a plan
    keypadNeedsPlan: true, // every number-answer question has strategy coaching ("plan")
    firstStepSimulation: true, // every lesson opens on a simulation (picture before symbols)
    sanityKinds: ['limit', 'scaling'], // sanity check kinds every lesson's questions must include
    hookMaxSentences: 3, // the opening story stays short
    deepDive: { sections: 2, reading: 2 }, // minimum offline sections and chapter pointers per lesson
    meaningMax: 140, // characters in an equation's one-line meaning
    // Words the content may not use (whole words, any case). Titles and book names are exempt.
    bannedWords: [
      'delve', 'intricate', 'tapestry', 'pivotal', 'underscore', 'underscores', 'underscored', 'landscape',
      'foster', 'testament', 'enhance', 'enhances', 'enhanced', 'crucial', 'showcase', 'vibrant', 'realm',
      'seamless', 'seamlessly', 'robust', 'leverage', 'elevate', 'embark', 'unlock', 'unlocks', 'unlocked',
      'harness', 'meticulous', 'meticulously', 'garner', 'interplay', 'journey', 'game-changer',
    ],
    // Text the content may not contain (exact, case sensitive), with the reason shown on a match.
    bannedText: [{ text: 'ChemE', why: 'use an everyday application instead of a ChemE bridge' }],
  },
}
