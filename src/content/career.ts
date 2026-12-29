import { practiceAreas, type PracticeAreaId } from './capabilities'

/**
 * The career: one record of the work, shown two ways on About (G3 revision, PR 2; directive v2.1 §7.2).
 *
 * - *By time*: the employment or volunteer work each item belongs to, newest first, grouped under the stages of the
 *   thread, with dated assignments inside an employment. It replaces the history table, the stage panel and the
 *   readiness examples, which each said the same things in different words.
 * - *By method*: the same items, grouped by the move each shows (Test, Show, Enable). Items that share a move sit side
 *   by side; nothing draws a line from one context to another, because similarity is not proof of transfer.
 *
 * Organizations are not named. Each is described by what makes it recognizable in its own field, which keeps the
 * published case studies from being attributed to a named employer. Dates outside recorded assignments are not
 * inferred. Facts come from the owner's résumés and answers (approved November 2026, "I approve"), the evidence
 * directive of 9 December and the owner's answers of 10 December, recorded in docs/codex/DEC-10-G3-REVISION.md.
 * Titles and figures the owner has not confirmed stay out.
 */

/** A link to proof already on the site, from the item's own period. */
export type Proof = { label: string; href: string }

/** The three moves of the practice, each in the owner's own clause (10 December 2026). */
export type Move = 'Test' | 'Show' | 'Enable'
export const moves: readonly { move: Move; clause: string }[] = [
  { move: 'Test', clause: 'Testing assumptions' },
  { move: 'Show', clause: 'Communicating potential futures' },
  { move: 'Enable', clause: 'Empowering teams to lead their own investigations' },
]

/**
 * Diagnosis and foresight (directive v2.1 §1.1). Upstream: an outcome traced back to its conditions. Downstream: an
 * existing capability traced forward to a possibility, with how far it got, in the record's own words. Marked only
 * where an item's words support it; most items carry no mark.
 */
export type Direction = { way: 'upstream' } | { way: 'downstream'; status: 'realized' | 'adopted' | 'used' | 'piloted' | 'delivered' | 'proposed' }
export const directionLabel = (direction: Direction) => direction.way === 'upstream' ? 'Upstream' : `Downstream · ${direction.status}`

export type ContextId = 'auto-insurer' | 'university-guest' | 'consumer-technology' | 'vote-huntsville' | 'device-repair' | 'web-design-firm' | 'summer-camp' | 'web-hosting'

/** An employment, or volunteer or guest work alongside one: a band in *By time*. */
export type Context = {
  id: ContextId
  years: string
  /** A short name, used where an item appears away from its band. */
  short: string
  role: string
  setting: string
  note?: string
  /** Volunteer or guest work, shown as a parallel lane beside the employment of its time. */
  alongside?: true
  /** Dated assignments within the employment; they were not separate jobs. */
  assignments?: readonly { id: string; years: string; text: string; proof?: Proof }[]
}

