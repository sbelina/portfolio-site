/**
 * Cases and working artifacts approved by the owner in November 2026 ("I approve: make sure we got it all
 * and go live"), drawn from the private evidence registry. Only items the registry marks publishable are
 * here. Withheld: the 88% timing and the eight-minutes-a-day estimate (no records yet); the shortcut counter's
 * figure and the typing model and time estimates built on it (its unit is unconfirmed; directive PC-2026-12-08,
 * 8 December); the Claims guide's exact view count (published rounded down, with its date); every exact figure
 * from the consumer-technology assignment (generalized
 * counts for Vote Huntsville (no single definition), original materials that still need co-founders' and
 * photographed people's permission, and every employer screenshot (never used).
 */
import type { Entry, Evidence } from '../../src/content/model'

const owner = '57690867-3e73-434c-93cd-8ed27c8c7674'
const reviewed = '2026-11-24T00:00:00Z'

const evidence = (id: string, subject: string): Evidence => ({
  schemaVersion: 1, id, revision: 1, visibility: 'public', reviewState: 'approved',
  title: `Project records and notes: ${subject}`,
  source: 'Sami Belina’s project records, notes and deliverables',
  locator: 'Employer and partner records are confidential',
  observedAt: reviewed, role: 'supports',
  limitations: 'Figures are as recorded or modeled, and labelled. Employer and partner records are confidential.',
  assetIds: [], rights: 'cleared', redaction: 'not-required', kind: 'observation',
})

export const newCaseEvidence = {
  friction: evidence('9afb5150-a45f-42fa-b169-a2debb79d020', 'operational automation'),
  binder: evidence('70945299-c9ac-4f09-bdc8-d73e68231d93', 'the training binder'),
  knowledge: evidence('234c7525-456e-4aa9-aae3-8e4bcda9a918', 'knowledge publishing and governance'),
} as const

const base = (id: string, slug: string) => ({
  schemaVersion: 1 as const, id, revision: 1, kind: 'investigation' as const, format: 'case' as const, slug,
  editorialState: 'approved' as const, visibility: 'public' as const, createdAt: reviewed, updatedAt: reviewed,
  authorIds: [owner], topicIds: [], blocks: [],
})

