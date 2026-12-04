/**
 * The canonical positioning system (owner directive, 4 December 2026). One source for the homepage, About,
 * metadata and the social image; no page repeats every part. It describes the work, not a formal employment
 * title; formal titles stay with each role in the career history.
 */
export const positioning = {
  /** The employment-facing identity. */
  title: 'Business & Technology Strategist',
  /** The author's broader intellectual practice: still accurate, now secondary. */
  practice: 'Applied Research & Systems Strategist',
  domains: ['Research & Insights', 'Innovation & Enablement'],
  /** The conceptual foundation, in the author's words. */
  central: 'I know people, and I know technology. My expertise is making it easier for each to improve the work of the other.',
  governing: 'Making it easier for people and technology to improve the work of each other.',
  commercial: 'Turning human understanding and technological capabilities into better business decisions, innovations, and ways of working.',
  extended: 'I investigate complex business questions, identify overlooked opportunities, interpret evidence, and develop practical responses that improve the relationship between human capabilities, technological capabilities, and organizational objectives.',
  methods: ['Research', 'strategic analysis', 'design', 'experimentation', 'facilitation', 'development', 'enablement'],
  value: 'Improved business decisions, operational performance, innovation, adoption, organizational learning, and adaptability.',
} as const
export const professionalIdentity = positioning.title
/** The professional domains, kept consistent across the homepage, title and metadata. */
export const practiceAreas = positioning.domains
/** The supporting statement under the homepage headline. */
export const tagline = 'Turning research, human understanding, and technological capabilities into better business decisions, innovations, and ways of working.'

/**
 * Homepage headline (owner directive, 4 December): the reciprocal proposition. It supersedes "I help
 * organizations avoid costly solutions to misunderstood problems." Emphasis follows the owner's pattern of
 * 30 November: the action in bold, the subject in italics, the turn in orange (here, the reciprocity).
 */
export const homeHeadline = [
  { text: 'I make it ' }, { text: 'easier', kind: 'bold' }, { text: ' for ' }, { text: 'people and technology', kind: 'italic' },
  { text: ' to improve ' }, { text: 'each other’s', kind: 'turn' }, { text: ' work.' },
] as const satisfies readonly { text: string; kind?: 'bold' | 'italic' | 'turn' }[]
/** What the work makes possible for an institution: positioning, not a measured saving. */
export const valueLine = 'My work helps institutions determine what needs to change, what existing resources can accomplish, and where further investment is justified.'
export const possibilities = [
  { title: 'Better explanations', question: 'What is really causing the problem?' },
  { title: 'Better choices', question: 'Which response is justified?' },
  { title: 'Better implementation', question: 'How can the change work in practice?' },
] as const
/** What an organization gets from working with me: an offer, not a measured result. */
export const ctaOffer = [
  { title: 'A tested explanation', text: 'of what is driving the outcome, and which responses the evidence supports.' },
  { title: 'A change people can carry', text: 'guides, training, and decisions your team owns after I leave.' },
] as const
export const homeHeadlineText = homeHeadline.map(part => part.text).join('')
/**
 * The About headline (owner, 4 December 2026): how the author describes the inquiry behind the work. Same
 * grammar as the homepage: the action in bold, the turn in orange, the subject in italics.
 */
export const aboutHeadline = [
  { text: 'I ' }, { text: 'investigate', kind: 'bold' }, { text: ' what else is ' }, { text: 'possible', kind: 'turn' },
  { text: ' through understanding ' }, { text: 'what already exists', kind: 'italic' }, { text: '.' },
] as const satisfies readonly { text: string; kind?: 'bold' | 'italic' | 'turn' }[]
/** The premise of the practice (owner, 4 December 2026). It opens Practice and names the Atlas in the technical case. */
export const instrumentLine = 'Understanding as an instrument of discovery'

/** Public contact actions repeated on the homepage. */
export const recruiterContact = {
  email: 'hello@sbelina.com',
  linkedin: 'https://www.linkedin.com/in/transplantsam',
  /**
   * Owner-supplied, public-safe résumé (e.g. '/media/sami-belina-resume.pdf').
   * null hides the action: never link a résumé that has not been reviewed for public release.
   */
  resumeHref: null as string | null,
  /** The owner's portrait for About (and Contact): a public-safe, rights-cleared file in public/media. null hides it. */
  portrait: null as null | { src: string; alt: string; width: number; height: number },
}

/**
 * Engagement pathways: three visible ways in, each opening Contact with the
 * matching reason selected. Possibilities to discuss, not fixed offerings, prices or promised outcomes.
 */
export const engagementPaths = [
  { reason: 'employment', title: 'A role on your team', text: 'Research, strategy, and technology work inside an existing team.' },
  { reason: 'organization', title: 'An independent engagement', text: 'A question to investigate, an opportunity to assess, or a capability to build.' },
  { reason: 'technology', title: 'Technology or research collaboration', text: 'Something to build or investigate together, or an invitation to teach or speak.' },
] as const

/** Reasons for contact: one list shared with the server (src/content/contact-reasons.ts). */
export { contactReasons } from './contact-reasons'

/**
 * What the site withholds, and how to get it (owner, 4 December): lead with the action, say what the reader
 * gets, and give the reason as a choice. Requests go through Contact, so they arrive with their context and
 * work without an email app. One source, so the wording never drifts between pages.
 */
export const withheld = {
  resume: { action: 'Request my résumé', href: '/contact/?reason=resume', gets: 'Employers, titles, and dates are on my résumé.', why: 'I keep employers unnamed here, so confidential material stays protected and the work is read on its own terms.' },
  deepDive: { action: 'Request access', href: '/contact/?reason=access', gets: 'The deep dive has the process, working artifacts, and sources.', why: 'It is password-protected because it draws on confidential material.' },
} as const

/**
 * Contact delivery. With a Turnstile site key (public, not a secret) the form
 * sends through /api/contact; without one it prepares an email in the visitor's app. Set the key only after
 * Email Routing and the Worker's TURNSTILE_SECRET are in place (docs/codex/CONTACT-FORM.md).
 */
/** The owner's Turnstile widget "Contact form" for producingcuriosity.com (added 4 December 2026). */
export const contactDelivery = { turnstileSiteKey: '0x4AAAAAAGe7B7i5ZPwkU7sL' as string | null }