export const careerContexts: readonly Context[] = [
  { id: 'auto-insurer', years: 'Sep 2022–present', short: 'Auto insurer', role: 'Claims operations and administrative support', setting: 'One of the largest U.S. auto insurers, known for usage-based pricing', note: 'This role is described by function. The research and innovation work listed with it ran alongside the role as separate assignments.' },
  { id: 'university-guest', years: '2023', short: 'University guest', role: 'Guest speaker and mentor', setting: 'Carnegie Mellon University, Human-Computer Interaction Institute', alongside: true },
  { id: 'consumer-technology', years: 'Jul 2019–Jul 2022', short: 'Consumer technology', role: 'Product Zone Specialist', setting: 'A global consumer-technology company known for its devices and its support experience', note: 'One continuous employment: retail was the home role, with the assignments listed with it. Dates after the last assignment are not recorded here.', assignments: [
    { id: 'creative', years: 'Nov 2019–Jan 2020', text: 'Selected for Creative, a career experience in retail teaching' },
    { id: 'service-chat', years: 'Aug 2020–Jun 2021', text: 'Service Chat Specialist, remote customer support; selected for advanced order support in October 2020' },
    { id: 'publishing', years: 'Jun–Dec 2021', text: 'Publishing Specialist, sales enablement: a six-month contract loan-in' },
  ] },
  { id: 'vote-huntsville', years: '2020', short: 'Volunteer civic information', role: 'Co-founder; Creative Director & Technical Lead (May–December)', setting: 'Vote Huntsville, a volunteer civic-information nonprofit', note: 'Active leadership in 2020; later consultation on request is separate.', alongside: true },
  { id: 'device-repair', years: '2018–2019', short: 'Device repair', role: 'Certified Technical Expert', setting: 'An authorized device-repair provider' },
  { id: 'web-design-firm', years: 'Jul 2017–Jan 2018', short: 'Web design firm', role: 'Graphic design and web development', setting: 'A web design firm', note: 'A functional description; the official title is not confirmed.' },
  { id: 'summer-camp', years: '2015–2016', short: 'Summer camp', role: 'Arts & Crafts Director, Creative Director, Unit Leader, Ropes Facilitator', setting: 'A summer camp', note: 'Titles held at different points.' },
  { id: 'web-hosting', years: '2012–2013', short: 'Web hosting', role: 'Small Business Consultant', setting: 'A web-hosting company serving small businesses' },
]

/** A talk or session: its title and where it was given. */
export type Talk = { title: string; where: string }

/**
 * One item of the career. Its words are the same in both views. `move` places it in *By method*; an item without
 * one is left out there, and `omitted` says why. `year` is the item's own date where the record gives one;
 * otherwise its assignment's or employment's dates apply. `areas` is an editorial classification reviewed with the
 * owner: a subset of the areas its case shows (`caseAreas`), shown as labels.
 */
export type CareerRecord = {
  id: string
  context: ContextId
  assignment?: string
  year?: string
  talk?: Talk
  text: string
  move?: Move
  omitted?: string
  direction?: Direction
  proof?: Proof
  areas?: readonly PracticeAreaId[]
}

const proof = {
  claims: { label: 'Insurance operations · process & service design', href: '/investigations/claims-operations/' },
  automation: { label: 'Insurance operations · operational automation', href: '/investigations/operational-friction/' },
  binder: { label: 'Insurance operations · knowledge architecture', href: '/investigations/knowledge-binder/' },
  trust: { label: 'Customer research · survey & measurement design', href: '/investigations/brand-research/' },
  usability: { label: 'Product research · usability research', href: '/investigations/telematics/' },
  synthesis: { label: 'Enterprise innovation · opportunity synthesis', href: '/investigations/enterprise-ai/' },
  experiment: { label: 'AI-assisted development · accessibility evaluation', href: '/investigations/accessibility-ai/' },
  publishing: { label: 'Consumer technology · content governance & learning design', href: '/investigations/knowledge-publishing/' },
  civic: { label: 'Civic engagement · service & content design', href: '/investigations/civic-service/' },
} as const satisfies Record<string, Proof>

/**
 * The record, newest employment first, in each band's reading order.
 *
 * The 2024 session: its deck (17 June 2024, private) establishes the title, date, two presenters and content; that
 * Sami originated it, secured support and presented the idea to senior colleagues is the owner's account
 * (10 December 2026). The co-presenter is not named without their consent, and the audience counts, which conflict,
 * stay out. Years for the proposal synthesis (2025) and the AI experiment (2026): the owner, 10 December.
 */
