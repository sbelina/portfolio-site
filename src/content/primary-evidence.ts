import type { PracticeExample } from '../design/PracticeInMotion'
import { plainText } from './emphasis'

/** Stable ID reserved for the Claims operations investigation (see docs/codex/review-candidates/claims-operations.md). */
export const claimsInvestigationId = '6c2f9e3e-23c0-4362-ada4-7d18a6ed998a'

export type CaseBrief = { tension: string; call: string; result: string; evidence: string }
export type CaseStatusSummary = { kind: 'in_use' | 'adopted' | 'recurring' | 'follow_on' | 'recognized' | 'proposal'; label: string; evidence?: 'documented' | 'practitioner_reported' | 'projected' }
export type HeadlineFigure = { id: string; value: string; unit: string; label: string; basis: 'owner_estimate' | 'approximate' | 'platform_reported' | 'measured'; qualifier: string }
export type InvestigationSummary = {
  id: string; path: string; title: string; summary: string
  slug?: string; stakes?: string; deepDive?: boolean
  /** The professional descriptor (directive §5), in a heading position beside the distinctive title. */
  descriptor?: string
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
/** Each case's distinctive name, where a setting label would repeat (three cases are in insurance operations). Owner's wording, 29 November 2026; Vote Huntsville by name, 7 December. */
export const caseNames: Readonly<Record<string, string>> = {
  'claims-operations': 'Claims operations', 'brand-research': 'Customer trust research', 'enterprise-ai': 'Enterprise AI innovation',
  telematics: 'Telematics research', 'civic-service': 'Vote Huntsville', 'accessibility-ai': 'AI accessibility evaluation',
  'operational-friction': 'Operational automation', 'knowledge-binder': 'Administrative knowledge architecture', 'knowledge-publishing': 'Knowledge publishing',
}
/**
 * The first finite verb of each approved case title, exactly as it appears there. In "Where to go next" this verb
 * carries the orange accent instead of the title's own accent word (owner direction, 30 November). A test checks
 * that each still occurs in its title, so a retitled case cannot silently lose it. An approved ≠ comparison title
 * ("Participation ≠ access.") has no verb, and ≠ is not one: its turn word, after the sign, takes the accent instead.
 */
export const caseVerbs: Readonly<Record<string, string>> = {
  'claims-operations': 'means', 'brand-research': 'kept', 'enterprise-ai': 'came down', telematics: 'worked', 'civic-service': 'access',
  'accessibility-ai': 'left', 'operational-friction': 'automated', 'knowledge-binder': 'became', 'knowledge-publishing': 'condensed',
}
/** The kind of work each case shows, in the terms job descriptions use. */
export const caseWork: Readonly<Record<string, string>> = {
  'claims-operations': 'Process & service design', 'brand-research': 'Survey & measurement design', 'enterprise-ai': 'Opportunity synthesis & facilitation',
  telematics: 'Usability research & findings recovery', 'civic-service': 'Service & content design', 'accessibility-ai': 'Accessibility evaluation',
  'operational-friction': 'Operational automation', 'knowledge-binder': 'Knowledge architecture', 'knowledge-publishing': 'Content governance & learning design',
}
/**
 * Test. Show. Enable. shown on the Claims case, read from that case's approved record (its tension, its distinction
 * and its result), so the homepage and Practice say what the case says and cannot drift from it. The link is the
 * case's own path; callers resolve it for the deployed base. Without an approved Claims record there is no example.
 */
export function practiceExampleOf(investigations: readonly InvestigationSummary[]): PracticeExample | undefined {
  const claims = investigations.find(entry => entry.slug === 'claims-operations' && entry.brief && entry.visual)
  return claims ? { label: caseLabels[claims.slug!] ?? plainText(claims.title), href: claims.path, left: plainText(claims.visual!.left), right: plainText(claims.visual!.right), test: claims.brief!.tension, show: claims.visual!.explanation, enable: claims.brief!.result } : undefined
}

/** "Setting · kind of work", for card labels. */
export const caseLabel = (slug?: string) => slug && caseLabels[slug] ? [caseLabels[slug], caseWork[slug]].filter(Boolean).join(' · ') : undefined

/**
 * The homepage's selected investigations (directive PC-2026-12-08 §5): Claims, Vote Huntsville, brand trust and AI
 * accessibility, in that editorial order, as an unordered list. No ranking is implied.
 */
export const selectedSlugs = ['claims-operations', 'civic-service', 'brand-research', 'accessibility-ai'] as const

/** Selected cases in editorial order, from the approved projection only. Unapproved cases never appear. */
export function selectedInvestigations(investigations: readonly InvestigationSummary[]) {
  const chosen = selectedSlugs.map(slug => investigations.find(entry => entry.slug === slug)).filter((entry): entry is InvestigationSummary => !!entry)
  return chosen.length ? chosen : investigations.slice(0, selectedSlugs.length)
}
