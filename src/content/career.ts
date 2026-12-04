/**
 * The career thread: in place of a résumé on About and Contact, with a
 * link to request the full résumé. Each era is a turn: what I learned that changed what I did next.
 *
 * Organizations are not named. Each is described by what makes it recognizable in its own field, which
 * keeps the published case studies from being attributed to a named employer.
 *
 * Owner facts used: degree 2011–2016; early roles at a web-hosting company and others in 2012–2013, during
 * the degree; 2019–2022 consumer technology (from the owner's own summary: knowledge structures, publishing, customer-support friction, governance, resource usefulness); 2022–2026 enterprise insurance;
 * the "Next" line. Earlier roles and specifics added from the owner's résumés and answers, approved
 * November 2026 ("I approve"). Titles and figures the owner has not confirmed stay out.
 */
export type Proof = { label: string; href: string }
export type Era = {
  id: string
  years: string
  /** The era's exact label, and its plain subtitle. */
  title: string
  subtitle: string
  /** The organization, described rather than named. */
  setting: string
  /** The turn: what I learned that changed what I did next. */
  turn: string
  /** What I owned, in active verbs. Each part links to proof already on the site, where proof exists. */
  parts: { text: string; proof?: Proof }[]
  /** True while the owner is still writing this era's context. */
  pending?: boolean
}

export const careerEras: readonly Era[] = [
  {
    id: 'foundations',
    years: '2011–2019',
    title: 'Foundations',
    subtitle: 'Design, code and access',
    setting: 'A design degree (2011–2016), with roles at a web-hosting company serving small businesses (2012–2013), a summer camp (2015–2016), a web design firm (2017–2018) and an authorized device-repair provider (2018–2019)',
    turn: 'I learned that working and usable are separate tests.',
    parts: [
      { text: 'Consulted small-business owners on hosting, websites and being found in search' },
      { text: 'Designed a summer-long arts program for ages 4 to 17, and restored a kiln to teach ceramics' },
      { text: 'Introduced wireframes and mockups across a design department, and restructured how its work was filed' },
      { text: 'Handled the bulk of repairs during a battery-replacement program, as a front-line technical lead' },
      { text: 'Made accessibility part of the build, not a review at the end', proof: { label: 'AI-assisted development · accessibility evaluation', href: '/investigations/accessibility-ai/' } },
    ],
  },
  {
    id: 'information-systems',
    years: '2019–2022',
    title: 'Information systems',
    subtitle: 'Knowledge that has to travel',
    setting: 'A global consumer-technology company known for its devices and its support experience',
    turn: 'I learned that support friction often starts in how knowledge is structured.',
    parts: [
      { text: 'Spotted a recurring storm-delivery problem in support chats and built the workflow leadership shared across countries; by my estimate it cut the time spent on those chats by about a third' },
      { text: 'Reviewed the tags a team’s reporting depended on and designed a condensed, rule-based system for them', proof: { label: 'Consumer technology · content governance & learning design', href: '/investigations/knowledge-publishing/' } },
      { text: 'Designed the attributes for a worldwide audit of who learning content represented', proof: { label: 'Consumer technology · content governance & learning design', href: '/investigations/knowledge-publishing/' } },
      { text: 'Led a quarter’s learning collections for four partner audiences, on a six-month assignment' },
      { text: 'Curated a Black History Month schedule of daily team presentations, and suggested the sign-language meeting room that became a regular gathering' },
    ],
  },
  {
    id: 'enterprise-investigation',
    years: '2022–2026',
    title: 'Enterprise investigation',
    subtitle: 'Explanations that cost money',
    setting: 'One of the largest U.S. auto insurers, known for usage-based pricing',
    turn: 'I learned that the costliest problems were the ones explained wrong.',
    parts: [
      { text: 'Diagnosed operational failures without an assignment, and moved where verification happens', proof: { label: 'Insurance operations · process & service design', href: '/investigations/claims-operations/' } },
      { text: 'Automated repetitive entry with tools we already had; peers, a supervisor and a manager adopted it', proof: { label: 'Insurance operations · operational automation', href: '/investigations/operational-friction/' } },
      { text: 'Designed the training binder every new administrator receives', proof: { label: 'Insurance operations · knowledge architecture', href: '/investigations/knowledge-binder/' } },
      { text: 'Designed survey measures that kept agreement and trust influence apart', proof: { label: 'Customer research · survey & measurement design', href: '/investigations/brand-research/' } },
      { text: 'Recovered usability findings when the session audio failed', proof: { label: 'Product research · usability research', href: '/investigations/telematics/' } },
      { text: 'Led the synthesis of 38 AI proposals into 8 shared challenge areas, and coached in the sprint', proof: { label: 'Enterprise innovation · opportunity synthesis', href: '/investigations/enterprise-ai/' } },
      { text: 'Originated an AI-assisted development experiment, and evaluated what automated checks miss', proof: { label: 'AI-assisted development · accessibility evaluation', href: '/investigations/accessibility-ai/' } },
      { text: 'Selected as one of 12, from more than 66,000 employees, for an enterprise strategic foresight program' },
    ],
  },
] as const

