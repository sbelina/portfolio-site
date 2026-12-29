import { aboutLead, ownerStatements, researchPhilosophy, stormWorkflow } from './about'
import { conjunctionConjecture } from './essays/conjunction-conjecture'
import { professionalIdentity } from './recruiter'
import { spiralHeadline } from './living-spiral'
import { admitOriginSelection, plainText, type OriginContext, type OriginDisplay, type OriginRegistry, type OriginSelection, type OriginSource, type OriginSurface } from '../construction/origination'

/**
 * The origination study (PC-WD-04 Structural Revision v3 §3.3, adopted 14 December 2026; docs/codex/DEC-14-ORIGINATION.md):
 * the statements an introduction may be taken from, the selections Claude proposes, and the surfaces compared. A
 * construction record for review, not content. Every selection is a proposal (`authority: null`): Sami Belina has
 * adopted none, so the public projection shows none, and the review surfaces show each one attributed.
 *
 * The directive's own candidate passages are not used: PC-WD-04 is private and never publication copy (AGENTS.md).
 * Every passage here is an exact span of approved text, a case at its pinned revision or a recorded site statement,
 * so the facts are the same in every treatment. tests/origination.spec.ts holds each span to its source and each
 * surface's existing words to the built page.
 */

/** Recorded site statements an introduction may be taken from, with where each is published and who wrote it. */
export const originStatements = {
  'spiral.headline': { text: plainText(spiralHeadline), provenance: 'Sami Belina’s H1, decided in PC-WD-04; shown on /system/living-spiral/', route: '/system/living-spiral/' },
  'practice.philosophy': { text: researchPhilosophy, provenance: 'Sami Belina’s research philosophy (25 November), on Practice', route: '/practice/' },
  'practice.heading': { text: 'Where my work begins', provenance: 'Practice’s section heading, over the research philosophy', route: '/practice/' },
  'about.heading': { text: 'I investigate why outcomes and their explanations part ways.', provenance: 'About’s heading', route: '/about/' },
  'about.principle': { text: ownerStatements.guidingPrinciple, provenance: 'Sami Belina’s guiding principle (8 December), on About', route: '/about/' },
  'about.lead': { text: aboutLead, provenance: 'About’s lead, Sami Belina’s words (10 December)', route: '/about/' },
  'about.storm': { text: stormWorkflow.context, provenance: 'About’s storm workflow, reconstructed from Sami Belina’s account', route: '/about/' },
  'observatory.piece': { text: 'How does one produce curiosity?', provenance: 'the Observatory piece’s title (Sami Belina, 8 December)', route: '/lab/' },
  'essay.conjunction': { text: conjunctionConjecture.blocks[0].text, provenance: 'the first paragraph of Conjunction Conjecture, by Sami Belina (manuscript, word for word)', route: conjunctionConjecture.path },
  'contact.heading': { text: 'What are you trying to understand?', provenance: 'Contact’s heading', route: '/contact/' },
} as const
export type OriginStatementId = keyof typeof originStatements

/** A case's address, the id and revision of its approved record, and the field and exact words an introduction is taken from. */
type CaseOrigin = { slug: string; entryId: string; revision: number; field: string; excerpt: string; form: string }
/**
 * One proposed introduction per work, as exact words from its approved case, each a different kind of beginning (Claude's
 * reading of the form, for review). Knowledge publishing has none: its case records an assignment, not what drew the
 * work, and an introduction is not invented to fill the gap.
 */