export const friction: Entry = {
  ...base('4b9bd07b-87ba-4040-a2d6-82f904b9d59a', 'operational-friction'),
  title: 'Retyping the same forms, ==automated==, then adopted by peers and managers.',
  summary: 'Administrative work repeated the same entries, field by field, every day. I captured the work by hand, automated the repetitive parts with tools we already had, and kept the security inputs and judgment calls with people. Then I made it easy to pick up: a presentation with a worked example, and a copy of the template file that colleagues could import, start from and build their own on.',
  contribution: 'I observed and decomposed the work, built the automation with existing tools, tested it, and trained colleagues, handing over a presentation and a template file they could import and build on. Four peers adopted the purchasing workflow; they, a supervisor and a manager adopted the text shortcuts.',
  evidenceIds: [newCaseEvidence.friction.id],
  investigation: {
    schemaVersion: 1, composition: 'revision',
    visual: { left: 'Typed by hand', right: 'Typed once', explanation: 'Repeating the same entry is a design problem, not a diligence problem.' },
    observedCondition: 'The same details were typed, field by field, many times a day: request letters, standard replies and the forms for purchasing police reports.',
    workingExplanation: 'My interpretation: the time went into **repetition the tools could carry**, not into the decisions that needed a person.',
    investigation: 'I captured my own desktop interactions by hand while doing the work, then split the police-report purchase into its steps: the request, the purchase, the claim note, the upload and closing the task. I timed the whole transaction, then tested the automated version across ten tasks.',
    relationshipDiscovered: '==Repetition ≠ judgment.== Most of each entry was **identical every time**; only the payment-security inputs and a few choices needed a person.',
    response: 'With text-expansion tools we already had, one shortcut now fills a form field by field. The two payment-security inputs and three dropdown choices stay with the person, and every form is reviewed before it is sent. I trained colleagues and presented the method to other administrative teams as a story with a worked example, with a copy of the template file to import, start from and adapt to their own forms.',
    consequence: 'Four peers adopted the purchasing workflow. They, a supervisor and a manager **adopted the text shortcuts**.',
    differently: 'Keep the raw timings in one place from the first test, so the result can be shown with its evidence.',
    notOwned: 'I did not own the forms, the purchasing system or the security rules; the automation works within them. Adopting it was each person’s choice.',
    measurement: 'The shortcut tool kept its own counter, for my use only. Its figure is withheld until the counter’s unit is checked against the original, and no time saved is inferred from it. Task timings exist but are not yet compiled, so no percentage is shown.',
    limitations: 'Typing avoided is not freed working time: entering shortcuts, reviewing forms and keeping templates current all take time. Sharing the method with teams in six states is dissemination, not adoption, and no savings are extrapolated.',
    brief: {
      tension: 'The same details were typed by hand, field by field, many times a day.',
      call: 'I decomposed the work, automated the repetitive entry with existing tools, kept security inputs and judgment calls with people, and handed it over as a presentation and a template file others could import and build on.',
      result: 'Four peers adopted the purchasing workflow, and six people use the shortcuts.',
      evidence: 'Hand-captured desktop interactions, a timed breakdown of the transaction, and a ten-task test.',
    },
    status: { kind: 'adopted', label: 'Adopted by peers and managers', evidence: 'practitioner_reported' },
    decision: {
      stakes: 'Time spent retyping the same entries is time not spent on the cases that need judgment, and every manual entry is a chance for a typo.',
      prevailing: 'Data entry takes as long as it takes; care means typing it yourself.',
      alternatives: [
        { option: 'Keep typing every field', status: 'not_chosen', note: 'The existing practice.' },
        { option: 'Buy new software', status: 'not_chosen', note: 'Not needed: the tools we had could expand text and move between fields.' },
        { option: 'Automate the repetition, keep judgment with people', status: 'chosen', note: 'Security inputs, dropdown choices and a final review stay manual.' },
      ],
      ownership: 'I built the method and the starter template file. Each colleague chose whether to adopt it and how to adapt it. The forms and security rules belong to others.',
      implementation: 'Four peers use the purchasing workflow; six colleagues use the shortcuts. The method was presented to administrative teams in six states.',
      implications: [
        { kind: 'resource', text: 'No added software cost: built with tools already in place.' },
        { kind: 'observed_change', text: 'Four peers, a supervisor and a manager adopted the shortcuts.' },
        { kind: 'unproven', text: 'Time saved per task, error rates and savings across teams have not been measured.' },
      ],
    },
    method: {
      how: { tags: ['Hand-captured interactions', 'Task decomposition', 'Timed test'], note: 'I recorded my own steps, timed the whole transaction, then tested the automated version.' },
      when: { tags: ['During the work', 'Ongoing use'], note: 'Built and tested while doing the work; the shortcuts stayed in use.' },
      who: { tags: ['My own work', 'Four peers', 'A supervisor and a manager'], note: 'Adoption as reported; use was not measured.' },
      learn: { tags: ['Descriptive', 'Model'], note: 'It can show what was repeated and who adopted the method. It cannot show time saved.' },
    },
    figures: [
      { id: '8487977d-e83b-4173-bb5a-8eb49f636a18', value: '4', unit: 'peers adopted the workflow', label: 'The police-report purchasing workflow', basis: 'owner_estimate', qualifier: 'Adoption as reported; use was not measured. Counted apart from the shortcut adopters.', evidenceIds: [newCaseEvidence.friction.id] },
    ],
    artifacts: [
      {
        id: 'automation-framework', title: 'How the automation was found and kept honest',
        label: 'FIG · Retrospective synthesis · a model of the practice, not a historical protocol',
        steps: [
          { title: 'Observe', text: 'Captured my own desktop interactions by hand while doing the work.', by: 'me' },
          { title: 'Decompose', text: 'Split the purchase into request, purchase, claim note, upload and closing the task.', by: 'me' },
          { title: 'Quantify', text: 'Timed the whole transaction, then ten automated tasks.', by: 'me' },
          { title: 'Assess fit', text: 'Repetitive navigation and entry automated; payment-security inputs and dropdown choices kept with the person.', by: 'me' },
          { title: 'Redesign', text: 'Text expansion with field-to-field navigation, using tools already in place.', by: 'me' },
          { title: 'Validate', text: 'A comparative test across ten tasks. The timings are being compiled.', by: 'open' },
          { title: 'Transfer', text: 'Trained peers; presented to administrative teams in six states, with a template file to import and build on.', by: 'shared' },
        ],
        note: 'Validation can send the work back to observation when a step does not hold.',
      },
      {
        id: 'who-does-what', title: 'What the shortcut fills, and what stays with the person',
        label: 'FIG · Structure of the automation · categories, not the employer’s form',
        table: { columns: ['Part of the form', 'Handled by', 'Why'], rows: [
          ['Stable request details and standard notes', 'The shortcut', 'Identical every time'],
          ['Moving from field to field', 'The shortcut', 'The order never changes'],
          ['Two payment-security inputs', 'The person', 'A security requirement; never stored in a template'],
          ['Three dropdown choices, including the request type: priority delivery or an in-person office appointment', 'The person', 'A judgment for each case'],
          ['Review before sending', 'The person', 'Human verification kept'],
          ['Addresses', 'The shortcut', 'Prefilled by the automated template, so they are never retyped; the form’s own address check runs only on typed entries'],
        ] },
        note: 'Not claimed: a security audit, or fewer errors.',
      },
      {
        id: 'adoption-scopes', title: 'Who adopted it, and who saw it',
        label: 'FIG · Retrospective · adoption and dissemination kept apart',
        table: { columns: ['Scope', 'Who', 'What it shows'], rows: [
          ['The purchasing workflow', 'Four peers', 'Adoption, as reported'],
          ['The text shortcuts', 'Those four, a supervisor and a manager', 'Adoption, as reported'],
          ['Shown to other teams', 'Administrative teams in six states', 'Dissemination, not adoption'],
        ] },
      },
    ],
    statements: [
      { id: '0d81a740-76d4-4949-930c-05c90eb85c08', section: 'investigation', kind: 'direct_observation', contribution: 'designed_or_facilitated', evidenceIds: [newCaseEvidence.friction.id], text: 'I captured my desktop interactions by hand and timed the whole purchasing transaction.', limitation: 'One person’s workflow; click counts from that analysis have not been found.' },
      { id: '20a54ba7-af80-4dd7-a4a4-e00a316d3d95', section: 'consequence', kind: 'documented_outcome', contribution: 'implemented', evidenceIds: [newCaseEvidence.friction.id], text: 'Four peers adopted the purchasing workflow; they, a supervisor and a manager adopted the shortcuts.', limitation: 'Adoption as reported; how often each person uses it is not measured.' },
      { id: 'c79c010f-4a33-4680-8190-beadf61e4473', section: 'relationshipDiscovered', kind: 'practitioner_interpretation', contribution: 'identified', evidenceIds: [], text: 'Most of each entry was identical every time; the parts needing a person were few and identifiable.', limitation: 'An interpretation of one workflow.' },
    ],
  },
}

