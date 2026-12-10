import { practiceAreas, type PracticeAreaId } from './capabilities'

/**
 * The career thread: in place of a résumé on About and Contact, with a
 * link to request the full résumé. Each era is a turn: what I learned that changed what I did next.
 *
 * Organizations are not named. Each is described by what makes it recognizable in its own field, which
 * keeps the published case studies from being attributed to a named employer.
 *
 * Owner facts used: degree completed 2016 (its start year is held until sourced: evidence directive, 9 December);
 * early roles at a web-hosting company and others in 2012–2013, during
 * the degree; 2019–2022 consumer technology (from the owner's own summary: knowledge structures, publishing, customer-support friction, governance, resource usefulness); 2022–2026 enterprise insurance;
 * the "Next" line. Earlier roles and specifics added from the owner's résumés and answers, approved
 * November 2026 ("I approve"). Titles and figures the owner has not confirmed stay out.
 */
/**
 * A link to proof already on the site. `later` marks proof from a later period than the stage it is listed under: it
 * shows the same practice in later work, not this stage's own work, so it is labelled as later and never counts as
 * evidence for the stage (directive v2.1 §7.2: similarity is not proof of transfer).
 */

export type Proof = { label: string; href: string; later?: true }
/** The one test for proof from a later period, used by the drawing, the grouping and the link alike. */
export const isLater = (proof?: Proof) => proof?.later === true
/**
 * A contribution: a stable id, the words both views show, its proof and, where it has proof from its own period,
 * the practice areas its own words show. `areas` is an editorial classification reviewed with the owner: a subset of
 * the areas its case shows (`caseAreas`), never inherited from the case wholesale, because a case shows more than
 * any one line about it.
 */
export type Contribution = { id: string; text: string; proof?: Proof; areas?: readonly PracticeAreaId[] }
export type Era = {
  id: string
  years: string
  /** The era's exact label, and its plain subtitle. */
  title: string
  subtitle: string
  /** The organization, described rather than named. */
  setting: string
  /** The field, in two or three words, for the homepage's career line. */
  sector: string
  /** The turn: what I learned that changed what I did next. */
  turn: string
  /** What I owned, in active verbs. Each part links to proof already on the site, where proof exists. */
  parts: readonly Contribution[]
  /** True while the owner is still writing this era's context. */
  pending?: boolean
}

