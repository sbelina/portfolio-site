# DEC-14 · Editorial decisions from the C1 ledger

*14 December 2026. Branch `claude/expressive-integrity-1797197667`, from PR #55's verified head `accee64`. Nothing here is merged or deployed. Each option below is a candidate, and nothing changes until the owner chooses it. The owner ruled on decisions 1–3 and on the eleven assumptions on 14 December: [the rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions).*

The owner, 14 December: "Bring forward the significant editorial decisions together, with their context and rationale, at the appropriate checkpoint." This record gathers them from the [C1 ledger](editorial-ledger.json), which holds 248 entries across 34 routes. The method, the provenance counts and the limits of the review are in [DEC-13-EXPRESSIVE-INTEGRITY](DEC-13-EXPRESSIVE-INTEGRITY.md#c1-editorial-ledger).

## How to read it

- **One decision per theme.** Each gives the context, why it matters and under which criterion, the options, what the change would touch, and any fact only the owner can supply. The ledger IDs carry the exact excerpt, its source file, the reviewer's observation and the candidate wording.
- **Whose words.** Where the words are the owner's own (owner-authored), the ledger asks a question and proposes no rewording.
- **Approval is not permanence.** The owner, 14 December: "Previous approval establishes provenance and protects against unauthorized revision; it does not make every approved expression permanently immutable." The owner can develop their own wording anywhere, and the ledger keeps what it replaced.
- **Whose rationale.** The rationale and recommendations are the reviewers'. The reviewers are AI models, so their findings are evidence for the owner, not a verdict. Expressive integrity is the owner's judgment.
- **What a change touches.**
  - *Copy:* a sentence in `src/`, changed in an ordinary reviewed commit.
  - *Interface:* a shared component, so the change reaches every case or page that uses it.
  - *Case record:* a released, digest-bound record. Changing one runs `npm run release:prepare`, and the owner approves by merging.

## When each decision is due

C3 is the owner checkpoint open now, so the whole set comes forward there. Only decisions 1–3 hold up current work. The others are due at the gate where they would be made and checked; the owner can settle any of them sooner.

| Gate | Decisions | Due |
|---|---|---|
| C3 · specimens | [1](#1-the-specimen-pages-speak-to-the-owner-not-to-visitors), [2](#2-what-the-spirals-shape-may-be-read-as), [3](#3-f3s-function-and-the-stale-labels-on-system) | **Ruled 14 December** ([rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)) |
| C3 · specimens, continued | [17](#17-where-a-work-sits-question-oriented-placement) | **Ruled 14 December** ([decisions](#the-owners-decisions-of-14-december-structural-revision-v2-decision-17-and-the-discovery-finding)); the resulting construction, spatial, interaction and aesthetic decisions come to the next C3 review |
| C5 · landing | [4](#4-the-homepages-names-for-things) | When a landing is built from the spiral |
| C6 · site-wide | [5](#5-one-case-template-for-every-kind-of-work) to [13](#13-the-footer-says-one-thing-twice) | After C5, before C9 |
| C7 · writing | [14](#14-field-notes-and-the-illustrations) | At each piece's review |
| C8 · Observatory | [15](#15-relationships-drawn-without-saying-what-they-are) | At the C8 gate |
| C9 · evaluation | [16](#16-what-readers-found) | After a reader round |

## The owner's rulings of 14 December on C3 and the assumptions

*Recorded before implementation, at the owner's instruction. Decisions 1–3 and assumptions 1–11 below are ruled. Decisions 4–16 are unchanged and stay at their gates.*

**Provenance of this record.** The owner sent the rulings on 14 December after reading the C3 review page. The formal ruling, headed "C3 decisions and assumption rulings", is quoted in full below, followed by the owner's supporting tables from the same message. The message's closing note says its recommendations "are based on the uploaded review and your previously established direction", and that they were made from a Markdown copy of the review, without the screenshots: "I have evaluated the conceptual and editorial decisions, not independently assessed the specimens’ rendered appearance." The rulings are the owner's decisions because the owner issued them. Who drafted their wording is not recorded, which is a limit of this record (assumption 1).

The owner framed the issue: "I think the most important issue is that the implementation is beginning to confuse the intellectual organization of the environment with the information architecture of the website. Those should inform one another without becoming equivalent." And the principle to keep: "The enduring principle I would establish is that the spiral organizes the experience of inquiry, while the content architecture preserves the identities and relationships of everything available to investigate."

### The ruling, verbatim

> **C3 decisions and assumption rulings**
>
> **Decision 1 — Voice and identifiers**
>
> Distinguish private review communication, public documentation, visitor instructions, my authored expressions and AI-generated interpretations.
>
> Use named attribution where authorship matters rather than repeatedly referring to me as “the owner.” Public specimen documentation should be intelligible to an unfamiliar visitor.
>
> Namespace the study identifiers while preserving their original identities and references. Move decided items into the decision history.
>
> **Decision 2 — Meaning of the spiral**
>
> The spiral represents emergence and development through what exists, how we understand it and what else is possible.
>
> Altitude expresses this conceptual development. It does not establish rank, importance, completion, chronology or exclusive content classification.
>
> Investigations, creative works and other subjects may participate across all three domains. Do not permanently classify entire website sections into individual zones.
>
> Distinguish spatial placement for navigation from intellectual relationships and documented semantic membership.
>
> Possibilities can become part of what exists, providing material for subsequent inquiry.
>
> Approve clarification of the reading paths and their crossings. Replace “published form” with “baseline form.” Describe manipulation of geometric parameters as experiments in form unless an actual hypothesis is being investigated. Distinguish provenance, construction and interpretation from factual evidence.
>
> **Decision 3 — F3**
>
> F3 is a conceptual construction study of relationships among the three domains of inquiry.
>
> Its overlap expresses coexistence and the possibility of traversing domains. The spiral develops this model spatially and developmentally.
>
> The path can communicate traversability without prescribing a universal investigative sequence. Do not establish a philosophical meaning for every turn, loop or intersection without supporting owner direction.
>
> Evaluate each element according to its communicative function. Diagrammatic representation and artistic expression may coexist within one figure.
>
> Correct the typeface label and the inconsistent F1 naming. Preserve the Threshold correction in its appropriate branch.
>
> **Assumptions**
>
> 1. Unrecorded provenance describes a limitation of documentation. It is not an authorship category or judgment of validity.
> 2. Represent authorship, factual support, editorial approval, release approval and implementation status independently.
> 3. Origin assignments remain provisional where documentation is incomplete.
> 4. Tests protect approved language against unauthorized changes. They must not prevent reviewers from proposing clearly identified alternatives.
> 5. Gate assignments and decision groupings are reversible organizational choices.
> 6. C3 should resolve matters consequential to construction. Other editorial decisions belong at their relevant checkpoints.
> 7. Report completed activities, automated validation, reviewer judgments and owner acceptance separately.
> 8. Preserve the audit’s scope and document excluded surfaces.
> 9. AI-assisted review generates observations and candidate interpretations; it does not constitute independent human validation.
> 10. Preserve the provenance and limitations of supplemental research verification.
> 11. Resolve footer redundancy at the editorial checkpoint.
>
> Preserve expressive integrity without freezing the development of my language or thinking.
>
> Record these decisions before implementation. Do not make additional editorial changes in response to automated feedback without my approval. Maintain the existing branch ancestry and release safeguards.

### The owner's supporting tables, from the same message

**Voice** (decision 1):

| Context | Appropriate voice |
|---|---|
| Private development review | Direct address to you |
| Public construction documentation | Descriptive third person, with named attribution where relevant |
| Your authored reflections | Your first-person voice |
| Visitor interaction instructions | Direct address to the visitor |
| AI-generated interpretations | Explicit attribution as interpretations |

The owner's example: "rather than “Name: the owner’s, approved 13 December,” use: Domain names: Sami Belina, 13 December 2026." And: "Spiral · S01 and Construction · S01 can coexist, including in technical documentation." And: "Decided items should move from Still open into a decision history. Their provenance remains intact."

**Vocabulary** (decision 2):

| Existing wording | Recommended wording |
|---|---|
| Published form | Reference form or baseline form |
| Bounded hypothesis | Bounded experiment in form |
| Evidence for each part | Sources, construction and interpretation |
| Double helix | Retain, with its actual reading-order relationship explained |

"A hypothesis can be investigated through a computational model. Changing a drawing parameter alone does not necessarily constitute testing a hypothesis."

On zones, the owner: "I would reject that grouping as a permanent classification." "Furthermore, what becomes possible can subsequently become part of what exists. A creation, intervention or discovery becomes material for another inquiry." "Altitude expresses conceptual emergence. It does not express importance, completion, chronology or exclusive membership." "Content destinations can have spatial positions for navigational purposes, but those positions should remain distinct from their intellectual relationships." The owner illustrated the point with one published investigation traversing all three domains; the example stays in the session record and adds no claim here.

**F3 and the spiral** (decision 3):

| F3 | Living spiral |
|---|---|
| Overlap | Emergence |
| Coexistence | Development |
| Relationships among domains | Transformation across domains |
| Conceptual proximity | Spatial and temporal perspective |

"A figure can contain both diagrammatic and expressive elements. Classification should occur at the level of the relevant element and its communicative function."

**Assumptions** (the owner's dispositions):

| ID | The owner's recommendation |
|---|---|
| 1 | Revise. Treat unrecorded provenance as a condition of available documentation, not an authorship category equivalent to human or AI authorship. |
| 2 | Revise. Separate authorship, editorial approval, release approval and implementation status. These are independent properties. |
| 3 | Accept provisional origin assignments, with supporting records and explicit uncertainty. |
| 4 | Revise. Tests should prevent unauthorized alteration, not prohibit proposing revisions to your language. |
| 5 | Accept the gate assignments as reversible organizational decisions. |
| 6 | Restrict C3 blockers to decisions that materially affect construction and its interpretation. |
| 7 | Revise. Distinguish completed review activity, technical validation and owner acceptance. |
| 8 | Accept the defined scope, with private surfaces recorded as excluded rather than evaluated. |
| 9 | Accept AI-assisted review as a method of generating observations, not independent confirmation. |
| 10 | Accept supplemental research verification with its provenance and access limitations. |
| 11 | Accept the shared footer implementation; resolve redundant language at the editorial checkpoint. |

"For example, a sentence can simultaneously be collaboratively authored, factually supported, editorially approved and not yet published. Those characteristics should not compete for one classification."

**The illustration the owner supplied.** One image came with the message, captioned "Conceptual illustration of developmental altitude, overlapping domains and returning inquiry—not a proposed final layout." It shows a cone of fine spectral lines rising from a dotted bed, with the three domain names at three heights on dashed guides. One ember path winds from a ringed point in *What exists*, through ringed points at the middle, to a ringed point at *What else is possible*. A dashed steel arc labelled "Return" runs from the crown back down to the bed. The line under it reads "One inquiry can traverse the entire field." The image is not committed. The message also refers to a second illustration ("F3’s conceptual function: coexistence, overlap and traversability. Illustrative reconstruction, not the actual specimen."), which did not arrive with it.

### How the rulings are carried out

The implementation follows this record, in separate commits on this branch, and is listed in [DEC-13-EXPRESSIVE-INTEGRITY](DEC-13-EXPRESSIVE-INTEGRITY.md#c3-rulings-implemented). New wording written to carry out a ruling is a proposal for the owner's review, like all specimen copy. The Threshold caption (C1-D-037) stays with PR #54's branch.

- **Ruling 6, applied:** C3 kept only construction matters. Every C3 ledger entry concerns a construction specimen; twelve are implemented, C1-D-037 is deferred to PR #54, and none was moved to another gate. Decisions 4–16 stay at their own gates.
- **Ruling 5, applied:** gate assignments are recorded as reversible. Moving an entry is a change to its `gate` field, with the reason in the record.
- **What implementing does not do:** an entry marked implemented records that the ruling was carried out and with what text. It is not the owner's acceptance of that text, which is given separately (ruling 7).

## The owner's direction of 14 December: C2 refinement and C3 continuation

*Received on 14 December, after the C3 rulings were implemented at `c1b3415`. Recorded before implementation. Branch `claude/question-field-1797258795`, started from `c1b3415`. PR #56 stays at `c1b3415`, PRs #54 and #55 are unchanged, and nothing is merged or deployed.*

**What it is.** An owner-directed refinement of PC-WD-04, chiefly §§2, 5, 6, 7 and 10.3 and gates C2–C3. It is recorded in the existing reconciliation ([DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-directed-refinement-14-december-question-oriented-organization)) and in this record. It is not a second roadmap. The owner has not approved C3 for advancement to the integrated landing.

### The direction, verbatim

> Owner direction — C2 refinement and C3 continuation
>
> Preserve the current candidate at c1b3415 and the CI results associated with each revision. I am not yet approving C3 for advancement to the integrated landing.
>
> While reviewing the specimen, I identified an opportunity to develop the spatial organization of the environment: where the work and projects sit should be informed by the questions being investigated.
>
> Treat this as an owner-directed refinement of PC-WD-04, particularly §§2, 5, 6, 7, 10.3 and the C2–C3 gates. Record it within the existing directive reconciliation and decision records. Do not establish a competing roadmap.
>
> Investigate the distinction between:
>
> * Subjects and phenomena.
> * Originating questions and uncertainties.
> * Investigations and their subsequent questions.
> * Discoveries, creations and interventions.
> * Published representations of the work.
> * Questions visitors bring to the environment.
>
> Examine how the existing canonical content and computational language can represent these relationships. Extend existing records only where a demonstrated need exists.
>
> Develop question-oriented spatial organization
>
> The spiral’s three dimensions should accommodate questions concerning what exists, how we understand it and what else is possible.
>
> Investigate whether the position of a work can be informed by its originating question, with additional questions and developments extending across the field.
>
> An investigation may participate across all three domains. Spatial placement must not establish rank, achievement, fixed taxonomy or unsupported causality.
>
> Keep the website route registry, canonical content identities, professional practice areas, evidence records and curated reading paths distinct from the question-oriented representation.
>
> Curated reading paths should traverse the environment rather than determine the underlying location of every work.
>
> Construction research
>
> Develop a comparative interactive specimen using a small set of existing investigations with sufficiently documented questions.
>
> Compare:
>
> 1. The existing reading-order placement.
> 2. Question-oriented placement.
> 3. Representation of an investigation with multiple questions across the domains.
> 4. A visitor-selected question that reveals relevant investigations through a different perspective.
>
> Evaluate potential meanings for altitude, angular position, proximity, trajectories, intersections and changing perspectives. Treat these mappings as construction proposals, not established measurements.
>
> Use documented questions where available. Distinguish original questions from reconstructed questions and newly proposed questions. Do not manufacture historical inquiry or semantic relationships.
>
> Maintain native navigation, stable identities, accessible reading equivalents, expressive integrity and all existing safeguards.
>
> C3 review
>
> Present actual working specimens, desktop and mobile compositions, motion and still states, construction recipes, the meaning and limits of each mapping, and a retain/change/reject comparison.
>
> Explain what the construction reveals that the current specimen does not.
>
> Continue authorized reversible development. Bring consequential spatial, semantic and aesthetic decisions to me at C3. Do not advance the new composition into the integrated homepage until I review it.
>
> Preserve PRs #54, #55 and #56 and the current release boundaries. No merge or production deployment.

### The preserved candidate and its CI

The candidate the owner reviewed is `c1b3415`, the head of PR #56. Each revision's checks ran on GitHub Actions (`build`) and Cloudflare Workers Builds, which built a preview only:

| Revision | What it holds | `build` (GitHub Actions) | Workers Builds (preview) |
|---|---|---|---|
| `431e84d` | Ledger schema 2 and its test, under the assumption rulings | success, 14 December 14:16 UTC | success |
| `4b4091b` | The C3 rulings carried out on the specimen pages (decisions 1–3) | success, 14 December 14:20 UTC: 1,411 passed, 18 skipped, none failed | success |
| `c1b3415` | The verification record for `4b4091b` | success, 14 December 14:29 UTC | success |

The local Chromium run on `4b4091b` is in [DEC-13-EXPRESSIVE-INTEGRITY](DEC-13-EXPRESSIVE-INTEGRITY.md#the-c3-rulings-4b4091b): 498 passed, 1 failed. The failure is an intermittent that predates the PR.

### How it is carried out

- **The candidate stays where it is.** PR #56 stays at `c1b3415`. This work is on a successor branch from that commit, and nothing on #54, #55 or #56 changes.
- **Investigate before building.** The six distinctions are mapped onto the canonical content and the construction language. A record is extended only where that mapping shows a gap ([findings](DEC-13-LIVING-SPIRAL.md#six-distinctions-in-the-existing-records)).
- **One comparative specimen**, noindex and linked only from the spiral specimen. It uses a few investigations whose questions are documented, and compares the four arrangements the owner listed. Every question is marked *original*, *reconstructed* or *proposed*, with the case text it rests on.
- **Every mapping is a proposal.** The meanings of altitude, angle, proximity, trajectories, intersections and perspective are offered for review. None is a measurement or a stated relationship.
- **Consequential choices come to C3.** The specimen is not built into the homepage.

## The owner's decisions of 14 December: Structural Revision v2, decision 17 and the discovery finding

*Received on 14 December, after the first question-field review. Recorded before implementation, on branch `claude/question-field-1797258795` (draft PR #57, stacked on PR #56). The owner merged PR #55 into PR #54's branch at 16:16 UTC (`f22b063`), then PR #54 into `main` (`db1dd50`). PR #56 (`c1b3415`) and PR #57 stay open and stacked. Nothing here is merged or deployed by an agent.*

### The decisions, verbatim

> Adopt PC-WD-04 Structural Revision v2 and the second-pass replacement register alongside the original replacement register and expressive-integrity research addendum.
>
> The second review removes the provision allowing behavioral prohibitions to operate as shorthand for structural invariants. It introduces I36–I43 and distinguishes structural enforcement from design intentions, research procedures and human judgment.
>
> Reconcile I01–I43 against the actual implementation. For each constraint, report:
>
> * The named enforcement boundary.
> * Available operations and capabilities.
> * Admitted states and transformations.
> * Positive and adversarial verification evidence.
> * Enforcement status: enforced at the named boundary, partial, unenforced or not checked.
> * Remaining external dependencies and human judgments.
>
> A prompt, convention, type declaration or successful test does not independently establish an architectural guarantee.
>
> Incorporate these requirements into the existing C0–C10 gates. Preserve the current C2–C3 question-oriented construction research and carry its discoveries into C4 architecture validation.
>
> Continue from the current reviewed successor of PR #56. Preserve existing work, ancestry, decisions and release safeguards. The new directive refines the conditions of development; it does not authorize restarting the project.
>
> Evaluate D01–D05 independently of computational enforcement. Preserve my authority over expressive, intellectual and release decisions.
>
> Yes, open the draft PR stacked on #56. Preserve the existing branches, specimens and revision-specific verification records.
>
> Decision 17 — Question-oriented geography
>
> Continue developing question-oriented spatial representation as the intended organization of work within the exploratory field. Retain reading order as an independent navigational operation.
>
> The ability to represent an inquiry spatially is independent of whether its originating question was documented contemporaneously.
>
> Distinguish contemporaneous, retrospective, interpretive and generative questions. Preserve their provenance, authorship and approval independently of their representational usefulness.
>
> An unavailable historical question represents a limitation of documentation. It does not prevent the work from participating in an interpretive or exploratory representation.
>
> My confirmation of a retrospective question cannot establish that it was the question I originally articulated.
>
> Construction development
>
> Investigate representing multiple questions associated with one canonical work, including broader investigative intentions and narrower questions about particular conditions, measurements or mechanisms.
>
> Visitor questions provide representational perspectives. Their operations cannot mutate canonical knowledge, historical questions, evidence status or documented relationships.
>
> Continue examining how questions connect works across curated reading paths.
>
> New research finding
>
> Your observation that every discovery is expressed as a distinction deserves further investigation.
>
> Determine whether this pattern originates in my work, its editorial representation, the case-study template or their interaction.
>
> Examine whether the current content architecture can accommodate heterogeneous forms of discovery without requiring them to be expressed through the same rhetorical or epistemic structure.
>
> Record this as a C1/C6 expressive-integrity observation with implications for C2–C4. It does not authorize rewriting existing cases.
>
> Structural reconciliation
>
> Reconcile the specimen with PC-WD-04 Structural Revision v2, particularly I03, I04, I08, I09, I16, I24, I35 and I42.
>
> Identify the actual enforcement boundaries, available transformations, verification evidence and remaining limitations.
>
> Verification and review
>
> Run the complete regression suite against the final corrected revision. Preserve the earlier 507/508 result and the successful targeted rerun as separate verification records.
>
> Bring the resulting construction, spatial meaning, interaction and aesthetic decisions to C3 owner review.
>
> The question field remains a research specimen. No integrated landing approval, merge or production deployment is authorized.

### Sources and their provenance

The two documents are kept privately in `private/directives/`, which git ignores; this repository names them and does not quote them.
- Structural Revision v2: SHA-256 `de63d5c3e70c2964c5405013c9a0e6db8c72de5e317f76e32a3b863675df1fd3`. It names the original master, `b93bfcb5…`, as its basis.
- The second-pass replacement register: SHA-256 `6b8957254933bbf016ff0ebb0f7f9d63d757c9e25427cc417b18321afd704d9c`. Its stated basis is the first structural revision, `8dfb12a3…`, which is not available here.
- **Not in this environment:** the first structural revision and the original (first-pass) replacement register. Structural Revision v2 restates I01–I35 inline, and the reconciliation reads them from it. Anything only in the first-pass register is a recorded gap.

### How the question categories relate to I35

Structural Revision v2 §6.6 and I35 admit four provenance states for a question: unknown, reconstructed, proposed and documented. The owner's categories refine them, and the owner's decision governs:

| Owner's category (14 December) | Meaning in this work | I35 state |
|---|---|---|
| Contemporaneous | Articulated at the time of the work, in a record made then | Documented; requires a source-bearing historical question record. None is available in this repository. |
| Retrospective | Stated later, in the approved case text, about what was being asked | Documented in a later record. It is not evidence of the original wording, and the owner's confirmation cannot make it so. |
| Interpretive | Claude's wording of something the case documents, such as an aim, a limit or a next step | Reconstructed |
| Generative | A new question opening a perspective, such as a visitor's question | Proposed |
| (unavailable) | The historical question is not recorded | Unknown: a limitation of documentation, never filled in by invention |

Provenance, wording authorship, approval and representational use are recorded separately. Approving a question establishes approval, not its provenance.

### How it is carried out

- **Decision 17 is ruled.** Question-oriented geography is the intended organization of work in the exploratory field. Reading order stays as an independent navigational operation, and the specimen continues as research.
- **The question record** gains the owner's four categories, with wording authorship and approval as separate fields. It also gains questions at two scopes, a broader intention and narrower questions about a condition, a measurement or a mechanism, all attached to one canonical work.
- **Visitor perspectives** become a read-only operation, tested adversarially.
- **The discovery-form study** is recorded in DEC-13-EXPRESSIVE-INTEGRITY as a C1/C6 observation, with its implications for C2–C4. No case is rewritten.
- **The I01–I43 reconciliation and the D01–D05 evaluation** are recorded in DEC-13-LIVING-SPIRAL beside the gate ledger. Each status there is an observation of this revision, not an architectural guarantee.

## The owner's C3 rulings of 14 December: the question field continues

*Received on 14 December, after the second question-field review (`43713fd`; review page at revision `249e212`). Recorded before implementation, on the same branch, `claude/question-field-1797258795` (draft PR #57, stacked on PR #56).*

The reviewed state is preserved: the branch at `249e212` and that commit's Workers preview, the four-case composition kept reachable on the specimen, and its verification records. C3 stays open. Nothing here is merged or deployed by an agent.

### The rulings, verbatim

> C3 — Question field continuation and rulings
>
> Retain the question-oriented geography as the intended direction. The current specimen establishes useful construction discoveries, but I am not yet approving the final spatial composition.
>
> 1. Question scope
>
> Retain ring size and dotted connections as experimental representations.
>
> Question scope is contextual. The knowledge model admits overlapping inquiries, multiple broader relationships and different depths of investigation.
>
> A two-level hierarchy is one possible projection of those relationships, rather than a required structure of knowledge.
>
> Investigate size, containment, connectivity and selective emphasis as alternative representations of scope.
>
> 2. Questions and geography
>
> Preserve interpretive questions as attributed interpretations. My own formulations can be introduced alongside them.
>
> Distinguish historical originating questions from present interpretive anchors. An approved source passage supports interpretation; it does not independently establish that an inferred question was historically articulated.
>
> Continue investigating angular position and proximity. Alphabetical meridians provide a construction baseline, but the question-oriented geography should explore additional dimensions of the questions and subjects represented.
>
> Spatial projection has no operation capable of establishing semantic relationships, rank, causality or historical provenance.
>
> 3. Discovery forms
>
> Retain the finding concerning the influence of the case template.
>
> Develop a representation contract capable of accommodating heterogeneous discoveries, including distinctions, mechanisms, relationships, decompositions, absences, capabilities, creations and questions.
>
> These are examples of possible expressions, rather than a compulsory classification system.
>
> Investigate this during C4 and reconcile existing editorial representations at C6 through the established approval process.
>
> Preserve Related. Not equivalent. as an expression of my intellectual practice.
>
> 4. Visitor questions
>
> Support questions originating from different sources, including my work, attributed interpretations, generative proposals and visitors themselves.
>
> Visitor-introduced questions can operate within temporary local perspectives. Persistent collection requires an independently authorized consent and storage operation.
>
> A visitor perspective has no capability to alter canonical knowledge.
>
> 5. Construction scope
>
> Extend the question-field research specimen to the remaining five published investigations.
>
> Evaluate whether its construction accommodates the differences between them without forcing artificial similarities or unsupported historical accounts.
>
> Compare the resulting compositions, density, label behavior, navigation, motion and mobile experience.
>
> 6. Authority boundary
>
> Prepare a reviewable proposal for structurally separating agent development capabilities from owner-controlled release authorization.
>
> Identify GitHub administrative and bypass privileges, branch protection, merge authorization and Cloudflare production deployment capabilities.
>
> Explain which permission changes require my intervention. Preserve preview development, testing and reversible construction work.
>
> The authority to alter the production authorization boundary remains separately controlled.
>
> Checkpoint
>
> Record these as refinements of the existing C2–C3 research, with architectural implications for C4 and editorial implications for C6.
>
> Preserve the current specimens and PR ancestry. C3 remains open for my evaluation of the actual experience. No integrated landing or production release is approved.

### What the rulings decide, and what they leave open

- **Decided.**
  - Question-oriented geography stays the intended direction.
  - Ring size and dotted connections stay, as experiments.
  - Interpretive questions stay, attributed to whoever interpreted.
  - "Related. Not equivalent." stays, as the owner's practice.
  - The specimen extends to all nine published investigations.
- **Not decided.**
  - The final spatial composition.
  - Any discovery classification. The forms named are examples.
  - Any persistent collection of visitors' questions. That needs its own consent and storage authorization.
  - Any change to the authority boundary. Claude prepares a proposal only, and changes no permission.
- **Recorded as.** Refinements of the C2–C3 research. The architectural implications go to C4, the editorial implications to C6. They are listed in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#the-owners-c3-rulings-of-14-december-refinements-of-the-c2c3-research).

### How they are carried out

All of it is on the same branch (`579c435` and the records after it):
- **Scope.** A question sits within any number of broader questions, at any depth, with no circles. Size, connection, containment and emphasis are compared as views of those relationships.
- **Anchors.** Each work is placed by one present interpretive anchor. A historical originating question is admitted only with a record made at the time; none is available. The owner's own wording is admitted with its record, beside an interpretation. An interpretation no longer says who asked; the first two versions did, and that is corrected.
- **Angle.** Two angle studies sit beside the alphabetical baseline. Every projection is tested as read-only.
- **Discoveries.** A representation contract with no list of forms is proposed for C4, in [DEC-13-EXPRESSIVE-INTEGRITY](DEC-13-EXPRESSIVE-INTEGRITY.md#a-representation-contract-for-heterogeneous-discoveries-c4-investigation-ruled-14-december). C6 reconciles the cases through approval.
- **Visitor questions.** Perspectives come from four sources. A visitor's own question stays in the page only.
- **Scope of the specimen.** All nine investigations, with the first four one choice away. The comparison is in DEC-13-LIVING-SPIRAL.
- **Authority boundary.** A proposal only: [DEC-14-AUTHORITY-BOUNDARY](DEC-14-AUTHORITY-BOUNDARY.md).

## The owner's adoption of Structural Revision v3, Origination (14 December)

*Received on 14 December, after the C3 rulings above were carried out (PR #57 head `b78eb69`). Recorded before implementation, on the same branch, `claude/question-field-1797258795`. The two documents are private and are kept in `private/directives/`, which git ignores; this repository names them and does not quote them.*

### The adoption, verbatim

> Adopt PC-WD-04 Structural Revision v3 — Origination, and its accompanying revision register as the consolidated refinement of the master directive.
>
> Section 3.3 establishes the site-wide editorial and construction language for orange as idea origination and an introduction to my why/how. It includes specific requirements for the homepage, all nine investigations, Practice, About, Notes, publications, Observatory, Atlas, further experiences, collaboration, contact and shared surfaces.
>
> It supersedes the earlier automatic accent-turn convention while preserving authored expressions, approved factual records, existing functional color roles and artistic spectral richness.
>
> Reconcile I44 alongside I01–I43. Editorial selection and presentation occupy separate capability boundaries from historical origination, question provenance, authorship, factual support and release authorization.
>
> Develop the origination comparison within the current C2–C3 research. Compare the actual existing presentation, an origination-led alternative and a selective ordinary-text treatment while holding factual content constant.
>
> The proposed passages are candidates for construction and editorial review. Preserve the specific character of each work and the possibility of introductions through observations, questions, experiences, intentions and creative impulses.
>
> Continue from the current verified successor of PR #57, preserving ancestry through PRs #56, #55 and #54. Incorporate the changes into the existing C0–C10 gates.
>
> The expressive-integrity addendum and both earlier structural replacement registers remain applicable.
>
> Bring meaningful composition and editorial decisions forward through actual rendered specimens. C3 remains open for my review; existing release authorization boundaries remain in force.

### Sources and their provenance

- PC-WD-04 Structural Revision v3, Origination: SHA-256 `53b5ff8166ee4e60962e48371d33a16b5dac5d5fa80d1aae762b399b5d2fe780`. It names Structural Revision v2 (`de63d5c3…`) as its input and the original master (`b93bfcb5…`) as its basis.
- Its revision register, R3-01 to R3-29 and the I44 contract: SHA-256 `cb81ae4296b8c64cdc2b2efe28082d404366c527107c79cc9f9a29dbed3216bc`.
- Both earlier replacement registers remain applicable. The first-pass register is still not available in this environment, as recorded above.
- **The directive's own candidate passages are not reproduced.** It offers a candidate introduction for each of the nine cases. AGENTS.md keeps PC-WD-04 private and out of publication copy, and the specimen pages are publicly reachable (noindex). So the specimens on those pages use exact spans of the approved case text, or a candidate attributed to Claude. The directive's own candidates appear only on the owner's private review page. The owner can authorize their use on the specimens.

### How it is carried out

Recorded in [DEC-14-ORIGINATION](DEC-14-ORIGINATION.md): the I44 reconciliation, the inventory of the orange already on the site, the origination study, and the gates.

## The owner's Creative and Experiential Amendment, proposed for review (15 December)

*Received on 15 December, with PR #57 at `5f2e710`. It is recorded here before implementation, on the same branch, `claude/question-field-1797258795`. The amendment is private. It is kept in `private/directives/`, which git ignores, and this repository names it without quoting it. Its own status line reads "Proposed for owner adoption", so it is adopted as a **proposed refinement for owner review** within C0–C10. It is not yet a ruling that supersedes anything.*

### The owner's message, verbatim

> Adopt the supplied PC-WD-04 Creative and Experiential Amendment as the proposed refinement for owner review within the existing C0–C10 work.
>
> Reconcile it against the current branch before implementing. Identify what already exists, what requires a localized extension, and what genuinely remains missing.
>
> Do not begin another restructuring, comprehensive audit, parallel design system, or duplicated review architecture.
>
> Reuse the existing materials, typography, construction, interaction, evidence and editorial infrastructure.
>
> Produce the three integrated C3 specimens using actual website content and working components. Translate the supplied visual references into their operative compositional principles rather than reproducing them literally.
>
> Preserve the living interactive field, question geography, content authority, accessibility requirements, evidence contracts, existing decisions and release boundaries.
>
> Work toward maximum expressive capability with minimum implementation variation.
>
> Report concise findings, localized changes, working visual specimens, verification and decisions requiring my judgment.

### Sources and their provenance

- PC-WD-04 Creative and Experiential Amendment (dated 15 December 2026; baseline PR #57 at `5f2e710`). SHA-256 `ccb513babf6634c202478606a45f21bd13422c88bd5bdbd781d85cf11ffde47e`. Kept as `private/directives/PC-WD-04-creative-experiential-amendment.md`.
- **Visual references.** The owner sent eight images in the same session, after the message, with no text. They are the amendment's art-direction specimens. They are private, are not committed, and are named here only by their SHA-256 prefixes:
  - `94d5082a`: the visitor at the centre of six destinations;
  - `9a92dd2c`: a homepage rendering;
  - `9581308a`: four modes of engagement;
  - `da2f5107`: four uses of colour;
  - `1f923d46`: six compositions;
  - `02b1e49d`: an Atlas card;
  - `bb569072`: an accumulation instrument;
  - `7a0ff676`: communicative intention at the centre of six capabilities.

  The specimens translate the operative principles of these images, not their pixels. [DEC-15](DEC-15-CREATIVE-AMENDMENT.md#the-visual-references-principles-taken-and-content-left-out) lists what was taken from each image and what was left out.
- **Its candidate wording is not reproduced.** The amendment names a candidate introduction that it calls newly proposed and unapproved. That text is private PC-WD-04 material, and the specimen pages are publicly reachable, so it appears only on the owner's private review page. The owner can authorize its use on the specimens.

### How it is carried out

Recorded in [DEC-15-CREATIVE-AMENDMENT](DEC-15-CREATIVE-AMENDMENT.md):

- the reconciliation, under three headings: what exists, what needs a localized extension, and what is missing;
- the three integrated specimens;
- the instrument contract;
- what each slice reused, changed and left open.

## C3 · decide with the specimens

### 1. The specimen pages speak to the owner, not to visitors

**Ruled 14 December:** named attribution where authorship matters; public documentation intelligible to an unfamiliar visitor; namespaced study identifiers; decided items moved to a decision history ([rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)). The options below are kept as considered.

- **Context.** The spiral page says "Name: yours, approved 13 December.", "Zone: proposed, pending your review." and "the words are yours". The field-studies page opens its first open item with "Decided 13 December", repeating its own lead. The spiral page's "S01–S05 above" means console studies that appear only when JavaScript runs, while `/system/` uses S01–S05 for different specimens.
- **Why.** A noindex page is still publicly reachable, so any visitor is told the zone names are theirs (EI4, EI7). The copy is the assistant's, on unmerged branches.
- **Options.** (a) Third person, "the owner's", as the field-studies page already does. (b) Keep "you" while the page is a review instrument, and change it at C5. For the codes: qualify the reference, or give one set a prefix. The codes come from the directive, so renaming them is the owner's call.
- **Touches.** Specimen copy only.
- **Recommendation.** (a), and qualify the codes without renaming them.
- **Ledger.** C1-D-053, C1-D-046, C1-D-054.

### 2. What the spiral's shape may be read as

**Ruled 14 December:** altitude expresses conceptual development, not rank, importance, completion, chronology or exclusive classification; no section is permanently classified into one zone; placement for navigation is kept apart from intellectual relationships; "baseline form" and "experiments in form" replace "published form" and "hypothesis"; the reading paths and their crossings are clarified ([rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)). The fact needed below is answered. The options are kept as considered.

- **Context.**
  - Height follows the order of the owner's decision 4 of 13 December, which describes the spiral as "emerging from the dense, heterogeneous material of what exists, rising through the structures of how we understand it, and opening into what else is possible." The order from bed to crown is the owner's. Which section sits in each zone is the assistant's proposal, and no record says what the order means for a section placed in it, so the zones can read as a ranking or a sequence.
  - The two reading paths are drawn as a double helix, which suggests that cases at the same height are paired.
  - The *Explore possibilities* lens is called "a bounded hypothesis", but what it changes is one drawing parameter: how far the body opens, from 60% to 160%.
  - The source panel's title, "What this is made of", introduces a list of evidence classes.
- **Why.** The construction register says what each element must not be read as. The page's own text does not always say it, so a visitor sees the shape without its limits (epistemic integrity; EA5).
- **Options.** (a) One caveat line each, drafted from the register: "A zone is where a section sits in the figure, not a ranking or a sequence of the work"; the paths "share no case"; the lens "changes the drawing, not the work". (b) Rename the lens for what it does. (c) Leave the specimen wording until C5.
- **Fact needed.** What a section's height means to the owner, and so whether a case study can span zones. This joins the open zone-grouping decision in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-decisions-still-open).
- **Recommendation.** (a) now. Whether to rename can wait for the C5 landing.
- **Ledger.** C1-D-049, C1-D-050, C1-D-051, C1-D-052.

### 3. F3's function, and the stale labels on /system/

**Ruled 14 December:** F3 is a conceptual construction study of relationships among the three domains of inquiry; its overlap expresses coexistence and the possibility of traversing domains; the path communicates traversability, not a universal sequence, and its turns carry no established meaning without the owner's direction; each element is classified by its communicative function. The type label and F1's naming are corrected; the Threshold correction stays on PR #54's branch ([rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)). The options below are kept as considered.

*Revised 14 December after the owner's rulings: "F3 must be evaluated according to its intended function before being classified as art or diagram." "P8 remains an interpretation, not an established principle of my practice." "Keep the Threshold correction within its appropriate branch."*

- **First question: what is F3 for?** The record already holds the owner's answer at one level. Decision 3 of 13 December develops "F3's domains as the intellectual organization of the environment". Decision 4 asks for "one continuous environment, not three stacked objects or a flat diagram". Those settle the domains' role in the spiral. They do not say what F3 is for as a figure of its own on `/system/field-studies/`, or what its path is for. Classifying the path as art, diagram or expressive figure waits for that answer.
- **Context.**
  - F3's own copy makes two claims. Its *States* say "The fibers, the path and the point of overlap are art; the path does not describe a case." Its *Changes* say "A diagram instead of a field: flat, labelled and slower. It explains the practice instead of mapping the site." Its canvas label reads "one inquiry path through all three".
  - The domains, the path, its single loop and the ring at the overlap are all in the owner's second reference image. The meaning given to the loop, P8's "*returned to this*", is the assistant's interpretation. "Explains the practice" is the assistant's observation (DEC-13-FIELD-STUDIES, *Observed*). Neither is the owner's statement.
  - Ringed points and the ember line mean a destination and a stated order in F1 and F2, and an overlap and an unstated course in F3.
  - F1 names one section ("the Observatory") differently from the destination list beside it ("Experiments").
  - On `/system/`, the type specimen is still labelled "System-font specimen / no licensed typeface claimed", under a sample set in Montserrat, on a page that names Spline Sans and Montserrat.
- **Why.** A figure's construction intention should be the owner's, stated as such (EI6). Marks that change meaning between adjacent figures, and names that differ within one figure, invite false readings (EI7).
- **Options for F3, once its function is stated.**
  - (a) If it is a diagram of how the practice is organized: say what it is drawn from, in the owner's words, and treat the path as part of the diagram.
  - (b) If it is a study of the spiral's organization: say so, with the domains named and the path described as the reference's course, without a meaning.
  - (c) If it is an expressive figure: label it as art, and cut "explains the practice".
- **Other corrections.** F1's name and the type label are corrections of stale or inconsistent text; the candidate wording is in the ledger. The ring in F3 can be clarified in text, or drawn with a different mark (a C3 design change).
- **The Threshold caption (C1-D-037) is not part of this decision on this branch.** It is true on `main`, where the Threshold still renders, and stale only on the PR #54 stack. It stays with PR #54's branch, `claude/living-field-integration`, and is decided there.
- **Recommendation (AI).** None on F3 until the owner states its function. Correct the type label and F1's name.
- **Ledger.** C1-D-043, C1-D-044, C1-D-045, C1-D-036. C1-D-037 is assigned to PR #54's branch.

### 17. Where a work sits: question-oriented placement

**Ruled 14 December** ([verbatim](#the-decisions-verbatim)): "Continue developing question-oriented spatial representation as the intended organization of work within the exploratory field. Retain reading order as an independent navigational operation." The question field stays a research specimen; no integrated landing is approved. The ruling chose none of the options below as written. It takes (a) as the direction and keeps (b)'s reading order as an operation of its own. It answers (c) with: "The ability to represent an inquiry spatially is independent of whether its originating question was documented contemporaneously." The options are kept as considered.

**Continued 14 December** ([C3 rulings](#the-owners-c3-rulings-of-14-december-the-question-field-continues)): "Retain the question-oriented geography as the intended direction. … I am not yet approving the final spatial composition." A work is placed by a present interpretive anchor, which is kept distinct from a historical originating question.

*Added 14 December, at the owner's [direction](#the-owners-direction-of-14-december-c2-refinement-and-c3-continuation). Decided with the question field specimen on `/system/question-field/` (branch `claude/question-field-1797258795`, draft PR #57).*

- **Context.**
  - In the living spiral, each case sits on its reading path's strand, at a height set by its order in the path.
  - The question field places four investigations instead by the domain their originating question concerns. It draws each investigation's later questions, discoveries and changes across the domains.
  - It compares four arrangements: the reading-order baseline, placement by originating question, one investigation across the domains, and a visitor's question. The meaning and limits of each mapping are on the page and in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-directed-refinement-14-december-question-oriented-organization).
- **What the construction showed.** Claude's observations, for the owner to weigh:
  - Where a work starts is not where it comes in the reading.
  - Inquiry moves both up and down between domains. One case records a change becoming part of what exists.
  - Every discovery is written as a distinction, which may reflect the case template as much as the work.
  - Next questions exist in the records only as limits or as what would be done differently.
  - A visitor's question can gather work across both paths. Every such link is a proposal.
- **Why it matters.** Placement is an editorial claim about the work (PC-WD-04 §10.3). It must not rank or classify (the rulings of 14 December). It must keep the reading paths as traversals (the direction).
- **Options.**
  - (a) **A work's place follows its originating question.** The paths travel through the field and no longer place anything. This needs an originating question for every case shown, in the owner's words or approved by the owner.
  - (b) **Keep reading order for the figure; offer the question field as a way of looking.** For example, a lens or an arrangement a visitor chooses, beside the spiral. The paths keep placing the cases in the default view.
  - (c) **Hold until the questions are the owner's.** Two of the four originating questions here, and all four open questions, are Claude's reconstructions. The owner could supply or approve them for some or all nine cases before choosing (a) or (b).
- **Facts only the owner can supply.**
  - The originating questions for claims operations ("Where do the problems surface?") and Vote Huntsville ("Does the official information answer residents' questions in the order they arise?"), whose wording is Claude's.
  - Whether each element's domain reads true.
  - Whether the other five cases' questions can be stated.
  - Where visitors' questions may come from: the owner's own, collected with consent, or none.
- **Related choices** (the page's retain/change/reject table, with Claude's recommendation on each):
  - a question across two domains, joined;
  - recorded and reconstructed steps drawn differently;
  - angle as separation only;
  - a visitor's question turning work to the front;
  - an optional field for originating and next questions in the case records (it would change released records, so it goes through a release);
  - the new `proposed` kind of link in the construction language.
- **What a change touches.**
  - *Construction:* the spiral's recipe.
  - *Content:* new questions, in the owner's words.
  - *Case records:* only if the schema gains a questions field.
  - *Interface:* nothing until C5.
- **Recommendation (AI).** (c), then (a): ask for the owner's originating questions first, because placement by question is only as good as the questions. Keep (b)'s reading-order view as the baseline in the meantime. This is a recommendation, not a decision.

## C5 · the landing

### 4. The homepage's names for things

- **Context.**
  - One case goes by four names on the homepage: "brand trust" in the proof line, a descriptor, "Customer trust research" in the link, and "Customer research" in the *Related. Not equivalent.* list. Nothing tells the reader they are one case. The civic case does the same.
  - The fold gives all nine cases one origin, "Every case study here began where two related things had been taken for one", and says it twice.
  - The call to action promises an unconditional result in bold ("I'm who you call: I find what is driving it"), on a site that says "The investigation comes first, even when it confirms what you expected".
  - The field's hidden destination text reuses the search descriptions.
  - The lead was written under the 8 December H1.
- **Whose words.** The proof line and the lead are the owner's, so the ledger asks about them. The fold sentence, the call to action and the descriptions have no authorship record.
- **Questions for the owner.** Which name each case goes by on the homepage. Whether the lead stays under the new headline, and on which page.
- **Candidates.** State the fold sentence as a way of reading the cases ("can be read as"), and say it once. Change one verb in the call to action, "find" to "investigate", and use bold only if that line is the takeaway. Give each field destination its own line in the site map.
- **Ledger.** C1-A-007, C1-A-003, C1-A-012, C1-A-014, C1-A-004, C1-A-008, C1-A-009, C1-A-017.

## C6 · site-wide

### 5. One case template for every kind of work

- **Context.** All nine case studies run the same frame of about seventeen sections, which was built around the claims investigation. The rest of the work does not fit it:
  - **The experiment.** The AI accessibility case lists "Not chosen: Rely on the accessibility agent alone", but relying on the agent alone was the condition the experiment tested.
  - **Survey labels.** The method profile's labels ("From whom · Sample", "How it was gathered · Mode") fit the one study that drew a sample.
  - **Observed, interpreted, decided.** These three layers are filled by rule. Civic's *Observed* is a method. Telematics' *Decided* is an option its record marks as recommended, not adopted. Knowledge publishing's three layers come from different workstreams.
  - **Labels.** "What I saw" labels actions on all five pages that use it, and "How I knew" and "How I know" sit one word apart in every contents list.
  - **Civic.** Infrastructure that volunteers built is framed as a study ("From whom · Sample"). Its title, "Participation ≠ access.", is an approved pattern and stays.
- **Why.** The addendum asks that different kinds of work keep different forms within one design system and one evidence contract (EI5). Where layers are misassigned, the frame also states something the record does not (EI7).
- **Options.**
  - (a) A section set for each kind of work, built from text the records already hold: investigation, operational change, organizing, experiment and resource.
  - (b) Keep one frame, but let a case name its rows in its own terms or skip them ("What was examined"), and fill the layers only from statements explicitly typed for them.
  - (c) Keep the frame, and correct only the misassigned layers and the labels.
- **Touches.** Interface, in `src/reading/`. Records change only where a case needs a field it lacks.
- **Fact needed.** Which kind each case is, in the owner's terms.
- **Recommendation.** (b) now. (a) is worth testing on the experiment and civic cases, where the misfit is largest.
- **Ledger.** C1-B-020, C1-B-030, C1-B-040, C1-B-022, C1-B-033, C1-B-041, C1-B-038, C1-B-004, C1-C-001, C1-C-011, C1-C-016, C1-C-020, C1-C-032, C1-C-039, C1-C-040, C1-C-043.

### 6. Status tags that claim more than the page's own limits

- **Context.**
  - The knowledge binder's header says "In use · Given to every new hire"; the same page says "Distribution, not use or effect."
  - Enterprise AI says "Recurring · Now run every year". What recurs is the innovation team's sprint, not the synthesis the case is about.
  - The automation case says "six people use the shortcuts", and elsewhere that use was not measured.
  - Claims says "In use 2+ years" without showing that this is the practitioner's own account, although the record stores that basis.
  - Civic prints "$20,000" six times, set beside the distinction so that the grant reads as its result.
- **Why.** Epistemic integrity, and the evidence rules: a status says what is known and on what basis.
- **Options.** The ledger has a candidate for each:
  - a status kind that does not assert use ("Distributed");
  - naming whose practice recurs ("The sprint now runs every year");
  - "adopted" in place of "use";
  - the stored basis shown beside the tag ("my account");
  - the grant stated once, as the organization's recognition, after the implementation sentence.
- **Touches.** Case records, and for the binder a schema value.
- **Fact needed.** Whether any record shows the binder in use.
- **Ledger.** C1-C-033, C1-C-004, C1-C-023, C1-C-025, C1-B-018, C1-B-031, C1-B-003.

### 7. First-person reflections an assistant drafted

- **Context.** The draft records show that the "What I'd do differently" lines on Enterprise AI and Telematics were drafted by an assistant as proposed reflections and released almost verbatim. Across five cases, the reviewer found that every such line is an imperative record-keeping lesson, four of them shaped "Do X, so Y". The Trust case's line repeats a recommendation Sami made at the time.
- **Why.** Weak authorial presence (EI4) and truthful attribution: these lines are the section a reader takes for Sami's own reflection. Merging the release approved publication; it did not establish who wrote them.
- **Options.**
  - (a) Confirm a line as the owner's own.
  - (b) Replace it in the owner's words. The Telematics page already holds a lesson particular to it, in its Limitations.
  - (c) Drop the section from a case where nothing particular is to be said.
  - (d) Disclose on the page that a line was drafted with assistance, which is the owner's choice.
- **Touches.** Case records.
- **Ledger.** C1-C-008, C1-C-019, C1-B-028. The two lines rated strong, C1-B-019 and C1-B-039, are useful contrasts.

### 8. Who did what

- **Context.**
  - On Claims, "What I did" heads text that reports leadership's decision and partners' work.
  - Civic blends shared and individual work.
  - The accessibility case's credit table puts three people in one column, and its prose leaves out Sami's specific decisions.
  - "7 teams · Teams I worked with as a lead and coach" can read as leading all seven.
  - One step marked "Shared" describes only Sami's actions, and another marked "My part" describes a shared channel.
  - "Audited" drops the two colleagues the same page credits.
- **Why.** AGENTS.md: name Sami's actual part, never weaken it by default, and preserve contribution credit (EI4).
- **Facts needed.** The owner's account of each item. The ledger proposes wording only where the records already say it.
- **Touches.** Case records and one interface heading.
- **Ledger.** C1-B-011, C1-B-035, C1-B-042, C1-B-043, C1-C-005, C1-C-010, C1-C-027, C1-C-044, C1-C-045.

### 9. Repetition the templates create

- **Context.**
  - "Client and partner records are confidential" is printed 18 times on Claims and six times on each of three other cases.
  - "Figures are rounded" sits under statements that contain no figure.
  - A contribution is restated in five or six template slots.
  - A hero caption prints its sentence twice.
  - One interpretation, "The question moved from the app to the program", is presented as a change in three places.
- **Why.** Rhetorical formula (EI2). The identical "Inspect source" notes also suggest per-statement sources that do not exist (EI7).
- **Options.** Show a case's source once, and attach each limitation only where it applies. Only the interface changes; the records stay as they are.
- **Recommendation.** Approve as a batch.
- **Ledger.** C1-B-015, C1-C-009, C1-C-051, C1-B-012, C1-B-025, C1-B-024, C1-C-015, C1-C-018.

### 10. Figures whose form says more than the record

- **Context.**
  - Claims draws its process as a clock face, with 48 ticks and equal arcs per stage, for a linear process whose record holds no durations.
  - Trust's figure says "the same attribute, asked two ways" over two different attributes.
  - Enterprise AI's pair, "38 proposals ≠ 8 challenge areas", is true by arithmetic; the record's distinction, and the deck's, is "38 proposals ≠ 38 needs".
  - Before-and-after panels reuse each case's opening pair as the "before" state.
  - Enterprise AI's "Try it" control switches between 38 dots and eight placeholder names, and shows nothing the line above it does not already say.
- **Why.** Representational superficiality (EI6): the shape makes a claim the record does not.
- **Options.** The ledger has a candidate for each: remove the dial, or caption it (order only; arc length is not duration); use one attribute in both items; set the pair to the record's wording.
- **Touches.** Figures, which are interface. The Enterprise AI pair also touches its case record.
- **Ledger.** C1-B-013, C1-B-023, C1-B-005, C1-C-002, C1-C-022, C1-B-032, C1-C-003.

### 11. The practice, defined more than once

- **Context.**
  - *Show* has four definitions: on Practice from the deck, on About in the owner's 10 December clause, on Work with me, and in the deck itself.
  - Two "My practice brings together…" sentences list different things. About's version was approved verbatim on 8 December.
  - Practice and Work with me each describe "six" stages: two different sixes, under nearly the same sentence.
  - About carries eleven statements of what Sami does before its first evidence. The reader test DEC-10 called for was not run.
- **Whose words.** Several are the owner's, so the ledger asks and does not reword.
- **Questions for the owner.** One governing definition per move, with the others presented as what the move looks like on a given page, or align them? Should the G3 reader test (five people new to the site) run before anything on About folds?
- **Ledger.** C1-A-035, C1-A-045, C1-A-034, C1-A-022, C1-A-036, C1-A-040, C1-A-041.

### 12. Work with me implies a consulting history

- **Context.**
  - "Typical length" gives ranges from 60–90 minutes to 2–6 months.
  - "Consulting brings me…" is in the present tense.
  - A recognition is listed as a demonstration of a practice area.
  - The page description names the entry points DEC-08 retired.
  - The published case studies are employment, volunteer and assignment work.
- **Why.** Unclear provenance (EI7). The service pages are where a hiring reader checks claims against the record.
- **Facts needed.** Whether past consulting engagements exist, and whether the durations are estimates.
- **Options.** If the durations are estimates, retitle the column "Expected length". If no engagements exist, put the consulting sentence in the conditional, in the order of the list before it.
- **Ledger.** C1-A-048, C1-A-051, C1-A-047, C1-A-052, C1-A-044, C1-A-049, C1-A-054.

### 13. The footer says one thing twice

- **Context.** The owner's new process paragraph (implemented 14 December) ends "The website itself is part of that investigation." Two paragraphs earlier, *The idea* ends "The website is part of the inquiry."
- **Question for the owner.** Keep both, or drop the earlier sentence so that the owner's paragraph carries the point?
- **Ledger.** C1-E-007, and C1-E-001 (implemented).

A separate **privacy check** on About: one career band combines a distinctive descriptor, a formal role title, two assignment titles and a named internal programme. No record shows that DEC-10's combination check was applied to it. The check is the owner's (C1-A-031). This record adds no detail.

Smaller corrections at C6, each with candidate wording in the ledger:

- stale descriptions (C1-A-032, C1-A-052);
- reader-facing wording for system terms (C1-A-057, C1-A-060);
- one spelling made consistent across the site (C1-A-059);
- the structured-data topic list (C1-A-016);
- the About note on the role title (C1-A-026);
- the Next note (C1-A-029).

## C7 · writing

### 14. Field Notes and the illustrations

- **Context.**
  - One excerpt quoted on Field Notes is not in the published manuscript.
  - The Pushkin source names neither the text nor its translator.
  - "Drawn by hand" describes a fixed Bézier curve.
  - The page promises that every recovered text will be published; the writing workflow says a piece may stay unpublished.
  - The only third-person pronoun for Sami on the public site has no record behind it.
  - Invented fragments sit under `/notes/`, where the owner's real field notes will go.
- **Facts needed.** The Pushkin text and edition, and whose English it is. Whether the pronoun is the owner's.
- **Options.** The ledger has candidates. Routes are canonical, so a namespace change for the fragments waits until the first real field note publishes.
- **Ledger.** C1-A-062, C1-A-065, C1-A-068, C1-A-069, C1-A-070, C1-A-064, C1-A-063, C1-A-076, C1-A-079.

## C8 · the Observatory, the intro and the Atlas

### 15. Relationships drawn without saying what they are

- **The connections field on `/lab/`.**
  - Positions are hand-placed and drift with the pointer.
  - All 36 links from a case to a topic say "touches".
  - "The earlier work it grew from" claims a lineage that no link draws.
  - "Maps my own work" describes six points.
  - The page description says "Their contents are invented" of a page that opens with real work.
  - The asterisk key and the state names differ from `/system/`.
- **The intro drawing.** At step 3, nine cases sit around the question with signals along spokes. A source comment says the spokes are not relationships; no visible text says so, including the text version.
- **The Atlas fixture.**
  - A relationship is typed "shares-question" with a tag overlap of 0.000.
  - "Repeated request" is titled from a script that records one request.
  - A category-mismatch tag sets a position that nothing in the script supports.
  - The map's accessible description and its visible paragraph describe its lines differently.
- **Why.** EI6 and EI7. Important relationships need an equivalent in text, and directed relationships must not become undirected claims (AGENTS.md).
- **Options.** The ledger has candidates. Retyping an Atlas relationship is an editorial decision about a synthetic fixture. A fourth line in the intro's text version comes from the source comment. The Observatory card ("Optional, and invented.") is reframed as DEC-13 already records.
- **Ledger.** C1-D-002, C1-D-003, C1-D-005 to C1-D-009, C1-D-013 to C1-D-018, C1-D-022, C1-D-024, C1-D-025, C1-D-028, C1-D-033, C1-A-013, C1-A-078, C1-A-081.

## C9 · evaluation

### 16. What readers found

The footer says that no experiment has been evaluated with readers, and that whether they help understanding is an open question. That sentence changes only after a C9 round has run, and then says what was found. About's stacking question (decision 11) is a candidate task for the same round.

- **Ledger.** C1-E-003, C1-A-022.

## Review queue: assumptions the owner has not authorized

**Ruled 14 December** ([rulings](#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)): 1, 2, 4 and 7 revised; 3, 5, 8, 9, 10 and 11 accepted with the stated conditions; 6 restricts C3's blockers to matters consequential to construction. The tables below are kept as they stood when the owner ruled.

These are the eleven assumptions listed in PR #56, in its numbering, placed here at the owner's request on 14 December. The assistant introduced each one while building this step. Implementing an assumption does not authorize it. Each stays as it is until the owner rules, and any of them can be reversed.

### New editorial or epistemic rules

These change what a category, a status or a check means. They need the owner's ruling before they govern anything.

| # | The assumption | What it would make a rule | Where it is in force now | The owner's ruling so far |
|---|---|---|---|---|
| 1 | "Unrecorded", a sixth origin beside the owner's five | That the lack of an authorship record is a status of its own | The ledger (115 entries), AGENTS.md, DEC-13 | **Constrained, 14 December:** "“Unrecorded” must not imply unsupported, invented or invalid. Absence from the available records establishes a limitation of the records, not necessarily of the claim." Applied to the ledger's definition, AGENTS.md and DEC-13. Whether to keep the category: open. |
| 2 | A separate approval field with four values (wording-approved, release-approved, merged, unmerged) | That a merge approves publication but not authorship, and that a release approval and a merge are different kinds of approval | The ledger; AGENTS.md | Open. The principle that approval establishes provenance is the owner's; the four values are not. |
| 4 | What the ledger test enforces | That a reviewer may only ask about the owner's own words, never propose rewording them, and that nothing counts as implemented without a recorded owner decision | `tests/editorial-ledger.spec.ts`, which runs in CI; AGENTS.md describes it | Open. |
| 7 | Gate and acceptance statuses | That C1 is "ledger complete", and that EA2, EA7 and EA8 pass | DEC-13 records | Open. These are the assistant's assessments of its own work. |

### Necessary for implementation

These are choices without which the ledger could not have been built. They make no rule, and each could be redone differently.

| # | The assumption | Why it was needed | What would change it |
|---|---|---|---|
| 3 | The origin given to each entry, read from the records: the DEC records quoting the owner, the release records, the draft records, and whether `main` holds the excerpt | Every entry needs an origin. "Factual-record" means a released case record whose sentence-level drafting is unrecorded, not that the owner wrote it. | The owner's correction of any entry; a fuller record of who drafted what. |
| 5 | The gate given to each entry, and the grouping into sixteen decisions | Each proposal needs a place to be decided. | The owner regrouping or re-gating. |
| 6 | "The appropriate checkpoint" read as C3 for the whole set, with only decisions 1–3 holding up work | The set had to be brought somewhere. | The owner naming another checkpoint. |
| 8 | The ledger's scope: the build at `accee64`, without the private Field Notes capture, the deep dives or private drafts | Private material is out of public review. | Adding surfaces. |
| 9 | The method: four AI reviewers with fresh contexts, and the parent session for the footer, header and 404 page. Batch A hit a rate limit after writing its full output, which was checked against the source and used. | The review had to be done by someone. Their agreement is correlated: it is not independent confirmation. | A human reading. |
| 10 | The owner's supplemental source checks recorded as supplied; their pages were not opened here | The network blocks those hosts. | Opening them. |
| 11 | The owner's paragraph shows wherever the shared footer does; the earlier sentence that repeats it was left and asked about (decision 13) | The footer is one component. | Decision 13. |

## Passages to protect

The reviewers rated 107 entries strong. The ones most at risk from a site-wide edit, because a template change could flatten them:

- the telematics behavior-reading method (C1-C-013);
- the automation case's table of what the shortcut fills and what stays with the person (C1-C-024);
- the binder's authorship table (C1-C-035);
- the Claims map of who contributed and who decided, and its trace marked by who acted (C1-B-010, C1-B-016);
- the civic table of what Sami built apart from what was done together (C1-B-034);
- the AI accessibility case's limits, and its record of what was planned against what ran (C1-B-045, C1-B-046);
- the Atlas caveats (C1-D-012, C1-D-019, C1-D-020);
- F2's "share no case" (C1-D-042);
- the encoding statement on *Reveal the hidden work* (C1-D-031);
- the spiral's fixtures, labelled "not an observation" (C1-D-056);
- the footer's hypothesis and status line (C1-E-002, C1-E-003);
- the owner's new process paragraph (C1-E-006).

## Not in this record

- Entries already settled: 103 recorded, most of them strong, plus the one implemented.
- Proposals not named above, which stay in the ledger with their gate.
- Anything about the owner's private reflections or creative origins, which stay private until the owner supplies and approves wording.
