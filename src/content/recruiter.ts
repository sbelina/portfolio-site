/** Owner’s C3 positioning, 17 December. Individual project roles remain in their records. */
export const professionalIdentity = 'Applied Research & Systems Strategy'
/** Owner's employment introduction. The spiral keeps its separate statement of purpose. */
export const professionalIntroduction = 'I investigate whether the information organizations use to make decisions accurately represents the conditions people experience, and develop ways to close the gaps.'
export const aboutIdentity = 'Human Systems Strategist & Applied Polymath'
/**
 * The four professional functions (directive PC-2026-12-08 §6): communication signals, not a filter, navigation or a
 * component of their own. They carry the case descriptors, the Work page's kicker and the structured data.
 */
export const professionalFunctions = ['Applied research', 'Process & service design', 'Technology assessment', 'Change enablement'] as const
/** The line under the identity. */
export const tagline = 'Increasing understanding, effectiveness, and adaptability in complex systems.'

/**
 * Homepage headline: lead with the
 * institutional value. It supersedes "I diagnose gaps in understanding and design the conditions that
 * empower leaders to make informed decisions." The accent word carries the turn.
 */
/** Two emphases, two meanings: the cost to avoid in bold ink, the turn in orange. */
/** Owner pattern, 30 November: the action in bold, the cost in orange (the turn), the problem in italics. */
export const homeHeadline = { lead: 'I help organizations catch problems ', turn: 'early', end: ' and fix the real cause.' } as const
/** Owner, 8 December (D1): the proof sits right under the claim, each investigation named and linked. */
export const homeProof = { lead: 'Shown in four investigations: ', items: [
  { label: 'claims operations', slug: 'claims-operations' }, { label: 'brand trust', slug: 'brand-research' },
  { label: 'civic participation', slug: 'civic-service' }, { label: 'AI accessibility', slug: 'accessibility-ai' },
] } as const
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
  { title: 'A change people can carry', text: 'through guides, training and decisions your team owns after I leave.' },
] as const
export const homeHeadlineText = `${homeHeadline.lead}${homeHeadline.turn}${homeHeadline.end}`

/** Public contact actions repeated on the homepage. */
export const recruiterContact = {
  email: 'hello@sbelina.com',
  linkedin: 'https://www.linkedin.com/in/transplantsam',
  /** Generated only from the public résumé. The build verifies the checked-in PDF. */
  resumeHref: '/resume/Sami-Belina-Resume.pdf',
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
/** The owner's Turnstile widget "Contact form" for producingcuriosity.com (added 4 December 2026). */
export const contactDelivery = { turnstileSiteKey: '0x4AAAAAAGe7B7i5ZPwkU7sL' as string | null }