export const binder: Entry = {
  ...base('53b25756-4072-4d5d-a495-9b5173474084', 'knowledge-binder'),
  revision: 3, updatedAt: '2026-12-29T00:00:00Z',
  title: 'Six scattered sources became ==one== shared binder.',
  summary: 'New administrators learned the job from emails, printouts, training pages, spreadsheets and note templates, each holding part of the answer. Our team brought those answers together by task. Seven new hires received the binder.',
  contribution: 'I contributed the AutoText resource and integrated findings from my workload study into the binder our team developed and maintains.',
  evidenceIds: [newCaseEvidence.binder.id],
  investigation: {
    schemaVersion: 1, composition: 'network',
    visual: { left: 'Scattered sources', right: 'One place to look', explanation: 'Having the knowledge is not the same as being able to find it.' },
    observedCondition: 'How to do the administrative work lived in **six kinds of source**: emails, printed legacy resources, internal training pages, documents, spreadsheets and claim-note templates.',
    workingExplanation: 'My interpretation: new people were not missing information; they were missing **one place to look**, organized the way the work arrives.',
    investigation: 'We brought together information from six kinds of source and sorted it by the tasks it answered rather than where it came from.',
    relationshipDiscovered: '==Available ≠ findable.== The answers existed, but each question sent people to **several places**.',
    response: 'We maintain a shared digital binder in nine sections that follow the work. It predates my workload study. The administrators’ paperwork guide is a separate resource.',
    consequence: '**Seven new hires received the binder.** Whether they used it or learned the work faster is unknown.',
    differently: 'I would date each page and name its owner. If a task now needs approval, a useful reference must tell the reader who can initiate it and who can authorize it. Those decisions belong to the organization.',
    notOwned: 'The organization sets the procedures. Our team reviews the guidance together.',
    measurement: 'The count covers recipients. It gives no measure of individual lookups, time to proficiency or changes in errors.',
    limitations: 'Providing a resource is not proof it was used. The seven hires are a different group from the current team of seven, and the two are never combined.',
    brief: {
      tension: 'The job’s know-how was spread across emails, printouts, training pages, spreadsheets and templates.',
      call: 'I added reusable text and findings about administrative work to the team’s task index.',
      result: 'Seven new hires received the shared reference. Its effect on learning is unknown.',
      evidence: 'The sources our team uses, the binder’s structure and the record of who received it.',
    },
    status: { kind: 'distributed', label: 'To seven new hires', evidence: 'practitioner_reported' },
    decision: {
      stakes: 'Each new person rebuilt the same knowledge from scattered sources, and each version could differ.',
      prevailing: 'The information is out there; new people will pick it up.',
      alternatives: [
        { option: 'Keep the sources where they were', status: 'not_chosen', note: 'Complete, but each question sent people to several places.' },
        { option: 'One shared digital binder organized by task, maintained by the team', status: 'chosen', note: 'Reviewed with the team and revised together.' },
      ],
      ownership: 'We agreed how to arrange the guidance. The organization retained authority over the procedures.',
      implementation: 'The team reviewed the entries together and grouped them into nine sections.',
      implications: [
        { kind: 'resource', text: 'One shared resource kept once, instead of each person keeping their own.' },
        { kind: 'unproven', text: 'Faster onboarding or fewer errors have not been measured.' },
      ],
    },
    figures: [
      { id: '26c97d33-c556-4cdd-aa53-8e3a6621b3a5', value: '7', unit: 'new hires have received it', label: 'Distribution at onboarding', basis: 'owner_estimate', qualifier: 'Counts who received it; use was not measured. A different group from the current team of seven.', evidenceIds: [newCaseEvidence.binder.id] },
      { id: '9b500e03-5fe3-462b-9292-f9535cb822ee', value: '9', unit: 'sections', label: 'Organized by the tasks the work brings', basis: 'owner_estimate', qualifier: 'Describes the structure; outcomes were not measured.', evidenceIds: [newCaseEvidence.binder.id] },
    ],
    artifacts: [
      {
        id: 'sources-to-binder', title: 'From six kinds of source to one shared digital binder',
        label: 'FIG · Retrospective model · source types from my account · structure only',
        steps: [
          { title: 'Six kinds of source', text: 'Emails, printed legacy resources, internal training pages, documents, spreadsheets and claim-note templates.', by: 'others' },
          { title: 'Synthesis', text: 'Sorted by the task each answers, not by where it came from.', by: 'shared' },
          { title: 'One shared digital file, nine sections', text: 'Requests, documents, processes, assignments, supplies, new-hire support, events, office pages, questions.', by: 'shared' },
          { title: 'Reviewed with the team', by: 'shared' },
          { title: 'Revised together, kept current', by: 'shared' },
          { title: 'Given at onboarding', text: 'Seven new hires received a copy.', by: 'others' },
        ],
      },
      {
        id: 'binder-record', title: 'What the record shows, and what it doesn’t',
        label: 'FIG · Retrospective · each record kept to its own scope',
        table: { columns: ['Record', 'What it shows', 'What it doesn’t'], rows: [
          ['My AutoText resource and research contributions', 'My part in a shared reference', 'Sole authorship of the binder'],
          ['Seven new hires have received it', 'Distribution at onboarding', 'That each used it; faster onboarding'],
          ['A questions page dated early in its life', 'An early dated page', 'When the whole binder was created'],
          ['A current team of seven', 'Who maintains it now', 'Not the same people as the seven hires'],
        ] },
      },
    ],
    statements: [
      { id: 'd292284a-6f08-4f2c-9af5-4411a8b8479d', section: 'response', kind: 'direct_observation', contribution: 'contributed', attribution: 'I added reusable text and incorporated my research. The team keeps the reference current.', evidenceIds: [newCaseEvidence.binder.id], text: 'Which parts did I contribute?', limitation: 'The binder existed before the workload inquiry.' },
      { id: '4c4660b3-ebc7-46f9-a03f-07b48cfb947c', section: 'consequence', kind: 'documented_outcome', contribution: 'documented_distribution', attribution: 'The team distributed the binder to seven new hires.', evidenceIds: [newCaseEvidence.binder.id], text: 'What does the count establish?', limitation: 'Receipt alone cannot establish use or effectiveness.' },
    ],
  },
}

