import type { ZoneId } from '../construction/living-spiral'

/**
 * The question field (14 December 2026): a comparative construction specimen on /system/question-field/ (noindex),
 * made at Sami Belina's direction of 14 December, which asked whether where a work sits could be informed by the
 * questions it investigates (docs/codex/DEC-14-EDITORIAL-DECISIONS.md, the direction; docs/codex/DEC-13-LIVING-SPIRAL.md,
 * the construction).
 *
 * This module is a construction record, not content. The canonical case records stay as they are (content/release):
 * every element below points into one of them, by the case's address and the field, with an excerpt that must occur
 * there verbatim (tests/question-field.spec.ts checks each against the approved release). Nothing here adds to a case,
 * changes its identity or states a relationship between cases.
 *
 * Three things are recorded apart, as Sami Belina ruled on 14 December (docs/codex/DEC-14-EDITORIAL-DECISIONS.md):
 * - provenance, in the owner's categories: *contemporaneous* (articulated at the time, in a record made then; none is
 *   available here), *retrospective* (stated later, in the approved case text), *interpretive* (Claude's wording of
 *   something the case documents: an aim, a limit, a next step) and *generative* (a new question opening a
 *   perspective, such as a visitor's);
 * - wording: the case's own words (`case`), verbatim, or Claude's (`claude`);
 * - approval: approved as published case text (`case-text`), or none (`none`).
 * They are independent of each other and of how useful a question is to the figure. Approving a retrospective
 * question does not make it the question as first articulated: “My confirmation of a retrospective question cannot
 * establish that it was the question I originally articulated.” Where the question as first articulated is not
 * recorded, that is a limit of documentation; the work still takes part in the figure through an interpretive one.
 *
 * Questions also have a scope: the broader *intention* of an investigation, or a narrower question about a particular
 * *condition*, *measurement* or *mechanism*, attached `within` a broader one. Several questions belong to one canonical
 * work. What kind each element is, its domain, its scope, what it sits within, and a discovery's *form*, are Claude's
 * readings of the case, offered for review: construction proposals, not classifications of the work.
 */

export type QuestionProvenance = 'contemporaneous' | 'retrospective' | 'interpretive' | 'generative'
export type Wording = 'case' | 'claude'
export type Approval = 'case-text' | 'none'
export type QuestionScope = 'intention' | 'condition' | 'measurement' | 'mechanism'
/** Where an excerpt comes from: a case's own field, by name. */
export type CaseField = 'title' | 'summary' | 'observedCondition' | 'workingExplanation' | 'investigation' | 'relationshipDiscovered' | 'response' | 'consequence' | 'limitations' | 'differently' | 'brief.tension' | 'brief.call' | 'brief.result' | 'decision.stakes' | 'decision.prevailing'
export type CaseSource = { field: CaseField; excerpt: string }
/**
 * The six distinctions Sami Belina asked to keep apart (14 December), as kinds of element. A published
 * representation is the case page itself (the investigation's link); a visitor's question is a `VisitorQuestion`.
 * - phenomenon: the situation the investigation found, as the case describes it.
 * - assumption: the explanation people held before it (the case's "prevailing" explanation).
 * - question: originating, subsequent, or left open.
 * - discovery: the relationship the investigation found.
 * - creation: something made in the course of the work.
 * - intervention: a change made to the situation.
 * - condition: a change that the case records as still in place, so a possibility that became part of what exists.
 */
export type FieldKind = 'phenomenon' | 'assumption' | 'question' | 'discovery' | 'creation' | 'intervention' | 'condition'
export type QuestionRole = 'originating' | 'subsequent' | 'open'
export type FieldElement = {
  id: string
  kind: FieldKind
  /** For a question: where it sits in the inquiry. */
  role?: QuestionRole
  /** For a question: its provenance, in the owner's categories. */
  provenance?: QuestionProvenance
  /** Whose words the label is: the case's, verbatim, or Claude's. Every element other than a question is the case's. */
  wording: Wording
  /** Whether the words shown are approved, as published case text. Approval says nothing about provenance. */
  approval: Approval
  /** For a question: a broader intention, or a narrower question about a condition, a measurement or a mechanism. */
  scope?: QuestionScope
  /** For a narrower question: the broader question it sits within (Claude's reading). */
  within?: string
  /** For a discovery: the form of finding the case describes, in Claude's reading. Interpretive; not a property of the case. */
  form?: string
  /** Who asked, where the case says: Sami Belina, others, or both together. */
  asker?: 'sami' | 'others' | 'shared'
  /** The words shown: the excerpt's own words, or Claude's wording of an interpretive question. */
  label: string
  /** The domain or domains the element concerns (a proposal). A question may concern two. */
  domains: readonly ZoneId[]
  /** Why that domain, in a sentence (Claude's reading, for review). */
  why: string
  sources: readonly CaseSource[]
}
/** One step of the inquiry, earlier to later. Documented when the case records the sequence; otherwise reconstructed. */
export type FieldStep = { from: string; to: string; basis: 'documented' | 'reconstructed'; source?: CaseSource }
export type FieldInvestigation = { slug: string; elements: readonly FieldElement[]; steps: readonly FieldStep[] }
/** A question a visitor might bring, and the investigations it would bring forward. Every link here is a proposal. */
export type VisitorQuestion = { id: string; label: string; provenance: 'generative'; wording: 'claude'; approval: 'none'; relevant: readonly { slug: string; element: string; domain?: ZoneId; why: string; source: CaseSource }[] }