export const caseOrigins: readonly CaseOrigin[] = [
  { slug: 'claims-operations', entryId: '6c2f9e3e-23c0-4362-ada4-7d18a6ed998a', revision: 6, field: 'investigation', excerpt: 'I initiated an investigation into claims administrative workload.', form: 'an action taken without an assignment' },
  { slug: 'telematics', entryId: '1bb43e26-f27a-4493-b16f-e68682838023', revision: 1, field: 'summary', excerpt: 'I was asked why participants were leaving a large discount program built around a usage-based insurance app.', form: 'a question Sami Belina was asked' },
  { slug: 'accessibility-ai', entryId: '36e61934-b32a-4b04-a9c2-d6f99b73b5a2', revision: 1, field: 'brief.tension', excerpt: 'Could AI-assisted development keep accessibility intact, and what would automated checks miss?', form: 'the question the case asks' },
  { slug: 'civic-service', entryId: '873dde95-923f-41a0-bd19-55041eb4aae1', revision: 1, field: 'investigation', excerpt: 'We gathered residents’ questions door to door', form: 'an action, with others' },
  { slug: 'brand-research', entryId: '4c5ececa-e308-4a31-9566-b3cd2fc7a0b2', revision: 1, field: 'decision.stakes', excerpt: 'A single favorability score could steer strategy toward what people already accept, rather than what moves their trust.', form: 'what was at stake' },
  { slug: 'enterprise-ai', entryId: '8a218cf2-1ad6-461a-af6e-3f7ccadd9429', revision: 1, field: 'observedCondition', excerpt: 'Nearly forty AI requests arrived without a shared way to compare them.', form: 'an observation' },
  { slug: 'operational-friction', entryId: '4b9bd07b-87ba-4040-a2d6-82f904b9d59a', revision: 1, field: 'observedCondition', excerpt: 'The same details were typed, field by field, many times a day', form: 'an observation of daily work' },
  { slug: 'knowledge-binder', entryId: '53b25756-4072-4d5d-a495-9b5173474084', revision: 2, field: 'summary', excerpt: 'New administrators learned the job from emails, printouts, training pages, spreadsheets and note templates, each holding part of the answer.', form: 'an observation of how people learned' },
]
/** Works with no proposed introduction, and why. */
export const noOrigin: Readonly<Record<string, string>> = {
  'knowledge-publishing': 'The case records an assignment, not what drew the work. No introduction is selected, and none is invented; the work reads in ordinary text.',
}

const caseSource = (origin: CaseOrigin): OriginSource => ({ kind: 'case', entryId: origin.entryId, revision: origin.revision, field: origin.field, excerpt: origin.excerpt })
const statementSource = (statementId: OriginStatementId, excerpt: string): OriginSource => ({ kind: 'statement', statementId, excerpt })
const proposal = (id: string, subject: string, context: OriginContext, source: OriginSource): OriginSelection => ({ id, subject, context, role: 'editorial-origination', source, authority: null, proposedBy: 'claude' })
const originOf = (slug: string) => caseOrigins.find(item => item.slug === slug)!

/** Every selection proposed: the field's introduction for each work, and one per surface of the study. */
export const originSelections: readonly OriginSelection[] = [
  ...caseOrigins.map(origin => proposal(`inspector:${origin.slug}`, origin.slug, 'inspector', caseSource(origin))),
  proposal('hero:span', '/', 'hero', statementSource('spiral.headline', 'what else is possible')),
  proposal('hero:lead', '/', 'hero', statementSource('practice.philosophy', 'My work begins where existing explanations become insufficient.')),
  // A broader introduction for the band (Creative and Experiential Amendment §10, proposed 15 December): it opens toward possibility, not only correction.
  proposal('hero:principle', '/', 'hero', statementSource('about.principle', 'I investigate what else is possible through understanding what already exists.')),
  proposal('work-card:claims-operations', 'claims-operations', 'work-card', caseSource(originOf('claims-operations'))),
  proposal('case-header:claims-operations', 'claims-operations', 'case-header', caseSource(originOf('claims-operations'))),
  proposal('case-header:accessibility-ai', 'accessibility-ai', 'case-header', caseSource(originOf('accessibility-ai'))),
  proposal('practice:heading', '/practice/', 'practice', statementSource('practice.heading', 'Where my work begins')),
  proposal('about:storm', '/about/', 'about', statementSource('about.storm', 'One winter, the same question kept arriving: where is my package?')),
  proposal('essay:opening', conjunctionConjecture.path, 'essay', statementSource('essay.conjunction', conjunctionConjecture.blocks[0].text)),
  proposal('experiment:piece', '/lab/', 'experiment', statementSource('observatory.piece', 'How does one produce curiosity?')),
  proposal('functional:invitation', '/contact/', 'functional', statementSource('contact.heading', 'What are you trying to understand?')),
]

