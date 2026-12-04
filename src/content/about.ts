/**
 * About-page positioning and the storm-workflow example.
 * The owner wrote the supporting points to themself ("You don’t simply research…"); the site states them
 * in the first person. The storm workflow is reconstructed from the owner's account: the original was not
 * saved, and the time saved is the owner's estimate, not a measurement.
 */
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
  outcome: 'Team leadership distributed the workflow across the United States, Canada, and beyond. By my estimate it cut the time of those chats by about a third.',
  label: 'FIG · Reconstructed from memory · the original wasn’t saved · the time saved is my estimate, not a measurement',
  why: 'It is the earliest version of a pattern in my later work: notice the condition that keeps coming back, then build the shared response once.',
} as const

/** Five overlapping professional capabilities (owner's wording, 29 November 2026). Not a sequence, so not numbered. */
export const professionalCapabilities = [
  { role: 'Organizational diagnostician', text: 'Identifies the mechanisms underlying recurring institutional problems.' },
  { role: 'Research strategist', text: 'Determines what needs to be investigated and what evidence can establish.' },
  { role: 'Information systems designer', text: 'Redesigns how knowledge is structured, transmitted, and made actionable.' },
  { role: 'Strategic facilitator', text: 'Helps groups develop shared understanding and make informed decisions.' },
  { role: 'Independent intellectual practitioner', text: 'Develops continuing questions beyond the immediate demands of assigned projects.' },
] as const

/**
 * Where Sami can contribute (owner directive, 4 December 2026), replacing "What I’m ready to lead" of
 * 29 November. Four contribution areas, each substantiated only by published cases; shown on About and on
 * Work with me, so it is written once. None implies a formal title Sami has not held.
 */
export const contributionAreas = {
  title: 'Where I can contribute',
  intro: 'Four kinds of contribution, each already shown in the published work.',
  items: [
    { area: 'Research & business insights', text: 'Focused investigations, interpreted evidence, strategic implications, and recommendations.', shown: ['brand-research', 'telematics', 'accessibility-ai'] },
    { area: 'Opportunity assessment & strategy', text: 'Problem framing, emerging opportunities, comparative evaluation, and prioritization.', shown: ['enterprise-ai', 'claims-operations'] },
    { area: 'Technology innovation & enablement', text: 'Technology evaluation, experimentation, development, automation, and adoption.', shown: ['accessibility-ai', 'operational-friction'], also: { label: 'Building technology that expands human inquiry', href: '/building-producing-curiosity/' } },
    { area: 'Organizational performance & capability', text: 'Workflow improvement, knowledge systems, learning, implementation, and sustained development.', shown: ['claims-operations', 'knowledge-binder', 'knowledge-publishing'] },
  ],
} as const