export const knowledge: Entry = {
  ...base('cab071fd-fbb8-4b7e-9a62-460d754a16da', 'knowledge-publishing'),
  title: 'Reporting tags, ==condensed== into one reference the team kept.',
  summary: 'On a six-month assignment publishing sales learning content, I reviewed the tags the team’s internal reporting depended on and condensed them into one reference the team kept and maintained. I also designed the attributes for a worldwide audit of who the content represented, and led the next quarter’s learning collections for four audiences.',
  contribution: 'I was asked to review the team’s reporting tags and come up with a system for them: I condensed what was there into one reference, wrote up and presented the reasoning behind it to the team, and implemented the approved changes. With colleagues I audited the content library; I developed the representation audit’s attributes, finalized and then developed quiz sets, and led the next quarter’s collections. The team approved changes and set audiences with me.',
  evidenceIds: [newCaseEvidence.knowledge.id],
  investigation: {
    schemaVersion: 1, composition: 'network',
    visual: { left: 'Same quarter', right: 'Same tag', explanation: 'To a person, q1_2020 and q1, 2020 are one quarter. To a report, they are two tags, and content filed under one can be left out of a report built on the other.' },
    observedCondition: 'The team’s internal reports were built on metadata tags, and adding a report had to include all of its connected content. The tags had grown by habit: the same quarter appeared as q1_2020 and as q1, 2020, beside separate tags for the names of quarterly projects and published collections.',
    workingExplanation: 'My interpretation: tags that read as **the same** to people are **different** to a report, so completeness depended on everyone tagging the same way, and nothing said what that way was.',
    investigation: 'I reviewed **all** of the team’s metadata tags from a spreadsheet the team exported: variant spellings of the same period, and tags naming quarterly projects and published collections. I condensed them into a reference. Separately, with two colleagues I audited the team’s library of digital sales resources, and for a worldwide audit of customer scenarios I pulled content by six tags, removed duplicates and developed the attributes the team would assess.',
    relationshipDiscovered: '==Same quarter ≠ same tag.== A report matches spellings, not meanings. The scenario audit found a second gap, **published ≠ representative**: few resources showed visible disabilities; nonvisible and cognitive disabilities were **not represented**; some combinations of people were missing from business scenarios.',
    response: 'I condensed what was there into one tag reference, then wrote up the reasoning behind each decision and presented it to the team, where we discussed related data governance, including file-naming conventions. I implemented the approved metadata changes and reconnected older content to the updated reporting categories. We retired outdated resources and created or updated what was missing. The next quarter, I was asked to lead the learning collections: I wrote the content, structured the collections, developed the quiz set and curated polls, in four versions for four kinds of partner.',
    consequence: 'The team **kept the condensed tag spreadsheet** as its reference, the representation findings were the task force’s to act on, a version of the registration flyer I revised with the team’s feedback shipped, and the four collections launched.',
    differently: 'Write down how each audit attribute was defined and check that two people rate it the same way.',
    notOwned: 'The team approved every metadata change and set audiences with me. The program, its partners and the task force’s conclusions belonged to others. It was a six-month assignment, not a permanent role.',
    measurement: 'Nothing here was measured as an outcome. Audit counts are kept private and described in general terms. Program size is the program’s own approximate count from 2021.',
    limitations: 'Findings describe the assessed content only, while analysis was still under way. No codebook or reliability check exists. Program size is scope, not reach or learning.',
    brief: {
      tension: 'Reports depended on tags, and the tags had grown by habit: one quarter in several spellings, beside project and collection names.',
      call: 'I reviewed every tag and condensed them into one reference; designed the representation audit’s attributes; and led the next quarter’s collections.',
      result: 'The team kept the tag reference, a revised registration flyer shipped, and four audience-specific collections launched.',
      evidence: 'The tag export and the reference I condensed from it, the library audit with two colleagues, the scenario audit I designed, and the published collections.',
    },
    status: { kind: 'adopted', label: 'Tag reference kept by the team', evidence: 'practitioner_reported' },
    decision: {
      stakes: 'A report built on one spelling of a tag could leave out connected content filed under another, and content that left people out would keep doing so.',
      prevailing: 'If it is tagged, the report will find it, and if it is published, it speaks to everyone.',
      alternatives: [
        { option: 'Keep tagging as before', status: 'not_chosen', note: 'Variant spellings and project and collection names stayed in use as tags.' },
        { option: 'A condensed tag reference, applied after approval', status: 'chosen', note: 'The team approved the changes; I implemented them.' },
        { option: 'Assess representation with defined attributes', status: 'chosen', note: 'I developed the attributes; the team assessed the content.' },
        { option: 'One collection for every partner', status: 'not_chosen', note: 'Partners’ needs differed, so the collection was built in four versions.' },
      ],
      ownership: 'The team approved metadata changes and owned the program. The task force owned the representation findings. I designed, audited, implemented and led the collections.',
      implementation: 'The tag reference became the team’s; older content was reconnected to updated reporting categories; four collections launched.',
      implications: [
        { kind: 'resource', text: 'One maintained tag reference instead of tags added by habit.' },
        { kind: 'observed_change', text: 'Outdated resources were retired and missing ones created or updated.' },
        { kind: 'unproven', text: 'Any effect on sellers’ search, learning or sales was not measured.' },
      ],
    },
    figures: [
      { id: '6f9ab123-f5e0-4d44-988c-4689df42a6eb', value: '~10,000', unit: 'sellers across 73 partner organizations', label: 'The size of the sales program the content served, in 2021', basis: 'approximate', qualifier: 'Describes the program’s scope; reach, use and learning were not measured.', evidenceIds: [newCaseEvidence.knowledge.id] },
    ],
    method: {
      how: { tags: ['Content audit', 'Metadata export', 'Attribute design', 'Assessment'], note: 'An audit with two colleagues, a full tag export, and a scenario audit with attributes I developed.' },
      when: { tags: ['Six-month assignment'], note: 'Audits first, then the next quarter’s collections.' },
      who: { tags: ['The content library', 'Customer scenarios', 'Partner audiences'], note: 'Content, not people, was assessed; no traits were inferred about real individuals.' },
      learn: { tags: ['Descriptive', 'Within the assessed scope'], note: 'It could show what the library held and lacked. It could not show effects on sellers.' },
    },
    artifacts: [
      {
        id: 'metadata-governance', title: 'From a tag inventory to a kept reference',
        label: 'FIG · Retrospective · the team’s tags, in general terms',
        intro: 'Two measurements, kept apart: **all** of the team’s tags were reviewed for the condensed reference, and **six** were used to pull content for the representation audit.',
        steps: [
          { title: 'Inventory', text: 'The team exported every tag in use; I copied the spreadsheet to condense it.', by: 'shared' },
          { title: 'Review', text: 'Variant spellings of the same period, tags naming projects and collections, and ambiguous tags.', by: 'me' },
          { title: 'Condense', text: 'Variants of the same tag brought together into one reference.', by: 'me' },
          { title: 'Explain', text: 'Wrote up and presented the reasoning behind the decisions; the team discussed data governance and file naming with me.', by: 'shared' },
          { title: 'Approve', text: 'The team approved the changes.', by: 'others' },
          { title: 'Implement', text: 'I applied the approved changes and reconnected older content to the updated reporting categories.', by: 'me' },
          { title: 'Maintain', text: 'The team kept the condensed spreadsheet as its reference.', by: 'others' },
        ],
      },
      {
        id: 'legacy-mapping', title: 'Old tags to current categories, without losing history',
        label: 'FIG · Synthetic example · invented tags · shows the method, not the team’s classifications',
        table: { columns: ['Old tag', 'Problem', 'Current category', 'History kept by'], rows: [
          ['promo-fall', 'Season-specific; expires', 'Campaign → Seasonal', 'The old tag kept as an alias'],
          ['Promo_Fall, promo fall', 'Duplicate spellings', 'Merged into the line above', 'A merge log'],
          ['biz', 'Ambiguous: business customer or business use?', 'Audience → Business; Use → Work', 'The split noted in the reference'],
          ['new', 'Its meaning decays', 'Retired; replaced by a publish date', 'A retired-tag list'],
        ] },
      },
      {
        id: 'audit-instrument', title: 'Two audits, and what each asked',
        label: 'FIG · Retrospective · documented aims marked apart from criteria proposed now',
        table: { columns: ['Question', 'Audit', 'Status'], rows: [
          ['Is the same idea tagged the same way everywhere?', 'Metadata', 'Documented aim: a standard'],
          ['Does a tag feed a report someone uses?', 'Metadata', 'Documented aim: internal reporting'],
          ['Do two tags mean the same thing? Could one be read two ways?', 'Metadata', 'Proposed now'],
          ['What does the resource show or state about the people in it?', 'Representation', 'Documented: I developed the attributes'],
          ['Business or personal scenario?', 'Representation', 'Documented'],
          ['Who adds, retires and reviews tags?', 'Metadata', 'Proposed now'],
        ] },
        note: 'The representation audit rated only what a resource shows or states, never traits of real people, and allowed “can’t tell”.',
      },
      {
        id: 'quality-gate', title: 'The publishing quality gate',
        label: 'FIG · Retrospective · what I did, apart from what I’d add today',
        table: { columns: ['Step', 'My historical part', 'What I’d add today'], rows: [
          ['Content', 'Wrote copy, developed the quiz set, curated polls', '—'],
          ['Organization', 'Structured the collections', 'Name an owner for each collection'],
          ['Copy review', 'Worked the team’s checklist', 'A second reader for anything public'],
          ['Link check', 'Tested links and resources', 'An automated check before publishing'],
          ['Audiences', 'Set with the team', 'Preview as each audience'],
          ['Publication', 'Published resources; approval authority not established', 'Record who approved'],
          ['Testing', 'Tested every resource after publishing', 'Keep a test log'],
        ] },
      },
      {
        id: 'four-audiences', title: 'From finishing someone else’s quarter to leading the next',
        label: 'FIG · Retrospective · responsibilities compared · a six-month assignment, not a promotion',
        table: { columns: ['Responsibility', 'First two weeks', 'Next quarter'], rows: [
          ['Quizzes', 'Finalized the quizzes the previous participant drafted for the quarter under way', 'Developed the quiz set; curated polls'],
          ['Content', '—', 'Wrote it'],
          ['Structure', 'Organized resources into collections', 'Designed it, in four versions for four kinds of partner'],
          ['Audiences', 'Assisted', 'Set with the team'],
          ['Role', 'Supporting work in progress', 'Asked to lead the collections'],
        ] },
      },
      {
        id: 'facilitation', title: 'Facilitation and peer learning',
        label: 'FIG · Retrospective · no measured outcome',
        steps: [
          { title: 'Asked to lead it', text: 'A drawing activity for the enablement and field-marketing teams.', by: 'others' },
          { title: 'Prepared', text: 'A shared document, sent two weeks ahead.', by: 'me' },
          { title: 'Barrier', text: 'Not everyone could open it on their device.', by: 'others' },
          { title: 'Adapted', text: 'Built shapes in the app everyone had, so all could take part.', by: 'me' },
          { title: 'Peer learning', text: 'A daily channel where about eight of us on similar assignments shared what we were learning.', by: 'me' },
        ],
      },
    ],
    statements: [
      { id: 'bef352d9-fe79-4e5f-8d76-d7880de36e8c', section: 'investigation', kind: 'direct_observation', contribution: 'designed_or_facilitated', evidenceIds: [newCaseEvidence.knowledge.id], text: 'I developed the attributes the team assessed in a worldwide audit of customer scenarios.', limitation: 'No codebook or reliability check; analysis was still under way.' },
      { id: '207f1c70-5ebf-46d1-bcfe-580d139a1c9b', section: 'response', kind: 'documented_outcome', contribution: 'implemented', evidenceIds: [newCaseEvidence.knowledge.id], text: 'I implemented the approved metadata changes; the team kept the condensed reference.', limitation: 'The team approved the changes.' },
      { id: '75855900-0a50-42f7-ae9a-09086a619e44', section: 'consequence', kind: 'documented_outcome', contribution: 'implemented', evidenceIds: [newCaseEvidence.knowledge.id], text: 'I was asked to lead the next quarter’s collections, built in four versions for four kinds of partner.', limitation: 'Program direction was not mine; scope is not reach.' },
    ],
  },
}

