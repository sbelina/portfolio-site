/** Stable ID reserved for the Claims operations investigation (see docs/codex/review-candidates/claims-operations.md). */
export const claimsInvestigationId = '6c2f9e3e-23c0-4362-ada4-7d18a6ed998a'

export type CaseBrief = { tension: string; call: string; result: string; evidence: string }
export type CaseStatusSummary = { kind: 'in_use' | 'adopted' | 'recurring' | 'follow_on' | 'recognized' | 'proposal'; label: string }
export type HeadlineFigure = { id: string; value: string; unit: string; label: string; basis: 'owner_estimate' | 'approximate' | 'platform_reported' | 'measured'; qualifier: string }
export type InvestigationSummary = {
  id: string; path: string; title: string; summary: string
  slug?: string; stakes?: string; deepDive?: boolean
  /** The case's own distinction (approved visual): left ≠ right, and why. */
  visual?: { left: string; right: string; explanation: string }
  composition?: 'boundary' | 'comparison' | 'network' | 'revision'
  brief?: CaseBrief; status?: CaseStatusSummary; headlines?: HeadlineFigure[]
}

/**
 * How readers find work: by the setting they recognize and the kind of work
 * they hire for, not by internal shorthand. "Claims" alone read as claims-as-assertions on an evidence site.
 */
export const caseLabels: Readonly<Record<string, string>> = {
  'claims-operations': 'Insurance operations', 'brand-research': 'Customer research', 'enterprise-ai': 'Enterprise innovation',
  telematics: 'Product research', 'civic-service': 'Civic engagement', 'accessibility-ai': 'AI-assisted development',
  'operational-friction': 'Insurance operations', 'knowledge-binder': 'Insurance operations', 'knowledge-publishing': 'Consumer technology',
}
/** Each case's distinctive name, where a setting label would repeat (three cases are in insurance operations). Owner's wording, 29 November 2026. */
export const caseNames: Readonly<Record<string, string>> = {
  'claims-operations': 'Claims operations', 'brand-research': 'Customer trust research', 'enterprise-ai': 'Enterprise AI innovation',
  telematics: 'Telematics research', 'civic-service': 'Civic engagement', 'accessibility-ai': 'AI accessibility evaluation',
  'operational-friction': 'Operational automation', 'knowledge-binder': 'Administrative knowledge architecture', 'knowledge-publishing': 'Knowledge publishing',
}
/**
 * The first finite verb of each approved case title, exactly as it appears there. In "Where to go next" this verb
 * carries the orange accent instead of the title's own accent word (owner direction, 30 November). A test checks
 * that each still occurs in its title, so a retitled case cannot silently lose it.
 */
export const caseVerbs: Readonly<Record<string, string>> = {
  'claims-operations': 'means', 'brand-research': 'kept', 'enterprise-ai': 'came down', telematics: 'worked', 'civic-service': 'reorganized',
  'accessibility-ai': 'left', 'operational-friction': 'replaced', 'knowledge-binder': 'became', 'knowledge-publishing': 'condensed',
}
/** The kind of work each case shows, in the terms job descriptions use. */
export const caseWork: Readonly<Record<string, string>> = {
  'claims-operations': 'Process & service design', 'brand-research': 'Survey & measurement design', 'enterprise-ai': 'Opportunity synthesis & facilitation',
  telematics: 'Usability research & findings recovery', 'civic-service': 'Service & content design', 'accessibility-ai': 'Accessibility evaluation',
  'operational-friction': 'Operational automation', 'knowledge-binder': 'Knowledge architecture', 'knowledge-publishing': 'Content governance & learning design',
}
/** "Setting · kind of work", for card labels. */
export const caseLabel = (slug?: string) => slug && caseLabels[slug] ? [caseLabels[slug], caseWork[slug]].filter(Boolean).join(' · ') : undefined

/**
 * Three-layer naming (owner directive, 4 December 2026): a professionally recognizable capability label and a
 * plain-language headline saying what someone was trying to accomplish. The third layer is each case's own
 * approved distinction (its visual pair). These are editorial framings, not historical titles: every case keeps
 * its canonical title on its own page.
 */
export const caseFraming: Readonly<Record<string, { capability: string; headline: string }>> = {
  'brand-research': { capability: 'Research & brand strategy', headline: 'Understand what influences customer trust.' },
  'enterprise-ai': { capability: 'AI opportunity assessment', headline: 'Find the shared opportunities in competing AI proposals.' },
  'knowledge-publishing': { capability: 'Commercial enablement & information governance', headline: 'Equip different sales partners for different needs.' },
  'claims-operations': { capability: 'Operational decision criteria', headline: 'Find documentation problems before releasing payment.' },
  'accessibility-ai': { capability: 'AI evaluation', headline: 'Discover what automated accessibility checks miss.' },
  telematics: { capability: 'Product research & evaluation', headline: 'Understand what usability can and cannot explain about the customer experience.' },
  'operational-friction': { capability: 'Workflow automation', headline: 'Enter recurring information once instead of repeatedly.' },
  'knowledge-binder': { capability: 'Knowledge management', headline: 'Give employees a dependable place to learn how work gets done.' },
  'civic-service': { capability: 'Service & information design', headline: 'Organize public information around what residents need to accomplish.' },
}

/**
 * The homepage's selected work (owner directive, 4 December): research judgment, commercial understanding,
 * technological competence and organizational implementation, balanced so no single setting defines the work.
 * The independent technical case is added beside these on the homepage.
 */
export const selectedSlugs = ['brand-research', 'enterprise-ai', 'knowledge-publishing', 'claims-operations', 'accessibility-ai'] as const

/**
 * Evidence of my work: each figure says what it counts, and none is a financial return. Every value is taken
 * from approved case figures, statements or the career history; tests/positioning-dec04.spec.ts checks that.
 */
export const evidenceOfWork = [
  { value: '800+', label: 'survey responses in nine days, for trust research I co-designed', kind: 'Research scale', slug: 'brand-research' },
  { value: '38 → 8', label: 'AI proposals synthesized into shared challenge areas', kind: 'Strategic output', slug: 'enterprise-ai' },
  { value: '7', label: 'innovation sprint teams I worked with as a lead and coach', kind: 'Facilitation', slug: 'enterprise-ai' },
  { value: '4', label: 'offices where supervisors share the paperwork guide', kind: 'Organizational reach', slug: 'claims-operations' },
  { value: '2+ years', label: 'of continued use since the guide was posted', kind: 'Sustainment', slug: 'claims-operations' },
  { value: '1 of 12', label: 'selected from more than 66,000 employees for a strategic foresight program', kind: 'Recognition', href: '/about/#about-history-title' },
] as const

/** Selected cases in priority order, from the approved projection only. Unapproved cases never appear. */
export function selectedInvestigations(investigations: readonly InvestigationSummary[]) {
  const chosen = selectedSlugs.map(slug => investigations.find(entry => entry.slug === slug)).filter((entry): entry is InvestigationSummary => !!entry)
  return chosen.length ? chosen : investigations.slice(0, 3)
}

/** Where the homepage sends someone who wants evidence: the Claims case when approved, otherwise the collection. */
export function primaryEvidenceHref(investigations: readonly InvestigationSummary[]) {
  return (investigations.find(entry => entry.id === claimsInvestigationId) ?? investigations[0])?.path ?? '/investigations/'
}
