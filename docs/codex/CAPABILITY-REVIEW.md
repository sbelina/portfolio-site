# Capability classification review (29 November 2026)

Owner review: classify each case by the capabilities it **demonstrates**, not only the domain it sat in. The registry is `src/content/capabilities.ts`; the homepage index, the Work filter, each case's next steps and the Practice inventory all read from it.

| Case | Before | After | Why (from the published case) |
| --- | --- | --- | --- |
| Enterprise AI innovation | Strategic innovation, Responsible AI | + Research strategy, + Facilitation and alignment | The work was evidence synthesis (38 proposals into 8 shared challenges, deciding what each proposal was asking) and stakeholder facilitation (walking the groupings through with the sprint facilitator and innovation leadership; leading and coaching in the sprint). |
| AI accessibility evaluation | Responsible AI, Measurement | + Research strategy | The case turns on what an answer can support: passing automated checks left a separate question open, and the evaluation kept planned criteria apart from executed ones. |
| Operational automation | Organizational effectiveness | + Service design | Repeated steps were redesigned around how the person doing the work moves through it (human factors as much as efficiency). |
| Knowledge publishing | Knowledge systems, Measurement | + Facilitation and alignment, + Service design | The artifacts record facilitation and peer learning, and the library was re-tagged for the people using it. |
| Claims operations, Customer trust research, Telematics research, Civic engagement, Administrative knowledge architecture | — | unchanged | Each existing classification already matches what the case shows. |

**New capability: Facilitation and alignment** — helping groups reach a shared understanding they can decide from. Added because two published cases demonstrate it and no existing capability described it.

Counts the tests rely on are unchanged: Responsible AI (2 cases), Knowledge and information systems (4).

## Five practice areas (7 December 2026)

Owner amendment PC-2026-12-07 ([record](DEC-07-APPLIED-RESEARCH-AMENDMENT.md)). Five practice areas replace the eight capabilities above, in this one registry. Implementation is PR 3; until it merges, the live site keeps the eight. The tables below are the migration the implementation follows. The case mapping and the descriptions are drafts for owner review, written from each published case; the implications brief that the amendment refers to was not available, so the aliases are derived from the registry itself.

### Areas

| Id | Label | Draft description | From About's roles |
| --- | --- | --- | --- |
| `process-program-evaluation` | Process & Program Evaluation | Finding the mechanism behind a recurring problem in a process or program, and what a change would have to fix. | Organizational diagnostician |
| `technology-resource-assessment` | Technology & Resource Assessment | Testing what a tool, material, or existing resource can do in practice before an organization commits to it. | (new; no earlier role) |
| `human-behavior-measurement` | Human Behavior & Measurement | Deciding what to investigate, with whom, and whether a measure describes what people actually do. | Research strategist |
| `information-knowledge-systems` | Information & Knowledge Systems | Redesigning how knowledge is structured, transmitted, and made actionable. | Information systems designer |
| `organizational-community-capacity` | Organizational & Community Capacity | Helping groups reach a shared understanding, and building the practices that let them act on it. | Strategic facilitator |

About's fifth role, *Independent intellectual practitioner* (“Develops continuing questions beyond the immediate demands of assigned projects”), describes the practice, not an area. It moves into About's narrative beside the research agenda and Field Notes. About then shows no separate capability list.

The four homepage signals (Applied Research · Program & Process Evaluation · Technology Assessment · Organizational Effectiveness) summarize these areas. They are not filters and link nowhere of their own.

### Cases (many-to-many; an area is shown only when a published case demonstrates it)

| Case | Areas | Why |
| --- | --- | --- |
| `claims-operations` | Process & Program Evaluation; Information & Knowledge Systems; Organizational & Community Capacity | Exception tracing moved the check before payment; the guide carried administrators' knowledge; three departments agreed one definition of complete. |
| `brand-research` | Human Behavior & Measurement | Survey and perception mapping separated agreement from trust influence. |
| `enterprise-ai` | Technology & Resource Assessment; Organizational & Community Capacity | Synthesis of 38 AI proposals into eight challenge areas; leading and coaching sprint teams. |
| `telematics` | Human Behavior & Measurement; Technology & Resource Assessment | Behavioral recovery and usability scores from the same five participants, about a usage-based insurance program. |
| `civic-service` | Organizational & Community Capacity; Information & Knowledge Systems; Human Behavior & Measurement | Civic infrastructure built from residents' questions, gathered in many channels. |
| `accessibility-ai` | Technology & Resource Assessment; Human Behavior & Measurement | An AI tool evaluated against what automated checks can and cannot establish. |
| `operational-friction` | Process & Program Evaluation; Technology & Resource Assessment | Repeated steps decomposed and automated with tools already in place. |
| `knowledge-binder` | Information & Knowledge Systems; Organizational & Community Capacity | The training binder every new administrator receives. |
| `knowledge-publishing` | Information & Knowledge Systems; Human Behavior & Measurement | Metadata governance and the representation-audit measurement design. |
| carbon-copy documentation (planned, PR 3) | Process & Program Evaluation; Technology & Resource Assessment | A proposed intervention compared on counted entries, materials, and compatibility. |
| reusable packaging (planned, PR 4) | Technology & Resource Assessment; Organizational & Community Capacity | Alternatives investigated; internal stakeholders connected with the carrier's specialists. |
| community garden program (planned, PR 4) | Organizational & Community Capacity | Program development and community capacity-building. |
| Customer Experience Awards (planned, PR 4) | Organizational & Community Capacity | An office recognition practice that spread across departments. |

Every area is demonstrated by at least two published cases before the planned ones are added.

### Aliases (every earlier `?capability=` link keeps resolving)

| Earlier id | Source | Resolves to | Basis |
| --- | --- | --- | --- |
| `organizational-effectiveness` | live, 29 Nov | `process-program-evaluation` | Its cases were claims, automation, and the binder; the first two are process evaluation. |
| `service-design` | live, 29 Nov | `process-program-evaluation` | Claims and automation again carry it. |
| `research-strategy` | live, 29 Nov | `human-behavior-measurement` | Trust, telematics, and accessibility. |
| `measurement` | live, 29 Nov | `human-behavior-measurement` | The same cases, plus knowledge publishing. |
| `responsible-ai` | live, 29 Nov | `technology-resource-assessment` | Enterprise AI and AI accessibility. |
| `strategic-innovation` | live, 29 Nov | `technology-resource-assessment` | Enterprise AI. |
| `knowledge-systems` | live, 29 Nov | `information-knowledge-systems` | Same scope, renamed. |
| `facilitation` | live, 29 Nov | `organizational-community-capacity` | Facilitation in enterprise AI and knowledge publishing. |
| `research-insights` | 4 Dec branch, preview only | `human-behavior-measurement` | Never released; aliased because preview links were shared. |
| `business-strategy` | 4 Dec branch, preview only | `technology-resource-assessment` | Assessing opportunities and alternatives. |
| `technology-innovation` | 4 Dec branch, preview only | `technology-resource-assessment` | Testing what tools do in practice. |
| `organizational-performance` | 4 Dec branch, preview only | `process-program-evaluation` | Finding where a process lets problems through. |
| `knowledge-enablement` | 4 Dec branch, preview only | `information-knowledge-systems` | Turning staff knowledge into guides and training. |

PR 3 adds a test that every id in this table resolves to a current area and that no page renders a second capability list.