type Artifacts = NonNullable<NonNullable<Entry['investigation']>['artifacts']>

export const claimsArtifacts: Artifacts = [
  {
    id: 'office-exchanges', title: 'Work moved in both directions',
    label: 'Service relationships reconstructed from my work in the office. The links show exchanges, not reporting lines or volumes.',
    intro: 'I handled paperwork and requests alongside office coverage and onboarding. I began tracking how these demands overlapped.',
    table: { columns: ['Who', 'Exchange with administrative support'], rows: [
      ['Customers', 'People brought questions and paperwork. I explained what came next.'],
      ['Adjusters', 'Adjusters requested documents. I followed up on exceptions. Adjusters authorized payment.'],
      ['Managed repair and specialized teams', 'I coordinated administrative requests across different parts of the claim.'],
      ['Salvage and auction partners', 'I coordinated with both partners. The salvage partner decided whether the documents were sufficient.'],
      ['Office colleagues and new hires', 'We shared office coverage. I helped new administrators work through unfamiliar requests.'],
    ] },
    note: 'When a customer raised a concern, I clarified the next step and relayed feedback to a supervisor. I could not establish whether every issue was resolved or how satisfied customers were.',
  },
  {
    id: 'workload-record', title: 'What the completion count missed',
    label: 'My workload observations and process walkthroughs. No rate or staffing estimate can be inferred.',
    intro: 'One completed request could produce more work for the same file.',
    steps: [
      { title: 'Request', text: 'An adjuster requests paperwork. An administrator prepares and sends it.', by: 'others' },
      { title: 'Return', text: 'The customer completes the documents and returns them.', by: 'others' },
      { title: 'Mismatch', text: 'A missing detail can surface in review. The adjuster clarifies the requirement.', by: 'others' },
      { title: 'Repeat', text: 'An administrator may have to send replacements. The customer completes the paperwork again.', by: 'others' },
    ],
    note: 'A chance to intervene. I strengthened photo review so the team could flag a missing detail while the customer still held the original. A correction could still be necessary.',
    table: { columns: ['Question', 'What I tracked'], rows: [
      ['What was left?', 'Work at the start and end of the day, tasks completed and work transferred.'],
      ['What interrupted it?', 'Appointments, cancellations, unexpected visits, shipping activity and errors.'],
      ['Who could take it on?', 'Staffing availability, absences and competing office responsibilities. Equipment problems also affected what was possible.'],
    ] },
  },
  {
    id: 'completion-guidance', title: 'Designing for correct completion',
    label: 'Fictional illustrations. I used the highlighting technique. Authorship of the illustrated letter and instruction sheet is unconfirmed. The examples show design choices, not measured effects.',
    table: { columns: ['Document', 'Customer question', 'Design choice'], rows: [
      ['Cover letter', 'What happens next?', 'Sequence the request, the review and what to expect before sending anything back.'],
      ['Title instructions', 'Which part is mine?', 'Pair a numbered instruction with its location. Separate the customer’s part from someone else’s responsibility.'],
      ['Highlighted form', 'Where do I need to act?', 'I used two highlighters to direct attention on an existing carbon-copy form. The underlying document stayed intact.'],
    ] },
    note: 'The fourth layer was feedback. A photo let someone flag a problem while the customer could still correct the original.',
  },
  {
    id: 'shared-routing', title: 'A shared queue changed who could pick up a request',
    label: 'A comparison of assignments. Walk-ins and appointments still competed with queued work.',
    intro: 'Others introduced shared routing. I helped clear backlogs, prepared templates and shared feedback so colleagues could understand unfamiliar requests.',
    steps: [
      { title: 'Local office', text: 'The request went to the assigned office. A colleague there could know the file’s history.', by: 'others' },
      { title: 'Shared queue', text: 'An administrator elsewhere could pick it up. The request had to carry enough context on its own.', by: 'others' },
    ],
    table: { columns: ['Resource', 'Responsibility'], rows: [
      ['Administrative requests', 'I expanded a reference a colleague had created for handling requests.'],
      ['Training binder', 'I added reusable text and research findings to the team’s existing training binder.'],
      ['Paperwork guide', 'Administrators pooled examples in the sessions I facilitated. The guide grew out of those examples. Trainers adapted my separate training materials.'],
    ] },
    note: 'I look for ways to limit, reduce, or remove waste. Here that meant asking what people had to repeat. Replacing carbon-copy forms and reusing shipping materials remained proposals.',
  },
  {
    id: 'knowledge-transfer', title: 'How the guide travelled',
    label: 'FIG · Retrospective trace · each step marked by who acted · a sequence, not proof of cause',
    steps: [
      { title: 'Exceptions traced case by case', text: 'Including payments already cashed when problems surfaced.', by: 'me' },
      { title: 'A guide built from administrators’ knowledge', text: 'I facilitated the sessions. We developed the guide together as administrators.', by: 'shared' },
      { title: 'Management endorsed it', text: 'Managers received it first and asked teams to review it.', by: 'others' },
      { title: 'Posted for everyone', text: 'A colleague posted it to the shared library.', by: 'others' },
      { title: 'The roadshow', text: 'I originated, organized and delivered presentations to other teams, including one a manager over two branches invited.', by: 'me' },
      { title: 'Onboarding, within weeks', text: 'I led the administrative part in my office until a reorganization moved it to my supervisor; I still present and answer questions.', by: 'shared' },
      { title: 'Two years on', text: 'Supervisors still share it across all four offices; opened 850+ times as of December 2026.', by: 'others' },
    ],
    note: 'Not claimed: statewide or continuous onboarding ownership, supervisory authority, or measured effects on rework or payment time. Views are access, not use.',
  },
  {
    id: 'three-resources', title: 'The guide, the roadshow and onboarding',
    label: 'FIG · Retrospective · the reach of one resource is never added to another',
    table: { columns: ['Resource', 'For', 'My part'], rows: [
      ['The guide', 'Anyone handling the paperwork: purpose, responsibilities, restrictions, errors and examples for each document', 'Facilitated the sessions it came from; a collective effort'],
      ['The roadshow', 'Other teams, with questions and answers', 'Originated, organized and delivered it'],
      ['Onboarding', 'New cohorts', 'Led it in my office at first; now support it'],
    ] },
  },
  {
    id: 'guide-structure', title: 'The guide’s structure, on an invented subject',
    label: 'FIG · Reconstruction of structure · a fictional, unregulated scenario · not the guide’s content',
    intro: 'The real guide covers state title paperwork and internal names. This keeps its architecture and invents the rest: lending field equipment.',
    table: { columns: ['Part', 'Example'], rows: [
      ['Purpose', 'Return loaned equipment so it can be reissued without a second trip.'],
      ['Who does what', 'The borrower returns the kit and form; the coordinator checks it is complete; the inventory lead decides whether it can be reissued.'],
      ['Restriction', 'A kit is not marked returned until the check is done. Delivery alone is not completion.'],
      ['Common error', 'A missing accessory: hold the return as incomplete, note what is missing and contact the borrower the same day.'],
      ['Worked example', 'A kit arrives without its charger; the coordinator logs “incomplete: charger” and checks it in when the charger arrives.'],
      ['Who decides', 'Only the inventory lead releases a kit for reissue.'],
    ] },
  },
]

