/**
 * Practice areas: the one classification of the work (directive PC-2026-12-08 §6, replacing the eight
 * capabilities of 29 November). The homepage, the Work filter, each case's "more work like this" links and
 * Work with me all read from here, so a classification is changed once. An area appears only when at least
 * one published case demonstrates it. Classifications are editorial: they say what kind of work a case
 * shows, not that it proves mastery of the field. Descriptions fold in About's earlier role descriptions
 * (docs/codex/CAPABILITY-REVIEW.md#five-practice-areas-7-december-2026).
 */
export const practiceAreas = [
  { id: 'process-evaluation', label: 'Process & Program Evaluation', text: 'Finding the mechanism behind a recurring problem in a process or program, and what a change would have to fix.' },
  { id: 'technology-assessment', label: 'Technology & Resource Assessment', text: 'Testing what a tool, material or existing resource can do in practice before an organization commits to it.' },
  { id: 'measurement', label: 'Human Behavior & Measurement', text: 'Deciding what to investigate, with whom, and whether a measure describes what people do.' },
  { id: 'knowledge-systems', label: 'Information & Knowledge Systems', text: 'Redesigning how knowledge is structured, transmitted and made actionable.' },
  { id: 'organizational-capacity', label: 'Organizational & Community Capacity', text: 'Helping groups reach a shared understanding, and building the practices that let them act on it.' },
] as const

export type PracticeAreaId = typeof practiceAreas[number]['id']

/**
 * Earlier filter ids, so every link shared before the migration keeps resolving (directive §6). The live ids
 * of 29 November follow the directive; the preview-only ids of the 4 December branch follow the capability review.
 */
export const areaAliases: Readonly<Record<string, PracticeAreaId>> = {
  'organizational-effectiveness': 'process-evaluation',
  'service-design': 'process-evaluation',
  'research-strategy': 'measurement',
  'responsible-ai': 'technology-assessment',
  'strategic-innovation': 'organizational-capacity',
  facilitation: 'organizational-capacity',
  'research-insights': 'measurement',
  'business-strategy': 'technology-assessment',
  'technology-innovation': 'technology-assessment',
  'organizational-performance': 'process-evaluation',
  'knowledge-enablement': 'knowledge-systems',
}

/** A current area id for any id a link may carry: a current id, an earlier alias, or nothing. */
export const resolveArea = (id?: string | null): PracticeAreaId | undefined => {
  if (!id) return undefined
  if (practiceAreas.some(area => area.id === id)) return id as PracticeAreaId
  return areaAliases[id]
}

/**
 * Which practice areas each published case demonstrates (many-to-many, one case record per investigation),
 * classified by what the work showed rather than the domain it sat in.
 */
export const caseAreas: Readonly<Record<string, readonly PracticeAreaId[]>> = {
  'claims-operations': ['process-evaluation', 'knowledge-systems', 'organizational-capacity'],
  'brand-research': ['measurement'],
  'enterprise-ai': ['technology-assessment', 'organizational-capacity'],
  telematics: ['measurement', 'technology-assessment'],
  'civic-service': ['organizational-capacity', 'knowledge-systems', 'measurement'],
  'accessibility-ai': ['technology-assessment', 'measurement'],
  'operational-friction': ['process-evaluation', 'technology-assessment'],
  'knowledge-binder': ['knowledge-systems', 'organizational-capacity'],
  'knowledge-publishing': ['knowledge-systems', 'measurement'],
}

export const areaLabel = (id: string) => practiceAreas.find(item => item.id === id)?.label
export const areasOf = (slug?: string) => (slug ? caseAreas[slug] ?? [] : []).map(id => practiceAreas.find(item => item.id === id)!).filter(Boolean)
/** Areas shown publicly: only those demonstrated by at least one of the given published slugs. */
export const demonstratedAreas = (slugs: readonly string[]) => practiceAreas
  .map(area => ({ ...area, slugs: slugs.filter(slug => caseAreas[slug]?.includes(area.id)) }))
  .filter(area => area.slugs.length > 0)
/** The Work collection, filtered by one practice area. */
export const workHref = (id?: string) => id ? `/investigations/?area=${id}` : '/investigations/'

/**
 * Two curated paths through the work (evidence directive, 9 December; D02): reading orders over the canonical
 * cases, each answering a question a reader brings, not a second classification. They link the existing case
 * routes and duplicate no case body. A path lists only published cases, so its count follows the approved
 * release: a staged case joins a path only once the owner approves it. The ids are stable anchors on Work.
 */
