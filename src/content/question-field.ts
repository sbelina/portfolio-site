import type { ZoneId } from '../construction/living-spiral'

/**
 * The question field (14 December 2026): a comparative construction specimen on /system/question-field/ (noindex),
 * made at Sami Belina's direction of 14 December, which asked whether where a work sits could be informed by the
 * questions it investigates (docs/codex/DEC-14-EDITORIAL-DECISIONS.md, the direction and the rulings;
 * docs/codex/DEC-13-LIVING-SPIRAL.md, the construction). It covers all nine published investigations; the first four,
 * as reviewed, stay one choice away.
 *
 * This module is a construction record, not content. The canonical case records stay as they are (content/release):
 * every element below points into one of them, by the case's address and the field, with an excerpt that must occur
 * there verbatim (tests/question-field.spec.ts checks each against the approved release). Nothing here adds to a case,
 * changes its identity or states a relationship between cases.
 *
 * Recorded apart, as Sami Belina ruled on 14 December:
 * - provenance, in the owner's categories: *contemporaneous* (articulated at the time, in a record made then; none is
 *   available here), *retrospective* (stated later, in the approved case text), *interpretive* (an attributed
 *   interpretation of something the case documents: an aim, a limit, a next step) and *generative* (a new question
 *   opening a perspective);
 * - wording: the case's own words (`case`), verbatim; Claude's (`claude`); or Sami Belina's own formulation (`owner`),
 *   introduced alongside an interpretation and never in its place. None is given yet;
 * - approval: approved as published case text (`case-text`), or none (`none`).
 * They are independent of each other and of how useful a question is to the figure.
 *
 * A present interpretive anchor is not a historical originating question (ruling of 14 December): "An approved source
 * passage supports interpretation; it does not independently establish that an inferred question was historically
 * articulated." Each work is placed by one anchor (`places`), which is a construction choice. A historical originating
 * question needs a record made at the time, and none is available here: a limit of documentation, not of the work.
 * Who asked (`asker`) is said only where the case says it, so never for an interpretation.
 *
 * Scope is contextual (ruling of 14 December). A question sits `within` any number of broader questions of the same
 * work, at any depth; overlapping inquiries and several broad ones are admitted, and a two-level hierarchy is one
 * projection among others. `focus` is what the question asks about in this reading (an intention, a condition, a
 * measurement or a mechanism): Claude's reading, not a property of the question.
 *
 * What kind each element is, its domain, its focus, what it sits within, and a discovery's *form*, are Claude's readings
 * of the case, offered for review: construction proposals, not classifications of the work. A discovery's form is free
 * text, one example of how a finding can be expressed (a distinction, a mechanism, a grouping, a decomposition, an
 * absence and others), never a required category.
 */

export type QuestionProvenance = 'contemporaneous' | 'retrospective' | 'interpretive' | 'generative'
export type Wording = 'case' | 'claude' | 'owner'
export type Approval = 'case-text' | 'none'
export type QuestionFocus = 'intention' | 'condition' | 'measurement' | 'mechanism'
/** Where an excerpt comes from: a case's own field, by name. */
export type CaseField = 'title' | 'summary' | 'observedCondition' | 'workingExplanation' | 'investigation' | 'relationshipDiscovered' | 'response' | 'consequence' | 'limitations' | 'differently' | 'brief.tension' | 'brief.call' | 'brief.result' | 'decision.stakes' | 'decision.prevailing'
export type CaseSource = { field: CaseField; excerpt: string }
/**
 * The six distinctions Sami Belina asked to keep apart (14 December), as kinds of element. A published
 * representation is the case page itself (the investigation's link); a question brought from outside is a `Perspective`.
 * - phenomenon: the situation the investigation found, as the case describes it.
 * - assumption: the explanation people held before it (the case's "prevailing" explanation).
 * - question: an anchor of the inquiry, a later question, or one left open.
 * - discovery: what the investigation found, in whatever form the case describes.
 * - creation: something made in the course of the work.
 * - intervention: a change made to the situation.
 * - condition: a change that the case records as still in place, so a possibility that became part of what exists.
 */
export type FieldKind = 'phenomenon' | 'assumption' | 'question' | 'discovery' | 'creation' | 'intervention' | 'condition'
/** In this reading of the inquiry: an anchor (where a line of inquiry starts here), later, or left open. Not a historical claim. */
export type QuestionRole = 'anchor' | 'later' | 'open'
export type FieldElement = {
  id: string
  kind: FieldKind
  /** For a question: where it sits in this reading of the inquiry. */
  role?: QuestionRole
  /** For one anchor per work: the question the work is placed by (a construction choice). */
  places?: true
  /** For a question: its provenance, in the owner's categories. */
  provenance?: QuestionProvenance
  /** Whose words the label is: the case's, verbatim, Claude's, or Sami Belina's own. Every element other than a question is the case's. */
  wording: Wording
  /** Whether the words shown are approved, as published case text. Approval says nothing about provenance. */
  approval: Approval
  /** For a question: what it asks about, in this reading. */
  focus?: QuestionFocus
  /** For a question: the broader questions of the same work it sits within (Claude's reading); any number. */
  within?: readonly string[]
  /** For a discovery: how the finding is expressed, in Claude's reading. Free text; interpretive; not a property of the case. */
  form?: string
  /** Who asked, only where the case says: Sami Belina, others, or both together. */
  asker?: 'sami' | 'others' | 'shared'
  /** The words shown: the excerpt's own words, or Claude's wording of an interpretive question. */
  label: string
  /** The domain or domains the element concerns (a proposal). A question may concern two. */
  domains: readonly ZoneId[]
  /** Why that domain, in a sentence (Claude's reading, for review). */
  why: string
  sources: readonly CaseSource[]
}
/** One step of the inquiry, earlier to later. Documented when the case records the sequence; otherwise reconstructed. A step is order, not cause. */
export type FieldStep = { from: string; to: string; basis: 'documented' | 'reconstructed'; source?: CaseSource }
export type FieldInvestigation = {
  slug: string
  /** What the inquiry examines, in Claude's reading: one dimension the angle can be studied by. Not a classification of the work. */
  examines: string
  elements: readonly FieldElement[]
  steps: readonly FieldStep[]
}
/**
 * A question that turns the field toward the works it concerns, from one of three sources (ruling of 14 December): a
 * question from the work, in the case's own words; an attributed interpretation, in Claude's words; or a generative
 * proposal. A visitor's own question is a fourth source, held only in the page while it is open (QuestionField.tsx).
 * Every link a perspective makes is a proposal.
 */
export type Perspective = {
  id: string
  source: 'work' | 'interpretation' | 'generative'
  /** For a question from the work or an interpretation: the element it is. Its label and provenance are that element's. */
  from?: { slug: string; element: string }
  label: string
  provenance: QuestionProvenance
  wording: Wording
  approval: Approval
  relevant: readonly { slug: string; element: string; domain?: ZoneId; why: string; source: CaseSource }[]
}

const q = (field: CaseField, excerpt: string): CaseSource => ({ field, excerpt })

/** The first four, as reviewed on 14 December: the cases whose questions the case text documents most fully. */
export const firstFour = ['accessibility-ai', 'civic-service', 'claims-operations', 'telematics'] as const

