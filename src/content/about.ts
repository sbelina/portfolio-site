/**
 * About-page positioning and the storm-workflow example.
 * The owner wrote the supporting points to themself ("You don’t simply research…"); the site states them
 * in the first person. The storm workflow is reconstructed from the owner's account: the original was not
 * saved, and the time saved is the owner's retrospective estimate, not a measurement (evidence directive,
 * 9 December: distribution stays attributed to the owner's account; the estimate never headlines).
 */
/** The locked foundational principle (directive PC-2026-12-08 §2.1, D2): primary; it opens Practice's philosophical section. */
export const foundationalPrinciple = 'Before questioning people’s decisions, investigate the conditions under which they’re made.'

/** About's lead, verbatim (owner, 10 December 2026; G3 revision). The earlier lead moved to Practice. */
export const aboutLead = 'I know people, and I know tech. My expertise is making it easier for each to improve the work of the other.'

/**
 * The owner's own statements for About, word for word (8 December 2026: D2, and "1- yes" for the specialization
 * sentence). The purpose is an intention: collective agency is never presented as a demonstrated outcome.
 */
export const ownerStatements = {
  specialization: 'I specialize in recognizing early signals of systemic dysfunction, investigating their underlying causes, and designing interventions that prevent friction, overwhelm, and chaos.',
  practice: 'My practice brings together applied research, human behavior, information science, process design, technology strategy, and organizational change.',
  guidingPrinciple: 'I investigate what else is possible through understanding what already exists.',
  purpose: 'My professional purpose is to increase the effectiveness and adaptability of systems while strengthening the agency of the people within them.',
} as const

/** The philosophy and the three statements describe the practice, so they are on Practice (G3 revision, 10 December 2026). */
export const researchPhilosophy = 'My work begins where existing explanations become insufficient. I investigate what prevailing assumptions, measurements, and systems may obscure, translating evidence into opportunities for more effective decisions, organizational change, and human flourishing.'

export const positioningPoints = [
  { term: 'What I investigate', detail: 'The relationships between organizational assumptions, information, human behavior, and operating conditions.' },
  { term: 'What I change', detail: 'How institutions interpret evidence, define problems, make decisions, and design their systems.' },
  { term: 'What institutions gain', detail: 'More accurate understanding, greater operational effectiveness, reduced organizational and human costs, and stronger capacity to adapt.' },
] as const

/** The differentiator stays on About, as the first line of the career: the career is its evidence. */
export const differentiator = { lead: 'I research people within systems, and', turn: 'I investigate and redesign the systems through which institutions understand people, interpret evidence, and act.' } as const

export const stormWorkflow = {
  context: 'Before any of the case studies, I answered online-order chats for a consumer-technology company. One winter, the same question kept arriving: where is my package? The deliveries had one thing in common: a shipping hub hit by winter storms. I noticed the pattern, flagged it, and built a shared way to answer it.',
  steps: [
    { title: 'Recognize the reason for the chat', text: 'Identify that the customer is asking about a storm-affected delivery.' },
    { title: 'Research the order', text: 'Review it and connect it to the known shipping issue.' },
    { title: 'Set expectations', text: 'Explain the storm and the delay, and when to chat back in for advanced order support if it hasn’t arrived by the expected date.' },
    { title: 'Flag and note the shipment', text: 'Mark it as related to the issue and leave notes, so the next person sees the history.' },
  ],
  outcome: 'By my account, team leadership distributed the workflow across the United States, Canada and beyond. My retrospective estimate is that it cut the time of those chats by about a third; the calculation isn’t available.',
  label: 'FIG · Reconstructed from memory · the original wasn’t saved · the time saved is my retrospective estimate, not a measurement',
  why: 'It is the earliest version of a pattern in my later work: notice the condition that keeps coming back, then build the shared response once.',
} as const

/**
 * The fifth of About's earlier roles, "Independent intellectual practitioner" (owner's wording, 29 November 2026),
 * in the first person. The other four roles fold into the practice areas' descriptions (src/content/capabilities.ts).
 */
export const continuingQuestions = 'I develop continuing questions beyond the immediate demands of assigned projects.'
