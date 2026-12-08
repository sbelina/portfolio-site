> **Public copy, 8 December 2026.** This is the owner's directive as uploaded, committed for governance. Three
> passages are redacted for this public repository, each marked in place: the real names the anonymized
> descriptions replace, one employer name, and the unpublished Vote Huntsville registrations figure. Nothing
> else is changed. The owner's answers to D1–D5, and where they depart from this text, are in
> [DEC-08-OWNER-DECISIONS.md](DEC-08-OWNER-DECISIONS.md); they govern where the two differ.

# Producing Curiosity — Recruitment Experience & Professional Evidence

**Directive:** PC-2026-12-08 (rev B)
**Repository:** `sbelina/portfolio-site`
**Status:** Proposed owner decision and implementation specification; not a completed implementation.
**Companion:** Applied-Research-Implications-Codex-Brief.md (December 7), its owner decision amendment and supplemental evidence clarifications; December 8 recruitment audit and its review.

## Rev B changes from rev A

1. **Hero headline is now an owner decision (D1), not a pre-selected replacement.** Rev A's H1 ("Understanding complex systems. Designing better ways forward.") is generic enough to headline any consultancy. Rev B recommends keeping a specific, benefit-forward H1 and adds acceptance criteria for any candidate.
2. **Locked Nov 24 decisions are explicitly preserved**, including the foundational principle "Before questioning people's decisions, investigate the conditions under which they're made." Rev A preserved a different principle and omitted this one.
3. **Value proposition must convey community as well as organizational value** (standing owner rule). The lead sentence is revised to match.
4. **New §4: evidence-based design criteria** (first impressions, recruiter scanning, information scent, credibility prominence, selection validity), each with testable requirements.
5. **Subtraction ledger and homepage budget.** Rev A said "identify what each addition replaces" but left it unenforced. Rev B makes it a required PR artifact and adds limits.
6. **Evidence corrections ship first** (PR 2a). They are not gated on visitor testing or presentation work.
7. **Four functions appear only in the lead sentence and descriptors.** They have no standalone component.
8. **Visitor test revised:** 5-second glance test, label-prediction task and first-click capture added. A lightweight baseline is allowed so testing doesn't stall P0.
9. **Attribution precision added** for Claims (cover-letter authorship) and Trust (specific instrument contributions). The accessibility descriptor term is an owner decision (D4).

## 0. Paste-ready execution prompt

Implement this directive on a feature branch, in the existing repository architecture. Read AGENTS.md and the governing documents before modifying code. Inspect the current branch, approved release, routes, content registries, tests and design system. The December 7 audit was against commit `142db358bf71701f658d0ca5705406c3a503389f`, not necessarily today's HEAD. Report differences before applying assumptions about files or counts, and report the **currently live homepage H1, lead and guiding-principle strings verbatim** before proposing changes.

