/**
 * Intentional revelation (Sami Belina, 15 December 2026; docs/codex/DEC-16-INTENTIONAL-REVELATION.md): comparative
 * specimens on /system/compositions/intentional-revelation/ (noindex). Every specimen reveals the same records, the
 * question field's (src/content/question-field.ts), which point into the approved case texts. Only the condition under
 * which the next layer appears differs. Specimen copy by Claude, for Sami Belina's review; nothing here is site copy.
 */
export const revelationSlug = 'claims-operations'
/** The questions R3 offers first: three, mixed in provenance, each concerning three or more investigations. */
export const revelationQuestions = ['looks-finished', 'measure-misses', 'checks-miss'] as const

export const revelationCopy = {
  kicker: 'Intentional revelation · comparative specimens · 15 December 2026 · for review by Sami Belina, not the homepage',
  title: 'When does showing more become meaningful?',
  intro: 'Sami Belina asked, on 15 December, for specimens of intentional revelation: an authored encounter that rewards curiosity with depth. The three specimens below reveal the same approved material, the question field’s records of one investigation and of the questions that connect investigations. Only the condition under which the next layer appears differs. Every layer is in the page without JavaScript, and nothing is shown that the case pages and the question field do not already state.',
  integrated: { text: 'The owner approved these four as capabilities to integrate. Their integration, on one investigation:', link: 'Claims operations, an integrated composition' },
  baseline: {
    title: 'R0 · Everything at once (the baseline)',
    text: 'The question field places all nine investigations, their questions and their relationships in one figure, with every control available from the start. It stays as it is, for comparison.',
    link: 'Open the question field',
  },
  depthLabel: (depth: number, of: number) => `Depth ${depth} of ${of}`,
  r1: {
    title: 'R1 · Revealed by the visitor’s depth',
    condition: 'Condition: the visitor asks for the next layer. Each layer is a disclosure inside the one before, so depth is available without being imposed, and the visitor always knows how much lies beneath.',
    read: 'Read the case',
    layers: {
      question: { title: 'What drew the inquiry', inside: 'one question, and how it is held' },
      thread: { title: 'How the understanding developed', inside: (n: number) => `${n} elements, in the order of the inquiry` },
      leads: { title: 'Where this question leads', inside: (n: number) => `${n} other investigation${n === 1 ? '' : 's'}` },
      field: { title: 'All nine, together', inside: 'the question field' },
    },
    fieldText: 'At this depth the field makes sense: the visitor already holds one inquiry and the questions that connect it, so the figure arrives with something to find in it.',
  },
  r2: {
    title: 'R2 · Revealed by reading',
    condition: 'Condition: the visitor reaches the passage. The figure beside the text lights each element as its passage is read; what lies ahead stays drawn, quieter, so the shape of the whole is always in view.',
    figure: 'The inquiry, element by element',
    figureLabel: 'FIG · Schematic · the order of the question field’s record; a step is order, not cause',
    note: 'Without JavaScript, or once read, every element is lit. Lighting is a change of state, not motion, so it is the same with reduced motion.',
  },
  r3: {
    title: 'R3 · Revealed by interest',
    condition: 'Condition: the visitor chooses a question. The investigations it concerns come forward, each with the passage that connects it, and the field grows from the question chosen. Each connection is a proposal.',
    choose: 'Choose a question',
    concerns: (n: number) => `It concerns ${n} investigations`,
    anchor: 'This investigation is placed by:',
    none: 'Choose a question to see the investigations it concerns.',
    allNote: 'Without JavaScript, each question is shown with every investigation it concerns.',
  },
  r4: {
    title: 'R4 · Layers of access, in any order',
    condition: 'Condition: an authored foreground, and beneath it three layers the visitor may open in any order: the inquiry, the evidence, and the relationships to other work. Nothing has to be read before anything else. Each ring stands for a layer: it darkens once that layer has been opened, and stays faint until then.',
    foreground: 'The foreground',
    layers: {
      inquiry: { title: 'Inquiry', inside: (n: number) => `${n} questions, and how each is held` },
      evidence: { title: 'Evidence', inside: (n: number, m: number) => `${n} statements with their limits; ${m} implication${m === 1 ? '' : 's'}` },
      relationships: { title: 'Relationships', inside: (n: number) => `${n} other investigation${n === 1 ? '' : 's'}, by shared questions` },
    },
    orbit: 'Layers opened so far',
  },
  attribution: 'Interpretive and generative questions are Claude’s readings, attributed and not reviewed; a present anchor is never the question first asked.',
} as const
