/**
 * Work with me: what bringing Sami in looks like. Owner-supplied wording (29 November 2026), turned into first
 * person where it addressed the owner. Formats carry typical durations, not commitments; prices are not
 * published (pricing stays proposal-based until the owner decides otherwise).
 */
export const engagementIntro = {
  kicker: 'Work with me',
  /** The owner's line (29 November); formatting by the headline grammar: the action in bold, the turn in orange. */
  headline: [{ text: 'Understanding ' }, { text: 'changes', kind: 'bold' }, { text: ' what becomes ' }, { text: 'possible', kind: 'turn' }, { text: '.' }],
  text: 'I work with organizations facing complex questions, persistent challenges, and emerging opportunities. My practice brings together applied research, systems strategy, information design, and collaborative inquiry to help institutions understand the conditions shaping their outcomes, and determine what to do about them.',
} as const satisfies { kicker: string; headline: readonly { text: string; kind?: 'bold' | 'italic' | 'turn' }[]; text: string }

/**
 * What we could accomplish together (owner directive, 4 December 2026): written so a hiring manager can
 * imagine Sami inside their team as readily as a client can. No timelines, guarantees or predetermined fixes.
 */
export const accomplishTogether = {
  title: 'What we could accomplish together',
  /** The verb of action, orange in the heading (a directive subhead). */
  verb: 'accomplish',
  intro: 'My first priority is understanding what your team is trying to achieve, what it already knows, and where my capabilities can make the greatest contribution.',
  steps: [
    { title: 'Understand the opportunity.', text: 'Learn the business, engage with the people closest to the work, and identify the questions that matter to current priorities.' },
    { title: 'Develop useful intelligence.', text: 'Examine evidence, conduct appropriate research, evaluate technological possibilities, and communicate business implications.' },
    { title: 'Turn understanding into capability.', text: 'Work with the team to develop, evaluate, or implement appropriate responses and establish resources that support continued improvement.' },
  ],
} as const

export const bringMeIn = [
  'When a problem keeps returning despite previous interventions.',
  'When available information does not adequately explain what is happening.',
  'When teams disagree about what the problem actually is.',
  'When emerging technologies or changing conditions create uncertainty.',
  'When critical knowledge is fragmented or difficult to act upon.',
  'When your organization wants to discover opportunities it has not yet recognized.',
] as const

/** Four conditions that bring organizations to the practice, not fixed service packages. `shown` lists case slugs. */
export const entryPoints = [
  {
    id: 'diagnosis', title: 'Organizational diagnosis', line: 'Understand why the problem keeps returning.',
    when: 'Your organization has invested in solutions, but operational friction, recurring errors, or undesirable outcomes persist.',
    investigate: 'Underlying assumptions, workflows, information exchanges, decision points, and organizational dependencies.',
    receive: ['An evidence-backed account of the problem.', 'A representation of its underlying mechanisms.', 'Alternative explanations and intervention opportunities.', 'Recommendations for action and further investigation.'],
    shown: ['claims-operations', 'operational-friction', 'telematics'],
  },
  {
    id: 'research', title: 'Research and measurement strategy', line: 'Determine whether you’re asking the right questions.',
    when: 'Your organization collects information but struggles to interpret it, reconcile conflicting findings, or determine what should be measured.',
    investigate: 'Research instruments, measurement assumptions, information quality, interpretation practices, and unanswered strategic questions.',
    receive: ['An assessment of existing research and measures.', 'Refined research questions.', 'Proposed instruments and investigative methods.', 'An evidence-based decision framework.'],
    shown: ['brand-research', 'telematics', 'accessibility-ai'],
  },
  {
    id: 'discovery', title: 'Strategic discovery and innovation', line: 'Discover opportunities your organization hasn’t recognized yet.',
    when: 'Your organization faces emerging technologies, changing operating conditions, competing priorities, or uncertainty about its future direction.',
    investigate: 'Emerging needs, organizational assumptions, stakeholder perspectives, available capabilities, and relationships between seemingly disconnected opportunities.',
    receive: ['Shared problem definitions.', 'A structured opportunity landscape.', 'Strategic alternatives and evaluation criteria.', 'Facilitated alignment and recommendations.'],
    shown: ['enterprise-ai', 'accessibility-ai'],
    alsoShown: { label: 'Strategic foresight program', href: '/about/#about-history-title' },
  },
  {
    id: 'enablement', title: 'Knowledge and systems enablement', line: 'Strengthen what your organization is capable of doing.',
    when: 'Critical knowledge is fragmented, processes depend on particular individuals, teams struggle to adapt, or existing tools constrain what people can accomplish.',
    investigate: 'Knowledge transmission, information architecture, operational dependencies, human behavior, and the conditions supporting independent action.',
    receive: ['Knowledge and workflow architecture assessments.', 'Redesigned information structures or processes.', 'Prototypes, resources, and learning frameworks.', 'Recommendations for sustainable organizational ownership.'],
    shown: ['knowledge-publishing', 'knowledge-binder', 'claims-operations', 'civic-service'],
  },
] as const

