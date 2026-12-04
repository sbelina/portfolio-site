/**
 * The independent technical case (owner directive, 4 December 2026): the site itself as evidence of
 * technology development. Its page is written from the repository, not from memory; see
 * src/design/TechnicalCase.tsx. The homepage card and the page read from here.
 */
export const technicalCase = {
  // Outside /lab/: the experiments stay out of search (invented material); this is professional evidence.
  path: '/building-producing-curiosity/',
  capability: 'Technology development',
  headline: 'Build and evaluate tools that expand how people investigate and understand relationships.',
  /** The headline's verb of action, orange where the case is listed as work. */
  verb: 'Build and evaluate',
  title: 'Building technology that expands human inquiry',
  titleParts: [{ text: 'Building', kind: 'bold' }, { text: ' technology that ' }, { text: 'expands', kind: 'turn' }, { text: ' human inquiry.' }],
  distinction: { left: 'A representation', right: 'the reality it represents' },
  part: 'I set the questions, requirements, and architecture, direct an AI-assisted development practice, and review, test, and accept every change.',
  evidence: 'A working site, its experiments, and more than 1,000 automated checks run before each release.',
} as const

/**
 * The technical case's sections, in Test. Show. Enable. order after the question. Every statement is checked
 * against the repository (package.json, scripts/, worker/, thoughts/, src/experiments/atlas/layout.ts, tests/)
 * as of 4 December 2026. Counts that change with each release are described, not frozen.
 */
export const technicalSections = [
  {
    id: 'question', title: 'The question',
    paragraphs: ['Could a portfolio show its evidence, its limits, and its reasoning as plainly as its results, and could the tools for investigating relationships be built and tested rather than only described?'],
  },
  {
    id: 'built', title: 'What works today',
    items: [
      'Nine published case studies, each with a short read, the decision it turned on, my part and others’, figures labelled by what they count, and a How I know section.',
      'Related. Not equivalent.: an interactive field where each case is two related things someone took for one, with the same content readable as plain text.',
      'The Atlas of Inquiry and Inquiries: experimental instruments for exploring relationships, built on invented cases.',
      'A private field-notes tool: ideas sent by text message arrive sorted and tagged on a page only I can open.',
      'A contact form that delivers to my inbox with a spam check, and falls back to the visitor’s own email when it cannot.',
    ],
  },
  {
    id: 'architecture', title: 'How it is built',
    items: [
      'React 19 and TypeScript, built with Vite. Every public page is rendered to HTML at build time, so it reads without JavaScript; interaction is added on top.',
      'A Cloudflare Worker serves the site’s files and runs code only where it must: password-protected deep dives, the contact form, opt-in counting, and retired addresses.',
      'The field-notes tool is a separate Worker with its own database, behind Cloudflare Access; an open language model suggests titles and tags, and its suggestions are marked as suggestions.',
    ],
  },
  {
    id: 'evidence', title: 'An information model for evidence',
    items: [
      'Case content is structured: stable identities, typed statements, figures that say what they count and how they were obtained, and outcome statuses. Schemas validate it at build time.',
      'A release loader publishes only an approved projection of that content. I approve a release by merging it; an audit fails the build if test fixtures or private material would reach the public site.',
      'Tests check that published figures exist in the approved records, so a number cannot drift into the site on its own.',
    ],
  },
  {
    id: 'collaboration', title: 'Human judgment and AI-assisted development',
    paragraphs: [
      'Most of the code is written by an AI coding assistant, Claude Code, working under my direction; the repository records it as co-author. I do not claim to have typed every line.',
      'My part is the part that decides what gets built: the questions and requirements, the architecture and information model, the design system, the evidence rules the assistant must follow, and every acceptance decision. I review each change on a preview and accept it by merging; corrections and reversals are recorded in a decisions log, including work I asked to be undone.',
    ],
  },
  {
    id: 'quality', title: 'Checks before every release',
    items: [
      'More than 1,000 automated browser checks run across Chromium, Firefox, and WebKit on every pull request, with separate suites for the Atlas, the authoring studio, and the field-notes tool.',
      'Colour contrast is tested for every text and mark role on every surface (4.5:1 for text, 3:1 for marks); automated accessibility scans run on key pages; keyboard and reduced-motion behaviour are tested.',
      'Privacy is designed in: no cookies, counting only after a visitor opts in (event, page, and short detail, nothing per person), and a contact form that stores nothing.',
    ],
  },
  {
    id: 'atlas', title: 'The Atlas of Inquiry: understanding as an instrument of discovery',
    paragraphs: [
      'The Atlas turns what is already understood about a set of cases into a map that suggests where to look next, and it shows where that map distorts. It places cases by how alike they are. Each pair of cases is scored by hand on five dimensions (question, mechanism, methods, scale, and setting) with a written rationale. A weighted dissimilarity is computed from those scores, and a deterministic, multi-start metric multidimensional scaling (SMACOF) finds positions whose distances fit them as closely as it can.',
      'The fit is reported as stress, and residuals show where the map distorts. If any comparison is missing, the layout refuses to draw rather than treating unknown as similar or different. The cases are invented, and nearness on the map establishes neither truth, cause nor equivalence: it shows a scored judgment, inspectably.',
    ],
  },
  {
    id: 'limits', title: 'What this does not show',
    items: [
      'Automated checks do not establish full WCAG conformance; manual screen-reader and device testing is incomplete.',
      'The Atlas and Inquiries are experiments on invented material; they report no findings.',
      'Opt-in counting undercounts visits by design, so the site has no reliable traffic figures.',
    ],
  },
] as const satisfies readonly { id: string; title: string; paragraphs?: readonly string[]; items?: readonly string[] }[]