export const careerRecords: readonly CareerRecord[] = [
  { id: 'claims-verification', context: 'auto-insurer', text: 'Initiated a study of administrative workload in claims. Traced total-loss documentation problems across three departments and recommended earlier verification. Leadership moved the check before payment', move: 'Test', direction: { way: 'upstream' }, proof: proof.claims, areas: ['process-evaluation'] },
  { id: 'claims-guide', context: 'auto-insurer', text: 'Facilitated the administrator sessions behind a collective claims guide. Organized and delivered a cross-department roadshow. Four offices used the guide for more than two years', move: 'Enable', proof: proof.claims, areas: ['knowledge-systems'] },
  { id: 'operational-automation', context: 'auto-insurer', text: 'Automated repetitive entry with tools we already had; four peers adopted the purchasing workflow, and they, a supervisor and a manager adopted the text shortcuts', move: 'Enable', direction: { way: 'downstream', status: 'adopted' }, proof: proof.automation, areas: ['technology-assessment'] },
  { id: 'administrators-binder', context: 'auto-insurer', text: 'Contributed the AutoText resource and integrated research into the shared training binder every new administrator receives', move: 'Enable', proof: proof.binder, areas: ['knowledge-systems'] },
  { id: 'trust-survey', context: 'auto-insurer', text: 'Proposed a survey and co-designed its measures, keeping agreement and trust influence apart; the research partner’s fieldwork reached more than 800 responses in nine days', move: 'Test', proof: proof.trust, areas: ['measurement'] },
  { id: 'usability-recovery', context: 'auto-insurer', text: 'Recovered usability findings when the session audio was unreliable', move: 'Test', proof: proof.usability, areas: ['measurement'] },
  // Public while still pending (owner, 10 December 2026). Its projected figures, the issuing agency of the form it
  // would use (which would locate the office) and the return-envelope alternative (whose record names a carrier) stay out.
  { id: 'paper-form-alternatives', context: 'auto-insurer', text: 'Investigated alternatives to carbon-copy forms, comparing document requirements, form fields and supplier options, and shared a business case with leadership; it remains a proposal, under feasibility review', move: 'Show', direction: { way: 'downstream', status: 'proposed' } },
  { id: 'ai-development-experiment', context: 'auto-insurer', year: '2026', text: 'Originated an AI-assisted development experiment, and evaluated what automated checks miss', move: 'Show', direction: { way: 'downstream', status: 'piloted' }, proof: proof.experiment, areas: ['technology-assessment'] },
  { id: 'ai-proposal-synthesis', context: 'auto-insurer', year: '2025', text: 'Led the synthesis of 38 AI proposals into 8 shared challenge areas, and coached in the sprint', move: 'Show', direction: { way: 'downstream', status: 'used' }, proof: proof.synthesis, areas: ['organizational-capacity'] },
  { id: 'designing-for-what-isnt-said', context: 'auto-insurer', year: '2025', talk: { title: 'Designing for What Isn’t Said', where: 'inclusive design talk' }, text: 'A participatory session with three exercises and a framework connecting perception, unarticulated needs and design action', move: 'Show' },
  { id: 'is-it-real-or-ai', context: 'auto-insurer', year: '2024', talk: { title: 'Is It Real or AI? How to Spot AI', where: 'AI Summer Camp presentation' }, text: 'Originated the session, secured support for it and presented the idea to senior colleagues, then co-presented it with a colleague: the image and video generators of the time, five checks for spotting a generated image (count the fingers, read the letters, count how many things, ask how, ask why), practice on real and generated pairs, what generated images mean for authenticity and trust, and what responsible use asks of an organization', move: 'Enable', direction: { way: 'downstream', status: 'delivered' } },
  { id: 'navigating-the-digital-realm', context: 'auto-insurer', year: '2023', talk: { title: 'Navigating the Digital Realm', where: 'company-wide conference talk' }, text: 'Inclusive design, accessibility and innovation, and what emerging communication technology means for them', move: 'Show' },
  { id: 'inclusive-ui-language', context: 'auto-insurer', talk: { title: 'Inclusive UI language', where: 'World Usability Day' }, text: 'Co-built and co-facilitated the day’s section on inclusive interface language', move: 'Show' },
  { id: 'guest-mentoring', context: 'university-guest', text: 'Mentored student teams prototyping personalization in grocery and retail, balancing privacy and equity', move: 'Enable' },
  { id: 'community-programming', context: 'consumer-technology', text: 'Curated a Black History Month schedule of daily team presentations, and suggested the sign-language meeting room that became a regular gathering', move: 'Enable' },
  { id: 'storm-workflow', context: 'consumer-technology', assignment: 'service-chat', text: 'Traced recurring delivery questions in support chats to one storm-hit shipping hub, and built a shared response with a conditional escalation path; by my account, team leadership distributed it across countries', move: 'Test', direction: { way: 'upstream' } },
  { id: 'representation-audit', context: 'consumer-technology', assignment: 'publishing', text: 'Designed the attributes for a worldwide audit of who learning content represented', move: 'Test', proof: proof.publishing, areas: ['measurement'] },
  { id: 'tag-audit', context: 'consumer-technology', assignment: 'publishing', text: 'Audited the tags a team’s reporting depended on and condensed them into a structure the team kept and maintained', move: 'Enable', proof: proof.publishing, areas: ['knowledge-systems'] },
  { id: 'learning-collections', context: 'consumer-technology', assignment: 'publishing', text: 'Led a quarter’s learning collections for four partner audiences', move: 'Enable' },
  { id: 'vote-huntsville', context: 'vote-huntsville', text: 'Co-founded Vote Huntsville, a volunteer civic-information effort', move: 'Enable', proof: proof.civic, areas: ['organizational-capacity'] },
  { id: 'repair-technical-lead', context: 'device-repair', text: 'Handled the bulk of repairs during a battery-replacement program, as a front-line technical lead', omitted: 'the repair work shows none of the three moves' },
  { id: 'client-discovery-plan', context: 'web-design-firm', text: 'Assessed prospective clients’ websites, technology and online presence with a newly hired sales manager, and co-developed a handout for sales conversations', move: 'Test' },
  // Accessibility as part of the build, not a review at the end (owner, 10 December 2026): kept here, in the work
  // that shows it, in place of a standalone line whose only proof was later work.
  { id: 'design-department-standards', context: 'web-design-firm', text: 'Introduced wireframes and mockups across a design department, built a reusable plan of its sales, project-management and design handoffs, and set its standards for accessibility, SEO, customer communication and file organization, making accessibility part of the build, not a review at the end', move: 'Enable' },
  { id: 'workstation-feasibility', context: 'web-design-firm', text: 'Identified hardware and asset-organization constraints in design prototypes, and secured memory upgrades for the design workstations', move: 'Test' },
  { id: 'camp-arts-program', context: 'summer-camp', text: 'Designed a summer-long arts program for ages 4 to 17, and restored an unused kiln to teach ceramics', move: 'Enable', direction: { way: 'downstream', status: 'realized' } },
  { id: 'hosting-consulting', context: 'web-hosting', text: 'Consulted small-business owners on hosting, websites and being found in search', move: 'Enable' },
]