/** The registry the public projection admits against: approved case text at its current revision, the statements, and the owner's adoptions (none). */
export function originRegistry(entries: readonly { id: string; revision: number; title: string; summary: string; investigation?: unknown }[], decisions: ReadonlySet<string> = new Set()): OriginRegistry {
  return {
    caseText(entryId, revision, field) {
      const entry = entries.find(item => item.id === entryId && item.revision === revision)
      if (!entry) return null
      if (field === 'title' || field === 'summary') return entry[field]
      let value: unknown = entry.investigation
      for (const key of field.split('.')) value = (value as Record<string, unknown> | undefined)?.[key]
      return typeof value === 'string' ? value : null
    },
    statement: id => (originStatements as Record<string, { text: string }>)[id]?.text ?? null,
    decisions,
  }
}
/** Every selection admitted for one surface, by id: what the projection hands the page. */
export function originDisplays(registry: OriginRegistry, surface: OriginSurface): Record<string, OriginDisplay> {
  return Object.fromEntries(originSelections.map(selection => [selection.id, admitOriginSelection(selection, registry, surface)]))
}

/** The three treatments compared, with the facts held constant. */
export const treatments = ['published', 'origination', 'ordinary'] as const
export type Treatment = (typeof treatments)[number]
/**
 * The surfaces of the study. `heading` and `body` are the words as published, in the site's markup (`==…==` is the
 * accent the site prints in orange today). `selection` is the proposed introduction; `placement` says whether it is a
 * span of the heading or a lead before it. `ground` is the surface it sits on in the site.
 */