/**
 * The investigations: all nine published cases. Claims operations and Vote Huntsville document how the inquiry began
 * and moved; telematics and the AI accessibility evaluation each state their question. The other five state none, so
 * every question in them is an attributed interpretation or, in one case, a question the case names without its words.
 */
export const fieldInvestigations: readonly FieldInvestigation[] = [
  {
    slug: 'claims-operations',
    examines: 'how work moves through a process',
    elements: [
      { id: 'claims-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Total-loss claims could be paid before anyone confirmed the paperwork was sufficient.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('summary', 'Total-loss claims could be paid *before* anyone confirmed the paperwork was sufficient.')] },
      { id: 'claims-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'The errors read as a customer problem: people filling in title and transfer paperwork wrongly.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'The errors read as a customer problem: people filling in title and transfer paperwork wrongly.')] },
      { id: 'claims-where', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'Where do the problems surface?', domains: ['exists'], why: 'It asks about the process as it ran.', sources: [q('investigation', 'I initiated a four-month investigation into claims administrative workload.'), q('summary', 'I traced where problems surfaced')] },
      { id: 'claims-finished', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['claims-where'], label: 'Where does each team believe the work is finished?', domains: ['understand'], why: 'It asks how each team understood the state of the work.', sources: [q('investigation', 'to see where each one believed the work was finished')] },
      { id: 'claims-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a mechanism of timing: when sufficiency was checked', label: 'Delivered ≠ verified.', domains: ['understand'], why: 'A distinction between two descriptions of the same work.', sources: [q('relationshipDiscovered', '==Delivered ≠ verified.==')] },
      { id: 'claims-when', kind: 'question', role: 'later', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'mechanism', within: ['claims-where'], asker: 'sami', label: 'a question of when sufficiency was checked', domains: ['exists'], why: 'It returns to the process itself: when a check happens.', sources: [q('relationshipDiscovered', 'The gap was a question of **when sufficiency was checked**, not who had authority.')] },
      { id: 'claims-intervention', kind: 'intervention', wording: 'case', approval: 'case-text', label: 'Leadership moved the check before payment.', domains: ['possible'], why: 'A different order of work, chosen by leadership on Sami Belina’s recommendation.', sources: [q('summary', '**Leadership moved the check before payment.**'), q('brief.call', 'recommended verifying before paying')] },
      { id: 'claims-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'Adjusters can flag missing details before payment.', domains: ['exists'], why: 'The case records the change as still in place: what was possible became part of what exists.', sources: [q('consequence', 'Adjusters can flag missing details before payment.')] },
      { id: 'claims-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', label: 'Did moving the check change how much rework there is?', domains: ['understand'], why: 'It asks for a measurement the case says was not made.', sources: [q('differently', 'Then the effect of moving the checkpoint could have been measured instead of estimated.')] },
    ],
    steps: [
      { from: 'claims-phenomenon', to: 'claims-where', basis: 'documented', source: q('investigation', 'I traced recurring exceptions through claim notes across three departments.') },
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
    examines: 'what a measure or check can show',
    elements: [
      { id: 'telematics-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Participants were leaving a large discount program built around a usage-based insurance app.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'Participants were leaving a large discount program built around a usage-based insurance app.')] },
      { id: 'telematics-why', kind: 'question', role: 'anchor', places: true, wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'intention', asker: 'others', label: 'why participants were leaving a large discount program', domains: ['exists'], why: 'It asks about what people were doing.', sources: [q('summary', 'I was asked why participants were leaving a large discount program built around a usage-based insurance app.')] },
      { id: 'telematics-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Update the application.', domains: ['understand'], why: 'The explanation people held, as a plan.', sources: [q('decision.prevailing', 'Update the application.')] },
      { id: 'telematics-recommend', kind: 'question', role: 'later', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'measurement', within: ['telematics-why'], asker: 'sami', label: 'Whether people would recommend it was another question.', domains: ['understand'], why: 'It separates two measures of the same experience.', sources: [q('title', 'Whether people would ==recommend== it was another question.')] },
      { id: 'telematics-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a measured contrast between two instruments', label: 'Usability ≠ recommendation.', domains: ['understand'], why: 'A distinction between two instruments’ answers.', sources: [q('relationshipDiscovered', '==Usability ≠ recommendation.==')] },
      { id: 'telematics-moved', kind: 'question', role: 'later', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'intention', asker: 'shared', label: 'The question moved from the app to the program', domains: ['exists'], why: 'It returns to the program and its users as they are.', sources: [q('brief.result', 'The question moved from the app to the program'), q('response', 'Recognizing that the issue was broader than the app, I took the report to the marketing analytics team.')] },
      { id: 'telematics-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', within: ['telematics-moved'], label: 'What could the app and program offer that they did not yet?', domains: ['possible'], why: 'It asks what else is possible, which the case says the follow-up did not.', sources: [q('limitations', 'a future-state view would have let the teams design for what the app and program did not yet offer.')] },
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
    examines: 'what a measure or check can show',
    elements: [
      { id: 'accessibility-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Teams adopting AI-assisted development could treat passing automated checks as proof of accessibility and skip human review.', domains: ['exists'], why: 'The situation the experiment addressed.', sources: [q('decision.stakes', 'Teams adopting AI-assisted development could treat passing automated checks as proof of accessibility and skip human review.')] },
      { id: 'accessibility-intention', kind: 'question', role: 'anchor', places: true, wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'intention', asker: 'sami', label: 'Could AI-assisted development keep accessibility intact', domains: ['possible'], why: 'A way of working that might be possible.', sources: [q('brief.tension', 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?'), q('investigation', 'I originated the idea')] },
      { id: 'accessibility-checks', kind: 'question', role: 'anchor', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'measurement', within: ['accessibility-intention'], asker: 'sami', label: 'what would automated checks miss?', domains: ['understand'], why: 'What an instrument can and cannot tell.', sources: [q('brief.tension', 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?')] },
      { id: 'accessibility-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Passing automated checks means the work is accessible.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'Passing automated checks means the work is accessible.')] },
      { id: 'accessibility-prototype', kind: 'creation', wording: 'case', approval: 'case-text', label: 'We built a front-end-only Pomodoro prototype', domains: ['possible'], why: 'Something made to test the question.', sources: [q('investigation', 'We built a front-end-only Pomodoro prototype by iterating between a coding agent and an accessibility agent, and removed accessibility code on purpose to test the check.')] },
      { id: 'accessibility-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a limit of an instrument: what automation settles and what a person judges', label: 'Automation ≠ judgment.', domains: ['understand'], why: 'A distinction between what a check settles and what a person judges.', sources: [q('relationshipDiscovered', '==Automation ≠ judgment.==')] },
      { id: 'accessibility-states', kind: 'question', role: 'later', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'condition', within: ['accessibility-checks'], asker: 'shared', label: 'the Focus and Break states might be hard to tell apart visually', domains: ['exists'], why: 'It asks how the two states actually appear to people.', sources: [q('relationshipDiscovered', 'flagged that the Focus and Break states *might* be hard to tell apart visually'), q('summary', 'A planned human review still raised a question the automated checks did not settle.')] },
      { id: 'accessibility-lead', kind: 'creation', wording: 'case', approval: 'case-text', label: 'human in the lead, not human in the loop', domains: ['possible'], why: 'A way of working, named in the case.', sources: [q('response', 'I call this *human in the lead*, not *human in the loop*.')] },
      { id: 'accessibility-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['accessibility-states'], label: 'How do people with the relevant visual differences see the two states?', domains: ['exists'], why: 'It asks what simulation could not show.', sources: [q('differently', 'Include people with the relevant visual differences in the review, instead of relying on simulation alone.')] },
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
    examines: 'how information is organized for the people who use it',
    elements: [
      { id: 'civic-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Voting information was organized by office and service category, while residents’ questions followed the practical steps they faced.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'Voting information was organized *by office* and service category, while residents’ questions followed *the practical steps* they faced.')] },
      { id: 'civic-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'The information exists, so residents can find it.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'The information exists, so residents can find it.')] },
      { id: 'civic-question', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'Does the official information answer residents’ questions in the order they arise?', domains: ['understand'], why: 'It asks how information is organized against the questions people bring.', sources: [q('investigation', 'We gathered residents’ questions door to door'), q('investigation', 'We then audited official information against those questions, step by step.')] },
      { id: 'civic-offices', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'mechanism', within: ['civic-question'], label: 'How many offices does one of residents’ questions depend on?', domains: ['exists'], why: 'It asks how the institutions are actually arranged behind one question.', sources: [q('investigation', 'We then audited official information against those questions, step by step.'), q('relationshipDiscovered', 'One question could depend on **several offices**.')] },
      { id: 'civic-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a mismatch of organization: sorted by office, asked by step', label: 'Voting categories ≠ residents’ questions. One question could depend on several offices.', domains: ['understand'], why: 'A distinction between how information is sorted and how questions arise.', sources: [q('relationshipDiscovered', '==Voting categories ≠ residents’ questions.== One question could depend on **several offices**.')] },
      { id: 'civic-creation', kind: 'creation', wording: 'case', approval: 'case-text', label: 'one shared, plain-language answer source', domains: ['possible'], why: 'Something made: one source organized around residents’ questions.', sources: [q('response', 'I helped build one shared, plain-language answer source, and three kinds of infrastructure around it.')] },
      { id: 'civic-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', label: 'What does “residents reached” mean for each channel?', domains: ['understand'], why: 'It asks for a definition the case says was missing.', sources: [q('differently', 'Define reach and track it per channel from the start, so “residents reached” has one clear meaning.')] },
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
  {
    slug: 'brand-research',
    examines: 'what a measure or check can show',
    elements: [
      { id: 'brand-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'A trust study could have produced one favorability score.', domains: ['exists'], why: 'The situation as it ran: a study that could have measured trust one way.', sources: [q('summary', 'A trust study could have produced one favorability score.')] },
      { id: 'brand-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Trust is one attitude: how favorably people rate the company.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'Trust is one attitude: how favorably people rate the company.')] },
      { id: 'brand-moves', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'What moves people’s trust, as against what they accept?', domains: ['understand'], why: 'It asks how trust is understood and measured.', sources: [q('workingExplanation', 'a single score would hide the difference between what people accept and what moves their trust.'), q('decision.stakes', 'rather than what moves their trust.')] },
      { id: 'brand-define', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['brand-moves'], label: 'How do people define trust before the brand appears?', domains: ['understand'], why: 'It asks how people understand trust on their own terms.', sources: [q('investigation', 'so participants defined trust before the brand appeared.')] },
      { id: 'brand-agree', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['brand-moves'], label: 'Does agreeing with an attribute mean it shapes trust?', domains: ['understand'], why: 'It asks what one answer can and cannot show.', sources: [q('observedCondition', 'But people may agree with an attribute without it shaping their trust.')] },
      { id: 'brand-mapping', kind: 'creation', wording: 'case', approval: 'case-text', label: 'perception mapping', domains: ['possible'], why: 'A framework proposed and co-built; the case says the full framework was not implemented.', sources: [q('investigation', 'I then proposed perception mapping, one of three designs')] },
      { id: 'brand-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a separation within an instrument: two questions asked and reported apart', label: 'Agreement ≠ trust.', domains: ['understand'], why: 'What separating the two measures showed.', sources: [q('relationshipDiscovered', '==Agreement ≠ trust.==')] },
      { id: 'brand-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'The adopted survey measures agreement and trust influence separately.', domains: ['exists'], why: 'The case records the separation as part of the survey in use.', sources: [q('consequence', 'The adopted survey measures agreement and trust influence separately.')] },
      { id: 'brand-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'What would people who distrust the company show about how trust is kept, repaired and grown?', domains: ['understand'], why: 'A broader inquiry the case names as a different start, beside the first rather than inside it.', sources: [q('differently', 'Include detractors from the start. Distrust can reveal what retains, repairs and grows trust.')] },
    ],
    steps: [
      { from: 'brand-phenomenon', to: 'brand-moves', basis: 'reconstructed' },
      { from: 'brand-assumption', to: 'brand-moves', basis: 'reconstructed' },
      { from: 'brand-moves', to: 'brand-define', basis: 'reconstructed' },
      { from: 'brand-define', to: 'brand-mapping', basis: 'documented', source: q('investigation', 'I then proposed perception mapping') },
      { from: 'brand-moves', to: 'brand-agree', basis: 'reconstructed' },
      { from: 'brand-agree', to: 'brand-discovery', basis: 'reconstructed' },
      { from: 'brand-discovery', to: 'brand-condition', basis: 'documented', source: q('relationshipDiscovered', 'so the survey asked and reported them separately.') },
      { from: 'brand-condition', to: 'brand-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'enterprise-ai',
    examines: 'what many requests have in common',
    elements: [
      { id: 'enterprise-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'Nearly forty AI requests arrived without a shared way to compare them.', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'Nearly forty AI requests arrived without a shared way to compare them.')] },
      { id: 'enterprise-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Each proposal was its own opportunity.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'Each proposal was its own opportunity.')] },
      { id: 'enterprise-institution', kind: 'question', role: 'anchor', wording: 'case', approval: 'case-text', provenance: 'retrospective', focus: 'intention', asker: 'others', label: 'the institution’s question', domains: ['possible'], why: 'The sprint teams were defined around it. The case names this question without giving its words, so it is shown as a reference.', sources: [q('investigation', 'while the sprint teams were being defined around the institution’s question and its problem spaces.')] },
      { id: 'enterprise-share', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'What challenges do the requests share?', domains: ['understand'], why: 'It asks how many separate requests are understood together.', sources: [q('workingExplanation', 'many requests addressed overlapping challenges'), q('investigation', 'I recognized patterns across the requests and led the synthesis.')] },
      { id: 'enterprise-each', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['enterprise-share'], label: 'Which challenge does each proposal address?', domains: ['exists'], why: 'It reads each proposal as it is, against the others.', sources: [q('investigation', 'I read every proposal against the others'), q('relationshipDiscovered', 'Grouped by the challenge each one addressed')] },
      { id: 'enterprise-hold', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['enterprise-each'], label: 'Do the groupings hold for the people defining the sprint?', domains: ['understand'], why: 'A check of the groupings by others, after the AI-assisted sort was checked by hand.', sources: [q('investigation', 'used AI-assisted parsing to sort them, then checked and interpreted the groupings myself.'), q('investigation', 'I tested the groupings with the experienced sprint facilitator')] },
      { id: 'enterprise-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a grouping: many requests, fewer shared challenges', label: '38 proposals ≠ 38 needs.', domains: ['understand'], why: 'What reading the proposals together showed.', sources: [q('relationshipDiscovered', '==38 proposals ≠ 38 needs.==')] },
      { id: 'enterprise-areas', kind: 'creation', wording: 'case', approval: 'case-text', label: 'eight challenge areas that teams could discuss and choose among', domains: ['possible'], why: 'Something made: shared areas to choose among.', sources: [q('consequence', 'The 38 proposals became eight challenge areas that teams could discuss and choose among.')] },
      { id: 'enterprise-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'chose to keep running it every year', domains: ['exists'], why: 'The case records the sprint as now run every year, and says it does not show the synthesis caused that.', sources: [q('consequence', 'the innovation team **chose to keep running it every year**.')] },
      { id: 'enterprise-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['enterprise-share', 'enterprise-institution'], label: 'Which challenge areas did teams choose, and why?', domains: ['understand'], why: 'It asks for a record the case says was not kept. It sits within two inquiries at once: the synthesis, and the sprint the institution’s question defined.', sources: [q('differently', 'Record which challenge areas teams chose and why')] },
    ],
    steps: [
      { from: 'enterprise-phenomenon', to: 'enterprise-share', basis: 'reconstructed' },
      { from: 'enterprise-assumption', to: 'enterprise-share', basis: 'reconstructed' },
      { from: 'enterprise-share', to: 'enterprise-each', basis: 'reconstructed' },
      { from: 'enterprise-each', to: 'enterprise-hold', basis: 'documented', source: q('investigation', 'then checked and interpreted the groupings myself. I tested the groupings') },
      { from: 'enterprise-hold', to: 'enterprise-discovery', basis: 'reconstructed' },
      { from: 'enterprise-discovery', to: 'enterprise-areas', basis: 'documented', source: q('relationshipDiscovered', 'the proposals became **eight areas**') },
      { from: 'enterprise-areas', to: 'enterprise-condition', basis: 'documented', source: q('consequence', 'After the first sprint, the innovation team') },
      { from: 'enterprise-condition', to: 'enterprise-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'operational-friction',
    examines: 'how work moves through a process',
    elements: [
      { id: 'friction-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'The same details were typed, field by field, many times a day', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'The same details were typed, field by field, many times a day')] },
      { id: 'friction-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'Data entry takes as long as it takes; care means typing it yourself.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'Data entry takes as long as it takes; care means typing it yourself.')] },
      { id: 'friction-time', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'Where does the time in each entry go?', domains: ['exists'], why: 'It asks about the work as it is done.', sources: [q('workingExplanation', 'the time went into **repetition the tools could carry**, not into the decisions that needed a person.')] },
      { id: 'friction-person', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'mechanism', within: ['friction-time'], label: 'Which parts of each entry need a person?', domains: ['understand'], why: 'It separates the parts of one task by what they need.', sources: [q('investigation', 'then split the police-report purchase into its steps'), q('relationshipDiscovered', 'only the payment-security inputs and a few choices needed a person.')] },
      { id: 'friction-timed', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['friction-time'], label: 'How long does the whole transaction take?', domains: ['exists'], why: 'A measurement of the work as it runs.', sources: [q('investigation', 'I timed the whole transaction, then tested the automated version across ten tasks.')] },
      { id: 'friction-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a decomposition: most of each entry identical every time', label: 'Repetition ≠ judgment.', domains: ['understand'], why: 'What splitting the task showed.', sources: [q('relationshipDiscovered', '==Repetition ≠ judgment.==')] },
      { id: 'friction-shortcut', kind: 'creation', wording: 'case', approval: 'case-text', label: 'one shortcut now fills a form field by field', domains: ['possible'], why: 'Something made with tools already in place; the security inputs and choices stay with the person.', sources: [q('response', 'With text-expansion tools we already had, one shortcut now fills a form field by field.')] },
      { id: 'friction-template', kind: 'creation', wording: 'case', approval: 'case-text', label: 'a copy of the template file to import, start from and adapt to their own forms', domains: ['possible'], why: 'Something handed over, so others could build their own.', sources: [q('response', 'with a copy of the template file to import, start from and adapt to their own forms.')] },
      { id: 'friction-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'adopted the text shortcuts', domains: ['exists'], why: 'The case records the shortcuts as adopted by peers, a supervisor and a manager.', sources: [q('consequence', 'They, a supervisor and a manager **adopted the text shortcuts**.')] },
      { id: 'friction-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['friction-timed'], label: 'Does typing avoided free working time?', domains: ['understand'], why: 'It asks for a measurement the case says was not made.', sources: [q('limitations', 'Typing avoided is not freed working time')] },
    ],
    steps: [
      { from: 'friction-phenomenon', to: 'friction-time', basis: 'reconstructed' },
      { from: 'friction-assumption', to: 'friction-time', basis: 'reconstructed' },
      { from: 'friction-time', to: 'friction-person', basis: 'documented', source: q('investigation', 'I captured my own desktop interactions by hand while doing the work, then split the police-report purchase into its steps') },
      { from: 'friction-person', to: 'friction-timed', basis: 'reconstructed' },
      { from: 'friction-person', to: 'friction-discovery', basis: 'reconstructed' },
      { from: 'friction-timed', to: 'friction-shortcut', basis: 'documented', source: q('investigation', 'I timed the whole transaction, then tested the automated version') },
      { from: 'friction-discovery', to: 'friction-shortcut', basis: 'reconstructed' },
      { from: 'friction-shortcut', to: 'friction-template', basis: 'reconstructed' },
      { from: 'friction-template', to: 'friction-condition', basis: 'reconstructed' },
      { from: 'friction-condition', to: 'friction-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'knowledge-binder',
    examines: 'how information is organized for the people who use it',
    elements: [
      { id: 'binder-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'How to do the administrative work lived in six kinds of source', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'How to do the administrative work lived in **six kinds of source**')] },
      { id: 'binder-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'The information is out there; new people will pick it up.', domains: ['understand'], why: 'The explanation people held.', sources: [q('decision.prevailing', 'The information is out there; new people will pick it up.')] },
      { id: 'binder-missing', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'What are new people missing when they learn the job?', domains: ['understand'], why: 'It asks how the work’s know-how is understood by someone arriving.', sources: [q('workingExplanation', 'new people were not missing information; they were missing **one place to look**')] },
      { id: 'binder-task', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['binder-missing'], label: 'Which task does each source answer?', domains: ['exists'], why: 'It reads each source by the work it serves, not where it came from.', sources: [q('investigation', 'sorted it by the tasks it answered rather than where it came from.')] },
      { id: 'binder-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a gap in findability: each question sent people to several places', label: 'Available ≠ findable.', domains: ['understand'], why: 'What sorting the sources showed.', sources: [q('relationshipDiscovered', '==Available ≠ findable.==')] },
      { id: 'binder-creation', kind: 'creation', wording: 'case', approval: 'case-text', label: 'a shared digital binder in nine sections that follow the work', domains: ['possible'], why: 'Something made, organized the way the work arrives.', sources: [q('response', 'I designed a shared digital binder in nine sections that follow the work')] },
      { id: 'binder-condition', kind: 'condition', wording: 'case', approval: 'case-text', label: 'given to every new administrative hire', domains: ['exists'], why: 'The case records it as given to every new hire and kept current.', sources: [q('consequence', 'It is **given to every new administrative hire**, and the team keeps it current.')] },
      { id: 'binder-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['binder-missing'], label: 'Do new hires use the binder?', domains: ['understand'], why: 'It asks what the case says providing a resource does not show.', sources: [q('limitations', 'Providing a resource is not proof it was used.')] },
    ],
    steps: [
      { from: 'binder-phenomenon', to: 'binder-missing', basis: 'reconstructed' },
      { from: 'binder-assumption', to: 'binder-missing', basis: 'reconstructed' },
      { from: 'binder-missing', to: 'binder-task', basis: 'reconstructed' },
      { from: 'binder-task', to: 'binder-discovery', basis: 'reconstructed' },
      { from: 'binder-discovery', to: 'binder-creation', basis: 'reconstructed' },
      { from: 'binder-creation', to: 'binder-condition', basis: 'reconstructed' },
      { from: 'binder-condition', to: 'binder-open', basis: 'reconstructed' },
    ],
  },
  {
    slug: 'knowledge-publishing',
    examines: 'how information is organized for the people who use it',
    elements: [
      { id: 'publishing-phenomenon', kind: 'phenomenon', wording: 'case', approval: 'case-text', label: 'The tags had grown by habit', domains: ['exists'], why: 'The situation as it ran.', sources: [q('observedCondition', 'The tags had grown by habit')] },
      { id: 'publishing-assumption', kind: 'assumption', wording: 'case', approval: 'case-text', label: 'If it is tagged, the report will find it, and if it is published, it speaks to everyone.', domains: ['understand'], why: 'The explanation people held, about both lines of inquiry at once.', sources: [q('decision.prevailing', 'If it is tagged, the report will find it, and if it is published, it speaks to everyone.')] },
      { id: 'publishing-find', kind: 'question', role: 'anchor', places: true, wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'Does a report find everything tagged for it?', domains: ['exists'], why: 'It asks what the reports actually include.', sources: [q('decision.stakes', 'A report built on one spelling of a tag could leave out connected content filed under another'), q('workingExplanation', 'completeness depended on everyone tagging the same way')] },
      { id: 'publishing-spellings', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'condition', within: ['publishing-find'], label: 'Which tags name the same period in different spellings?', domains: ['exists'], why: 'It reads the tags as they are.', sources: [q('investigation', 'variant spellings of the same period')] },
      { id: 'publishing-discovery', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'a mechanism of matching: a report matches spellings, not meanings', label: 'Same quarter ≠ same tag.', domains: ['understand'], why: 'What reviewing every tag showed.', sources: [q('relationshipDiscovered', '==Same quarter ≠ same tag.== A report matches spellings, not meanings.')] },
      { id: 'publishing-reference', kind: 'creation', wording: 'case', approval: 'case-text', label: 'one tag reference', domains: ['possible'], why: 'Something made: one reference instead of tags added by habit.', sources: [q('response', 'I condensed what was there into one tag reference')] },
      { id: 'publishing-kept', kind: 'condition', wording: 'case', approval: 'case-text', label: 'kept the condensed tag spreadsheet', domains: ['exists'], why: 'The case records the team keeping it as its reference.', sources: [q('consequence', 'The team **kept the condensed tag spreadsheet** as its reference')] },
      { id: 'publishing-represent', kind: 'question', role: 'anchor', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'intention', label: 'Who does the published content represent?', domains: ['understand'], why: 'A second line of inquiry in the same assignment, about who the content shows.', sources: [q('summary', 'a worldwide audit of who the content represented')] },
      { id: 'publishing-attributes', kind: 'question', role: 'later', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['publishing-represent'], label: 'Which attributes would the audit assess?', domains: ['understand'], why: 'It asks what the audit would look for.', sources: [q('investigation', 'developed the attributes the team would assess.')] },
      { id: 'publishing-absence', kind: 'discovery', wording: 'case', approval: 'case-text', form: 'an absence: who the content did not represent', label: 'published ≠ representative', domains: ['exists'], why: 'A finding about the content as it was: who was missing from it.', sources: [q('relationshipDiscovered', 'The scenario audit found a second gap, **published ≠ representative**: few resources showed visible disabilities; nonvisible and cognitive disabilities were **not represented**')] },
      { id: 'publishing-open', kind: 'question', role: 'open', wording: 'claude', approval: 'none', provenance: 'interpretive', focus: 'measurement', within: ['publishing-attributes'], label: 'Would two people rate each attribute the same way?', domains: ['understand'], why: 'It asks for the check the case says does not exist.', sources: [q('differently', 'check that two people rate it the same way.'), q('limitations', 'No codebook or reliability check exists.')] },
    ],
    steps: [
      { from: 'publishing-phenomenon', to: 'publishing-find', basis: 'reconstructed' },
      { from: 'publishing-assumption', to: 'publishing-find', basis: 'reconstructed' },
      { from: 'publishing-assumption', to: 'publishing-represent', basis: 'reconstructed' },
      { from: 'publishing-find', to: 'publishing-spellings', basis: 'reconstructed' },
      { from: 'publishing-spellings', to: 'publishing-discovery', basis: 'reconstructed' },
      { from: 'publishing-spellings', to: 'publishing-reference', basis: 'documented', source: q('investigation', 'I condensed them into a reference.') },
      { from: 'publishing-reference', to: 'publishing-kept', basis: 'reconstructed' },
      { from: 'publishing-represent', to: 'publishing-attributes', basis: 'reconstructed' },
      { from: 'publishing-attributes', to: 'publishing-absence', basis: 'documented', source: q('relationshipDiscovered', 'The scenario audit found a second gap') },
      { from: 'publishing-absence', to: 'publishing-open', basis: 'reconstructed' },
    ],
  },
]

/**
 * Perspectives: questions that turn the field toward the works they concern. Two come from the work itself, one in the
 * case's own words and one an attributed interpretation; three are generative questions Claude wrote for review. Each
 * link names the element it rests on and the case text behind it; every link is a proposal, not a relationship the
 * site states.
 */
export const perspectives: readonly Perspective[] = [
  { id: 'checks-miss', source: 'work', from: { slug: 'accessibility-ai', element: 'accessibility-checks' }, provenance: 'retrospective', wording: 'case', approval: 'case-text', label: 'what would automated checks miss?', relevant: [
    { slug: 'accessibility-ai', element: 'accessibility-states', why: 'The checks passed, and a planned human review still raised a question.', source: q('summary', 'A planned human review still raised a question the automated checks did not settle.') },
    { slug: 'enterprise-ai', element: 'enterprise-hold', why: 'An AI-assisted sort of the proposals was checked and interpreted by hand.', source: q('investigation', 'used AI-assisted parsing to sort them, then checked and interpreted the groupings myself.') },
    { slug: 'operational-friction', element: 'friction-person', why: 'The automated form leaves the security inputs and choices with a person.', source: q('relationshipDiscovered', 'only the payment-security inputs and a few choices needed a person.') },
  ] },
  { id: 'missing-arriving', source: 'interpretation', from: { slug: 'knowledge-binder', element: 'binder-missing' }, provenance: 'interpretive', wording: 'claude', approval: 'none', label: 'What are new people missing when they learn the job?', relevant: [
    { slug: 'knowledge-binder', element: 'binder-discovery', why: 'The answers existed, but each question sent people to several places.', source: q('relationshipDiscovered', 'The answers existed, but each question sent people to **several places**.') },
    { slug: 'civic-service', element: 'civic-discovery', why: 'One of residents’ questions could depend on several offices.', source: q('relationshipDiscovered', 'One question could depend on **several offices**.') },
  ] },
  { id: 'looks-finished', source: 'generative', provenance: 'generative', wording: 'claude', approval: 'none', label: 'When does work that looks finished turn out not to be?', relevant: [
    { slug: 'claims-operations', element: 'claims-discovery', why: 'A claim could look finished before its paperwork was found sufficient.', source: q('observedCondition', 'then went back to customers to fix, after the claim appeared finished.') },
    { slug: 'accessibility-ai', element: 'accessibility-states', why: 'The checks passed, and a question was still open.', source: q('summary', 'A planned human review still raised a question the automated checks did not settle.') },
    { slug: 'knowledge-publishing', element: 'publishing-absence', why: 'Published content could look complete and still leave people out.', source: q('decision.stakes', 'content that left people out would keep doing so.') },
  ] },
  { id: 'measure-misses', source: 'generative', provenance: 'generative', wording: 'claude', approval: 'none', label: 'What can a measure miss?', relevant: [
    { slug: 'telematics', element: 'telematics-discovery', why: 'A usable app and a recommended program were measured apart.', source: q('relationshipDiscovered', '==Usability ≠ recommendation.==') },
    { slug: 'accessibility-ai', element: 'accessibility-checks', why: 'The investigation asked what automated checks would miss.', source: q('brief.tension', 'what would automated checks miss?') },
    { slug: 'brand-research', element: 'brand-discovery', why: 'One favorability score would hide what people accept from what moves their trust.', source: q('workingExplanation', 'a single score would hide the difference between what people accept and what moves their trust.') },
    { slug: 'knowledge-publishing', element: 'publishing-discovery', why: 'A report counts spellings, not meanings.', source: q('relationshipDiscovered', 'A report matches spellings, not meanings.') },
  ] },
  { id: 'sorted-differently', source: 'generative', provenance: 'generative', wording: 'claude', approval: 'none', label: 'What happens when information is sorted differently from the questions people bring?', relevant: [
    { slug: 'civic-service', element: 'civic-discovery', why: 'Official information was sorted by office; residents’ questions followed their steps.', source: q('workingExplanation', 'Complete information can still be hard to use when it is sorted the way institutions are organized, not the way questions arise.') },
    { slug: 'telematics', element: 'telematics-phenomenon', why: 'The interface sent people looking for answers that were not there.', source: q('investigation', 'That showed where the interface’s cues led people to search for answers that were not there.') },
    { slug: 'knowledge-binder', element: 'binder-task', why: 'Sources were sorted by where they came from; the binder sorts them by the tasks they answer.', source: q('investigation', 'sorted it by the tasks it answered rather than where it came from.') },
  ] },
]

/** Strips the site's verbal stress (==turn==, **finding**, *label*) to plain words. */
export const plainWords = (text: string) => text.replace(/==(.+?)==/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1')


/**
 * Words for the specimen page. New copy written by Claude for Sami Belina's review (14 December 2026), except where a
 * line quotes a case or names Sami Belina's direction or rulings. Public specimen documentation, so it explains itself
 * to a visitor who has not seen the records (Sami Belina's ruling on decision 1, 14 December).
 */
export const questionFieldCopy = {
  kicker: 'Question field · a comparative construction specimen · 14 December 2026 · for review by Sami Belina, not the homepage',
  spiralLink: 'The living spiral it is built on',
  title: 'Placing work by the ==questions== it investigates',
  intro: 'Sami Belina asked on 14 December whether where a work sits in the living spiral could be informed by the questions it investigates. This specimen tests that on all nine published investigations, with the first four, as reviewed, one choice away. Each work is placed by a present interpretive anchor: a question chosen to place it, which is not a claim about the question first asked. It compares four arrangements on the same spiral, seed and camera. Every mapping here is a construction proposal, not a measurement, and the homepage is unchanged.',
  modes: {
    reading: { label: 'Reading order', note: '(baseline)', detail: 'As the living spiral places them now. Each case sits on its reading path’s strand of the double helix, at a height set by where it comes in that path. The height tells you the reading order, and nothing about the case’s questions.' },
    question: { label: 'By anchoring question', note: '', detail: 'Each investigation sits where its anchoring question is: at the height of the domain that question asks about, on the investigation’s meridian. The anchor is a present interpretation chosen to place the work, not the question first asked, which no record here preserves. A thin line runs to it from the situation it started from, a silver point in the bed. The ember lines are the reading paths, traveling through the cases wherever they now sit.' },
    thread: { label: 'One investigation, across the domains', note: '', detail: 'Follow one inquiry: the situation, the explanation people held, its questions at every depth, what was discovered, and what was made or changed. A solid step is recorded in the case; a dashed step is Claude’s reconstruction. A step is order, not cause. The numbers match the list. Choose how scope is shown below.' },
    visitor: { label: 'A question brought to the field', note: '', detail: 'Choose a question, from the work, from an attributed interpretation, from Claude’s generative proposals, or write your own. From its perspective, the investigations it concerns turn to the front and the others go behind; it changes nothing they record. No heights change. Dashed lines run to what each link rests on; every link is a proposal.' },
  },
  modesLegend: 'Arrangement',
  investigationsLegend: 'Investigation',
  visitorsLegend: 'Question',
  sets: { legend: 'Works shown', nine: 'All nine', four: 'The first four (as reviewed)' } as const,
  angles: {
    legend: 'Angle by',
    alphabetical: { label: 'Address (baseline)', detail: 'Each work on its own meridian, in the alphabetical order of its address. Angle and nearness state nothing.' },
    interrogative: { label: 'How the anchoring question opens', detail: 'Works whose anchoring question opens with the same word (where, what, why, whether) sit side by side, read mechanically from the words. Seven of the nine anchors are Claude’s wording, so this mostly arranges Claude’s choices, not the work.' },
    examines: { label: 'What the inquiry examines', detail: 'Works Claude reads as examining the same kind of thing sit side by side: a process, a measure or check, how information is organized, what many requests share. An interpretation, offered for review; nearness is the shared reading, never a relationship between the works.' },
  },
  scopes: {
    legend: 'Scope shown by',
    'size-connection': { label: 'Size and connection (as reviewed)', detail: 'A question within no other is the largest ring; within one, smaller; within two or more, smaller still. Dotted lines join each question to each broader one it sits within.' },
    size: { label: 'Size', detail: 'Ring size alone, from how many questions each sits within through the longest chain. Which broader question holds it is not shown.' },
    connection: { label: 'Connection', detail: 'Every question the same size; dotted lines alone show which questions sit within which. A question within two broader ones has two lines.' },
    containment: { label: 'Containment', detail: 'A faint circle round each broader question holds every question within it. Where a question sits within two inquiries, it sits inside both circles.' },
    emphasis: { label: 'Emphasis', detail: 'Choose a question: it and every question within it stay bright, and the rest of the inquiry recedes.' },
  },
  emphasisLegend: 'Emphasize',
  canvas: 'The question field: nine investigations placed on the living spiral. The list after the figure gives everything it shows.',
  still: 'A still of the question field: nine investigations placed by their anchoring questions on the living spiral. The list after the figure gives everything it shows.',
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
      ['Dashed ring', 'a question in Claude’s words: an attributed interpretation of what the case documents'],
      ['Ring size', 'how many questions it sits within, where scope is shown by size: none, one, or two or more'],
      ['Dotted silver line', 'a question sitting within a broader one (Claude’s reading)'],
      ['Faint circle', 'a broader question holding the questions within it, where scope is shown by containment'],
      ['Steel ring', 'the explanation people held before the investigation'],
      ['Silver point', 'the situation the investigation started from'],
      ['Bright point', 'a discovery'],
      ['Point in a ring', 'something made or changed; in the bed’s hue when the case records it as still in place'],
      ['Solid step', 'a sequence the case records'],
      ['Dashed step', 'a sequence Claude reconstructed'],
      ['Ember line', 'a reading path, from case to case in its order'],
      ['Dashed steel line', 'a question brought to the field and what it might bring forward: a proposal'],
      ['Dashed silver line', 'your own question and the works you chose: kept only on this page'],
    ] as const,
  },
  kind: { phenomenon: 'Situation', assumption: 'Explanation people held', question: 'Question', discovery: 'Discovery', creation: 'Made', intervention: 'Changed', condition: 'Still in place' } as const,
  role: { anchor: 'an anchor in this reading', later: 'later in this reading', open: 'left open' } as const,
  provenance: { contemporaneous: 'contemporaneous: recorded at the time', retrospective: 'retrospective: stated later, in the approved case', interpretive: 'interpretive: an attributed interpretation of what the case documents', generative: 'generative: a new question, proposed by Claude' } as const,
  wording: { case: 'the case’s own words', claude: 'Claude’s words', owner: 'Sami Belina’s own formulation' } as const,
  approval: { 'case-text': 'approved as case text', none: 'not reviewed by Sami Belina' } as const,
  focus: { intention: 'an intention', condition: 'about a condition', measurement: 'about a measurement', mechanism: 'about a mechanism' } as const,
  source: { work: 'From the work · the case’s own words', interpretation: 'An attributed interpretation · Claude’s words', generative: 'Generative · proposed by Claude', yours: 'Your question · kept only on this page' } as const,
  generative: 'Generative · proposed by Claude',
  anchorLine: 'This work is placed by this question: a present anchor, chosen as a construction.',
  historical: 'Historical originating question: not recorded. A limit of documentation, not of the work.',
  form: (form: string) => `How the finding is expressed, in Claude’s reading: ${form}.`,
  within: (labels: readonly string[]) => `Sits within: ${labels.join('; and within: ')} (Claude’s reading).`,
  examines: (text: string) => `What the inquiry examines, in Claude’s reading: ${text}.`,
  opens: (word: string) => word === 'unstated' ? 'Its anchoring question opens with no interrogative.' : `Its anchoring question opens with “${word}”.`,
  gathers: (paths: readonly string[]) => paths.length > 1 ? `Gathers work from ${paths.join(' and ')}.` : `Gathers work from ${paths[0] ?? 'one path'}.`,
  asker: { sami: 'asked by Sami Belina, as the case says', others: 'asked of Sami Belina, as the case says', shared: 'asked with others, as the case says' } as const,
  local: {
    legend: 'Your own question',
    label: 'Your question',
    works: 'Which works should it bring forward?',
    apply: 'Bring them forward',
    clear: 'Clear your question',
    note: 'Temporary: your question stays on this page, in your browser. It is not saved, counted or sent, and reloading clears it.',
    none: 'Write a question and choose at least one work.',
    chosen: 'You chose these works. The site makes no claim that your question concerns them.',
  },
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
    readingIntro: 'Where the living spiral places these cases now: by their curated reading paths.',
    questionTitle: 'Where each work is placed: its anchoring question',
    threadTitle: 'Each investigation across the domains',
    threadIntro: 'In the order the case records, with each step marked as recorded or reconstructed, and the case text each element rests on.',
    visitorTitle: 'Questions brought to the field',
    visitorIntro: 'From the work, from an attributed interpretation, or proposed by Claude, for review. No record says a visitor asked them, and the links are not statements by the site. A question of your own can be brought to the figure; it is kept only on the page.',
    source: 'From',
  },
}

/**
 * The specimen's review sections: what each mapping means and does not, what the construction shows, the six
 * distinctions in the records, and a retain/change/reject table. Claude's analysis, for Sami Belina's decision at C3;
 * nothing here is applied to the homepage.
 */
export const questionFieldReview = {
  caption: 'FIG · Question field · construction specimen · where a work sits follows a present anchoring question, a proposal; height is the domain, angle and nearness state nothing, the body is art',
  mappings: {
    title: 'What each mapping ==means==, and what it does not',
    intro: 'Each is a construction proposal for Sami Belina’s review. None is a measurement, and none states a relationship the case records do not. No projection can make one: the figure reads a frozen record and writes nothing back.',
    columns: ['Mapping', 'In this specimen', 'It does not mean', 'Alternatives considered'],
    rows: [
      ['Altitude', 'The domain a question or development concerns: what exists, how we understand it, or what else is possible. Within a domain, height only keeps elements apart.', 'Rank, maturity, achievement, importance or time. A later question can sit lower than an earlier one: that is what a return to what exists looks like.', 'Height by reading order (the baseline), which ties a work’s place to the curated paths. Height by date, rejected: the records date the work by month only, and height is for development, not chronology.'],
      ['Place', 'A work sits at its anchoring question: a present interpretive anchor, chosen to place it.', 'That the anchor was the question first asked. An approved passage supports an interpretation; it does not show the question was articulated then.', 'A historical originating question, which needs a record made at the time: none is available here, so none is shown.'],
      ['Angle', 'By address (the baseline), by how the anchoring question opens, or by what the inquiry examines (Claude’s reading). From a perspective, the works it concerns turn to the front.', 'Similarity, influence, subject classification, practice area or path. Under a study, side by side means only that the anchors share that property.', 'Angle by practice area or reading path, rejected: kinds stay apart, and the paths travel through the field instead of placing it.'],
      ['Proximity', 'Nothing in the baseline. Under an angle study, the shared property of the anchors.', 'Relatedness. Elements of different investigations can pass close to each other as the body sways or turns.', 'Proximity as similarity, rejected: it would draw a relationship no record states.'],
      ['Scope', 'Drawn from the questions each sits within, at any depth, by size, connection, containment or emphasis. A question can sit within two inquiries.', 'A fixed size or importance. A question broad in one inquiry can be narrow in another.', 'Two fixed levels (the first review), kept as one projection among these.'],
      ['Trajectories', 'The steps of one inquiry, solid where the case records the sequence and dashed where Claude reconstructed it. The reading paths, in ember, are the other kind: the curated order, traveling through the cases wherever they sit.', 'Progress or cause. A step records an order, not that one thing produced the next.', 'Linking elements by date, rejected: the records do not date the steps.'],
      ['Changing perspective', 'A question brought to the field turns the investigations it concerns to the front, so they can be read together. Heights, words, links and paths stay as they are.', 'That those investigations are related to each other, or that the question is theirs.', 'Turning the camera instead, rejected while building: two investigations a question concerns can sit on opposite sides of the body, and no camera faces both.'],
    ] as const,
  },
  reveals: {
    title: 'What the construction shows that the living spiral ==does not==',
    intro: 'Observations from building and reading the specimen across all nine investigations, by Claude, for Sami Belina to weigh.',
    items: [
      'The five investigations added state no question of their own. Every question in them is an attributed interpretation, except one: the enterprise AI case names “the institution’s question” without giving its words. Across the nine, eight questions are the cases’ later words and twenty-eight are Claude’s; none was recorded at the time. Of the nine anchors, seven are Claude’s wording.',
      'The nine inquiries do not share a shape, and the construction does not force one. Some have one broad question and some have two that overlap. The AI accessibility evaluation’s questions nest four deep; the knowledge binder’s case records no step in order, so all seven of its steps are reconstructed. Knowledge publishing holds two lines of inquiry in one assignment, and one explanation people held stands behind both.',
      'Scope is a relationship, not a size. “Which challenge areas did teams choose, and why?” sits within two inquiries at once: the synthesis Sami Belina led, and the sprint the institution’s question defined. Two fixed sizes could not show that; containment and connection can.',
      'Not every discovery sits in how we understand it. Nine of the ten do, but the knowledge publishing audit found an absence in what existed: published content that did not represent nonvisible and cognitive disabilities. Placed by what it concerns, it sits in what exists.',
      'Where a work starts is not where it comes in the reading. By anchoring question, four works start in what exists, four in how we understand it, and the AI accessibility evaluation in what else is possible.',
      'An angle study can arrange the arranger. Grouped by how the anchoring question opens, the works fall into what, where, whether and why, but seven of those words are Claude’s. Grouped by what the inquiry examines, the grouping is Claude’s reading outright. Both are offered as studies of the projection, and neither describes the work. That is the question “What way of looking at this makes it appear true?” turned on the specimen itself.',
      'Inquiry moves in both directions. Claims operations goes from a situation to how each team understood the work, back down to the process itself, up to a change, and down again to what exists once the change stays in place. Six of the nine cases record a change as still in place.',
      'Not everything in a work is inquiry. The knowledge publishing case also records leading the next quarter’s learning collections, which answer no question the case records; the specimen leaves them unplaced rather than invent one.',
      'A question from the work can gather the work. “what would automated checks miss?”, the AI accessibility evaluation’s own question, brings forward an AI-assisted sort checked by hand in enterprise AI and the parts of an automated form that stay with a person. Every such link is a proposal.',
      'An interpretation, offered for review and not a claim: the Vote Huntsville case found that “Complete information can still be hard to use when it is sorted the way institutions are organized, not the way questions arise.” The site’s menu is sorted by section, as an institution sorts; a question-oriented layer sorts the same work by the questions people bring. Related, not equivalent.',
    ],
  },
  distinctions: {
    title: 'Six distinctions in the ==records==',
    intro: 'Sami Belina asked how the existing content and construction language can keep six things apart. What the records hold now, and what this specimen needed.',
    items: [
      ['Subjects and phenomena', 'Each case describes its situation: what was observed and what was at stake. No record names a subject apart from its case. The specimen quotes the situation and places it in the bed; what each inquiry examines is offered only as Claude’s reading, for one angle study.'],
      ['Historical questions and present anchors', 'No case field holds a question. Two cases state theirs (the AI accessibility brief asks one; the telematics summary reports the one Sami Belina was asked). The other seven are placed by an interpretation; one of them, enterprise AI, names the institution’s question without its words. A present anchor places a work; a historical originating question would need a record made at the time, and none is available.'],
      ['Investigations and later questions', 'Later questions appear in titles, findings and results: “another question”, “The question moved”. Open questions appear as limits or as what would be done differently. The specimen cites each, says whose wording it is, and says who asked only where the case does.'],
      ['Discoveries, creations and interventions', 'The case records already keep them apart: the relationship discovered, the response, what changed, and a status for what is still in place. How each finding is expressed is shown only as Claude’s reading, in free words, never as a category.'],
      ['Published representations', 'The case page is the published representation, and every investigation in the figure links to it. The figure is a second representation, labelled as one. Neither is the work.'],
      ['Questions people bring', 'Questions come from the work, from attributed interpretations, from generative proposals and from visitors. A visitor’s own question stays on the page while it is open: nothing stores or sends it. Collecting questions would need its own consent and storage, separately authorized.'],
      ['What changed in the records', 'No case record, route, identity, practice area or path changed. The questions sit in a construction record that points into the cases, and a test holds every excerpt to the approved text. The construction language gains no new kind of link this time; it admits Sami Belina’s own wording, any number of broader questions, and a historical originating question only with a record made at the time.'],
    ] as const,
  },
  compare: {
    title: 'Retain, change or ==reject==',
    intro: 'Claude’s recommendation on each choice, for Sami Belina to decide at C3. Nothing is applied to the homepage.',
    columns: ['Choice', 'Recommendation', 'Why', 'What it needs'],
    rows: [
      ['A work placed by its reading order (the baseline)', 'Change', 'Paths should travel through the environment, not decide where the work sits. Keep them as trajectories.', 'Sami Belina’s decision on placement'],
      ['A work placed by a present anchoring question', 'Ruled: retain as the direction (14 December)', 'Question-oriented geography is the intended direction; the final composition is not approved.', 'Review of each anchor and domain Claude assigned; Sami Belina’s own formulations, beside them'],
      ['Scope by size and connection', 'Ruled: retain as experiments (14 December)', 'Size reads quickly; connection shows which inquiry holds a question.', 'A view on which to keep after comparing the others'],
      ['Scope by containment', 'Retain, to compare', 'It is the only view where a question inside two inquiries visibly sits in both.', 'Sami Belina’s view of it on a phone, where the circles crowd'],
      ['Scope by emphasis', 'Retain, to compare', 'It reads one inquiry at a time without hiding the rest.', 'Whether a reader would find the control'],
      ['Angle by how the anchoring question opens', 'Reject as a placement; keep as a study', 'It arranges Claude’s wording more than the work.', '—'],
      ['Angle by what the inquiry examines', 'Hold', 'Its groups are Claude’s reading of the work; useful only if Sami Belina recognizes them.', 'Sami Belina’s reading of each work'],
      ['All nine investigations at once', 'Retain, to review', 'The construction held nine different inquiries without forcing a shape; the figure is denser, most of all on a phone.', 'Sami Belina’s view of the composition, density and labels at both sizes'],
      ['A question of your own, kept only on the page', 'Retain, as an experiment', 'It lets a visitor bring a question without anything being collected.', 'Any persistent collection: a separate consent and storage authorization'],
      ['A field for anchoring and next questions in the case records', 'Hold', 'Twenty-eight of thirty-six questions here had to be interpreted.', 'Sami Belina’s decision; it would change released records, so it goes through a release (C6)'],
    ] as const,
  },
  open: {
    title: 'For Sami Belina to ==decide== at C3',
    items: [
      'The composition: how the nine read together, at 1440 and on a phone, against the first four.',
      'The scope views: size and connection (retained as experiments), containment and emphasis. Retain, change or reject each.',
      'The anchors and domains Claude chose, and any formulation of your own to stand beside them. Yours would be added with its own provenance, never in place of an interpretation.',
      'The angle studies: whether either says something you recognize about the work, or only about the reading.',
      'How the discoveries are expressed: the representation contract is investigated at C4, and the existing cases reconcile at C6 through approval.',
      'Visitor questions: the temporary perspective as built, and whether persistent collection should ever be proposed.',
    ],
  },
}