export const trustArtifacts: Artifacts = [
  {
    id: 'two-measures', title: 'What each measure can and cannot support',
    label: 'FIG · Retrospective · item wording is a neutral example, not the instrument',
    table: { columns: ['Measure', 'Example item (invented)', 'Supports', 'Cannot support'], rows: [
      ['Agreement', '“The company is easy to reach.” Agree to disagree', 'Which attributes people accept as true', 'Whether the attribute matters to their trust'],
      ['Reported trust influence', '“How much does being easy to reach affect your trust?” None to a great deal', 'Which attributes people say shape trust', 'A causal effect on trust or behavior'],
      ['Not measured', '—', '—', 'Observed reliance or behavior'],
    ] },
  },
  {
    id: 'recommendations', title: 'What became of each recommendation',
    label: 'FIG · Retrospective register · unknown means not recorded, not rejected',
    table: { columns: ['Recommendation', 'Status'], rows: [
      ['Ask agreement and trust influence separately', 'Adopted in the fielded survey'],
      ['Include detractors as a distinct group', 'Not adopted'],
      ['Open with an open-ended question', 'Not recorded'],
      ['Split complex questions', 'Not recorded'],
      ['Repeat as a baseline', 'Not recorded'],
    ] },
    note: 'Fieldwork reached 800+ responses in nine days, ahead of the expected two weeks, and closed once the target was passed. The partner ran fieldwork, analysis and the report.',
  },
]