This directive proposes superseding presentation decisions. It is not permission to override factual corrections, confidentiality, publication approval, locked owner decisions or owner authority. Items marked **Owner decision (D#)** must not be implemented until approved; prepare the diff and stop. Record owner-approved decision changes in a documentation-only PR first. Never push to or merge main on the owner's behalf. Implement subsequent PRs against the preceding merged state. Run the documented validation and report actual results. If evidence is missing, omit or qualify the claim; do not block unrelated structural improvements or manufacture evidence.

## 1. Rationale and scope

The December 8 audit found a presentation problem rather than a deficient investigative practice. The site makes reasoning, evidence and limitations inspectable. However, it asks prospective employers to translate conceptual language, multiple classification systems and long case narratives into recognizable qualifications. The December 7 plan risks increasing that interpretive burden through additive changes.

**Design objective:** Reduce the effort required to recognize professional relevance without reducing the depth available to investigate it.

**Design stance:** Be conventional in structure and distinctive in content. The hiring path should use familiar portfolio patterns. Distinctiveness belongs in the evidence standards, voice, palette and typography, not in unfamiliar layout or navigation (see §4).

**Professional market:** research-led organizational improvement, human-centered transformation, integrated design strategy, applied research and evaluation. Do not rebuild the site around a single vacancy, sector or occupational title. Each audience needs something different:

- Recruiters need rapid qualification recognition.
- Research hiring managers need methods and evidence.
- Transformation leaders need scope, feasibility, decisions and adoption.
- Collaborators need deeper intellectual exploration.

The audit was an editorial review of retrievable public content. It was not a measured usability study, a full browser audit or an executed repository test suite. Its ratings and timing targets are hypotheses; do not publish them as measured findings. The research in §4 comes from adjacent contexts (website first impressions, résumé screening, web navigation, credibility and personnel selection). It supports design requirements but does not prove outcomes for this site; only §12 visitor testing can.

## 2. Decision precedence and governance

Read `AGENTS.md`, `docs/codex/README.md`, `docs/codex/EVIDENCE-RULES.md`, `docs/codex/CAPABILITY-REVIEW.md`, `docs/codex/PC-2026-11-25-IMPLEMENTATION.md`, `docs/design-system/DECK-FOUNDATION.md`, the decision log and the publication ledger. Inspect the December 7 brief and amendments where available. If companion documents are missing, use the explicit constraints below and report the gap.

### 2.1 Locked decisions (preserve; do not reopen)

Owner-locked November 24, 2026:

- **Professional title:** Applied Research & Systems Strategist
- **Value/tagline:** Increasing understanding, effectiveness, and adaptability in complex systems.
- **Foundational principle:** Before questioning people's decisions, investigate the conditions under which they're made.
- **Reasoning practice:** Notice → Frame → Model → Test → Interrogate → Revise
- **Theme:** Related. Not equivalent.

Also preserve:

- Producing Curiosity; Test. Show. Enable. (middle step means "Show, don't tell"); How I Know
- First-person case copy in all cases
- An interactive homepage illustration/chart
- All existing public URLs, contact flow, archive bytes, Field Notes Worker, synthetic Atlas routes/content
- Design tokens, Spline Sans/Montserrat and established headline grammar
- Private deep-dive access boundaries

Do not publish real investigations in Atlas without separate authorization. Positioning copy must not use "actually".

### 2.2 Owner decisions required before implementation

| ID | Decision | Recommendation | Rationale |
|---|---|---|---|
| D1 | Homepage H1 | Retain a specific, benefit-forward H1; candidate: "I turn gaps in understanding into evidence leaders can act on." (owner-decided Nov 16). Rev A's H1 is listed as an alternative, not the default. | A generic H1 weakens first-impression recognition and information scent. See §3 acceptance criteria. |
| D2 | Guiding-principle hierarchy | Foundational principle (locked) is primary. "I investigate what else is possible through understanding what already exists" is either retained as a secondary practice statement in Practice/independent inquiry, or retired. Owner chooses. | Two principle statements of similar weight compete for the same role. |
| D3 | First-visit intro behavior | Professional identity, H1 and primary action are perceivable without completing the intro, via a visible, single-action skip or an intro that does not obscure the hero. Retain three steps and Dive. | First impressions form within a fraction of a second; an overlay that precedes the hero determines that impression. |
| D4 | Accessibility case descriptor term | Descriptor uses the recognizable "human-in-the-loop"; the case body uses the owner's term "human in the lead" and explains the difference. | Recognizable terms carry information scent for scanning visitors; the owner's term preserves the distinction. |
| D5 | Public résumé | Use the existing request flow until a separately sanitized résumé is owner-approved. | Employer-anonymization policy. |

Record approved decisions in the decision log; preserve earlier decisions. These are deliberate editorial changes, not factual corrections. Update exact-string tests only after approval. If approval is missing, prepare the decision diff and do not silently overwrite governing instructions.

## 3. Homepage: professional relevance first

### 3.1 Hero

- Identity: **Sami Belina · Applied Research & Systems Strategist**
- H1: **per D1**
- Lead: **I combine applied research, process design, technology assessment and change facilitation to help organizations and communities identify what is worth improving and turn evidence into effective action.**
- Tagline: Increasing understanding, effectiveness, and adaptability in complex systems.
- Primary action: Selected work (anchor or canonical Work collection).
- Secondary actions: Résumé (per D5), Contact (existing contact route).

**H1 acceptance criteria (any candidate):**

1. It names an outcome the visitor gains, not only the owner's process.
2. It is specific enough that it could not headline a generic consultancy.
3. Together with the lead, it conveys both organizational and community value.
4. It contains no "actually".
5. It follows the established structured-headline schema with one accent treatment, and plain-text extraction matches the H1.
6. It is evaluated in the §12 glance test before being treated as effective.

Do not add a second competing headline. Retain "I help organizations avoid costly solutions to misunderstood problems" as a supporting benefit, not another hero. The four professional functions appear in the lead sentence; do not render them again as a chip row, card set or section.

### 3.2 Section order and budget

Order sections:

1. Identity, value and actions
2. Selected professional work
3. Practice areas and available deliverables
4. Concise career continuity
5. Independent inquiry and framework
6. Next steps

**Homepage budget:**

- One visible classification system (the five practice areas).
- At most four flagship cards.
- One primary action group in the hero and one closing next-step group.
- The framework (Test. Show. Enable. / Related. Not equivalent.) presented once, below professional evidence.

Consolidate duplicate introductory, results and call-to-action proof text. Keep Related Field accessible (it may serve as the interactive illustration) but lower in prominence. Do not remove the all-case discovery pathway. Preserve the Claims example in Test. Show. Enable. explicitly rather than deriving it from flagship order.

### 3.3 Subtraction ledger (required PR artifact)

Before changing the homepage, inventory every current section, repeated statement, classification structure and call to action. Give each a disposition: **kept**, **merged into X**, **moved to page Y** or **removed**. Include the ledger in the PR description with before/after counts of sections, classification structures and calls to action.

A PR that adds homepage elements without a net reduction, or without a stated reason that the owner approves, does not meet this directive. The site-wide audit count of seven overlapping structures is the baseline; report the after count.

### 3.4 Intro

Implement per D3 once approved. Ensure an accessible, discoverable skip path. Test first-visit and return-visit conditions, keyboard focus, inert content and reduced motion. No fabricated usability results.

## 4. Evidence-based design criteria

Each requirement below is testable. Sources are listed in §14. They come from adjacent contexts; treat them as design rationale, not guarantees.

| Finding | Requirement for this site |
|---|---|
| **First impressions.** People judge a web page's visual appeal within about 50 ms, and later judgments track that first impression (Lindgaard et al., 2006). Sites with low visual complexity and high prototypicality (looking like their category) are rated most appealing; unfamiliar layouts are rated less appealing even when simple (Tuch et al., 2012). | The hiring path uses recognizable portfolio structure: hero, work, about, contact. The above-the-fold hero contains only identity, H1, lead, actions and at most one visual. Experimental layouts and interactions live in independent-inquiry destinations, not on the hiring path. |
| **Recruiter scanning.** In eye-tracking of résumé screening, recruiters spent more time on job titles than on any other element. Clear headers and simple layouts performed well; clutter, multiple columns and long sentences performed poorly (Ladders, 2018). | The professional title and each case's professional descriptor sit in heading positions, not body text. Case-card summaries are at most two short sentences. Cards read in a single column at ≤390 px. No dense multi-column text blocks on the hiring path. |
| **Information scent.** Visitors choose links by how well the label predicts what's at the destination, relative to their own goal; vague labels have weak scent (Pirolli & Card; Nielsen Norman Group). | Every navigation item and link states its destination in plain words. Coined names (Observatory, Atlas of Inquiry, Field Notes, Related. Not equivalent.) are kept but paired with a plain descriptor on first appearance and in navigation. No bare "Learn more", "Explore" or "Read more" links. Distinctive case titles are always accompanied by their professional descriptor. |
| **Credibility prominence.** People judge credibility only from elements they both notice and interpret (Fogg, 2003). An experiment found that how prominence and interpretation interact predicted credibility attitudes (George et al., 2016). | The site's evidence governance must be visible where judgments are made. Each case card shows a compact evidence-status marker drawn from existing evidence kinds (e.g., documented, practitioner-reported, projected). Each case page links "How I know" within its opening block. Projected figures are visibly labeled wherever shown. |
| **Selection validity.** In a 2022 re-analysis, structured interviews ranked as the most valid selection method; work sample tests and job knowledge tests remained among the stronger predictors (Sackett et al., 2022). | Each case's opening block follows contribution → method → decision → outcome/status → limitation, so it supplies material for structured-interview answers. Approved standalone deliverables (§8) are the site's work-sample evidence and are reachable from relevant cases within one click. |

## 5. Flagships and case scanning

Use four complementary entry points, in editorial order Claims, Civic, Trust, Accessibility. This supersedes the December 7 civic-first ordering if approved and makes no ranking claim. Keep enterprise AI and other cases in Work. Use an unordered list. Heading: "Selected investigations" (or an established approved equivalent). Avoid explanatory copy that duplicates the cards.

Every card communicates, in a compact, consistent sequence:

1. Professional descriptor (heading level)
2. Problem/context
3. Individual contribution
4. Outcome/status, with an evidence-status marker
5. Case link with a descriptive label

Keep existing distinctive titles and slugs; descriptors supplement them rather than replacing them. Preserve one accent per title. Accept relational ≠ titles as a separate valid pattern, not as a literal verb, and provide an accessible spoken equivalent.

| Slug | Professional descriptor | Evidence to foreground |
|---|---|---|
| claims-operations | Claims process evaluation, redesign and change enablement | Four-month investigation; cross-departmental alignment; management-approved upstream verification; owner-authored cover letter versions 1–3 used as the model for the process team's national generated version; guide/roadshows; sustained use across four offices for 2+ years |
| civic-service | Civic infrastructure and human-centered institutional design | Co-founding; community inquiry; nonpartisan information architecture; distributed operations; estimated reach |
| brand-research | Research and measurement design informing enterprise strategy | Collaborative instrument design: general-to-specific interview order, open-ended opening question retained, and the recommendation adopted to separate agreement from trust impact; 800+ responses in nine days; appropriate fieldwork attribution |
| accessibility-ai | Experimental technology assessment and human-in-the-loop evaluation (per D4) | Owner-originated idea; collaborative experiment; human-observed issue missed by automation; subsequent work informed |

On case pages, put descriptor, context, role, method, outcome/status, limitations and the "How I know" link near the beginning. Existing detailed investigation, decisions, artifacts and evidence go below. Avoid duplicate summaries or hard-coded claims in separate components; use the approved projection as the source. Do not invent measurable impacts where adoption, recognition or a proposal is the available outcome.

## 6. Canonical content and navigation

The four professional functions (Applied Research; Process & Service Design; Technology Assessment; Change Enablement) are communication signals expressed in the lead sentence and case descriptors. They are not a filter system, navigation layer or standalone component.

Replace the existing eight capability areas with these five canonical practice areas:

| ID | Label |
|---|---|
| process-evaluation | Process & Program Evaluation |
| technology-assessment | Technology & Resource Assessment |
| measurement | Human Behavior & Measurement |
| knowledge-systems | Information & Knowledge Systems |
| organizational-capacity | Organizational & Community Capacity |

Retain legacy filter aliases:

- organizational-effectiveness and service-design → process-evaluation
- research-strategy → measurement
- responsible-ai → technology-assessment
- strategic-innovation and facilitation → organizational-capacity

Verify actual existing IDs before migration; resolve every legacy URL and preserve direct links. Remove About's competing five-capability list by folding useful role descriptions into the canonical narrative. Align engagement text; do not invent a third taxonomy. Use many-to-many mappings, with one case record per investigation.

**Work:** one primary compact case collection with filters; no second full collection duplicating the same cards. Allow discovery by practice area and deliverable through existing registries and links. Keep individual case routes, artifacts and anchors. Every approved case must remain visible in an unfiltered collection and discoverable in Related Field. Remove the fixed nine-position truncation, and do not hard-code thirteen as a new ceiling. Provide readable reflow or an alternate list at narrow widths.

**Practice:** methods and usable outputs first, philosophical depth afterward. The foundational principle (locked) opens the philosophical section; the secondary statement follows per D2. Use stable method anchors and reciprocal case/artifact links. Include only methods with actual supporting evidence, and retain methodological limitations and existing documented methods. Do not advertise advanced statistical, econometric, engineering or computational proficiency without evidence. Atlas is an experiment, not empirical evidence.

**About:** provide a conventional, readable chronological history alongside a data-driven visualization of overlaps. Visitors must not need to interpret the drawing to understand career duration. Keep older employment and education information. Employment and consulting pathways must be distinct and straightforward, using existing contact mechanisms.

**Independent inquiry** (Field Notes, research agenda, Observatory, Atlas, experiments) remains accessible by choice, not a prerequisite for discovering qualifications. Do not create another brand or duplicate site.

## 7. Evidence and attribution constraints (non-negotiable)

**Vote Huntsville**

- Use approximately 16,000 organization-reported estimated reach, based on population and flyer distribution. It is not a count of unique verified contacts. Never use 20,000+ without new provenance.
- The reported completed-registrations figure associated with organizational support [figure withheld from this public copy] has a clarified definition, but its original period, counting method and verification source remain unresolved. Keep it out of public release pending existing approval rules.
- No conversion rate or causal turnout claim.

**Civic career**

- May–December 2020: active co-founder with creative and technical leadership, concurrent with retail technology employment.
- Later consultation on request for Vote Huntsville and Love Huntsville is separate from active leadership.
- Materials dated into 2022 do not establish continuous personal leadership. Do not invent an end date for consultation.

**Civic inquiry**

- Distinguish candidate questionnaires/responses from voter research. Notes and nonpartisan IA materials are reported to survive but have not been inspected. Do not invent a survey sample, findings or instrument.
- Represent trust, decision and operational infrastructure. Mention the historical five-director/six-event capacity only with appropriate attribution.
- Preserve existing grant language: "publicly awarded to United Women of Color" and "offered the chance to co-sign", not "co-signed".
- The No More Dirty Gold Sponsor plaque dated Oct 24, 2020 is organizational recognition, not proof of outcomes or an individual award.
- No private photo without review and approval.

**Claims**

- Management retained decision authority. Avoid implying independently controlled implementation or comparable measured rework reductions.
- Distinguish the personally led roadshow from later shared training responsibilities.
- The owner wrote cover-letter versions 1–3; the process team built the national generated version. Do not imply the owner built the national version.
- Internal figures (e.g., guide views) may appear publicly only as rounded or averaged estimates with an as-of date. Never name the salvage vendor.

**Trust**

- Describe a collaborative contribution to perception mapping: one of three designs, with two marketing/analytics leads. Do not imply sole authorship of the three designs.
- The later awareness/perception follow-up was a separate deliverable by others.
- Remove the unsupported twelve-study count. Credit external fieldwork correctly.

**Retail technology / knowledge publishing** [employer name withheld from this public copy]

- The audit of 100+ resources was done with two colleagues.
- The owner condensed a team spreadsheet of 240 metadata tags into a structure the team retained and maintained.
- Remove the unsupported "rule-based system" claim wherever present. Preserve employer anonymization on the public site.

**AutoText**

- Reconcile 445,786 characters versus words against the original counter and its definition.
- Do not repeat either disputed figure as established until verified. Record it as an evidence-correction candidate and apply release governance.
- Do not infer time savings from an uncertain unit.

**Police-report workflow**

- Manual, partially automated and fully automated configurations are as reported. Original timings and recordings are reported to survive but have not been inspected.
- Manual-only address ID verification is a possible task-condition confound.
- Withhold 88% until the original evidence, equivalent boundaries, remaining manual steps and verification differences are assessed.
- No proprietary recordings or payment information.

**Carbon copy**

- Proposed, not adopted.
- Handwritten entries went from 24→5 and 27→7, for derived reductions of 79.2% and 74.1%.
- An approximately 50% projected material cost reduction is based on supplier pricing. It is not total cost or realized savings.
- One-in-five rework is a practitioner estimate.
- Supplier technical context does not establish physical printer testing or regulatory approval.
- Reconstructed illustrative comparison only; no proprietary forms.

**Reusable packaging**

- Established a connection between internal shipping stakeholders and carrier specialists.
- No confirmed adoption, savings or environmental benefit.

**Community garden**

- Recurring program development, not formal research.
- Practitioner-reported: ~20 volunteers per event; two three-hour sessions and a shared lunch, twice yearly; 660 lb in one outing.
- Do not extrapolate or claim household nutrition equivalence.

**Recognition board**

- A quarterly practice that expanded from one team across departments with leadership involvement.
- No measured morale, retention or CX impact.

**Public anonymity**

- Use generic descriptions: national shipping carrier, community garden partner, usage-based insurance program.
- Do not reveal the real names of the carrier, the garden partner or the insurance program [withheld from this public copy], employers, salvage vendors or identifying office details in public cases, metadata, filenames, alt text or previews. Naming Vote Huntsville is permitted.
- Do not expose private originals or contact details. Publish a public résumé only per D5.

**Evidence kinds**

- Retain existing evidence kinds and extend them as specified in the December 7 brief: historical documentation, practitioner-reported, derived comparison, estimated baseline, projected benefit, implemented intervention, adoption, sustained practice, third-party recognition and unmeasured outcome. These kinds supply the §4 evidence-status markers.
- Require selected evidence for factual claims. Distinguish an artifact that is only reported to exist from one that has been recovered, inspected and approved.
- Retain measured-result validation. Projected figures never headline realized performance; use visible labels and accessible styling.
- Preserve existing documented_outcome records unless substantively corrected. Do not weaken validators to accommodate claims.

## 8. Deliverables: actual work products, not another label system

Extend the proposed editorial artifact registry rather than adding classification fields to every released case digest. Every registry entry must resolve to a real approved artifact, a stable method ID and a case anchor. Preserve provenance (historical, reconstructed, sanitized, illustrative). Hide empty output categories. Do not manufacture originals or imply that retrospective work was delivered at the time.

Prioritize four standalone samples, in this order, with owner review of substance, privacy and authorship before publication:

1. **Claims Process Evaluation** (highest priority: serves program-evaluation and process-consulting roles). Covers scope, methods, exception/handoff analysis, alternatives, the approved intervention, adoption and limits; 3–4 pages suggested.
2. **Documentation Technology Assessment.** Covers the supplier-informed cost/compatibility comparison, entry counts, information lifecycle, projected benefits, feasibility and open questions; 2–3 pages suggested.
3. **Civic Infrastructure & Participation.** Covers barriers, available instruments, nonpartisan constraints, the service/operating model, reported reach and limitations; 4–5 pages suggested.
4. **Human Judgment in AI-Assisted Development.** Covers experimental conditions, individual/collaborative roles, the observed limitation, follow-on work and recommendations; 2–4 pages suggested.

These are candidate deliverables, not completed artifacts. Prepare an inventory and draft only from approved evidence; where evidence is unavailable, leave a private gap report.

If PDF samples are created, make them searchable and accessible, and clearly date them and label them as retrospective where applicable. Do not generate placeholder download links. Do not publish AI-assisted work as independently authored; disclose assistance and follow employer submission rules. Link approved samples from relevant cases (within one click) and the Work deliverable view. No separate, redundant index unless discovery testing supports it.

## 9. Existing implementation map (verify against HEAD)

Extend existing homes; do not create parallel systems.

| Files | What to change |
|---|---|
| `src/content/recruiter.ts`, `src/BuildIndex.tsx` | Hero/CTA, signals, selected work; centralize the hard-coded lead in content. |
| `src/content/primary-evidence.ts` | Labels, descriptors, selectedSlugs, case title patterns, primary evidence link, figure basis types, evidence-status marker source. |
| `content/release/cases.ts`, `cases-nov24.ts`, proposed `cases-dec07.ts` | Governed case records. Preserve IDs/routes; add new records only with evidence. |
| `src/content/model.ts`, `investigation.ts`, `projection.ts`, `src/reading/InvestigationNarrative.tsx`, `CaseArtifacts.tsx` | Evidence and artifact representation; case opening block. No unsupported projections. |
| `src/content/capabilities.ts`, `src/reading/ReadingPage.tsx`, `page-data.ts`, `src/design/FoundationPage.tsx` | Canonical taxonomy, aliases, method IDs, deliverable registry and reciprocal navigation. |
| `src/content/career.ts`, `src/content/about.ts`, `src/design/CareerThread.tsx` | Concurrent eras and readable static history. No hard-coded active index or number of stops. |
| `src/design/RelatedField.tsx` | Capacity-aware rendering. Check ConnectionsField and editorial maps deliberately; no automatic insertion of real cases into Atlas. |
| `src/content/engagement.ts`, existing contact flow | Role-specific next actions. |
| Navigation and link components | Descriptive labels and plain descriptors for coined names (§4). |
| `scripts/seo.ts`, `src/content/search-metadata.ts`, `scripts/render-social-preview.ts`, `scripts/render-case-previews.ts` | Regenerate the matching previews alongside copy changes. Alt text, metadata, structured data and visual content must all match. |
| `src/design/tokens.css`, `system.css`, `field.css`, `src/reading/reading.css` | Use tokens and existing layers. Check unlayered precedence, dead CSS, focus and contrast. Preserve the retired archive. |

## 10. PR sequence and gates

1. **Governance (docs only).** Record locked decisions (§2.1), owner decisions D1–D5 as approved or pending, supersession, evidence corrections, taxonomy and privacy. Review the decision diff. Link this directive from the codex README. No production change.
2. **2a. Evidence corrections (P0, not gated on visitor testing or presentation work):**
   - Remove "rule-based system".
   - Withhold AutoText figures pending unit verification.
   - Remove the twelve-study count.
   - Apply Vote Huntsville reach and attribution wording.
   - Apply Claims and Trust attribution precision.
   - Withhold 88% (police-report workflow).
   - Ensure no private identifiers.

   Run release preparation. Keep the scope small so it can merge quickly.
3. **2b. Professional presentation (P0).** Includes:
   - Hero per D1/D3
   - Homepage subtraction ledger and budget
   - Compact four flagships with descriptors and evidence-status markers
   - Civic revision and career continuity
   - Descriptive link labels on the hiring path
   - Accessible actions
   - Evidence-schema changes needed by civic
   - Associated metadata and previews

   Keep the old taxonomy until the migration PR, avoiding competing lists. Prepare a release where required.
4. **Discovery (P1).** Includes:
   - The five practice areas and aliases
   - Removal of duplicate lists
   - The compact Work collection
   - Method anchors and reciprocal links
   - Capacity-aware Related Field
   - Plain descriptors for coined names site-wide
   - Engagement simplification
   - The carbon-copy case, if its evidence gate passes
   - Associated previews and metadata

   Prepare a release.
5. **Supporting evidence and deliverables (P2).** Packaging, volunteer program and recognition practice; actual approved deliverables (Claims sample first) and artifact mappings. Publish only verified/approved candidates and report gaps. Associated previews and metadata. Prepare a release.
6. **Integrated validation (P3).** Technical, accessibility and responsive review; evidence consistency; the visitor-test results and any approved fixes; the implementation record. Do not present unrun tests or unrecruited participants as completed.

Every PR that touches presentation includes a subtraction ledger: each addition states what it replaces, consolidates or makes easier to find. Each PR must be independently reviewable and based on the prior merged state.

Case wording changes alter the record digest. Run `npm run release:prepare` after substantive case edits and follow the repository's approval policy. Never bypass manifest validation or merge yourself; the owner approves by merging. Do not ship previews that won't match until later PRs.

## 11. Automated and manual validation

Inspect package scripts and runtime requirements. Per the December 7 brief, use:

- Node 22
- `npm ci`
- `npm run build`
- `npm run check:deploy`
- `npm test`
- `npm run test:atlas`

Prepare the release as required before building, and never rebuild dist during Playwright. If scripts differ, document the actual commands. If dependencies cannot be installed, report the blocker and distinguish source inspection from executed tests.

Deliberately update applicable existing assertions rather than deleting them: evidence-first, oct27-editorial, professional-alignment, interactions, consolidation, directive-pc-2026-11-25, owner-review-nov29, oct30-investigation, public-output, seo, where-next, about-counting, nov24-publication, claims-candidate and palette. Inspect actual filenames and expectations. Keep legacy routes and aliases, case order where contractually relevant, grant language, evidence restrictions, no dead CSS and a token-only palette.

Add or extend tests for:

- Static hero identity, value and actions; the approved H1 and its typography
- Locked strings in §2.1 present where specified
- Four unordered flagships
- Descriptors rendered as headings, with explicit role and outcome/status
- An evidence-status marker on every flagship and Work card
- A "How I know" link in every case's opening block
- Projected metrics never used as headlines
- Canonical five areas and aliases
- Every case reachable, and all Related Field items visible at multiple counts
- Valid method and registry references
- **Link-label lint:** no bare "Learn more", "Explore" or "Read more" on the hiring path; coined-name links carry a plain descriptor
- Homepage budget: one classification system, ≤4 flagship cards, no standalone four-function component
- Civic role chronology and grant wording
- No unsupported outcome claims or private identifiers
- An accessible static alternative for the career visualization
- Metadata and social preview alignment
- No archive or Atlas regression

Prefer meaningful assertions to brittle text counts, except where owner-locked strings require them.

Manual checks:

- First visit and intro skip: the hero is perceivable without completing the intro (D3)
- Keyboard and focus
- Screen-reader reading order and pronunciation of ≠
- Widths of 320/390/768 px and desktop, with single-column card reading at ≤390 px
- Contrast and reduced motion
- No horizontal overflow
- Clear links; no broken or private download links

Measure LCP/INP/CLS where the environment permits, and label lab versus field data. Check the actual rendered browser, not just static source. No invented metrics.

## 12. Visitor validation plan (not a substitute for automated tests)

**Baseline:** run before PR 2b if it can be done promptly. If a full moderated baseline would delay P0, run a lightweight unmoderated baseline instead (tasks 1, 2 and 8 with 3–5 people) and label it as such. Never hold PR 2a for testing.

**Formative round after revision:** recruit about two people each from the recruiter, research hiring manager, transformation leader and research collaborator audiences. Eight participants give formative findings, not representative ones. No claim of observed improvement without data. Use comparable tasks and record:

- Completion and time
- First click
- Interpretation and confusion
- Assistance given
- Quotations, with consent

Avoid coaching. Keep anonymized notes private.

| # | Task | Proposed success condition |
|---|---|---|
| 1 | 5-second glance (page hidden after exposure) | States the professional function and the value to organizations or communities without prompting |
| 2 | 30-second discovery | Locates a relevant organizational assessment or process improvement case; record first click |
| 3 | 60-second case review | Identifies individual contribution, method and actual outcome/status |
| 4 | Research evidence | Finds an approved analytical work sample, if available; record its absence as a gap |
| 5 | Career review | Understands relevant chronology and concurrent civic involvement |
| 6 | Technology evaluation | Distinguishes a proposed outcome from an implemented or measured one, using the evidence-status marker |
| 7 | Contact | Finds the appropriate employment or consulting next step |
| 8 | Label prediction | Before clicking, predicts what is behind three navigation labels (including at least one coined name); compare predictions with the destinations |

Score pass/partial/fail with a reason. Compare baseline and revision descriptively, not as statistical proof. The time limits are proposed test conditions, not industry standards. Fix recurring comprehension failures before adding further conceptual structures. A D1 headline that repeatedly fails task 1 returns to the owner for decision. If participants are unavailable, deliver the test script and label heuristic checks accordingly.

## 13. Definition of done and required report

Implementation is successful when a first-time visitor can:

- understand the professional offering without decoding the intellectual framework;
- locate evidence for all four functions;
- distinguish role, method, outcome and uncertainty;
- see how claims are known; and
- take an appropriate next step.

In addition:

- The deeper inquiry remains intact.
- Canonical classifications replace duplicates, and the homepage budget holds. The site does not become denser just because the evidence inventory grows.
- All approved investigations and routes remain accessible.
- Locked decisions are unchanged.
- Public factual claims agree with the authoritative evidence record and the application materials (résumé, LinkedIn), without loosening privacy or release controls.
- Actual deliverables are distinguished from planned outputs.
- Technical validation is executed or explicitly blocked; visitor validation remains unclaimed until performed.

For every PR, report:

- HEAD/base commit
- Owner decisions implemented and still awaiting approval (D1–D5)
- Changes by file, record and route
- The subtraction ledger, with before/after counts
- Evidence and privacy decisions
- Claims withheld and why
- Deliverables actually available
- Test assertions deliberately changed
- Commands run and actual outcomes
- Rendered-browser findings
- Release manifest status
- Unresolved blockers
- Prerequisites for the next PR

Include a concise before/after hierarchy comparison. Do not claim complete implementation merely because code was written.

## 14. Research basis for §4

- Lindgaard, G., Fernandes, G., Dudek, C., & Brown, J. (2006). Attention web designers: You have 50 milliseconds to make a good first impression! *Behaviour & Information Technology, 25*(2), 115–126. https://doi.org/10.1080/01449290500330448
- Tuch, A. N., Presslaber, E. E., Stöcklin, M., Opwis, K., & Bargas-Avila, J. A. (2012). The role of visual complexity and prototypicality regarding first impression of websites. *International Journal of Human-Computer Studies, 70*(11), 794–811. https://research.google/pubs/pub38315/
- Ladders, Inc. (2018). *Eye-Tracking Study.* (Commercial résumé-screening study; transfer to websites is inferred.) https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf
- Pirolli, P., & Card, S. (1999). Information foraging. *Psychological Review, 106*(4). Applied guidance: Nielsen Norman Group, "Information Scent: How Users Decide Where to Go Next." https://www.nngroup.com/articles/information-scent/
- Fogg, B. J. (2003). Prominence-interpretation theory: Explaining how people assess credibility online. *CHI '03 Extended Abstracts*, 722–723. Summary: https://www.nngroup.com/articles/prominence-interpretation-theory/
- George, J. F., Mirsadikov, A., & Mennecke, B. E. (2016). Website credibility assessment: An empirical investigation of prominence-interpretation theory. *AIS Transactions on Human-Computer Interaction, 8*(2). https://aisel.aisnet.org/thci/vol8/iss2/1
- Sackett, P. R., Zhang, C., Berry, C. M., & Lievens, F. (2022). Revisiting meta-analytic estimates of validity in personnel selection. *Journal of Applied Psychology, 107*(11), 2040–2068. Note the wide variability around mean validities (Sackett et al., 2023).

**Final governing principle:** Available ≠ discoverable. Discoverable ≠ understood. Understood ≠ actionable. Apply the site's own investigative practice to its professional presentation.
