/** Presentation only. All links stay on the existing case routes. The next
 * reading is an editorial invitation, never a new graph relationship. */
// A task is a prospective responsibility, separate from the historical case
// record. Its adjacent example lets the reader judge how far it transfers.
type Artifact = { question: string; anchor: string; label: string; task: string; next: string; bridge: string; invite?: [string, string] }
export const artifacts: Partial<Record<string, Artifact>> = {
  'claims-operations': {
    question: 'When can a missing detail still stop payment?',
    anchor: 'blueprint', label: 'Service blueprint', next: 'accessibility-ai', bridge: 'When could a different kind of review happen?',
    task: 'trace a recurring error across teams and find where an earlier check could catch it',
    invite: ['I traced total-loss documentation problems across three departments and recommended an earlier check. Leadership moved verification ahead of payment.', 'See when the check moved'],
  },
  'accessibility-ai': {
    question: 'What still needs a human review?',
    anchor: 'review-map', label: 'Technology evaluation', next: 'claims-operations', bridge: 'When could an earlier check catch a missing detail?',
    task: 'test what an AI tool can check and where a specialist still needs to weigh in',
    invite: ['I co-facilitated the experiment. An agent restored code. A developer still questioned whether people could distinguish two states.', 'Inspect the review'],
  },
  'civic-service': {
    question: 'Where can a resident register?',
    anchor: 'resident-journey', label: 'Resident journey map', next: 'knowledge-binder', bridge: 'How might someone new to a job find the next step?',
    task: 'organize guidance from different offices around the steps a person needs to take',
    invite: ['I co-founded Vote Huntsville. Together we organized guidance around residents’ questions and made it available across channels.', 'Follow a resident’s question'],
  },
  'brand-research': {
    question: 'Can I agree and still give it little weight?',
    anchor: 'ask-differently-title', label: 'Paired survey questions', next: 'telematics', bridge: 'What can a second measure tell us about an app?',
    task: 'redesign a survey when one score hides two different questions',
    invite: ['I proposed and co-designed questions that separated agreement from reported influence. Our partner fielded the survey. It received 800+ responses in nine days.', 'Try the two questions'],
  },
  'enterprise-ai': {
    question: 'Which requests share a purpose?',
    anchor: 'proposals-title', label: 'Proposal synthesis', next: 'accessibility-ai', bridge: 'How could a team test an AI proposal?',
    task: 'find the shared problems behind competing proposals so teams can choose what to test',
    invite: ['I led the synthesis of 38 proposals into eight shared challenges, checked the groupings with the facilitator and coached a combined team.', 'Trace the grouping'],
  },
  telematics: {
    question: 'What can a gesture tell us when the audio fails?',
    anchor: 'observed-task', label: 'Task and measurement comparison', next: 'brand-research', bridge: 'How can question wording change the evidence?',
    task: 'recover findings from incomplete research and identify what still needs testing',
  },
  'operational-friction': {
    question: 'Which fields still need a decision?',
    anchor: 'field-review', label: 'Field-by-field workflow', next: 'claims-operations', bridge: 'When should human judgment enter the process?',
    task: 'automate repetitive entries while keeping judgment calls with the people doing the work',
  },
  'knowledge-binder': {
    question: 'Where would a new hire look first?',
    anchor: 'task-index', label: 'New-hire lookup', next: 'knowledge-publishing', bridge: 'What if the same material has two names?',
    task: 'turn scattered instructions into a guide your team can teach from and revise',
  },
  'knowledge-publishing': {
    question: 'What disappears from an exact search?',
    anchor: 'report-query', label: 'Reporting tag comparison', next: 'knowledge-binder', bridge: 'How do you design for someone who needs one answer?',
    task: 'find what a report leaves out when teams label the same thing differently',
  },
}
