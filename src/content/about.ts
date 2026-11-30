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
 * What Sami is ready to contribute (owner positioning, 30 November 2026), replacing "What I’m ready to lead":
 * responsibilities an employer can assign now. Each area links only to published cases that show it; none
 * implies a formal title Sami has not held.
 */
export const readiness = {
  title: 'What I’m ready to contribute',
  intro: 'Work an organization can assign me now. Each area is already shown in the published case studies.',
  items: [
    { area: 'Operational improvement', text: 'Investigating recurring process failures, identifying underlying causes and developing practical improvements across organizational functions.', shown: ['claims-operations', 'operational-friction'] },
    { area: 'Change implementation', text: 'Helping teams establish shared procedures, communicate changes, develop supporting resources and sustain adoption.', shown: ['claims-operations', 'knowledge-binder'] },
    { area: 'Knowledge management', text: 'Designing information and learning systems that make institutional knowledge accessible, actionable and easier to maintain.', shown: ['knowledge-binder', 'knowledge-publishing'] },
    { area: 'Research-informed decision-making', text: 'Developing research, evaluation and measurement approaches that help organizations understand problems, assess alternatives and make informed decisions.', shown: ['brand-research', 'telematics', 'accessibility-ai'] },
    { area: 'Cross-functional innovation', text: 'Helping teams synthesize complex information, define shared challenges and translate emerging technologies into useful organizational applications.', shown: ['enterprise-ai'] },
  ],
} as const