export const civicArtifacts: Artifacts = [
  {
    id: 'registration-paths', title: 'Two paths to the state’s registration service',
    label: 'FIG · Retrospective reconstruction · the destination is the state’s service, not Vote Huntsville’s',
    table: { columns: ['Step', 'On your own', 'With a volunteer'], rows: [
      ['Start', 'A shirt, flyer or yard sign with a QR code', 'A volunteer at an event or a home visit'],
      ['Device', 'Your own phone', 'Your phone or the volunteer’s'],
      ['Destination', 'The state’s official online application', 'The same official application'],
      ['Who submits', 'You', 'You, with help'],
    ] },
    note: 'Not claimed: a scan rate, registrations caused by the codes, or that every application started was completed.',
  },
  {
    id: 'grant-trace', title: 'The grant: what each source supports',
    label: 'FIG · Retrospective evidence synthesis · nothing here shows money moving to Vote Huntsville',
    table: { columns: ['Claim', 'Support', 'Status'], rows: [
      ['A $20,000 grant was awarded to United Women of Color', 'The funders’ public announcement', 'Public record'],
      ['Vote Gone Viral is United Women of Color’s program', 'Its own description', 'Public record'],
      ['Vote Huntsville took part in Vote Gone Viral', 'Local newspaper advertisements that season', 'Public record'],
      ['Offered the chance to co-sign, about two months after forming', 'My account, written the next year', 'Historical account'],
      ['Formal co-signatory status', '—', 'Agreement not in hand'],
      ['The local League of Women Voters took part', 'My account', 'Reported'],
      ['How the funds were allocated', '—', 'Unknown'],
    ] },
    note: 'Most of the people Vote Huntsville reached were reached before the award, without the partnership.',
  },
  {
    id: 'barriers', title: 'What residents ran into, and what we did',
    label: 'FIG · Retrospective synthesis · intended benefits, not measured effects',
    table: { columns: ['Barrier', 'Response', 'What the record shows'], rows: [
      ['Information scattered across offices', 'One local, plain-language answer source', 'Distributed; use not measured'],
      ['Hard to reach the official service', 'QR codes and direct links to the state’s application', 'No conversion data'],
      ['Unsure of procedures, such as absentee voting or restoring rights', 'Guides, a phone line and assisted help', 'Activity, not effect'],
      ['Little reliable candidate information', 'A candidate questionnaire, published', 'Done'],
      ['Getting to the polls', 'Rides coordinated', 'Activity, not effect'],
      ['Can’t navigate it alone', 'Volunteer-assisted registration and home visits', 'Assistance is not a completed registration'],
    ] },
  },
  {
    id: 'infrastructure', title: 'From a community effort to an operating organization',
    label: 'FIG · Retrospective · what I built, apart from what we did together',
    table: { columns: ['Infrastructure', 'Function', 'Who'], rows: [
      ['Identity and logo', 'Recognizable in public', 'Me'],
      ['Website', 'One place for voting information', 'Me'],
      ['Domain and email', 'The organization corresponds as itself', 'Me'],
      ['Social accounts and graphics', 'Reach people where they are', 'I set them up; content was shared'],
      ['Print: pamphlets, door hangers, business cards', 'Physical outreach', 'I designed them; distribution was shared'],
      ['Shirts with QR codes', 'Visible presence and a path to the state’s service', 'I designed them'],
      ['Vote Gone Viral', 'The campaign’s research, concept, logo, event banners and pamphlets', 'Me, for a partner’s campaign'],
      ['Partnerships', 'Coordination and resources', 'I developed some local ones; the grant partnership was the organization’s'],
      ['Volunteers, events, rides, registrations', 'Service', 'Everyone'],
    ] },
    note: 'Partners by kind: United Women of Color (operating partner; public grant recipient), the local League of Women Voters and Indivisible 5th District (networking and partnership; no grant role assumed).',
  },
]

