/**
 * The integrated composition (Sami Belina, 15 December 2026: "Author the encounter. Enable the exploration. Preserve the
 * depth."; docs/codex/DEC-16-INTENTIONAL-REVELATION.md). One investigation composed with the four approved capabilities:
 * - reading directs attention (R2);
 * - contextual disclosures reveal depth (R1);
 * - evidence sits where each claim is met (R4);
 * - a question opens other investigations (R3).
 *
 * Everything shown is the approved case at its released revision and the question field's records. This module holds
 * only the composition's own labels. They are Claude's wording, a generated proposal flagged for the owner's review.
 * Where a label already exists on the published case page, it is reused rather than reworded.
 */
export const integratedSlug = 'claims-operations'

export const integratedCopy = {
  notice: (revision: number) => `An integrated composition for review by Sami Belina, not the published page. The words are the approved case at revision ${revision} and the question field's records; only how they are composed differs.`,
  published: 'Read the published case',
  specimens: 'Compare the specimens',
  /** The published case page's own label for the contribution. */
  contribution: 'Contribution and scope',
  invite: { read: 'Read how it was found', question: 'Follow the question it opens' },
  claims: (n: number) => `Evidence for this passage: ${n} statement${n === 1 ? '' : 's'}`,
  limit: 'Limit',
  source: 'Source',
  sourceLimit: 'Limit of the source',
  /** Labels the published case page already uses. */
  method: 'How the evidence was gathered',
  measured: 'How this was measured',
  notOwned: 'What I didn’t own',
  limitations: 'Limitations',
  differently: 'What I’d do differently',
  blueprint: 'Service blueprint: before and after',
  options: 'The options considered',
  encounterClaim: 'What the guide’s continued use does and doesn’t show',
  order: {
    title: 'The order of work',
    tag: 'Conceptual',
    note: 'The order of two steps, not their timing or scale. The check marks verification.',
    describe: (after: boolean | null) => `The order of work. Before the change: pay, then verify. After it: verify, then pay.${after === null ? '' : after ? ' You have reached the change.' : ' You have not yet reached the change.'}`,
  },
  thread: { title: 'The inquiry, as you read it', note: 'A filled mark is a step you have reached. Each opens its passage.' },
  back: 'Back to the beginning',
  /** Navigation: where you are, what comes next, and the way back from wherever you went. */
  where: 'Where you are in the inquiry',
  nextUp: 'Next',
  returnTo: 'Return to where you were',
  /** Evidence and depth. */
  instrument: 'Instrument · move the check yourself, as a conceptual model',
  lenses: 'Three lenses on the process before the change',
  artifacts: 'Working artifacts',
  /** The published page's own label for its evidence section. */
  howIKnow: 'How I know',
  implications: 'What the change implies',
  arrangement: 'An arrangement, not a count.',
  arrangementLabel: 'Arrange the same information',
  /** Editorial governance, revealed where a reader can ask how the page was made. */
  governance: {
    title: 'How this reading is made',
    case: (revision: number) => `The case text, and every statement with its limit, are the approved release at revision ${revision}.`,
    questions: (own: number, claude: number) => `Of its questions, ${own} ${own === 1 ? 'is' : 'are'} in the case’s own words and ${claude} in Claude’s interpretive wording, which Sami Belina has not approved as their own.`,
    links: 'Each link to another investigation is a proposal by Claude, and is marked where it appears.',
    figures: 'The figure beside the reading is a conceptual drawing by Claude from the case’s own labels. It shows order and arrangement, not measurements.',
    made: 'This reading was composed with AI assistance (Claude) under Sami Belina’s direction, and is published only when Sami Belina approves it.',
  },
  question: {
    invite: 'A question this opens',
    concerns: (n: number) => `It concerns ${n} other investigation${n === 1 ? '' : 's'}, and each link is a proposal.`,
    field: 'See it among the other questions',
  },
  further: {
    title: 'Where this leads',
    open: 'A question still open',
    areas: 'The kind of work it shows',
    path: (label: string) => `Next on the ${label} path`,
  },
} as const