export const contextOf = (record: CareerRecord) => careerContexts.find(context => context.id === record.context)!
export const assignmentOf = (record: CareerRecord) => contextOf(record).assignments?.find(assignment => assignment.id === record.assignment)
/** The item's own date, else its assignment's, else its employment's. */
export const periodOf = (record: CareerRecord) => record.year ?? assignmentOf(record)?.years ?? contextOf(record).years
export const areaLabels = (record: CareerRecord) => (record.areas ?? []).map(id => practiceAreas.find(area => area.id === id)!.label)

/** *By method*: the items with a move, newest first by the year their period starts; the record's order breaks ties. */
export function recordsByMove(): readonly { move: Move; clause: string; items: readonly CareerRecord[] }[] {
  const start = (record: CareerRecord) => parseInt(periodOf(record).match(/\d{4}/)![0])
  return moves.map(({ move, clause }) => ({ move, clause, items: careerRecords.map((record, order) => ({ record, order })).filter(({ record }) => record.move === move).sort((a, b) => start(b.record) - start(a.record) || a.order - b.order).map(({ record }) => record) }))
}
export const omittedRecords = () => careerRecords.filter(record => !record.move)

/** A fragment that opens About's *By method* view at one item, or at one move. About reads it; Practice links to it. */
export type MethodTarget = { record: string } | { move: Move }
export const methodAnchor = (target: MethodTarget) => 'record' in target ? `career-method-${target.record}` : `career-move-${target.move.toLowerCase()}`
export const isMethodAnchor = (hash: string) => /^#career-(method|move)-[a-z-]+$/.test(hash)