export const accessibilityArtifacts: Artifacts = [
  {
    id: 'planned-executed', title: 'Planned, then what ran',
    label: 'FIG · Retrospective · from the pitch, my account and the team report',
    table: { columns: ['Element', 'Planned', 'What ran'], rows: [
      ['Question', 'Best practices for building accessible apps with AI models in one or a few attempts', 'The same, on one prototype'],
      ['Selection', 'A proposal', 'One of three chosen from seven'],
      ['Length', 'About half a day of building, demos and discussion', 'A day and a half'],
      ['Scope', 'Accessible apps from bounded prompting', 'A lightweight timer app with no database, which I chose to leave the leads time for their own builds'],
      ['Method', 'Bounded attempts', 'Mockups, a prepared specification, one generation prompt, then an agent loop of audit, review and revise'],
      ['Follow-up', 'A survey of the developers', 'Not sent; results were shared with stakeholders'],
      ['Share-out', '—', '21 attendees, including three IT managers'],
    ] },
  },
  {
    id: 'sketch-to-build', title: 'From the sketch to the build',
    label: 'FIG · Retrospective comparison · fidelity to the sketch, not usability',
    table: { columns: ['In the sketch', 'In the build'], rows: [
      ['A menu, top left', 'Present'],
      ['A light and dark mode toggle, top right', 'Present'],
      ['A label saying Focus or Break for the current mode', 'Present'],
      ['A pull-up drawer of earlier sessions', 'Present'],
    ] },
    note: 'One prototype. Matching the sketch says the prompt was followed, not that people could use it easily.',
  },
  {
    id: 'who-did-what', title: 'Who did what',
    label: 'FIG · Retrospective · the agent’s reports are not independent verification',
    table: { columns: ['Role', 'Me', 'Co-lead', 'The agent'], rows: [
      ['Originate the idea; write the pitch', 'Yes', 'Pitched and sponsored it', '—'],
      ['Facilitate', 'Yes', 'Covered during my office duties', '—'],
      ['Find the audit tool and research its integration', 'Jointly', 'Jointly', '—'],
      ['Automated audit and revision', '—', '—', 'Yes'],
      ['Human accessibility review after the build', '—', 'Yes', '—'],
      ['Assess the code against the build’s expectations', 'Defined the expectations', 'Requested it', '—'],
    ] },
    note: 'Not claimed: an unaided prompt (it had prepared context), standards certification (the standards were targets in the prompt), or approval and rollout from the share-out.',
  },
]
