/** Presentation only. All links stay on the existing case routes. The next
 * reading is an editorial invitation, never a new graph relationship. */
type Artifact = { anchor: string; label: string; next: string; bridge: string; invite?: [string, string] }
export const artifacts: Partial<Record<string, Artifact>> = {
  'claims-operations': {
    anchor: 'blueprint', label: 'Service blueprint', next: 'accessibility-ai', bridge: 'When could a different kind of review happen?',
    invite: ['I traced exceptions across three departments and recommended checking earlier. Leadership changed the release rule.', 'See when the check moved'],
  },
  'accessibility-ai': {
    anchor: 'review-map', label: 'Technology evaluation', next: 'claims-operations', bridge: 'Where did moving a check change an actual rule?',
    invite: ['I co-facilitated the experiment. An agent restored code. A developer still questioned whether people could distinguish two states.', 'Inspect the review'],
  },
  'civic-service': {
    anchor: 'resident-journey', label: 'Resident journey map', next: 'knowledge-binder', bridge: 'How might someone new to a job find the next step?',
    invite: ['I co-founded Vote Huntsville. Together we organized guidance around residents’ questions and made it available across channels.', 'Follow a resident’s question'],
  },
  'brand-research': {
    anchor: 'ask-differently-title', label: 'Paired survey questions', next: 'telematics', bridge: 'What can a second measure tell us about an app?',
    invite: ['I co-designed questions that separated agreement from reported influence. The survey received 800+ responses in nine days.', 'Try the two questions'],
  },
  'enterprise-ai': {
    anchor: 'proposals-title', label: 'Proposal synthesis', next: 'accessibility-ai', bridge: 'How could a team test an AI proposal?',
    invite: ['I checked the groupings with the facilitator. Teams could choose among eight shared challenges.', 'Trace the grouping'],
  },
  telematics: { anchor: 'observed-task', label: 'Task and measurement comparison', next: 'brand-research', bridge: 'How can question wording change the evidence?' },
  'operational-friction': { anchor: 'field-review', label: 'Field-by-field workflow', next: 'claims-operations', bridge: 'When should human judgment enter the process?' },
  'knowledge-binder': { anchor: 'task-index', label: 'New-hire lookup', next: 'knowledge-publishing', bridge: 'What if the same material has two names?' },
  'knowledge-publishing': { anchor: 'report-query', label: 'Reporting tag comparison', next: 'knowledge-binder', bridge: 'How do you design for someone who needs one answer?' },
}