export const careerEras: readonly Era[] = [
  {
    id: 'foundations',
    years: '2012–2019',
    title: 'Foundations',
    subtitle: 'Design, code and access',
    sector: 'design, web and technical roles',
    setting: 'A design degree (completed 2016), with roles at a web-hosting company serving small businesses (2012–2013), a summer camp (2015–2016), a web design firm (2017–2018) and an authorized device-repair provider (2018–2019)',
    turn: 'I learned that working and usable are separate tests.',
    parts: [
      { id: 'hosting-consulting', text: 'Consulted small-business owners on hosting, websites and being found in search' },
      { id: 'camp-arts-program', text: 'Designed a summer-long arts program for ages 4 to 17, and restored a kiln to teach ceramics' },
      { id: 'design-department-standards', text: 'Introduced wireframes and mockups across a design department, restructured how its work was filed, and defined its standards for accessibility, SEO and customer communication' },
      { id: 'client-discovery-plan', text: 'Assessed prospective clients’ websites with a newly hired sales manager for sales conversations, and built a reusable plan of sales, project-management and design handoffs' },
      { id: 'repair-technical-lead', text: 'Handled the bulk of repairs during a battery-replacement program, as a front-line technical lead' },
      { id: 'accessibility-in-the-build', text: 'Made accessibility part of the build, not a review at the end', proof: { label: 'AI-assisted development · accessibility evaluation', href: '/investigations/accessibility-ai/', later: true } },
    ],
  },
  {
    id: 'information-systems',
    years: '2019–2022',
    title: 'Information systems',
    subtitle: 'Knowledge that has to travel',
    sector: 'consumer technology',
    setting: 'A global consumer-technology company known for its devices and its support experience',
    turn: 'I learned that support friction often starts in how knowledge is structured.',
    parts: [
      { id: 'storm-workflow', text: 'Traced recurring delivery questions in support chats to one storm-hit shipping hub, and built a shared response with a conditional escalation path; by my account, team leadership distributed it across countries' },
      { id: 'tag-audit', text: 'Audited the tags a team’s reporting depended on and condensed them into a structure the team kept and maintained', proof: { label: 'Consumer technology · content governance & learning design', href: '/investigations/knowledge-publishing/' }, areas: ['knowledge-systems'] },
      { id: 'representation-audit', text: 'Designed the attributes for a worldwide audit of who learning content represented', proof: { label: 'Consumer technology · content governance & learning design', href: '/investigations/knowledge-publishing/' }, areas: ['measurement'] },
      { id: 'learning-collections', text: 'Led a quarter’s learning collections for four partner audiences, on a six-month assignment' },
      { id: 'community-programming', text: 'Curated a Black History Month schedule of daily team presentations, and suggested the sign-language meeting room that became a regular gathering' },
    ],
  },
  {
    id: 'enterprise-investigation',
    years: '2022–2026',
    title: 'Enterprise investigation',
    subtitle: 'Explanations that cost money',
    sector: 'auto insurance',
    setting: 'One of the largest U.S. auto insurers, known for usage-based pricing',
    turn: 'I learned that the costliest problems were the ones explained wrong.',
    parts: [
      { id: 'claims-verification', text: 'Diagnosed operational failures without an assignment, built the evidence and made the case for verifying before payment, which leadership chose', proof: { label: 'Insurance operations · process & service design', href: '/investigations/claims-operations/' }, areas: ['process-evaluation'] },
      { id: 'operational-automation', text: 'Automated repetitive entry with tools we already had; four peers adopted the purchasing workflow, and they, a supervisor and a manager adopted the text shortcuts', proof: { label: 'Insurance operations · operational automation', href: '/investigations/operational-friction/' }, areas: ['technology-assessment'] },
      // Public while still pending (owner, 10 December 2026). Its projected figures, the issuing agency of the form it
      // would use (which would locate the office) and the return-envelope alternative (whose record names a carrier) stay out.
      { id: 'paper-form-alternatives', text: 'Investigated alternatives to carbon-copy forms, comparing document requirements, form fields and supplier options, and shared a business case with leadership; it remains a proposal, under feasibility review' },
      { id: 'administrators-binder', text: 'Designed the training binder every new administrator receives', proof: { label: 'Insurance operations · knowledge architecture', href: '/investigations/knowledge-binder/' }, areas: ['knowledge-systems'] },
      { id: 'trust-survey', text: 'Proposed a survey and co-designed its measures, keeping agreement and trust influence apart', proof: { label: 'Customer research · survey & measurement design', href: '/investigations/brand-research/' }, areas: ['measurement'] },
      { id: 'usability-recovery', text: 'Recovered usability findings when the session audio was unreliable', proof: { label: 'Product research · usability research', href: '/investigations/telematics/' }, areas: ['measurement'] },
      { id: 'ai-proposal-synthesis', text: 'Led the synthesis of 38 AI proposals into 8 shared challenge areas, and coached in the sprint', proof: { label: 'Enterprise innovation · opportunity synthesis', href: '/investigations/enterprise-ai/' }, areas: ['organizational-capacity'] },
      { id: 'ai-development-experiment', text: 'Originated an AI-assisted development experiment, and evaluated what automated checks miss', proof: { label: 'AI-assisted development · accessibility evaluation', href: '/investigations/accessibility-ai/' }, areas: ['technology-assessment'] },
    ],
  },
] as const

/** Alongside the eras, without dates: volunteer work that is itself a published case study. */
export const alongside: Contribution & { years: string; sector: string; proof: Proof } = { id: 'vote-huntsville', years: '2020', sector: 'volunteer civic information', text: 'Co-founded Vote Huntsville, a volunteer civic-information effort', proof: { label: 'Civic engagement · service & content design', href: '/investigations/civic-service/' }, areas: ['organizational-capacity'] }

