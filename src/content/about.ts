/**
 * About-page positioning and the storm-workflow example.
 * The owner wrote the supporting points to themself ("You don’t simply research…"); the site states them
 * in the first person. The storm workflow is reconstructed from the owner's account: the original was not
 * saved, and the time saved is the owner's estimate, not a measurement.
 */
/** The locked foundational principle (directive PC-2026-12-08 §2.1, D2): primary; it opens Practice's philosophical section. */
export const foundationalPrinciple = 'Before questioning people’s decisions, investigate the conditions under which they’re made.'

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

export const researchPhilosophy = 'My work begins where existing explanations become insufficient. I investigate what prevailing assumptions, measurements, and systems may obscure, translating evidence into opportunities for more effective decisions, organizational change, and human flourishing.'

export const positioningPoints = [
  { term: 'What I investigate', detail: 'The relationships between organizational assumptions, information, human behavior, and operating conditions.' },
  { term: 'What I change', detail: 'How institutions interpret evidence, define problems, make decisions, and design their systems.' },
  { term: 'What institutions gain', detail: 'More accurate understanding, greater operational effectiveness, reduced organizational and human costs, and stronger capacity to adapt.' },
] as const

export const differentiator = { lead: 'I research people within systems, and', turn: 'I investigate and redesign the systems through which institutions understand people, interpret evidence, and act.' } as const

export const stormWorkflow = {
  title: 'An early example: the storm workflow',
  context: 'Before any of the case studies, I answered online-order chats for a consumer-technology company. One winter, the same question kept arriving: where is my package? The deliveries had one thing in common: a shipping hub hit by winter storms. I noticed the pattern, flagged it, and built a shared way to answer it.',
  steps: [
    { title: 'Recognize the reason for the chat', text: 'Identify that the customer is asking about a storm-affected delivery.' },
    { title: 'Research the order', text: 'Review it and connect it to the known shipping issue.' },
    { title: 'Set expectations', text: 'Explain the storm and the delay, and when to chat back in for advanced order support if it hasn’t arrived by the expected date.' },
    { title: 'Flag and note the shipment', text: 'Mark it as related to the issue and leave notes, so the next person sees the history.' },
  ],
  outcome: 'Team leadership distributed the workflow across the United States, Canada and beyond. By my estimate it cut the time of those chats by about a third.',
  label: 'FIG · Reconstructed from memory · the original wasn’t saved · the time saved is my estimate, not a measurement',
  why: 'It is the earliest version of a pattern in my later work: notice the condition that keeps coming back, then build the shared response once.',
} as const

/** Five overlapping professional capabilities (owner's wording, 29 November 2026). Not a sequence, so not numbered. */
export const professionalCapabilities = [
  { role: 'Organizational diagnostician', text: 'Identifies the mechanisms underlying recurring institutional problems.' },
  { role: 'Research strategist', text: 'Determines what needs to be investigated and what evidence can establish.' },
  { role: 'Information systems designer', text: 'Redesigns how knowledge is structured, transmitted and made actionable.' },
  { role: 'Strategic facilitator', text: 'Helps groups develop shared understanding and make informed decisions.' },
  { role: 'Independent intellectual practitioner', text: 'Develops continuing questions beyond the immediate demands of assigned projects.' },
] as const

/**
 * What Sami is ready to lead next (owner review, 29 November 2026). Each example is taken from the approved
 * case text; none implies a formal title Sami has not held.
 */
export const readiness = {
  intro: 'These are the responsibilities I am prepared to take on next. Each is already part of the published work.',
  items: [
    { area: 'Complex discovery initiatives', text: 'Framing an uncertain field of ideas or problems so an organization can choose among them.', shown: 'I led the synthesis of 38 AI proposals into eight shared challenge areas, walked it through with innovation leadership, and was a lead and coach for seven teams in the sprint.', slug: 'enterprise-ai' },
    { area: 'Cross-functional research programs', text: 'Designing research several functions can rely on, and carrying its findings beyond the team that asked.', shown: 'I co-built a perception-mapping framework with marketing and analytics leads and separated agreement from trust influence in a survey of more than 800 responses; 13 people across four functions discussed the readout.', slug: 'brand-research' },
    { area: 'Strategic problem framing', text: 'Recognizing when the question being asked is the wrong one, and building the evidence to change it.', shown: 'Without an assignment, I built the evidence record, brought it to management and led the change that aligned three departments on one definition of complete.', slug: 'claims-operations' },
  ],
} as const
