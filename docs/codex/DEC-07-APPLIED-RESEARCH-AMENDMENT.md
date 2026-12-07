# Applied research positioning amendment, 7 December 2026 (PC-2026-12-07)

**Status.** The owner sent this amendment on 7 December 2026. In the same session, the owner chose to let it govern over the unreleased 4 December positioning, keeping that branch's house-style and evidence work (§1). This record is the governance step: PR 1, documentation only. It changes no page, schema, test, or release.

**Approval of a direction is not verification of a claim.** Each figure, date, and outcome below is the owner's account until its evidence record exists. It still needs that record and the publication checks in [EVIDENCE-RULES.md](EVIDENCE-RULES.md) before it appears publicly.

**Sources.** This record follows the owner's amendment text. The amendment resolves conflicts in two earlier documents, the *Applied Research Positioning & Evidence Architecture* directive and its *Full Site Implications* brief. Neither was supplied to this repository, and neither turned up in a search of the owner's Drive. Two items the amendment takes from the brief, the legacy capability aliases and the evidence-type extensions, are therefore derived here from the repository and from the amendment's own §12. If the brief differs, the brief's lists should be supplied and compared before PR 2 and PR 3.

## 1. Precedence and what this supersedes

- This amendment takes precedence over the original directive wherever they conflict. Existing evidence corrections stay authoritative unless this amendment supersedes them explicitly.
- **Superseded on the live site:**
  - the 23 November homepage H1, which moves into the engagement narrative (§2);
  - the 23 November lead paragraph, as the homepage's supporting text;
  - the eight capabilities of 29 November (§3);
  - About's “Five overlapping capabilities” as a separate classification (§3).
- **Superseded before release:** the 4 December positioning on branch `claude/jolly-turing-noyo4q`, which never reached main. This covers:
  - the identity *Business & Technology Strategist*;
  - the homepage H1 “I make it easier for people and technology to improve each other’s work.”;
  - its supporting statement and the two domains;
  - the five work categories;
  - the six featured cases.
- **Kept from that branch** (owner choice, 7 December). These arrive with PR 2:
  - the serial comma house style;
  - the AI-pattern audit;
  - the headline grammar (one meaning per treatment);
  - the wording for withheld material;
  - the knowledge-publishing seller figure;
  - the technical case;
  - the professional history on About;
  - the employment pathway.
- The author's central statement from 4 December (“I know people, and I know technology…”) is not mentioned in the amendment. PR 2 proposes keeping it on About as the author's own words, not on the homepage. The owner confirms.

## 2. Positioning

| Element | Decision |
| --- | --- |
| Site | Producing Curiosity (kept) |
| Identity | *Applied Research & Systems Strategist* (kept) |
| Line under it | “Increasing understanding, effectiveness, and adaptability in complex systems.” (kept) |
| Practice and signatures | Test. Show. Enable.; Related. Not equivalent.; How I Know; Notice → Frame → Model → Test → Interrogate → Revise (all kept) |
| Homepage H1 | “I investigate what else is possible through understanding what already exists.” Accent word (the orange turn): *possible*. Italic grounding phrase: *already exists*. |
| Supporting value proposition | “I study how people, technology, information, and institutional practices interact—translating evidence into better decisions, effective interventions, and new possibilities.” |
| Professional capability signals | Applied Research · Program & Process Evaluation · Technology Assessment · Organizational Effectiveness. These summarize the offering. They are not navigation and not filters. |
| Organizational-benefit statement | “I help organizations avoid costly solutions to misunderstood problems.” Moves from the homepage H1 into the engagement narrative (*Work with me*). |

Implementation notes for PR 2:

- **H1 emphasis.** The established grammar puts the action in bold, so PR 2 proposes **investigate** in bold beside the two treatments the amendment names. The owner confirms.
- **About's H1.** The same sentence is About's H1 on the unreleased branch. Once the homepage carries it, About needs its own H1 so the two pages don't repeat each other. PR 2 proposes the research philosophy's opening, “My work begins where existing explanations become insufficient.”
- **Serial commas.** The value proposition takes the serial comma under the house style (4 December). The em dash is the owner's and stays.
- **Two spellings.** The signal reads “Program & Process Evaluation” and the practice area reads “Process & Program Evaluation”. Both are kept as written, and the owner confirms the difference is intended.

