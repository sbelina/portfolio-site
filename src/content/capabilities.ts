/**
 * Capability registry: one place that says which approved case
 * demonstrates which recognizable professional capability. The homepage, the Work filters, each case's
 * "more work like this" links, and the methods inventory all read from here, so a classification is
 * changed once. A capability appears only when at least one published case demonstrates it.
 *
 * Classifications are editorial: they say what kind of work a case shows, not that the case proves
 * mastery of the whole field.
 */
export const capabilities = [
  { id: 'research-insights', label: 'Research & Insights', text: 'Framing the questions that matter, designing research and measures, and interpreting evidence for decisions.' },
  { id: 'business-strategy', label: 'Business & Commercial Strategy', text: 'Assessing opportunities and alternatives, and connecting evidence to commercial and strategic decisions.' },
  { id: 'technology-innovation', label: 'Technology & Innovation', text: 'Evaluating, prototyping, and automating with technology, with human judgment kept where it matters.' },
  { id: 'organizational-performance', label: 'Organizational Performance', text: 'Diagnosing how work breaks down, and redesigning where checks, effort, and responsibility sit.' },
  { id: 'knowledge-enablement', label: 'Knowledge & Enablement', text: 'Making knowledge findable, teachable, and carried by others, so improvements last.' },
] as const

export type CapabilityId = typeof capabilities[number]['id']

/**
 * Which categories each published case demonstrates (by case slug). Owner directive, 4 December 2026: five
 * professional categories replace the eight earlier capabilities, and a case sits in every category its
 * public evidence supports. Rationale in docs/codex/CAPABILITY-REVIEW.md.
 */
export const caseCapabilities: Readonly<Record<string, readonly CapabilityId[]>> = {
  'brand-research': ['research-insights', 'business-strategy'],
  'enterprise-ai': ['business-strategy', 'technology-innovation', 'research-insights'],
  'knowledge-publishing': ['business-strategy', 'knowledge-enablement', 'research-insights'],
  'claims-operations': ['organizational-performance', 'knowledge-enablement'],
  'accessibility-ai': ['technology-innovation', 'research-insights'],
  telematics: ['research-insights', 'business-strategy', 'technology-innovation'],
  'operational-friction': ['organizational-performance', 'technology-innovation'],
  'knowledge-binder': ['knowledge-enablement', 'organizational-performance'],
  'civic-service': ['organizational-performance', 'knowledge-enablement'],
}

/** Earlier capability ids still found in shared links (?capability=…), mapped to the category that replaced them. */
export const capabilityAliases: Readonly<Record<string, CapabilityId>> = {
  'organizational-effectiveness': 'organizational-performance', 'service-design': 'organizational-performance',
  'research-strategy': 'research-insights', measurement: 'research-insights',
  'strategic-innovation': 'business-strategy', 'responsible-ai': 'technology-innovation',
  'knowledge-systems': 'knowledge-enablement', facilitation: 'knowledge-enablement',
}
/** A capability id from a link, current or earlier, as a current id (or null). */
export const resolveCapability = (value: string | null) => !value ? null : (capabilities.some(item => item.id === value) ? value as CapabilityId : capabilityAliases[value] ?? null)

export const capabilityLabel = (id: string) => capabilities.find(item => item.id === id)?.label
export const capabilitiesOf = (slug?: string) => (slug ? caseCapabilities[slug] ?? [] : []).map(id => capabilities.find(item => item.id === id)!).filter(Boolean)
/** Capabilities shown publicly: only those demonstrated by at least one of the given published slugs. */
export const demonstratedCapabilities = (slugs: readonly string[]) => capabilities
  .map(capability => ({ ...capability, slugs: slugs.filter(slug => caseCapabilities[slug]?.includes(capability.id)) }))
  .filter(capability => capability.slugs.length > 0)
/** The Work collection, filtered by one capability. */
export const workHref = (id?: string) => id ? `/investigations/?capability=${id}` : '/investigations/'

/**
 * Methods inventory (Practice): each method links only to cases whose public text shows it.
 * Families follow the directive; no method claims a formal credential.
 */
export const methodFamilies = [
  { family: 'Inquiry and research', methods: [
    { method: 'Interviews and qualitative research', slugs: ['brand-research', 'civic-service'] },
    { method: 'Behavioral observation', slugs: ['telematics'] },
    { method: 'Document and content analysis', slugs: ['knowledge-publishing'] },
    { method: 'Survey and instrument design', slugs: ['brand-research'] },
    { method: 'Workflow observation', slugs: ['operational-friction'] },
    { method: 'Exception analysis', slugs: ['claims-operations'] },
    { method: 'Research recovery', slugs: ['telematics'] },
    { method: 'Evidence synthesis', slugs: ['enterprise-ai'] },
  ] },
  { family: 'Representation and design', methods: [
    { method: 'Service blueprinting', slugs: ['claims-operations'] },
    { method: 'Process mapping and task decomposition', slugs: ['operational-friction'] },
    { method: 'Information architecture', slugs: ['civic-service', 'knowledge-binder'] },
    { method: 'Knowledge classification', slugs: ['knowledge-publishing'] },
    { method: 'Prototyping', slugs: ['accessibility-ai'] },
  ] },
  { family: 'Strategy and enablement', methods: [
    { method: 'Opportunity framing and problem synthesis', slugs: ['enterprise-ai'] },
    { method: 'Stakeholder facilitation', slugs: ['enterprise-ai', 'claims-operations'] },
    { method: 'Research-informed recommendations', slugs: ['claims-operations', 'brand-research'] },
    { method: 'Knowledge transfer', slugs: ['claims-operations', 'knowledge-binder'] },
  ] },
] as const

/** Research agenda (Practice): continuing interests, not established theories. */
export const researchAgenda = [
  { theme: 'Measurement and representation', question: 'When do organizational indicators fail to represent the conditions they are meant to describe?', slugs: ['brand-research', 'telematics', 'knowledge-publishing'] },
  { theme: 'Information and interpretation', question: 'How do language, categories, and information structures shape what people and institutions understand?', slugs: ['civic-service', 'knowledge-publishing', 'claims-operations'] },
  { theme: 'Human judgment and artificial intelligence', question: 'Which parts of interpretation can be delegated to computational systems, and which need situated human judgment?', slugs: ['accessibility-ai', 'enterprise-ai'] },
  { theme: 'Organizational knowledge and adaptation', question: 'How does knowledge reach the people who decide, and how does it stay usable over time?', slugs: ['claims-operations', 'knowledge-binder', 'operational-friction'] },
] as const