/** The next step is the signal, and the call to action. */
export const careerNext = {
  title: 'Next',
  subtitle: 'Systems strategy, before the fix',
  turn: 'I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making, where understanding the problem can change the direction of the solution.',
  text: 'Investigating the assumptions and mechanisms shaping institutional outcomes, developing alternatives, and helping decision-makers change how systems work.',
  ask: 'Bring me the problem your organization keeps paying to fix, or the discovery work you need someone to lead.',
} as const

/**
 * Conventional career history: dated, newest first, from the owner's résumés and answers, with the evidence
 * directive of 9 December. Employers stay described, not named. A role is a functional description where the
 * official title is unconfirmed or held back. Assignments sit under the one continuous employment they belong
 * to: they were not separate full-time jobs, and dates outside the recorded assignments are not inferred.
 */
export type HistoryRow = {
  years: string
  role: string
  setting: string
  note?: string
  /** Assignments within this employment, each with its own dates and, where published, its case study. */
  assignments?: readonly { years?: string; text: string; proof?: Proof }[]
}

export const careerHistory: readonly HistoryRow[] = [
  { years: 'Sep 2022–present', role: 'Claims operations and administrative support', setting: 'One of the largest U.S. auto insurers', note: 'Described by function; the official title is on the résumé. The research and innovation work listed with it ran alongside the role as separate assignments.', assignments: [
    { text: 'Claims process investigation, guide and training', proof: { label: 'Claims operations', href: '/investigations/claims-operations/' } },
    { text: 'Operational automation and the administrators’ binder', proof: { label: 'Operational automation', href: '/investigations/operational-friction/' } },
    { text: 'Customer and product research: a trust study and usability research', proof: { label: 'Brand trust', href: '/investigations/brand-research/' } },
    { text: 'AI proposal synthesis and sprint coaching; an AI-assisted development experiment', proof: { label: 'Enterprise AI', href: '/investigations/enterprise-ai/' } },
    { years: '2026', text: 'Enterprise strategic foresight program, in a cohort of 12' },
  ] },
  { years: 'Jul 2019–Jul 2022', role: 'Product Zone Specialist', setting: 'A global consumer-technology company', note: 'One continuous employment: retail was the home role, with the assignments listed with it. Dates after the last assignment are not recorded here.', assignments: [
    { years: 'Nov 2019–Jan 2020', text: 'Selected for Creative, a career experience in retail teaching' },
    { years: 'Aug 2020–Jun 2021', text: 'Service Chat Specialist, remote customer support; selected for advanced order support in October 2020' },
    { years: 'Jun–Dec 2021', text: 'Publishing Specialist, sales enablement: a six-month contract loan-in', proof: { label: 'Knowledge publishing', href: '/investigations/knowledge-publishing/' } },
  ] },
  { years: '2020', role: 'Co-founder; Creative Director & Technical Lead (May–December)', setting: 'Vote Huntsville, a volunteer civic-information nonprofit', note: 'Active leadership in 2020; later consultation on request is separate.', assignments: [
    { text: 'Civic information service', proof: { label: 'Vote Huntsville', href: '/investigations/civic-service/' } },
  ] },
  { years: '2018–2019', role: 'Certified Technical Expert', setting: 'An authorized device-repair provider' },
  { years: 'Jul 2017–Jan 2018', role: 'Graphic design and web development', setting: 'A web design firm', note: 'A functional description; the official title is not confirmed.', assignments: [
    { text: 'Client discovery: assessed prospective clients’ websites, technology and online presence with a newly hired sales manager, and co-developed a handout for sales conversations' },
    { text: 'Delivery: a reusable planning template mapping sales, project-management and design responsibilities and handoffs, and department standards for accessibility, SEO, customer communication and file organization' },
    { text: 'Technical feasibility: identified hardware and asset-organization constraints in design prototypes, and secured memory upgrades for the design workstations' },
  ] },
  { years: '2015–2016', role: 'Arts & Crafts Director, Creative Director, Unit Leader, Ropes Facilitator', setting: 'A summer camp (titles held at different points)' },
  { years: '2012–2013', role: 'Small Business Consultant', setting: 'A web-hosting and domain company' },
]