export const workPaths = [
  { id: 'research-design-strategy', label: 'Research & design strategy', question: 'Framing an unclear question, designing the research, and turning findings and opportunities into options people can decide on.', slugs: ['brand-research', 'civic-service', 'telematics', 'enterprise-ai', 'accessibility-ai'] },
  { id: 'process-transformation', label: 'Business process & transformation', question: 'Tracing recurring problems, changing how work gets done and examining what the evidence shows afterward.', slugs: ['claims-operations', 'operational-friction', 'knowledge-binder', 'knowledge-publishing'] },
] as const

/** The paths with only the given published slugs, in path order; a path with no published case is left out. */
export const publishedPaths = (slugs: readonly string[]) => workPaths
  .map(path => ({ ...path, slugs: path.slugs.filter(slug => slugs.includes(slug)) }))
  .filter(path => path.slugs.length > 0)
/** A path's anchor on the Work collection: a plain link that works without JavaScript. */
export const pathHref = (id: string) => `/investigations/#${id}`

/**
 * Methods inventory (Practice): each method links only to cases whose public text shows it, and each case links
 * back to its methods by the stable id (the anchor on Practice is `method-<id>`). Families follow the directive;
 * no method claims a formal credential.
 */
export const methodFamilies = [
  { family: 'Inquiry and research', methods: [
    { id: 'interviews', method: 'Interviews and qualitative research', slugs: ['brand-research', 'civic-service'] },
    { id: 'behavioral-observation', method: 'Behavioral observation', slugs: ['telematics'] },
    { id: 'content-analysis', method: 'Document and content analysis', slugs: ['knowledge-publishing'] },
    { id: 'survey-design', method: 'Survey and instrument design', slugs: ['brand-research'] },
    { id: 'workflow-observation', method: 'Workflow observation', slugs: ['operational-friction'] },
    { id: 'exception-analysis', method: 'Exception analysis', slugs: ['claims-operations'] },
    { id: 'research-recovery', method: 'Research recovery', slugs: ['telematics'] },
    { id: 'evidence-synthesis', method: 'Evidence synthesis', slugs: ['enterprise-ai'] },
  ] },
  { family: 'Representation and design', methods: [
    { id: 'service-blueprinting', method: 'Service blueprinting', slugs: ['claims-operations'] },
    { id: 'process-mapping', method: 'Process mapping and task decomposition', slugs: ['operational-friction'] },
    { id: 'information-architecture', method: 'Information architecture', slugs: ['civic-service', 'knowledge-binder'] },
    { id: 'knowledge-classification', method: 'Knowledge classification', slugs: ['knowledge-publishing'] },
    { id: 'prototyping', method: 'Prototyping', slugs: ['accessibility-ai'] },
  ] },
  { family: 'Strategy and enablement', methods: [
    { id: 'opportunity-framing', method: 'Opportunity framing and problem synthesis', slugs: ['enterprise-ai'] },
    { id: 'stakeholder-facilitation', method: 'Stakeholder facilitation', slugs: ['enterprise-ai', 'claims-operations'] },
    { id: 'recommendations', method: 'Research-informed recommendations', slugs: ['claims-operations', 'brand-research'] },
    { id: 'knowledge-transfer', method: 'Knowledge transfer', slugs: ['claims-operations', 'knowledge-binder'] },
  ] },
] as const

/** The anchor of a method on Practice. */
export const methodHref = (id: string) => `/practice/#method-${id}`
/** The methods a published case shows, in inventory order: the reverse of the inventory's links. */
export const methodsOf = (slug?: string) => slug ? methodFamilies.flatMap(family => family.methods.filter(item => (item.slugs as readonly string[]).includes(slug))) : []

/** Research agenda (Practice): continuing interests, not established theories. */
export const researchAgenda = [
  { theme: 'Measurement and representation', question: 'When do organizational indicators fail to represent the conditions they are meant to describe?', slugs: ['brand-research', 'telematics', 'knowledge-publishing'] },
  { theme: 'Information and interpretation', question: 'How do language, categories and information structures shape what people and institutions understand?', slugs: ['civic-service', 'knowledge-publishing', 'claims-operations'] },
  { theme: 'Human judgment and artificial intelligence', question: 'Which parts of interpretation can be delegated to computational systems, and which need situated human judgment?', slugs: ['accessibility-ai', 'enterprise-ai'] },
  { theme: 'Organizational knowledge and adaptation', question: 'How does knowledge reach the people who decide, and how does it stay usable over time?', slugs: ['claims-operations', 'knowledge-binder', 'operational-friction'] },
] as const
