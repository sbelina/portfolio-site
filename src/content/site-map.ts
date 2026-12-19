import { professionalIdentity } from './recruiter'
import { inquirySpacePath } from '../inquiry-space/paths'

/**
 * The site's public destinations in one record: each page's approved title and search description, the menu, and
 * which pages belong to which section. The menu, the search metadata, the foundation pages and the homepage's living
 * field all read it, so a destination is named and described once. (Moved here on 13 December 2026 from
 * FoundationPage.tsx and PublicNavigation.tsx, which re-export what they used to define.)
 */
export const foundationPages = {
  resume: { path: '/resume/', title: 'Sami Belina · Résumé', description: 'Applied research, business analysis and technology enablement. Experience, selected contributions, methods and education.', indexable: false },
  practice: { path: '/practice/', title: 'Research methods and practice', description: 'Test. Show. Enable. A flexible inquiry practice for examining explanations, evidence and useful action.', indexable: true },
  patterns: { path: '/patterns/', title: 'Related. Not equivalent.', description: 'Conceptual distinctions and questions for exploring how explanations change. Case-supported connections remain subject to evidence review.', indexable: true },
  writing: { path: '/writing/', title: 'Field Notes: essays and research writing', description: 'Field notes, essays and earlier writing by Sami Belina: questions still being worked out, and how she got here.', indexable: true },
  about: { path: '/about/', title: 'About Sami Belina', description: `Sami Belina, ${professionalIdentity}: the thread from interface design to enterprise investigation, the proof behind it, and what comes next.`, indexable: true },
  work: { path: '/work-with-me/', title: 'Work with me', description: 'Explore five ways to work with Sami Belina, from understanding a recurring problem to making critical knowledge usable. Compare engagement formats and timing.', indexable: true },
  conjunction: { path: '/writing/conjunction-conjecture/', title: 'Conjunction Conjecture', description: 'An essay by Sami Belina on how small words such as and, or, but, because and even though shape what a question invites people to say.', indexable: true },
  contact: { path: '/contact/', title: 'Contact', description: 'Contact Sami Belina about a role, an organizational problem, a research collaboration, or teaching and speaking.', indexable: true },
  observatory: { path: '/lab/', title: 'Experiments*', description: 'Experiments for exploring questions and connections: the Atlas of Inquiry, Inquiries, Edge Case and Reveal the hidden work. Their contents are invented.', indexable: false },
  system: { path: '/system/', title: 'Design-system specimen', description: 'Inspect the current paper and observatory surfaces, typography, semantic states and native disclosures.', indexable: false },
  // Construction studies for the living field (13 December 2026), for owner review: noindex, linked from no menu.
  studies: { path: '/system/field-studies/', title: 'Field studies', description: 'Construction studies for the homepage’s living field: three working specimens and what each keeps, changes and states. Proposals for review by Sami Belina.', indexable: false },
  // Their synthesis (13 December 2026), for owner review: noindex, linked only from the field studies.
  encounter: { path: '/system/compositions/encounter/', title: 'An inquiry in motion', description: 'Compare the same investigations across changes in viewpoint, order and emphasis.', indexable: false },
  spiral: { path: '/system/living-spiral/', title: 'Living spiral', description: 'A construction specimen for the homepage: one living environment rising from what exists, through how we understand it, into what else is possible. For review by Sami Belina.', indexable: false },
  // A comparative specimen built on the spiral (14 December 2026), for owner review: noindex, linked only from the spiral.
  // Comparative specimens of intentional revelation (Sami Belina, 15 December 2026), for owner review: noindex, linked from the spiral.
  revelation: { path: '/system/compositions/intentional-revelation/', title: 'Intentional revelation', description: 'Comparative specimens for review by Sami Belina: the same approved records revealed by the visitor’s depth, by reading and by interest.', indexable: false },
  questions: { path: '/system/question-field/', title: 'Question field', description: 'A construction specimen built on the living spiral: nine investigations placed by the questions they investigate, compared with their reading order. For review by Sami Belina.', indexable: false },
} as const

/** The Work collection's search description; the count comes from the approved release. */
export const workCollectionDescription = (count: number) => `${count} case studies by Sami Belina in research and design strategy, and in business process and transformation: the problem, my part, what changed, and the limits.`
export const atlasDescription = 'An experimental semantic atlas of six invented investigations, with inspectable relationships, calculations and a complete text account.'

/**
 * The menu, in order. Field Notes reads simply "Notes" in the menu (owner, 9 December: "writing isn't necessary").
 * Each destination keeps a stable id, independent of its label and address.
 */
export const menuDestinations = [
  { id: 'investigations', href: '/investigations/', label: 'Work' },
  { id: 'practice', href: '/practice/', label: 'Practice' },
  { id: 'writing', href: '/writing/', label: 'Notes' },
  { id: 'observatory', href: '/lab/', label: 'Experiments', experimental: true },
  { id: 'about', href: '/about/', label: 'About' },
  { id: 'collaborate', href: '/work-with-me/', label: 'Work with me' },
  { id: 'contact', href: '/contact/', label: 'Contact' },
] as const satisfies readonly { id: string; href: string; label: string; experimental?: boolean }[]

/** Pages that belong to the Experiments section (the Observatory, renamed in the menu 24 November); its menu link marks them aria-current="true". */
export const observatoryMembers = [foundationPages.spiral.path, '/lab/atlas/', '/lab/atlas/text/', inquirySpacePath, '/lab/edge-case/', '/experiments/reveal-hidden-work/'] as const