/** Education, from the owner's résumés; listed as the owner's directive gives it. */
export const education = { degree: 'BA, Interdisciplinary Design', school: 'Iowa State University', completed: '2016', minors: 'Minors in Digital Media and Philosophy' } as const

/**
 * Recognition.
 * From the owner's résumé of 23 November 2026; the employer stays unnamed. The company's size is not published (G3 revision,
 * 10 December 2026, approved by the owner's merge): beside the employer's description it would nearly identify it.
 */
export const recognition = [
  { year: '2026', text: 'Selected for a cohort of 12 in an enterprise strategic foresight program.' },
] as const

/**
 * Talks and guest teaching, from the owner's résumés and answers; the employer stays unnamed. Text is optional.
 * The 2024 session: its deck (17 June 2024, private) establishes the title, date, two presenters and content; that Sami
 * originated it, secured support and presented the idea to senior colleagues is the owner's account (10 December 2026).
 * The co-presenter is not named without their consent, and the audience counts, which conflict, stay out.
 */
export const speaking: readonly { title: string; where: string; text?: string }[] = [
  { title: 'Navigating the Digital Realm', where: 'Company-wide conference talk', text: 'Inclusive design, accessibility and innovation.' },
  { title: 'Designing for What Isn’t Said', where: 'Inclusive design talk' },
  { title: 'Inclusive UI language', where: 'World Usability Day', text: 'Co-built and co-facilitated the day’s section on inclusive interface language.' },
  { title: 'Is It Real or AI? How to Spot AI', where: 'AI Summer Camp presentation (2024)', text: 'Originated the session, secured support for it and presented the idea to senior colleagues, then co-presented it with a colleague: the image and video generators of the time, five checks for spotting a generated image (count the fingers, read the letters, count how many things, ask how, ask why), practice on real and generated pairs, what generated images mean for authenticity and trust, and what responsible use asks of an organization.' },
  { title: 'Guest speaker and mentor', where: 'Carnegie Mellon University, Human-Computer Interaction Institute (2023)', text: 'Mentored student teams prototyping personalization in grocery and retail, balancing privacy and equity.' },
]

/**
 * The same contributions as the thread, grouped by practice area: the view by kind of work beside the view by time
 * (directive v2.1 §7.2). Built only from what each contribution states, never inferred: its own proof link from its
 * own period (later proof is left out) and the areas its own words show (`areas`, a subset of its case's areas).
 * Each record keeps its id, its words and its proof label, so the two views name the same thing the same way. A
 * contribution without proof on the site appears in the thread only.
 *
 * A context is the period a contribution belongs to: one stage of the thread (one employment, or a stretch of
 * them), or the volunteer work alongside. Case labels are not contexts: several cases can come from one employer.
 * Recurrence across contexts is shown, never a claim that one context led to another.
 */
export type AreaContribution = { id: string; years: string; text: string; proof: Proof; context: string }
export function contributionsByArea(): readonly { id: PracticeAreaId; label: string; text: string; contexts: readonly string[]; items: readonly AreaContribution[] }[] {
  const records = [
    ...careerEras.flatMap(era => era.parts.map(part => ({ ...part, years: era.years, context: `${era.sector}, ${era.years}` }))),
    { ...alongside, context: `${alongside.sector}, ${alongside.years}` },
  ].flatMap(({ id, years, text, proof, areas, context }) => proof && !isLater(proof) && areas?.length ? [{ id, years, text, proof, areas, context }] : [])
    // Newest first, by the year a stage starts; the thread's own order within a stage.
    .map((record, order) => ({ record, order })).sort((a, b) => parseInt(b.record.years) - parseInt(a.record.years) || a.order - b.order).map(({ record }) => record)
  return practiceAreas.map(area => {
    const items = records.filter(record => record.areas.includes(area.id)).map(({ areas: _areas, ...item }) => item)
    return { id: area.id, label: area.label, text: area.text, contexts: [...new Set(items.map(item => item.context))], items }
  }).filter(area => area.items.length > 0)
}