**Rationale (owner).** Employers keep asking for applied research, evaluation, technology assessment, and institutional improvement, and Sami's professional history already shows those capabilities. The response is to make them easier to see and their evidence easier to find. A newly encountered job title would not replace the established identity. The site shows one investigative practice across domains, not a set of unrelated interests: *the domain changes; the investigative practice remains.* Build around the demonstrated practice, not the most recent job description.

## 3. Practice architecture

Five practice areas, in one canonical registry (`src/content/capabilities.ts`):

1. Process & Program Evaluation
2. Technology & Resource Assessment
3. Human Behavior & Measurement
4. Information & Knowledge Systems
5. Organizational & Community Capacity

- Areas, methods, investigations, and artifacts relate many-to-many.
- Every earlier capability link (`?capability=`) keeps resolving through an alias.
- About's five roles fold into the areas and the surrounding narrative, so About keeps no second inventory.
- The four homepage signals summarize the architecture and are not filters.

The migration tables (cases, aliases, About's roles) are in [CAPABILITY-REVIEW.md](CAPABILITY-REVIEW.md#five-practice-areas-7-december-2026). Implementation is PR 3.

## 4. Flagships and navigation (PR 2)

- **Four featured investigations:** Vote Huntsville (`civic-service`), Claims operations (`claims-operations`), Brand-trust research (`brand-research`), and AI accessibility (`accessibility-ai`).
- **Markup:** an unordered list, with entry points for each kind of visitor.
- **Section heading:** “Four investigations, four ways in.” It is a statement, so it keeps the owner's full stop.
- **Order:** Vote Huntsville may come first. That is an editorial choice, made for historical continuity and breadth. No copy calls it better than the others.
- **Hero evidence link:** leads to the Work collection (`/investigations/`).
- **Test. Show. Enable.:** names Claims as its example explicitly. The featured order never chooses the example.
- **Routes:** every existing slug and route stays.
- **Titles:** a relational comparison title using ≠ is a distinct, approved title pattern. ≠ is not a verb. The title check accepts either the established verb-based structure or an approved ≠ structure. Claims, Trust, and Accessibility keep their titles.

## 5. Vote Huntsville (PR 2)

- **Title:** “Participation ≠ access.”
- **Subtitle:** “Building civic infrastructure around the conditions of participation.”
- **Classification:** applied social research, institutional design, civic infrastructure, and public service innovation.

**Dates**

- Sami's active co-founder, creative, and technical leadership ran from **May to December 2020**.
- Later occasional involvement, and organizational materials dated into 2022, are shown separately.
- The site never shows 2020–2022 as one unbroken period of personal leadership or employment.
- The live career list's open-ended “2020–” entry is corrected to match.

**Reach**

- Keep **about 16,000 residents**, described as the organization's own estimate, informed by population and flyer-distribution calculations. It is not a verified count of unique people contacted.
- **20,000+ is removed** from this initiative and from any candidate content it introduces.
- The published case currently says the organization reported 16,000 in its own Facebook and Instagram posts, with the counting method unrecorded. That wording came from the owner's 25 November account. The 30 October evidence rules and this amendment describe the figure as a population and flyer-distribution estimate.
- Both can be true: the posts reported a figure the organization had calculated. PR 2 uses the amendment's description, and the owner confirms which record shows the calculation.

**Registrations.** The registrations figure is not published. It stays a pending evidence question in the private record until its definition, period, counting method, and source are established.

**Methods**

- Community inquiry: door to door, by telephone, online, at events, and through community partners.
- Empathy-oriented interviews, information auditing, and secondary research, where existing records support them.
- The earlier portfolio describes user surveys after the fact. The case may say that survey research was reported retrospectively, with its limits stated. It infers no formal method, sample, instrument, or quantified finding.

**Organizational design**

- The case is rebuilt around three infrastructures: trust, decision, and operational.
- Documented barrier-response relationships show how findings shaped the organization.
- Field kits, volunteer enablement, accessible digital resources, human assistance, and distributed coordination are treated as organizational interventions, not incidental communications work.
- “Five directors coordinating up to six simultaneous events” is attributed to the historical documentation. It shows operational capacity, not independently verified event performance.
- The grant wording and its attribution limits stay as they are.

**Recognition**

- A privately held plaque names Vote Huntsville a 2020 Gold Sponsor, recognized by No More Dirty on 24 October 2020.
- This is third-party recognition of the organization. It does not establish individual recognition of Sami, registrations, outreach figures, turnout changes, or program effectiveness.
- The photograph is not published without separate owner authorization and an asset review.

## 6. Privacy and publication

- **Employers and vendors stay unnamed in public.** Public text uses these generic terms:
  - “national shipping carrier”;
  - “community garden partner”;
  - “usage-based insurance program”.
- The real names they replace live only in the private record. They never appear in this repository, its tests, commit messages, pull requests, logs, or screenshots.
- The rule covers case content, metadata, image alt text, filenames, structured data, and social previews.
- Don't publish combinations of details that identify the employer's office location unnecessarily.
- Vote Huntsville stays a named civic initiative.
- Historical private artifacts are referenced through evidence records only: no original documents, shared-folder screenshots, private contact information, or open access links.
- Proprietary documentation appears only as an approved sanitized or reconstructed derivative.

## 7. Carbon-copy documentation (PR 3)

The comparative assessment is published as a **proposed intervention**, not a completed one.

| Scenario | Existing handwritten entries | Proposed | Derived reduction |
| --- | --- | --- | --- |
| Single owner | 24 | 5 | 79.2% |
| Two owners | 27 | 7 | 74.1% |

The arithmetic checks: (24 − 5) ÷ 24 = 79.17%, and (27 − 7) ÷ 27 = 74.07%. Both rows are derived comparisons from counted form entries, not measured time savings.

- **Material cost:** about 50%, *projected*. It is not total process cost savings, and no realized saving or completed implementation is implied.
- **Rework:** about one form in five, *practitioner estimate*, not an organizational measurement. Information persistence and document regeneration could reduce repeated entry. That benefit is potential, not shown.
- **Technical evaluation:** digital document capabilities, material specifications, laser-printer compatibility, existing technology, and documentation requirements. Compatibility researched from specifications is kept apart from compatibility tested in practice.
- **Scope:** the case covers the economic, technical, human, and informational sides of the intervention.
- **Illustrations:** reconstructed, illustrative field comparisons only. No proprietary form originals.

## 8. Other investigations

- **Reusable packaging (PR 4).**
  - Publish the investigation of reusable alternatives, and the connection made between internal shipping stakeholders and the national shipping carrier's packaging specialists.
  - No claim of adoption, reduced waste, savings, or environmental impact.
- **Community garden program (PR 4).** Program development and community capacity-building, not a research study.
  - Sami initiated the partnership with the community garden partner.
  - Events run twice a year, and Sami handles their budgeting, procurement, scheduling, and facilitation.
  - Each event is two three-hour sessions with a shared lunch.
  - Practitioner-reported: about 20 volunteers per event, growing participation, and 660 pounds harvested during one outing.
  - The single-outing harvest is never generalized into annual production or a household nutrition equivalent.
- **Customer Experience Awards (PR 4).** Organizational practice development.
  - Sami created an office recognition board for quarterly awards.
  - The practice grew from one team into a cross-departmental one that involves leadership.
  - No claim of measured change in morale, retention, or customer experience.
- **Police-report workflow (existing `operational-friction`).**
  - The 88% timing result stays withheld. It is not used as evidence of a measured method until its documentation is recovered and approved.
  - Workflow observations and modeled results stay distinct from the withheld timings.

## 9. Career continuity (PR 2)

The career visualization supports concurrent, overlapping periods instead of hard-coded sequential eras:

- client services and technology consulting, 2017–2019;
- retail technology and commercial enablement, 2019–2022;
- Vote Huntsville active leadership, May–December 2020, overlapping the retail technology work;
- later civic materials into 2022, as a separate continuity note;
- insurance operations and enterprise research, 2022–present;
- Producing Curiosity, ongoing, overlapping current employment.

Constraints:

- No start date is invented for Producing Curiosity.
- The conventional career history keeps the earlier employment and education.
- The text alternative states the same overlaps as the visual.
- Document dates never imply continuous leadership.

## 10. Related. Not equivalent. field (PR 3)

- **No fixed limit.** The fixed nine positions give way to a layout that adapts to the number of cases. No approved public investigation is ever dropped silently.
- **Same character.** The field keeps its visual character while density, spacing, and interaction adapt to the case count.
- **Narrow screens.** They get an accessible alternative layout instead of unreadably small nodes.
- **Tests.** Tests cover several collection sizes, including today's nine and the expected thirteen. Thirteen is not a new hard limit.

## 11. Methods and deliverables (PR 3 and PR 4)

- **Registries.** Extend the existing canonical registries. No parallel content systems.
- **Methods.** Stable method IDs, with reciprocal links between methods and published evidence.
- **Research outputs.** Exposed through an artifact classification registry.
  - Approved investigation digests are not changed only to add an editorial classification.
  - Output types with nothing in them stay out of public navigation.
  - No research memo, presentation, analysis file, or other work product is manufactured.
  - Historical, reconstructed, sanitized, and illustrative provenance stays visible.
- **The Atlas.** It stays a synthetic experiment and is never used as empirical evidence of real investigations.

## 12. Evidence architecture (schema in PR 2)

The current schema (`src/content/investigation.ts`) has these statement kinds:

- `direct_observation`
- `measured_result`
- `documented_outcome`
- `practitioner_interpretation`
- `hypothesis`
- `conceptual_illustration`
- `intended_benefit`
- `unverified`

Figure bases: `owner_estimate`, `approximate`, `platform_reported`, and `measured`.

The amendment's distinctions, mapped to the schema (derived here, because the brief was unavailable):

| Distinction | Today | Proposed for PR 2 |
| --- | --- | --- |
| Historical documentation | none | statement kind `historical_documentation` |
| Practitioner-reported outcome | figure basis `owner_estimate` | statement kind `practitioner_reported` |
| Derived comparison | none | statement kind and figure basis `derived` |
| Estimated baseline | figure basis `owner_estimate` | statement kind `estimated_baseline` |
| Projected benefit | none | statement kind and figure basis `projected` |
| Implemented intervention | `documented_outcome` (partly) | statement kind `implemented_intervention` |
| Organizational adoption | `documented_outcome` (partly) | statement kind `organizational_adoption` |
| Sustained practice | `documented_outcome` (partly) | statement kind `sustained_practice` |
| Third-party recognition | none | statement kind `third_party_recognition` |
| Intended benefit | `intended_benefit` | unchanged |
| Unmeasured outcome | `unverified` (partly) | statement kind `unmeasured_outcome` |
| Organization-reported figure | `approximate` | figure basis `organization_reported` |

Rules:

- Existing `documented_outcome` records are preserved unless a substantive editorial correction requires a revision.
- Every consequential factual claim needs supporting evidence.
- A projected, derived, or estimated figure never appears as a headline result or among the *Evidence of my work* figures as realized performance.
- Each distinction is shown in words as well as styling, using the existing tokens and accessibility standards.

## 13. Pull request sequence

Each PR can be reviewed on its own. Each starts from the merged result of the one before. **The owner merges every PR; the assistant never merges on the owner's behalf.**

1. **Governance and decisions** (this record): documentation only.
2. **Positioning and civic flagship.** The 4 December branch, rebased onto PR 1, with its superseded positioning replaced. It adds:
   - homepage positioning and the featured four;
   - the Vote Huntsville revision;
   - career continuity;
   - the evidence schema extensions;
   - metadata and social previews;
   - deliberate test updates;
   - a prepared release.
3. **Research discoverability:**
   - the five-area architecture and its aliases;
   - methods and reciprocal navigation;
   - the adaptive Related field;
   - the carbon-copy investigation;
   - metadata, previews, and a prepared release.
4. **Supporting investigations and deliverables:**
   - packaging, the garden program, and the recognition practice;
   - the deliverables registry;
   - metadata, previews, and a prepared release.
5. **Integrated validation:**
   - responsive and accessibility checks;
   - route integrity;
   - evidence and metadata consistency audits;
   - regression tests;
   - an implementation record.

## 14. Definition of success

- **One practice.** A visitor recognizes one coherent professional practice across institutional contexts.
- **Vote Huntsville.** It establishes early interdisciplinary civic inquiry, organizational design, and implementation. The narrative never suggests research began with formal enterprise research rotations.
- **Navigation.** A visitor can move from capability to method, investigation, deliverable, and evidence.
- **Nothing lost.** Every approved investigation stays visible. Every public route and the synthetic Atlas keep working.
- **Outcomes kept apart.** Estimated, derived, projected, measured, and recognized outcomes stay distinguishable.
- **No contradictions.** There are no duplicate capability architectures, contradictory dates, unsupported metrics, or newly disclosed proprietary relationships.
- **Corrections survive.** Existing evidence corrections survive the repositioning.

Each PR reports the following:

- decisions implemented;
- files and records changed;
- assertions deliberately updated;
- evidence withheld;
- remaining owner checks;
- privacy considerations;
- release status;
- tests actually run;
- blockers.

Tests change only where a decision supersedes what they assert. They are never deleted to get a pass.

## 15. One record, many representations (owner, 7 December)

The owner accepted the governance review's corrections and added three requirements:

- **Evidence strength governs wording; it does not shrink the contribution.** Collaboration does not negate leadership. Wording says which part Sami played: originating, designing, facilitating, implementing, maintaining, or approving. It does not fall back on weaker language such as “supported” or “participated”.
- **The private evidence registry is the single source of factual truth.** The website, résumés, LinkedIn, work samples, and interview preparation are representations of that record, not separately maintained narratives. A fact changes in the registry first.
- **Retrospective work samples demonstrate investigative capability.** They do not try to recreate historical corporate deliverables.

The rules that follow:

- **Registry.** It is private and stays outside this repository: a gitignored local workbook, and later a privately controlled Google Sheet if the owner moves it there. Each investigation records its context, methods, Sami's contribution, collaborators and decision authorities, typed outcomes, measures and their definitions, sources and verification status, limits, disclosure class, résumé wording, public wording, interview notes, practice areas, and revision history.
  - Outcomes keep their type: measured, observed, reported, derived, estimated, projected, intended, or unmeasured.
  - A claim without a record stays in the registry as an open evidence question. It is not deleted, and it is not presented as fact.
  - Copies kept in external storage carry no proprietary employer material and no sensitive operational information.
- **One identity.** *Applied Research & Systems Strategist* appears on every material. Résumé variants are capability groupings, not identities: *Applied research & insights*, *Strategy & organizational effectiveness*, and *Process & experience improvement*. *Business & Technology Strategist* is retired from every material, not only the site (§1). The five practice areas organize the evidence; they are not identities either.
- **Résumés.** Each is built from approved registry wording. A variant changes selection, order, emphasis, and vocabulary, never the facts. Each résumé stands on its own without the portfolio. The public résumé link stays disabled (`resumeHref: null` in `src/content/recruiter.ts`); the résumé is available on request.
- **Work samples.** Each is labelled “written in 2026 using contemporaneous records and retrospective analysis.” Samples show methods and reasoning. They contain no internal documents, proprietary workflows, sensitive operational data, or employer-specific implementation details. Each gets a confidentiality review against the employer's policies before it is shared outside, and none is published or distributed without the owner's authorization.
- **Release.** Unresolved claims are not published. Employers stay unnamed on the portfolio (§6). Nothing merges or publishes without the owner's authorization (§13).

## Owner checks outstanding

1. Bold **investigate** in the homepage H1 (§2).
2. About's replacement H1 (§2).
3. The author's central statement stays on About (§1).
4. “Program & Process” on the signal and “Process & Program” on the practice area (§2).
5. The record that shows the 16,000 population and flyer-distribution calculation (§5).
6. For carbon copy, packaging, the garden program, and the awards:
   - when each happened;
   - which unnamed employer context each belongs to;
   - Sami's role;
   - any sanitized or reconstructed material.

   None has an evidence record in the repository or the private registry yet. The figures above are the owner's account in this amendment.
7. Whether the original directive and the implications brief can be supplied (Sources, above).
8. About's recognition line gives an exact employee count. Together with the employer's description, that narrows the employer more than the anonymization policy needs. PR 2 proposes generalizing the count (§6).