/** Alongside the eras, without dates: volunteer work that is itself a published case study. */
export const alongside = { text: 'Co-founded Vote Huntsville, a volunteer civic-information effort', proof: { label: 'Civic engagement · service & content design', href: '/investigations/civic-service/' } } as const

/** The next step is the signal, and the call to action. */
export const careerNext = {
  title: 'Next',
  subtitle: 'Systems strategy, before the fix',
  turn: 'I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making, where understanding the problem can change the direction of the solution.',
  text: 'Investigating the assumptions and mechanisms shaping institutional outcomes, developing alternatives, and helping decision-makers change how systems work.',
  ask: 'Bring me the question your team is working on, or a role where research, strategy and technology meet.',
} as const

/**
 * Conventional career history: titles as the owner held them, from the
 * owner's résumés and answers. Employers stay described, not named, until the owner approves
 * naming them. The current role is described by its function
 * at the owner's preference; the official title appears on the résumé, which is available on request.
 */
export const careerHistory = [
  { years: 'Ongoing', role: 'Producing Curiosity (independent practice)', setting: 'This site, its experiments and writing', adds: 'Technology development with AI assistance, information design and experimental inquiry, as an Applied Research & Systems Strategist.' },
  { years: '2022–present', role: 'Claims operations and administrative support', setting: 'One of the largest U.S. auto insurers', note: 'Described by function; the official title is on the résumé.', adds: 'Investigation, research design and recommendations inside a large enterprise, alongside enterprise innovation and AI evaluation.' },
  { years: '2021', role: 'Publishing Specialist (six-month contract loan-in)', setting: 'Sales enablement, a global consumer-technology company', adds: 'Commercial enablement for different partner audiences, and governance of the information reports depend on.' },
  { years: '2020–2021', role: 'Service Chat Specialist', setting: 'Remote customer support, the same company', adds: 'Recurring patterns in service conversations, traced upstream and turned into a reusable response.' },
  { years: '2019–2021', role: 'Product Zone Specialist; selected for Creative', setting: 'Retail, the same company', adds: 'Customer-facing product guidance, where people decide what to buy and learn to use it.' },
  { years: '2020–', role: 'Co-founder; Creative Director & Technical Lead', setting: 'Vote Huntsville, a volunteer civic-information nonprofit', adds: 'Public information organized around what residents need to do, with a volunteer team.' },
  { years: '2018–2019', role: 'Certified Technical Expert', setting: 'An authorized device-repair provider', adds: 'Technical systems and service operations at volume, as a front-line technical lead.' },
  { years: '2017–2018', role: 'UX Designer', setting: 'A web design firm', adds: 'Design practice: wireframes and mockups introduced across a design department.' },
  { years: '2015–2016', role: 'Arts & Crafts Director, Creative Director, Unit Leader, Ropes Facilitator', setting: 'A summer camp (titles held at different points)', adds: 'Program design and facilitation for groups aged 4 to 17.' },
  { years: '2012–2013', role: 'Small Business Consultant', setting: 'A web-hosting and domain company', adds: 'Matching small-business needs to technology products and services.' },
] as const

/** Education, from the owner's résumés; listed as the owner's directive gives it. */
export const education = { degree: 'BA, Interdisciplinary Design', school: 'Iowa State University', minors: 'Minors in Digital Media and Philosophy' } as const

/**
 * Recognition.
 * From the owner's résumé of 23 November 2026; the employer stays unnamed.
 */
export const recognition = [
  { year: '2026', text: 'Selected as one of 12, from more than 66,000 employees, for an enterprise strategic foresight program.' },
] as const

/** Talks and guest teaching, from the owner's résumés and answers; the employer stays unnamed. Text is optional. */
export const speaking: readonly { title: string; where: string; text?: string }[] = [
  { title: 'Navigating the Digital Realm', where: 'Company-wide conference talk', text: 'Inclusive design, accessibility and innovation.' },
  { title: 'Designing for What Isn’t Said', where: 'Inclusive design talk' },
  { title: 'Inclusive UI language', where: 'World Usability Day', text: 'Co-built and co-facilitated the day’s section on inclusive interface language.' },
  { title: 'Identifying AI-generated images', where: 'AI Summer Camp presentation', text: 'How to recognize generated images, and what that means for working with AI.' },
  { title: 'Guest speaker and mentor', where: 'Carnegie Mellon University, Human-Computer Interaction Institute (2023)', text: 'Mentored student teams prototyping personalization in grocery and retail, balancing privacy and equity.' },
]