/**
 * Practice's “Also in the career” (G3 revision, Proposal 4): two items per move, each a reviewed link into About's
 * *By method* view, and the only links from Practice into the career (§7.2: show only reviewed links). Test and
 * Enable each draw on two employments; Show has nothing outside the current one, and its line says so.
 */
export const alsoInTheCareer: readonly { move: Move; note?: string; items: readonly (MethodTarget & { label: string })[] }[] = [
  { move: 'Test', items: [{ label: 'the storm workflow', record: 'storm-workflow' }, { label: 'claims verification', record: 'claims-verification' }] },
  { move: 'Show', note: 'both from the current employment', items: [{ label: 'the synthesis of 38 AI proposals', record: 'ai-proposal-synthesis' }, { label: 'three talks', move: 'Show' }] },
  { move: 'Enable', items: [{ label: 'the administrators’ binder', record: 'administrators-binder' }, { label: 'Vote Huntsville', record: 'vote-huntsville' }] },
]

/** The stages of the thread: each groups the employments of its period, under the turn it taught. */
export type Era = {
  id: string
  years: string
  title: string
  subtitle: string
  /** The field, in two or three words, for the homepage's career line. */
  sector: string
  /** The turn: what I learned that changed what I did next. */
  turn: string
  contexts: readonly ContextId[]
}

export const careerEras: readonly Era[] = [
  { id: 'foundations', years: '2012–2019', title: 'Foundations', subtitle: 'Design, code and access', sector: 'design, web and technical roles', turn: 'I learned that working and usable are separate tests.', contexts: ['device-repair', 'web-design-firm', 'summer-camp', 'web-hosting'] },
  { id: 'information-systems', years: '2019–2022', title: 'Information systems', subtitle: 'Knowledge that has to travel', sector: 'consumer technology', turn: 'I learned that support friction often starts in how knowledge is structured.', contexts: ['consumer-technology', 'vote-huntsville'] },
  { id: 'enterprise-investigation', years: '2022–2026', title: 'Enterprise investigation', subtitle: 'Explanations that cost money', sector: 'auto insurance', turn: 'I learned that the costliest problems were the ones explained wrong.', contexts: ['auto-insurer', 'university-guest'] },
]

/** The degree, beside the first stage; it is not an employment. */
export const degreeNote = 'A design degree, completed 2016, alongside the early roles'

/** Volunteer work that is itself a published case study, for the homepage's career line. */
export const alongside = { years: '2020', text: 'Co-founded Vote Huntsville, a volunteer civic-information effort' } as const

/**
 * The owner's reading of the AI work, in their words (10 December 2026): a chronology of dated items, not a claim
 * that one led to the next (§7.2).
 */
export const aiReading = [
  { year: '2023', word: 'anticipate' },
  { year: '2024', word: 'educate' },
  { year: '2025', word: 'organize' },
  { year: '2026', word: 'investigate' },
] as const

/** The next step is the signal, and the call to action. It absorbs About's earlier "What I'm ready to lead". */
export const careerNext = {
  title: 'Next',
  subtitle: 'Systems strategy, before the fix',
  turn: 'I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making, where understanding the problem can change the direction of the solution.',
  text: 'Investigating the assumptions and mechanisms shaping institutional outcomes, developing alternatives, and helping decision-makers change how systems work.',
  ready: 'Ready to lead complex discovery initiatives, cross-functional research programs and strategic problem framing; each is already part of the work above.',
  ask: 'Bring me the problem your organization keeps paying to fix, or the discovery work you need someone to lead.',
} as const

/** Education, from the owner's résumés; listed as the owner's directive gives it. */
export const education = { degree: 'BA, Interdisciplinary Design', school: 'Iowa State University', completed: '2016', minors: 'Minors in Digital Media and Philosophy' } as const

/**
 * Recognition, shown in its employment's band.
 * From the owner's résumé of 23 November 2026; the employer stays unnamed. The company's size is not published (G3 revision,
 * 10 December 2026, approved by the owner's merge): beside the employer's description it would nearly identify it.
 */
export const recognition = [
  { year: '2026', context: 'auto-insurer', text: 'Selected for a cohort of 12 in an enterprise strategic foresight program.' },
] as const