/** How an engagement unfolds: Test. Show. Enable., operationalized. Not every engagement needs every stage. */
export const engagementStages = [
  { title: 'Initial conversation', text: 'Establish the organizational context, presenting problem, previous attempts, stakeholders, and desired outcomes.', output: 'Preliminary understanding and engagement fit.' },
  { title: 'Frame the investigation', text: 'Determine what needs to be understood, what evidence is available, and what remains uncertain.', output: 'Agreed scope, research questions, and investigation plan.' },
  { title: 'Test.', text: 'Investigate the conditions producing observed outcomes. Examine records, workflows, stakeholder perspectives, and alternative explanations.', output: 'Evidence, findings, and explanatory models.' },
  { title: 'Show.', text: 'Make findings, relationships, uncertainty, and strategic alternatives understandable to the people responsible for decisions.', output: 'Decision brief, visual models, and facilitated findings review.' },
  { title: 'Enable.', text: 'Develop appropriate interventions, tools, guidance, or redesigned systems with the people who will use them.', output: 'Actionable recommendations, prototypes, or organizational resources.' },
  { title: 'Evaluate and transfer', text: 'Establish what changed, what remains uncertain, how effectiveness could be assessed, and who carries the work forward.', output: 'Evaluation framework and ownership transition.' },
] as const

/** Ways to engage. Durations are typical, not commitments. */
export const engagementFormats = [
  { format: 'Advisory consultation', purpose: 'Examine a specific question or decision', duration: '60–90 minutes' },
  { format: 'Facilitated workshop', purpose: 'Establish shared understanding or direction', duration: 'Half or full day' },
  { format: 'Focused diagnostic', purpose: 'Investigate a bounded organizational problem', duration: '1–3 weeks' },
  { format: 'Research engagement', purpose: 'Investigate complex questions systematically', duration: '4–8 weeks' },
  { format: 'Systems redesign engagement', purpose: 'Develop and enable organizational interventions', duration: '2–6 months' },
  { format: 'Embedded strategic partnership', purpose: 'Provide continuing research and strategic capabilities', duration: 'Ongoing' },
  { format: 'Teaching and training', purpose: 'Develop others’ investigative capabilities', duration: 'Variable' },
] as const

/** Fees: no price list (owner decision, 29 November). The page recommends reaching out instead. */
export const engagementFees = {
  text: 'There’s no price list. Every engagement is scoped to its question, so the best first step is a conversation: tell me what you’re trying to understand, and we’ll work out together what fits.',
  action: 'Reach out',
} as const

/**
 * What an engagement does not include: the scope boundary a proposal needs most. Drafted on 29 November from
 * commitments the site already makes (How I Know, the Show and Evaluate-and-transfer stages, the closing aim),
 * for the owner's review before release.
 */
export const engagementLimits = [
  { title: 'A solution picked before the problem is understood.', text: 'The investigation comes first, even when it confirms what you expected.' },
  { title: 'Claims the evidence can’t support.', text: 'Findings separate what was measured from what was estimated and what remains uncertain.' },
  { title: 'Dependence on me.', text: 'Whatever we build is designed for your people to own and carry forward.' },
  { title: 'Your decisions.', text: 'I make the evidence, options, and trade-offs clear; the choice stays with the people responsible for it.' },
] as const

export const takeaway = [
  'The work is designed to produce more than findings.',
  'It may produce a clearer explanation, a better research instrument, a shared strategic direction, a redesigned workflow, a knowledge resource, or a framework through which your organization can continue learning and adapting.',
  'The appropriate outcome depends on what the investigation reveals.',
] as const

/** Where the practice is going: three connected dimensions. */
export const practiceDimensions = [
  { title: 'Investigate for institutions', text: 'Applied research, organizational diagnosis, and systems strategy.', form: 'Project-based professional engagements.' },
  { title: 'Teach others to investigate', text: 'Critical thinking, research methods, problem framing, interpretation, and organizational learning.', form: 'Workshops, classes, mentoring, and facilitation.' },
  { title: 'Advance the practice of investigation', text: 'Independent research, experimental instruments, intellectual publications, and new ways of representing understanding.', form: 'Research collaborations, institutional partnerships, and original inquiry.' },
] as const

export const engagementClose = {
  title: 'Build understanding before committing to a solution.',
  verb: 'Build',
  text: 'Whether you have a clearly defined challenge or only a sense that something isn’t working as it should, we can begin with a conversation about what you’re trying to understand, what you’ve already tried, and what would become possible if you understood it better.',
  aim: 'My engagements should leave organizations better equipped to discover answers for themselves, not only with better answers.',
} as const
