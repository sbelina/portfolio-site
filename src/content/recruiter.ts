/**
 * Capability-based identity
 * so visitors arriving from LinkedIn or the résumé see the same terms. It describes the
 * work, not a formal employment title; formal titles stay with each investigation's role.
 * Owner positioning, 30 November: what employers hire for first (organizational effectiveness), then how
 * (applied research). It supersedes "Applied Research & Systems Strategist".
 */
export const professionalIdentity = 'Organizational Effectiveness & Applied Research'
/** The three practice areas under the homepage headline, kept consistent across the homepage, title and metadata. */
export const practiceAreas = ['Process improvement', 'Knowledge systems', 'Research-informed change'] as const
/** The line under the identity. */
export const tagline = 'Increasing understanding, effectiveness, and adaptability in complex systems.'

/**
 * Homepage headline (owner positioning, 30 November, from the new résumé): diagnosis and sustainment in one
 * sentence. It supersedes "I help organizations avoid costly solutions to misunderstood problems." Emphasis
 * follows the owner's pattern of the same day: the action in bold, the problem in italics, the turn in orange.
 */
export const homeHeadline = { lead: 'I ', action: 'find', bridge: ' why ', problem: 'operations break down', middle: ' and make the fix ', turn: 'stick', end: '.' } as const
/** The homepage lead under the headline. */
export const homeLead = 'I investigate the conditions behind recurring organizational problems, translate evidence into practical solutions, and equip teams to implement and sustain improvements.'
/** The narrative the résumé, LinkedIn and this portfolio share (owner, 30 November). */
export const unifyingNarrative = 'I improve how organizations work by investigating underlying problems, developing practical solutions and enabling people to implement and sustain change.'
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
  { title: 'A change people can carry', text: 'guides, training and decisions your team owns after I leave.' },
] as const
export const homeHeadlineText = `${homeHeadline.lead}${homeHeadline.action}${homeHeadline.bridge}${homeHeadline.problem}${homeHeadline.middle}${homeHeadline.turn}${homeHeadline.end}`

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
  { reason: 'employment', title: 'Employment and research leadership', text: 'A role or initiative where investigating the problem comes before choosing the fix.' },
  { reason: 'organization', title: 'An organizational challenge', text: 'A problem that keeps coming back, competing explanations, or a measure you no longer trust.' },
  { reason: 'research', title: 'Research, teaching or collaboration', text: 'A question worth investigating together, or a conversation to teach or speak.' },
] as const

/** Reasons for contact, with the prompt each one asks (Contact form). */
export const contactReasons = [
  { value: 'employment', label: 'Employment or leadership opportunity', prompt: 'Tell me about the role or initiative.' },
  { value: 'organization', label: 'Organizational inquiry', prompt: 'What is your organization trying to understand or change?' },
  { value: 'research', label: 'Research collaboration', prompt: 'What question or area of inquiry brings you here?' },
  { value: 'teaching', label: 'Teaching or speaking', prompt: 'What would you like to explore together?' },
  { value: 'other', label: 'Something else', prompt: 'What would you like to talk about?' },
] as const

/**
 * Contact delivery. With a Turnstile site key (public, not a secret) the form
 * sends through /api/contact; without one it prepares an email in the visitor's app. Set the key only after
 * Email Routing and the Worker's TURNSTILE_SECRET are in place (docs/codex/CONTACT-FORM.md).
 */
export const contactDelivery = { turnstileSiteKey: null as string | null }