export type StudySurface = {
  id: string; label: string; route: string; routeLabel: string; ground: 'paper' | 'graphite'
  kicker?: string; heading: string; body?: string; list?: readonly string[]
  selection: string | null; placement: 'lead' | 'heading-span'
  /** For a case surface: the approved fields its words must equal, exactly (tests/origination.spec.ts). */
  held?: { slug: string; heading: 'title'; body: 'summary' | 'relationshipDiscovered'; kicker?: 'descriptor' }
  tests: string
}
export const studySurfaces: readonly StudySurface[] = [
  { id: 'hero-span', label: 'Hero · a phrase in the H1', route: '/system/living-spiral/', routeLabel: 'the living spiral', ground: 'graphite', kicker: `Sami Belina · ${professionalIdentity}`, heading: spiralHeadline, selection: 'hero:span', placement: 'heading-span', tests: 'Today the accent falls on the last word. The alternative marks “what else is possible” as the motivation, a phrase that carries meaning, not an incidental last word.' },
  { id: 'hero-lead', label: 'Hero · a sourced lead', route: '/system/living-spiral/', routeLabel: 'the living spiral', ground: 'graphite', kicker: `Sami Belina · ${professionalIdentity}`, heading: spiralHeadline, selection: 'hero:lead', placement: 'lead', tests: 'The H1 unaccented, with Sami Belina’s own first sentence of her research philosophy as the introduction to why.' },
  { id: 'work-card', label: 'Work index · one card', route: '/investigations/', routeLabel: 'Work', ground: 'paper', kicker: 'Claims process evaluation, redesign and change enablement', heading: '“Complete” now means ==verified==.', body: 'My claims support role had few clear boundaries. We discussed rental costs often. Shipping and repeat work drew less attention. I began a workload study on my own. Total-loss claims could be paid *before* anyone confirmed the paperwork was sufficient. I traced where problems surfaced and recommended checking earlier. **Leadership moved the check before payment.** Training now makes that expectation clearer.', held: { slug: 'claims-operations', heading: 'title', body: 'summary', kicker: 'descriptor' }, selection: 'work-card:claims-operations', placement: 'lead', tests: 'What drew the inquiry, before the result: on a dense index each card is its own reading unit.' },
  { id: 'case-claims', label: 'Case · claims operations', route: '/investigations/claims-operations/', routeLabel: 'the case', ground: 'paper', heading: '“Complete” now means ==verified==.', body: '==Delivered ≠ verified.== The status the system reported and the state the next step depended on were *related but not equivalent*. The gap was a question of **when sufficiency was checked**, not who had authority.', held: { slug: 'claims-operations', heading: 'title', body: 'relationshipDiscovered' }, selection: 'case-header:claims-operations', placement: 'lead', tests: 'Finding first (today) against the origin first, with the finding in ink: the same words, the distinction kept.' },
  { id: 'case-accessibility', label: 'Case · AI accessibility evaluation', route: '/investigations/accessibility-ai/', routeLabel: 'the case', ground: 'paper', heading: 'Passing automated checks left a ==separate== question open.', body: '==Automation ≠ judgment.== The accessibility agent detected the removal and **restored the code**. Separately, a planned human review using simulated deuteranopia flagged that the Focus and Break states *might* be hard to tell apart visually, although **both had text labels**.', held: { slug: 'accessibility-ai', heading: 'title', body: 'relationshipDiscovered' }, selection: 'case-header:accessibility-ai', placement: 'lead', tests: 'An exact question from the case as the introduction: the case’s own two-part question.' },
  { id: 'practice', label: 'Practice · where the work begins', route: '/practice/', routeLabel: 'Practice', ground: 'paper', heading: 'Where my work ==begins==', body: researchPhilosophy, selection: 'practice:heading', placement: 'heading-span', tests: 'A heading that already names an origin: the whole phrase, not its last word.' },
  { id: 'about', label: 'About · an experience', route: '/about/', routeLabel: 'About', ground: 'paper', heading: 'I investigate why outcomes and their ==explanations== part ways.', body: aboutLead, selection: 'about:storm', placement: 'lead', tests: 'An introduction through an experience, in words About already publishes, not a grand narrative.' },
  { id: 'essay', label: 'Essay · Conjunction Conjecture', route: conjunctionConjecture.path, routeLabel: 'the essay', ground: 'paper', kicker: 'Field Notes', heading: conjunctionConjecture.title, body: conjunctionConjecture.subtitle, selection: 'essay:opening', placement: 'lead', tests: 'The essay’s own first sentence as a preface; the original text and its cadence untouched.' },
  { id: 'experiment', label: 'Experiment · the Observatory piece', route: '/lab/', routeLabel: 'the Observatory', ground: 'graphite', kicker: 'Interactive sequence', heading: 'How does one produce curiosity?', body: 'Three steps and a dive: notice what doesn’t add up, test the explanation, and show where the two part. Each step waits for you.', selection: 'experiment:piece', placement: 'heading-span', tests: 'A creative intention, already a question: the title itself is the introduction.' },
  { id: 'inspector', label: 'Question field · the inspector', route: '/system/question-field/', routeLabel: 'the question field', ground: 'graphite', kicker: 'One investigation, across the domains', heading: 'Enterprise AI innovation', list: ['Situation: Nearly forty AI requests arrived without a shared way to compare them.', 'Explanation people held: Each proposal was its own opportunity.', 'Question, an anchor in this reading: What challenges do the requests share?'], selection: 'inspector:enterprise-ai', placement: 'lead', tests: 'An observation as the introduction to a work in the field; the ember rings and lines stay art and navigation.' },
  { id: 'functional', label: 'Functional · Contact', route: '/contact/', routeLabel: 'Contact', ground: 'paper', kicker: 'Contact', heading: 'What are you trying to ==understand==?', selection: 'functional:invitation', placement: 'heading-span', tests: 'An invitation, not a story: the heading may stay plain. The form’s labels, link, focus ring and button keep their own roles in every treatment.' },
]