const q = (field: CaseField, excerpt: string): CaseSource => ({ field, excerpt })

/**
 * The investigations: the four published cases whose questions the case text documents most fully. Claims operations
 * and Vote Huntsville document how the inquiry began and moved; telematics and the AI accessibility evaluation each
 * state their question. The other five cases are left out of this specimen, not judged.
 */
export const fieldInvestigations: readonly FieldInvestigation[] = [
  {
    slug: 'claims-operations',
    elements: [
      { id: 'claims-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Total-loss claims could be paid before anyone confirmed the paperwork was sufficient.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('summary', 'Total-loss claims could be paid *before* anyone confirmed the paperwork was sufficient.')] },
      { id: 'claims-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'The errors read as a customer problem: people filling in title and transfer paperwork wrongly.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'The errors read as a customer problem: people filling in title and transfer paperwork wrongly.')] },
      { id: 'claims-where', kind: 'question', role: 'originating', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'intention', asker: 'sami', label: 'Where do the problems surface?', domains: ['exists'], why: 'It asks about the process as it ran.', sources: [q('investigation', 'I began without an assignment.'), q('summary', 'I traced where problems surfaced')] },
      { id: 'claims-finished', kind: 'question', role: 'subsequent', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'condition', within: 'claims-where', asker: 'sami', label: 'Where does each team believe the work is finished?', domains: ['understand'], why: 'It asks how each team understood the state of the work.', sources: [q('investigation', 'to see where each one believed the work was finished')] },
      { id: 'claims-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a mechanism of timing: when sufficiency was checked', label: 'Delivered ≠ verified.', domains: ['understand'], why: 'A distinction between two descriptions of the same work.', sources: [q('relationshipDiscovered', '==Delivered ≠ verified.==')] },
      { id: 'claims-when', kind: 'question', role: 'subsequent', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'mechanism', within: 'claims-where', asker: 'sami', label: 'a question of when sufficiency was checked', domains: ['exists'], why: 'It returns to the process itself: when a check happens.', sources: [q('relationshipDiscovered', 'The gap was a question of **when sufficiency was checked**, not who had authority.')] },
      { id: 'claims-intervention', kind: 'intervention', wording: 'case', approval: 'case-text', label: 'leadership chose to verify before paying', domains: ['possible'], why: 'A different order of work, chosen by leadership on Sami Belina’s recommendation.', sources: [q('response', 'Review timing: leadership chose to verify before paying.'), q('brief.call', 'recommended verifying before paying')] },
      { id: 'claims-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'problems are found before a claim looks finished', domains: ['exists'], why: 'The case records the change as still in place: what was possible became part of what exists.', sources: [q('consequence', '**problems are found before a claim looks finished**')] },
      { id: 'claims-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'measurement', asker: 'sami', label: 'Did moving the check change how much rework there is?', domains: ['understand'], why: 'It asks for a measurement the case says was not made.', sources: [q('differently', 'Then the effect of moving the checkpoint could have been measured instead of estimated.')] },
    ],
    steps: [
      { from: 'claims-phenomenon', to: 'claims-where', basis: 'documented', source: q('investigation', 'I kept a log of recurring exceptions, then clarified the process') },
      { from: 'claims-assumption', to: 'claims-where', basis: 'reconstructed' },
      { from: 'claims-where', to: 'claims-finished', basis: 'documented', source: q('investigation', 'to see where each one believed the work was finished') },
      { from: 'claims-finished', to: 'claims-discovery', basis: 'reconstructed' },
      { from: 'claims-discovery', to: 'claims-when', basis: 'reconstructed' },
      { from: 'claims-when', to: 'claims-intervention', basis: 'documented', source: q('investigation', 'I brought the resulting evidence about payment timing to management.') },
      { from: 'claims-intervention', to: 'claims-condition', basis: 'documented', source: q('consequence', '“Complete” now means *verified*') },
      { from: 'claims-condition', to: 'claims-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'telematics',
    elements: [
      { id: 'telematics-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Participants were leaving a large discount program built around a usage-based insurance app.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'Participants were leaving a large discount program built around a usage-based insurance app.')] },
      { id: 'telematics-why', kind: 'question', role: 'originating', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'intention', asker: 'others', label: 'why participants were leaving a large discount program', domains: ['exists'], why: 'It asks about what people were doing.', sources: [q('summary', 'I was asked why participants were leaving a large discount program built around a usage-based insurance app.')] },
      { id: 'telematics-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Update the application.', domains: ['understand'], why: 'The explanation people held, as a plan.', sources: [q('decision.prevailing', 'Update the application.')] },
      { id: 'telematics-recommend', kind: 'question', role: 'subsequent', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'measurement', within: 'telematics-why', asker: 'sami', label: 'Whether people would recommend it was another question.', domains: ['understand'], why: 'It separates two measures of the same experience.', sources: [q('title', 'Whether people would ==recommend== it was another question.')] },
      { id: 'telematics-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a measured contrast between two instruments', label: 'Usability ≠ recommendation.', domains: ['understand'], why: 'A distinction between two instruments’ answers.', sources: [q('relationshipDiscovered', '==Usability ≠ recommendation.==')] },
      { id: 'telematics-moved', kind: 'question', role: 'subsequent', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'intention', asker: 'shared', label: 'The question moved from the app to the program', domains: ['exists'], why: 'It returns to the program and its users as they are.', sources: [q('brief.result', 'The question moved from the app to the program'), q('response', 'Recognizing that the issue was broader than the app, I took the report to the marketing analytics team.')] },
      { id: 'telematics-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'intention', within: 'telematics-moved', asker: 'sami', label: 'What could the app and program offer that they did not yet?', domains: ['possible'], why: 'It asks what else is possible, which the case says the follow-up did not.', sources: [q('limitations', 'a future-state view would have let the teams design for what the app and program did not yet offer.')] },
    ],
    steps: [
      { from: 'telematics-phenomenon', to: 'telematics-why', basis: 'documented', source: q('summary', 'I was asked why participants were leaving') },
      { from: 'telematics-assumption', to: 'telematics-why', basis: 'reconstructed' },
      { from: 'telematics-why', to: 'telematics-recommend', basis: 'reconstructed' },
      { from: 'telematics-recommend', to: 'telematics-discovery', basis: 'reconstructed' },
      { from: 'telematics-discovery', to: 'telematics-moved', basis: 'documented', source: q('brief.result', 'The question moved from the app to the program') },
      { from: 'telematics-moved', to: 'telematics-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'accessibility-ai',
    elements: [
      { id: 'accessibility-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Teams adopting AI-assisted development could treat passing automated checks as proof of accessibility and skip human review.', domains: ['exists'], why: 'The situation the experiment addressed.', sources: [q('decision.stakes', 'Teams adopting AI-assisted development could treat passing automated checks as proof of accessibility and skip human review.')] },
      { id: 'accessibility-intention', kind: 'question', role: 'originating', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'intention', asker: 'sami', label: 'Could AI-assisted development keep accessibility intact', domains: ['possible'], why: 'A way of working that might be possible.', sources: [q('brief.tension', 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?'), q('investigation', 'I originated the idea')] },
      { id: 'accessibility-checks', kind: 'question', role: 'originating', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'measurement', within: 'accessibility-intention', asker: 'sami', label: 'what would automated checks miss?', domains: ['understand'], why: 'What an instrument can and cannot tell.', sources: [q('brief.tension', 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?')] },
      { id: 'accessibility-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Passing automated checks means the work is accessible.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'Passing automated checks means the work is accessible.')] },
      { id: 'accessibility-prototype', kind: 'creation', wording: 'case', approval: 'case-text', label: 'We built a front-end-only Pomodoro prototype', domains: ['possible'], why: 'Something made to test the question.', sources: [q('investigation', 'We built a front-end-only Pomodoro prototype by iterating between a coding agent and an accessibility agent, and removed accessibility code on purpose to test the check.')] },
      { id: 'accessibility-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a limit of an instrument: what automation settles and what a person judges', label: 'Automation ≠ judgment.', domains: ['understand'], why: 'A distinction between what a check settles and what a person judges.', sources: [q('relationshipDiscovered', '==Automation ≠ judgment.==')] },
      { id: 'accessibility-states', kind: 'question', role: 'subsequent', wording: 'case', approval: 'case-text', provenance: 'retrospective', scope: 'condition', within: 'accessibility-checks', asker: 'shared', label: 'the Focus and Break states might be hard to tell apart visually', domains: ['exists'], why: 'It asks how the two states actually appear to people.', sources: [q('relationshipDiscovered', 'flagged that the Focus and Break states *might* be hard to tell apart visually'), q('summary', 'A planned human review still raised a question the automated checks did not settle.')] },
      { id: 'accessibility-lead', kind: 'creation', wording: 'case', approval: 'case-text', label: 'human in the lead, not human in the loop', domains: ['possible'], why: 'A way of working, named in the case.', sources: [q('response', 'I call this *human in the lead*, not *human in the loop*.')] },
      { id: 'accessibility-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'condition', within: 'accessibility-states', asker: 'sami', label: 'How do people with the relevant visual differences see the two states?', domains: ['exists'], why: 'It asks what simulation could not show.', sources: [q('differently', 'Include people with the relevant visual differences in the review, instead of relying on simulation alone.')] },
    ],
    steps: [
      { from: 'accessibility-phenomenon', to: 'accessibility-intention', basis: 'reconstructed' },
      { from: 'accessibility-intention', to: 'accessibility-checks', basis: 'documented', source: q('brief.tension', 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?') },
      { from: 'accessibility-assumption', to: 'accessibility-checks', basis: 'reconstructed' },
      { from: 'accessibility-intention', to: 'accessibility-prototype', basis: 'documented', source: q('investigation', 'removed accessibility code on purpose to test the check') },
      { from: 'accessibility-prototype', to: 'accessibility-discovery', basis: 'documented', source: q('relationshipDiscovered', 'The accessibility agent detected the removal and **restored the code**.') },
      { from: 'accessibility-discovery', to: 'accessibility-states', basis: 'documented', source: q('relationshipDiscovered', 'Separately, a planned human review using simulated deuteranopia flagged') },
      { from: 'accessibility-states', to: 'accessibility-lead', basis: 'documented', source: q('response', 'Here, the human review raised a question the automated checks did not settle.') },
      { from: 'accessibility-states', to: 'accessibility-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'civic-service',
    elements: [
      { id: 'civic-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Voting information was organized by office and service category, while residents’ questions followed the practical steps they faced.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'Voting information was organized *by office* and service category, while residents’ questions followed *the practical steps* they faced.')] },
      { id: 'civic-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'The information exists, so residents can find it.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'The information exists, so residents can find it.')] },
      { id: 'civic-question', kind: 'question', role: 'originating', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'intention', asker: 'shared', label: 'Does the official information answer residents’ questions in the order they arise?', domains: ['understand'], why: 'It asks how information is organized against the questions people bring.', sources: [q('investigation', 'We gathered residents’ questions door to door'), q('investigation', 'We then audited official information against those questions, step by step.')] },
      { id: 'civic-offices', kind: 'question', role: 'subsequent', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'mechanism', within: 'civic-question', asker: 'shared', label: 'How many offices does one of residents’ questions depend on?', domains: ['exists'], why: 'It asks how the institutions are actually arranged behind one question.', sources: [q('investigation', 'We then audited official information against those questions, step by step.'), q('relationshipDiscovered', 'One question could depend on **several offices**.')] },
      { id: 'civic-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a mismatch of organization: sorted by office, asked by step', label: 'Voting categories ≠ residents’ questions. One question could depend on several offices.', domains: ['understand'], why: 'A distinction between how information is sorted and how questions arise.', sources: [q('relationshipDiscovered', '==Voting categories ≠ residents’ questions.== One question could depend on **several offices**.')] },
      { id: 'civic-creation', kind: 'creation', wording: 'case', approval: 'case-text', label: 'one shared, plain-language answer source', domains: ['possible'], why: 'Something made: one source organized around residents’ questions.', sources: [q('response', 'I helped build one shared, plain-language answer source, and three kinds of infrastructure around it.')] },
      { id: 'civic-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', scope: 'measurement', asker: 'sami', label: 'What does “residents reached” mean for each channel?', domains: ['understand'], why: 'It asks for a definition the case says was missing.', sources: [q('differently', 'Define reach and track it per channel from the start, so “residents reached” has one clear meaning.')] },
    ],
    steps: [
      { from: 'civic-phenomenon', to: 'civic-question', basis: 'documented', source: q('investigation', 'We gathered residents’ questions door to door') },
      { from: 'civic-assumption', to: 'civic-question', basis: 'reconstructed' },
      { from: 'civic-question', to: 'civic-discovery', basis: 'documented', source: q('investigation', 'We then audited official information against those questions, step by step.') },
      { from: 'civic-question', to: 'civic-offices', basis: 'reconstructed' },
      { from: 'civic-offices', to: 'civic-discovery', basis: 'reconstructed' },
      { from: 'civic-discovery', to: 'civic-creation', basis: 'reconstructed' },
      { from: 'civic-creation', to: 'civic-open', basis: 'reconstructed' },
    ],
  },
]

/**
 * Questions a visitor might bring. Claude wrote them for review, to test whether a question from outside the work
 * can turn the field toward the investigations it concerns. Each link names the element it rests on and the case text
 * behind it; every link is a proposal, not a relationship the site states.
 */
export const visitorQuestions: readonly VisitorQuestion[] = [
  { id: 'looks-finished', provenance: 'generative', wording: 'claude', approval: 'none', label: 'When does work that looks finished turn out not to be?', relevant: [
    { slug: 'claims-operations', element: 'claims-discovery', why: 'A claim could look finished before its paperwork was found sufficient.', source: q('observedCondition', 'then went back to customers to fix, after the claim appeared finished.') },
    { slug: 'accessibility-ai', element: 'accessibility-states', why: 'The checks passed, and a question was still open.', source: q('summary', 'A planned human review still raised a question the automated checks did not settle.') },
  ] },
  { id: 'measure-misses', provenance: 'generative', wording: 'claude', approval: 'none', label: 'What can a measure miss?', relevant: [
    { slug: 'telematics', element: 'telematics-discovery', why: 'A usable app and a recommended program were measured apart.', source: q('relationshipDiscovered', '==Usability ≠ recommendation.==') },
    { slug: 'accessibility-ai', element: 'accessibility-checks', why: 'The investigation asked what automated checks would miss.', source: q('brief.tension', 'what would automated checks miss?') },
  ] },
  { id: 'sorted-differently', provenance: 'generative', wording: 'claude', approval: 'none', label: 'What happens when information is sorted differently from the questions people bring?', relevant: [
    { slug: 'civic-service', element: 'civic-discovery', why: 'Official information was sorted by office; residents’ questions followed their steps.', source: q('workingExplanation', 'Complete information can still be hard to use when it is sorted the way institutions are organized, not the way questions arise.') },
    { slug: 'telematics', element: 'telematics-phenomenon', why: 'The interface sent people looking for answers that were not there.', source: q('investigation', 'That showed where the interface’s cues led people to search for answers that were not there.') },
  ] },
]

/** Strips the site's verbal stress (==turn==, **finding**, *label*) to plain words. */
export const plainWords = (text: string) => text.replace(/==(.+?)==/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1')

/**
 * Words for the specimen page. New copy written by Claude for Sami Belina's review (14 December 2026), except where a
 * line quotes a case or names Sami Belina's direction. Public specimen documentation, so it explains itself to a visitor
 * who has not seen the records (Sami Belina's ruling on decision 1, 14 December).
 */
export const questionFieldCopy = {
  kicker: 'Question field · a comparative construction specimen · 14 December 2026 · for review by Sami Belina, not the homepage',
  spiralLink: 'The living spiral it is built on',
  title: 'Placing work by the ==questions== it investigates',
  intro: 'Sami Belina asked on 14 December whether where a work sits in the living spiral could be informed by the questions it investigates. This specimen tests that on four published investigations whose case studies record their questions most fully. It compares four arrangements on the same spiral, seed and camera. Every mapping here is a construction proposal, not a measurement, and the homepage is unchanged.',
  modes: {
    reading: { label: 'Reading order', note: '(baseline)', detail: 'As the living spiral places them now. Each case sits on its reading path’s strand of the double helix, at a height set by where it comes in that path. The height tells you the reading order, and nothing about the case’s questions.' },
    question: { label: 'By originating question', note: '', detail: 'Each investigation sits where its originating question is: at the height of the domain that question asks about, on the investigation’s own meridian. A thin line runs to it from the situation it started from, a silver point in the bed. The ember lines are the reading paths, traveling through the cases wherever they now sit.' },
    thread: { label: 'One investigation, across the domains', note: '', detail: 'Follow one inquiry: the situation, the explanation people held, its broader intention and the narrower questions within it, what was discovered, and what was made or changed. A solid step is recorded in the case; a dashed step is Claude’s reconstruction. The numbers match the list.' },
    visitor: { label: 'A visitor’s question', note: '', detail: 'Choose a question a visitor might bring. From that question’s perspective, the investigations it concerns turn to the front and the others go behind; it changes nothing they record. No heights change. Dashed steel lines run to what each link rests on. Claude wrote these generative questions and links as proposals; they are not Sami Belina’s words or statements by the site.' },
  },
  modesLegend: 'Arrangement',
  investigationsLegend: 'Investigation',
  visitorsLegend: 'Question',
  canvas: 'The question field: four investigations placed on the living spiral. The list after the figure gives everything it shows.',
  still: 'A still of the question field: four investigations placed by their originating questions on the living spiral. The list after the figure gives everything it shows.',
  points: 'Investigations in the figure',
  bypass: 'Skip to the question field as a list',
  pause: 'Pause motion', play: 'Play motion', reset: 'Reset view',
  reduced: 'Motion is off because your system asks for less of it. Every arrangement still changes when you choose it.',
  slow: 'Motion paused: this device was drawing too slowly. Play to try again.',
  statusLine: 'Built on the living spiral (Spiral · S01–S05 at their candidate settings). A construction specimen for review; nothing here is the homepage.',
  legend: {
    title: 'What each mark is',
    items: [
      ['Ember ring', 'where a work sits in this arrangement; its label links to the case study'],
      ['Ring', 'a question in the case’s own words, stated later in the case (retrospective)'],
      ['Dashed ring', 'a question in Claude’s words: interpretive, from what the case documents'],
      ['Larger or smaller ring', 'a broader intention, or a narrower question about a condition, a measurement or a mechanism'],
      ['Dotted silver line', 'a narrower question sitting within a broader one (Claude’s reading)'],
      ['Steel ring', 'the explanation people held before the investigation'],
      ['Silver point', 'the situation the investigation started from'],
      ['Bright point', 'a discovery'],
      ['Point in a ring', 'something made or changed; in the bed’s hue when the case records it as still in place'],
      ['Solid step', 'a sequence the case records'],
      ['Dashed step', 'a sequence Claude reconstructed'],
      ['Ember line', 'a reading path, from case to case in its order'],
      ['Dashed steel line', 'a visitor’s question and what it might bring forward: a proposal'],
    ] as const,
  },
  kind: { phenomenon: 'Situation', assumption: 'Explanation people held', question: 'Question', discovery: 'Discovery', creation: 'Made', intervention: 'Changed', condition: 'Still in place' } as const,
  role: { originating: 'originating', subsequent: 'later', open: 'left open' } as const,
  provenance: { contemporaneous: 'contemporaneous: recorded at the time', retrospective: 'retrospective: stated later, in the approved case', interpretive: 'interpretive: Claude’s wording of what the case documents', generative: 'generative: a new question, proposed by Claude' } as const,
  wording: { case: 'the case’s own words', claude: 'Claude’s words' } as const,
  approval: { 'case-text': 'approved as case text', none: 'not reviewed by Sami Belina' } as const,
  scope: { intention: 'a broader intention', condition: 'about a condition', measurement: 'about a measurement', mechanism: 'about a mechanism' } as const,
  generative: 'Generative · proposed by Claude',
  historical: 'The question as first articulated is not recorded: a limit of documentation, not of the work.',
  form: (form: string) => `Form of finding, in Claude’s reading: ${form}.`,
  within: (label: string) => `Sits within: ${label} (Claude’s reading).`,
  gathers: (paths: readonly string[]) => paths.length > 1 ? `Gathers work from ${paths.join(' and ')}.` : `Gathers work from ${paths[0] ?? 'one path'}.`,
  asker: { sami: 'asked by Sami Belina', others: 'asked of Sami Belina', shared: 'asked with others' } as const,
  field: {
    title: 'the title', summary: 'the summary', observedCondition: 'the situation', workingExplanation: 'the working explanation', investigation: 'the investigation', relationshipDiscovered: 'the relationship discovered',
    response: 'the response', consequence: 'what changed', limitations: 'the limits', differently: 'what I would do differently', 'brief.tension': 'the brief’s tension', 'brief.call': 'the brief’s call', 'brief.result': 'the brief’s result',
    'decision.stakes': 'what was at stake', 'decision.prevailing': 'the explanation people held',
  } as const,
  domainLine: (names: readonly string[]) => names.length > 1 ? `Concerns ${names.join(' and ')}` : `Concerns ${names[0]}`,
  stepLine: { documented: 'The case records this step', reconstructed: 'Claude reconstructed this step' } as const,
  readCase: (title: string) => `Read the case study: ${title}`,
  inPath: (label: string, index: number, count: number) => `Case ${index} of ${count} shown here in the path “${label}”`,
  notInPath: 'In a reading path whose other cases are not in this specimen',
  reading: {
    title: 'The question field as a ==list==',
    intro: 'Everything the figure shows, in order, with every link. It reads the same without JavaScript.',
    readingTitle: 'Reading order (baseline)',
    readingIntro: 'Where the living spiral places these four cases now: by their curated reading paths.',
    questionTitle: 'Originating questions',
    threadTitle: 'Each investigation across the domains',
    threadIntro: 'In the order the case records, with each step marked as recorded or reconstructed, and the case text each element rests on.',
    visitorTitle: 'Questions a visitor might bring',
    visitorIntro: 'Proposed by Claude for review. No record says a visitor asked them, and the links are not statements by the site.',
    source: 'From',
  },
}

/**
 * The specimen's review sections: what each mapping means and does not, what the construction shows, the six
 * distinctions in the records, and a retain/change/reject table. Claude's analysis, for Sami Belina's decision at C3;
 * nothing here is applied to the homepage.
 */
export const questionFieldReview = {
  caption: 'FIG · Question field · construction specimen · where a work sits follows its originating question, a proposal; height is the domain, angle and nearness state nothing, the body is art',
  mappings: {
    title: 'What each mapping ==means==, and what it does not',
    intro: 'Each is a construction proposal for Sami Belina’s review. None is a measurement, and none states a relationship the case records do not.',
    columns: ['Mapping', 'In this specimen', 'It does not mean', 'Alternatives considered'],
    rows: [
      ['Altitude', 'The domain a question or development concerns: what exists, how we understand it, or what else is possible. Within a domain, height only keeps elements apart.', 'Rank, maturity, achievement, importance or time. A later question can sit lower than an earlier one: that is what a return to what exists looks like.', 'Height by reading order (the baseline), which ties a work’s place to the curated paths. Height by date, rejected: the records date the work by month only, and height is for development, not chronology.'],
      ['Angle', 'Each investigation’s own meridian, in the alphabetical order of its address, so no order is implied. From a visitor’s question, the investigations it concerns turn to the front.', 'Similarity, subject, practice area or path. Neighboring meridians share nothing.', 'Angle by subject, rejected: it needs a classification of subjects the records do not make, a fixed taxonomy. Angle by reading path, rejected: it would tie location to the paths again.'],
      ['Proximity', 'Nothing.', 'Relatedness. Elements of different investigations can pass close to each other as the body sways or turns.', 'Proximity as similarity, rejected: it would draw a relationship no record states.'],
      ['Trajectories', 'The steps of one inquiry, solid where the case records the sequence and dashed where Claude reconstructed it. The reading paths, in ember, are the other kind: the curated order, traveling through the cases wherever they sit.', 'Progress or cause. A step records an order, not that one thing produced the next.', 'Linking elements by date, rejected: the records do not date the steps.'],
      ['Intersections', 'Where two lines cross in a frame. Drawn, never stated.', 'A shared question or an influence.', 'Marking shared questions, held: no two of these investigations record the same question. A visitor’s question can propose a connection, drawn as a proposal.'],
      ['Changing perspective', 'A visitor’s question turns the investigations it concerns to the front, so they can be read together. Heights, words, links and paths stay as they are.', 'That those investigations are related to each other, or that the question is theirs.', 'Turning the camera instead, rejected while building: two investigations a question concerns can sit on opposite sides of the body, and no camera faces both.'],
    ] as const,
  },
  reveals: {
    title: 'What the construction shows that the living spiral ==does not==',
    intro: 'Observations from building and reading the specimen, by Claude, for Sami Belina to weigh. They describe four investigations, not the whole body of work.',
    items: [
      'Where a work starts is not where it comes in the reading. By reading order the four cases climb their paths’ strands. By originating question, claims operations and telematics start in what exists, with something happening that people wanted explained; Vote Huntsville starts in how we understand it, with how information was organized against residents’ questions; and the AI accessibility evaluation starts in two domains at once.',
      'Inquiry moves in both directions. Claims operations goes from a situation to how each team understood the work, back down to the process itself (when sufficiency was checked), up to a change, and down again to what exists once the change stays in place. Height reads as development without becoming a ladder.',
      'One case records a possibility becoming part of what exists: verifying before payment is now how the work is done. The living spiral says this in words; here it is a step a case records.',
      'Every discovery here sits in how we understand it, and every one is written as a distinction: Delivered ≠ verified, Usability ≠ recommendation. That may be the work, or it may be the case template, which asks each case for the relationship it discovered. Which it is is the question “What way of looking at this makes it appear true?” turned on the specimen itself.',
      'Next questions are in the records, but not as questions. All four open questions here are reconstructed from what a case says it did not measure, did not cover or would do differently. The case schema has no field for a next question; the deck’s case grammar has one.',
      'A reading path can travel through the field without placing anything. Research & design strategy still runs from the AI accessibility evaluation to telematics to Vote Huntsville, in its order, across all three domains.',
      'One work holds several questions at different scopes. The AI accessibility evaluation asks a broad question about a way of working, and inside it a narrower one about what an instrument can tell, then narrower still about how two states appear to people. Placed by scope, a work’s questions spread across the domains instead of collapsing to one point.',
      'Provenance and approval stay apart. Seven questions here are the cases’ own later words, approved as case text; eight are Claude’s interpretive wording; none was recorded at the time. Approving one would not make it the question as first asked, so the figure marks provenance, not approval.',
      'A visitor’s question gathers work across the paths. “When does work that looks finished turn out not to be?” brings claims operations, from one path, and the AI accessibility evaluation, from the other, to the front together, which neither the paths nor the placement do. Every such link is a proposal, and would need Sami Belina’s review before a visitor saw it.',
      'An interpretation, offered for review and not a claim: the Vote Huntsville case found that “Complete information can still be hard to use when it is sorted the way institutions are organized, not the way questions arise.” The site’s menu is sorted by section, as an institution sorts; a question-oriented layer sorts the same work by the questions people bring. Related, not equivalent.',
    ],
  },
  distinctions: {
    title: 'Six distinctions in the ==records==',
    intro: 'Sami Belina asked how the existing content and construction language can keep six things apart. What the records hold now, and what this specimen needed.',
    items: [
      ['Subjects and phenomena', 'Each case describes its situation: what was observed and what was at stake. No record names a subject apart from its case, and no two of these four share one. The specimen quotes the situation and places it in the bed; it adds no subject record.'],
      ['Originating questions and uncertainties', 'No case field holds a question. Two of the four cases word theirs (the AI accessibility brief asks one; the telematics summary reports the one Sami Belina was asked); two are reconstructed from a stated aim. Every case records the explanation people held, and the specimen shows it beside the question.'],
      ['Investigations and later questions', 'Later questions appear in titles, findings and results: “another question”, “The question moved”. Open questions appear as limits or as what would be done differently. The specimen cites each, and marks whose wording it is.'],
      ['Discoveries, creations and interventions', 'The case records already keep them apart: the relationship discovered, the response, what changed, and a status for what is still in place. The specimen reads these fields and adds nothing to them.'],
      ['Published representations', 'The case page is the published representation, and every investigation in the figure links to it. The figure is a second representation, labelled as one. Neither is the work.'],
      ['Questions visitors bring', 'Nothing records them, and nothing should without consent. The specimen proposes three, marks them as Claude’s, and keeps every link they make a proposal.'],
      ['What changed in the records', 'One addition to the construction language: a proposed kind of link, beside stated, simulated and spatial, so that a reconstructed step or a visitor’s question can be drawn without being read as stated. The content model already keeps this distinction for relationships. No case record, route, identity, practice area or path changed. The questions sit in a construction record that points into the cases, and a test holds every excerpt to the approved text.'],
    ] as const,
  },
  compare: {
    title: 'Retain, change or ==reject==',
    intro: 'Claude’s recommendation on each choice, for Sami Belina to decide at C3. Nothing is applied to the homepage.',
    columns: ['Choice', 'Recommendation', 'Why', 'What it needs'],
    rows: [
      ['A work placed by its reading order (the baseline)', 'Change', 'Paths should travel through the environment, not decide where the work sits. Keep them as trajectories.', 'Sami Belina’s decision on placement'],
      ['A work placed by its originating question', 'Ruled: retain (decision 17, 14 December)', 'Question-oriented geography is the intended organization of work in the exploratory field; reading order stays an operation of its own.', 'Review of each domain Claude assigned'],
      ['Questions at two scopes: a larger ring for an intention, a smaller for a narrower question, joined by a dotted line', 'Retain, to review', 'A work’s questions spread across the domains while staying one work.', 'Sami Belina’s view of the scopes and nesting Claude read'],
      ['A question across two domains, joined', 'Hold', 'Kept in the construction and tested, but no question here needs it now that the AI accessibility question is an intention with a narrower question inside.', 'Whether any question should span two domains'],
      ['One investigation’s steps, recorded solid and reconstructed dashed', 'Retain', 'It shows inquiry moving both ways and keeps Claude’s reconstruction visible.', 'Dated steps, before any reading in time'],
      ['Every element of every investigation at once', 'Reject', 'At four investigations it is already too dense to read, most of all on a phone.', '—'],
      ['Angle by alphabetical meridian', 'Retain, as separation only', 'A meaningful angle would need a taxonomy.', '—'],
      ['A visitor’s question turning work to the front', 'Retain, as an experiment', 'It is the only arrangement that gathers work across the paths.', 'Questions Sami Belina writes, or that visitors bring with consent, and each link reviewed, before any public use'],
      ['Turning the camera for a visitor’s question', 'Reject', 'Two investigations can sit on opposite sides; no camera faces both.', '—'],
      ['A proposed kind of link in the construction language', 'Retain', 'Without it, a reconstruction is drawn either as stated or not at all.', '—'],
      ['A field for originating and next questions in the case records', 'Hold', 'All four open questions here had to be reconstructed.', 'Sami Belina’s decision; it would change released records, so it goes through a release'],
    ] as const,
  },
  open: {
    title: 'For Sami Belina to ==decide== at C3',
    items: [
      'Decision 17 is ruled (14 December): question-oriented geography is the intended organization of work in the exploratory field, and reading order stays an independent navigational operation. What follows is construction, meaning, interaction and look.',
      'The scope marks: a larger ring for a broader intention, a smaller one for a narrower question, joined by a dotted line. Retain, change or reject.',
      'The interpretive questions, above all the two broadest ones for claims operations and Vote Huntsville, and each element’s domain and scope: Claude’s readings. A question in your own words would be added as a question of its own, with its own provenance, not put in their place.',
      'Whether a discovery’s form becomes a recorded field (C4, C6) before any mark varies by form (C3).',
      'Where visitors’ questions come from, if anywhere: your own, collected with consent, or none.',
      'Whether to add the other five investigations.',
    ],
  },
}