/** Words for the study. New copy by Claude for Sami Belina's review (14 December 2026). */
export const originationCopy = {
  title: 'Spiral · origination ==study==',
  intro: 'Sami Belina directed on 14 December that orange in the site is the idea origination: the introduction to her why and how. This study compares three treatments of the same words on representative surfaces: the presentation as published today, an origination-led alternative, and ordinary text. The facts do not change between them; only where orange falls, and whether it falls at all.',
  rules: [
    'Every introduction here is an exact span of approved text: a case at its pinned revision, or a statement the site already publishes. None is new wording, and none is the directive’s private candidate copy.',
    'Every selection is Claude’s proposal. Sami Belina has adopted none, so the public pages show none; here each is marked as a proposal.',
    'An introduction is not a claim that this was the question first asked, or the moment the work began. The words are the case’s; the choice to lead with them is a presentation.',
  ],
  columns: { published: 'As published', origination: 'Origination-led', ordinary: 'Ordinary text' } as const,
  columnNotes: { published: 'Today’s accent, where the site prints one.', origination: 'The proposed introduction in orange; the former accent in ink.', ordinary: 'The same words, no orange.' } as const,
  proposal: 'Proposal',
  groundLegend: 'Ground',
  grounds: { site: 'As on the site', paper: 'Paper', graphite: 'Graphite' } as const,
  heroLegend: 'Show in the figure above',
  heroOptions: { published: 'As published', 'origination-span': 'Origination-led: a phrase', 'origination-lead': 'Origination-led: a lead', ordinary: 'Ordinary text' } as const,
  see: (label: string) => `See it on ${label}`,
  testsLabel: 'What it compares',
  sourceLabel: 'Source',
  formLabel: 'Kind of beginning (Claude’s reading)',
  contactField: 'What would you like to talk about?',
  contactButton: 'Send',
  contactLink: 'View résumé',
  works: {
    title: 'An introduction for each ==work==',
    intro: 'The question field shows these in its inspector. Each is the case’s own words, chosen by Claude as a proposal, and each begins in a different way. One work has none.',
  },
  compare: {
    title: 'Retain, change or ==reject==',
    intro: 'Claude’s recommendation on each choice, for Sami Belina at C3. Nothing is applied outside the specimens.',
    columns: ['Choice', 'Recommendation', 'Why', 'What it needs'],
    rows: [
      ['Origination-led introductions, as exact spans of approved text', 'Retain, to review', 'They keep the facts constant and the authorship exact; the choice of span is the only new thing, and it is labelled.', 'Sami Belina’s adoption of each selection, work by work (C6)'],
      ['The hero: a phrase in the H1 (“what else is possible”)', 'Hold', 'It gives the accent a meaning, but the H1 is a proposition about three domains, and a phrase of it can read as a ranking of the third.', 'Sami Belina’s reading of the H1 with and without it'],
      ['The hero: an unaccented H1 with a sourced lead', 'Retain, to compare at C5', 'It keeps the governing proposition whole and lets the why come first in its own sentence.', 'Which sentence leads; the landing decision (C5)'],
      ['Case headers: the origin first, the finding in ink', 'Retain, to review', 'The finding stays exact and prominent; the reader learns what drew the work before what it found.', 'Per-case selections (C6); the discovery contract (C4)'],
      ['A heading that names an origin, marked whole (Practice)', 'Retain', 'The phrase is already the introduction; marking only its last word was the old convention.', '—'],
      ['An experience as an introduction (About)', 'Retain, to review', 'It is the site’s own account, and specific.', 'Whether Sami Belina wants About to begin there'],
      ['The essay’s own first sentence as a preface', 'Hold', 'It is the author’s opening; marking it may add nothing the essay does not already do.', 'Sami Belina’s view as the author'],
      ['A creative intention as the experiment’s introduction', 'Retain', 'The piece’s title is already its question.', '—'],
      ['Contact’s heading as an orange invitation', 'Reject', 'A plain functional heading reads better where someone is about to write; orange adds no introduction there.', '—'],
      ['Automatic migration of every existing accent', 'Reject', 'The directive rules it out; each accent is reviewed where it stands (C6).', '—'],
    ] as const,
  },
}
