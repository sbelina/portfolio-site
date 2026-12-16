# DEC-13 · Authorship and expressive integrity in the C0–C10 gates

*13 December 2026. Branch `claude/expressive-integrity-1797197667`, a successor of PR #55 started from its verified head `accee64`. PR #55 and PR #54 are unchanged and stay open as development milestones.*

*Nothing here is merged or deployed. One piece of public copy changes on this branch, at the owner's direction of 14 December: the footer's process paragraph ([C1-E-001](#implemented-the-footers-process-paragraph)). No case record, release approval or route changes. Every other proposed revision in the ledger is a candidate for the owner's review; the significant ones are brought together in [DEC-14](DEC-14-EDITORIAL-DECISIONS.md).*

## What governs this step

### The addendum (received 13 December; private)

The owner supplied a research memorandum, *Producing Curiosity: Authorship and expressive integrity*, as an implementation addendum to PC-WD-04. It is a private development handoff, not an article by Sami Belina:

- a copy is kept in the gitignored `private/directives/` folder, next to the master directive;
- no public copy is made, and its private material is not quoted here: the owner's reflections and possible creative origins stay out of this repository until the owner supplies and approves their wording;
- SHA-256 of the copies used: addendum `710a6ec017e48fcb3b54ffb5ec42e9fa6d180835914acd45fe01c8222849f83d`; master directive `b93bfcb5459febabf90601383447574c9daf8a439f827e074bf2978b312e692f`.

The owner's instructions with it, 13 December:

- "Read it alongside PC-WD-04 as a research-backed developmental addendum. Incorporate its requirements into the existing C0–C10 checkpoints rather than establishing a competing roadmap."
- "The objective is to preserve and develop my intellectual, linguistic, aesthetic and creative identity throughout Producing Curiosity. Evaluate expressive integrity alongside computational integrity, epistemic integrity and accessibility."
- "Continue from the current verified head of PR #55, preserving its ancestry, discoveries and validated implementation."
- "Do not optimize against AI detectors or mechanically remove vocabulary. Investigate whether editorial and construction decisions preserve specificity, intention, authorship and the diversity of the work."

Earlier the same day the owner asked that #54 and #55 be kept as milestones rather than merged because their checks pass, and set the review criteria below.

### The owner's instructions of 14 December

- The footer: "For C1-E-001, replace the existing process paragraph with this wording" (implemented; [below](#implemented-the-footers-process-paragraph)). "Retain the separate implementation disclosure and publication approval requirements. AI participation is an intentional part of this experiment. The disclosure should communicate the division of intellectual, editorial and technical responsibilities rather than simply acknowledge that generated wording exists."
- The sources: "Record these as supplemental verification performed outside your environment. Preserve your original access limitations." (R04, R05 and R08, [below](#research-sources-r01r16-what-could-be-checked-here).)
- The audit: "Distinguish owner-authored language, owner-approved language, collaboratively developed language, factual records and independently generated proposals. Expressive integrity should protect my capacity to continue developing my thinking and language."
- Approval: "Previous approval establishes provenance and protects against unauthorized revision; it does not make every approved expression permanently immutable."
- The decisions: "Bring forward the significant editorial decisions together, with their context and rationale, at the appropriate checkpoint. Preserve the current branch ancestry and release safeguards." ([DEC-14](DEC-14-EDITORIAL-DECISIONS.md).)

### The owner's rulings of 14 December, on opening PR #56

Verbatim:

- "Do not make further editorial changes in response to automated feedback without my approval."
- "“Unrecorded” must not imply unsupported, invented or invalid. Absence from the available records establishes a limitation of the records, not necessarily of the claim."
- "P8 remains an interpretation, not an established principle of my practice."
- "F3 must be evaluated according to its intended function before being classified as art or diagram."
- "Keep the Threshold correction within its appropriate branch."
- "Do not merge or deploy. We are moving from implementation verification to editorial adjudication."

The owner also placed the eleven assumptions listed in PR #56 in the review queue, split into those necessary for implementation and those that set new editorial or epistemic rules ([DEC-14](DEC-14-EDITORIAL-DECISIONS.md#review-queue-assumptions-the-owner-has-not-authorized)).

### The owner's rulings of 14 December on C3 and the assumptions

After reading the C3 review, the owner ruled on decisions 1–3 and on all eleven assumptions, and asked that the rulings be recorded before implementation. They are quoted in full, with the owner's supporting tables and the record's provenance, in [DEC-14](DEC-14-EDITORIAL-DECISIONS.md#the-owners-rulings-of-14-december-on-c3-and-the-assumptions). The owner's framing: "the implementation is beginning to confuse the intellectual organization of the environment with the information architecture of the website. Those should inform one another without becoming equivalent." What was carried out: [C3 rulings implemented](#c3-rulings-implemented).

**Precedence.** The addendum adds requirements to the gates in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#gate-ledger-pc-wd-04-13); its last column carries them. It does not replace the master directive's spatial direction, the owner decisions, the evidence, privacy and release rules, accessibility, the typefaces and semantic colours, or the intro contract. It authorizes no change of branch topology, merge, deployment or publication.

## Four review criteria

The owner's words, 13 December: "Passing CI establishes technical stability. The remaining work concerns intellectual, aesthetic and experiential fidelity." Every gate reports these separately. A result under one says nothing about another, and none is combined into a score.

| Criterion | The owner's question | How it is checked here | Who decides |
|---|---|---|---|
| Computational integrity | "Does the system behave according to its governing principles?" | Tests of stated invariants (identity, finite geometry, forward clocks, lens and experiment isolation), frame measurements, the build and the suites, each tied to a revision. | The checks, reported as run. |
| Epistemic integrity | "Are evidence, interpretation, representation and possibility appropriately distinguished?" | Evidence kinds in the subject (artistic, mathematical, schematic, observed, hypothetical); the C1 ledger's origin field; the evidence rules; claims compared with released records. | Review, then the owner for anything public. |
| Expressive integrity | "Does the work retain your particular voice, creative intentions and intellectual identity?" | The seven dimensions below, recorded as observations with a disposition, never as a probability. | **The owner.** An assistant's review is evidence for the owner, not approval. |
| Accessibility | (standing requirement) | Automated checks (axe, palette contrast, keyboard paths in the suites) and manual checks, reported separately. | Automated checks alone do not establish conformance. |

## The expressive-integrity dimensions

A synthesis for review, not a validated scale or an authorship classifier. Each item gets a disposition, **strong**, **revise**, **unreviewed** or **not applicable**, with its rationale and evidence.

| ID | Dimension | The question asked of a passage, page, visual or interaction |
|---|---|---|
| EI1 | Linguistic uniformity | Does syntax or cadence repeat whatever the subject? |
| EI2 | Rhetorical formula | Does a familiar pattern supply substance, or only framing? |
| EI3 | Semantic generality | Could it describe almost any practitioner or project? |
| EI4 | Weak authorial presence | Can a reader tell whose judgment and contribution it expresses? |
| EI5 | Structural homogeneity | Are different kinds of work forced into one template? |
| EI6 | Representational superficiality | Does a visual or interaction have a construction intention someone can inspect? |
| EI7 | Unclear provenance | Can observations, claims and interpretations be traced and told apart? |

Working rules taken from the addendum:

- No detector scores, probabilities, banned-word lists or punctuation rules. Word frequencies are observations, never targets.
- Plain language, accessibility-oriented wording, non-native English and neurodivergent expression are never treated as artificial.
- Nothing is manufactured to look human: no invented anecdotes, uncertainty, mistakes or awkwardness.
- The owner's wording and authored work are protected from revision without the owner. Approval records provenance; it does not fix the words for good. The owner may develop their language at any time (14 December), and the ledger keeps what a change replaced.
- Meaningful contrasts and deliberate triads stay: the governing headline is a deliberate three-part proposition.
- Different kinds of work may keep different forms, within one functional design system and one evidence contract.
- Visual and computational elements need a construction intention. Art need not be instrumental, but it is labelled as art.

## C0 baseline for this cycle

### Revisions

| Ref | Head | Checked |
|---|---|---|
| `main` | `33a83bc` | Unchanged. |
| PR #54, `claude/living-field-integration` | `76b8a03` | Unchanged; an ancestor of `accee64`. |
| PR #55, `claude/field-studies-1797177000` | `accee64` | Unchanged. Its checks on `accee64` completed green on 13 December: `build` success and Cloudflare Workers Builds success. GitHub reported it mergeable, with no reviews. |
| This branch | from `accee64` | Adds documents, the ledger and its test; one runtime change, the footer paragraph the owner supplied on 14 December. |

**Test counts are historical evidence for `accee64`, not results for this branch:** the full Chromium suite passed 496 tests twice; the spiral spec 19; Atlas 22; studio 11; inquiry studio 1; `check:deploy` passed. This branch's own checks are under [Verification](#verification).

### Sources and authority

| Source | Governs | Status | Kept |
|---|---|---|---|
| Owner decisions in chat, recorded verbatim in the DEC records | Whatever they decide; they win where they meet a directive | Binding | Public records |
| AGENTS.md | Working rules, privacy, evidence and release boundaries, design tokens | Binding | Repository |
| Evidence rules, release workflow (`content/public-release.json`, `scripts/release.ts`) | Every factual claim; case records are digest-bound | Binding; not superseded | Repository |
| PC-WD-04 master directive (12 December) | The H1, the spiral, Explore and Read, motion, lenses, weather; gates C0–C10, A01–A15 | Adopted 13 December | Private |
| Authorship and expressive-integrity addendum (13 December) | Review criteria and requirements added to C0–C10 | Adopted 13 December as an addendum | Private |
| Website directive v2.1 and the deck foundation | Homepage order and shares, case grammar, labels, imagery | Binding where PC-WD-04 does not speak | Repository |
| Design-system documents | Tokens, typefaces, semantic colours, motion | Binding | Repository |

### Owner decisions still open at C0

- The C3 decisions listed in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-decisions-still-open) (studies to retain, zone grouping and accent, the Read route form, the weather-note wording, Selected Work paths).
- The ledger's proposed revisions: none changes until the owner chooses. The significant ones are gathered, with the gate each is due at, in [DEC-14](DEC-14-EDITORIAL-DECISIONS.md).
- ~~How the footer should describe AI assistance in the writing, not only in the code.~~ Decided by the owner, 14 December ([below](#implemented-the-footers-process-paragraph)).
- Whether to recover, in the owner's own words, the creative origins the addendum names as possible sources. Nothing is drafted for them.

### Research sources (R01–R16): what could be checked here

The addendum cites sixteen sources and asks that any source that cannot be opened be recorded as such. **None of the source pages could be opened from this environment:** its network policy refuses every one of their hosts (13 December, DNS refusal for all sixteen links). Web search was used instead to confirm what indexes, abstracts, publishers' summaries and preprints state. That checks citations and headline findings; it is not a reading of the papers.

| ID | Source | Result of the check |
|---|---|---|
| R01 | Jakesch, Hancock & Naaman, *Human heuristics for AI-generated language are flawed*, PNAS 120(11), 2023 | Confirmed: six experiments, 4,600 participants; self-presentations in professional, hospitality and dating contexts. |
| R02 | Reinhart et al., *Do LLMs write like humans? Variation in grammatical and rhetorical styles*, PNAS 122(8), 2025 | Confirmed through the university's summary and the preprint: present participial clauses at 2–5×, nominalizations at 1.5–2× the human rate. The journal text itself was not seen. |
| R03 | Russell, Karpinska & Iyyer, *People who frequently use ChatGPT for writing tasks are accurate and robust detectors of AI-generated text*, ACL 2025 | Confirmed: five frequent users' majority vote misclassified 1 of 300 articles. |
| R04 | *When Human Writing Looks Artificial: Perceived AI-Likeness as a Property of Text* (2026) | **Not found here.** No record under this title in this environment's searches. **Outside this environment** (owner's supplemental check, 14 December): Tatiana A. Litvinova and Olga V. Dekhnich; DOI 10.18413/2313-8912-2026-12-3-0-1. |
| R05 | *What Distinguishes AI-Generated from Human Writing? A Rapid Review of the Literature* (2026) | **Partly here.** Found as a preprint (Preprints.org, January 2026); the journal publication and the count of 40 studies were not confirmed here. **Outside this environment** (owner's supplemental check, 14 December): published 8 February 2026 by Georgios P. Georgiou in *Big Data and Cognitive Computing* 10(2), 55, DOI 10.3390/bdcc10020055; the published review includes 40 studies. |
| R06 | Wilson & Rose, *A Genre, Scoring, and Authorship Analysis of AI-Generated and Human-Written Refusal Emails*, BPCQ, 2025 | Confirmed: generated texts were formulaic and largely followed the same moves, whatever the audience. |
| R07 | Doshi & Hauser, *Generative AI enhances individual creativity but reduces the collective diversity of novel content*, Science Advances 10(28), 2024 | Confirmed. |
| R08 | *The shrinking landscape of linguistic diversity in the age of large language models*, Nature Human Behaviour, 2026 | Confirmed here: more than 880,000 texts. The addendum says three studies, the preprint four; the journal's own count was not seen here. **Outside this environment** (owner's supplemental check, 14 December): the published abstract (PubMed 42637911) reports three studies, seven datasets and more than 880,000 texts; the preprint describes four studies. The two versions are kept distinct: cite the published one. |
| R09 | Liang et al., *GPT detectors are biased against non-native English writers*, Patterns, 2023 | Confirmed: seven detectors; more than half of the non-native essays tested were flagged as generated. |
| R10 | Nielsen Norman Group, *Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts*, 2025 | Confirmed. The full title is longer than the addendum's. |
| R11 | Goree, Doosti, Crandall & Su, *Investigating the Homogenization of Web Design: A Mixed-Methods Approach*, CHI 2021 | Confirmed: about 200,000 images from 10,000 sites; growing similarity, layout most. The interview count was not seen. |
| R12 | *Looks Good, But Is It Usable? Evaluating Usability in AI-Generated Mobile User Interfaces*, CHI EA 2026 | The record exists (DOI registry). Its findings were not seen. |
| R13 | Fogg, *Stanford Guidelines for Web Credibility*, 2002 | Confirmed, with guidelines seen in part (verifiability, a real organization behind the site, ease of use). |
| R14 | NIST AI 100-4, *Reducing Risks Posed by Synthetic Content*, 2024 | Confirmed: provenance tracking and synthetic-content detection. |
| R15 | Raj, Berg & Seamans, *The artificial intelligence disclosure penalty*, Journal of Experimental Psychology: General 155(4), 2026 | Confirmed: 16 preregistered experiments, 27,491 participants; mediated by perceived authenticity. |
| R16 | Park et al., *Bridging Gulfs in UI Generation through Semantic Guidance*, CHI 2026 | Confirmed. |

**Supplemental verification, 14 December.** The owner reopened the three disputed sources outside this environment (with ChatGPT) and supplied the results above. They are recorded as the owner's check, not as checks made here: this environment still could not open any of the sixteen pages, and its own results stand beside the owner's in each row.

Nothing on the site depends on these sources. If any of them ever supports public copy, read the paper first.

## C1 editorial ledger

The ledger is [`editorial-ledger.json`](editorial-ledger.json). It holds 248 entries for the built site at `accee64`, across 34 routes: every prerendered page, the shared header and footer, the 404 page, the metadata files, the structured data and `llms.txt`. The significant decisions it raises are gathered in [DEC-14](DEC-14-EDITORIAL-DECISIONS.md).

### How it was made

- **Reviewers.** Four reviewers, each an AI model starting from a fresh context with read-only access, took a share of the routes:
  - A: the landing, profile, practice, service, contact and writing pages;
  - B: the Work collection and four cases;
  - C: five cases;
  - D: the Observatory, the Atlas, `/system/` and the two specimens.

  The parent session reviewed the shared footer, the header and the 404 page itself (E).
- **The brief.** Each reviewer had:
  - the seven dimensions;
  - the evidence rules;
  - the register of owner-approved wording;
  - the text of every route as built.

  Its rules: introduce no names, invent no facts, figures or quotations, and propose wording only from facts already on the page or in its record. Where a better sentence would need a new fact, the entry names the fact instead. No detection, no scores, no vocabulary lists.
- **Excerpts.** Every excerpt was copied from its source file, and the test still checks that each one is there.
- **Merging.** The parent merged the batches and set each entry's provenance from the records:
  - the DEC records that quote the owner;
  - the released case records;
  - the draft records that show where an assistant proposed wording;
  - for anything else, whether `main` contains the excerpt.

### Provenance and approval

*Revised 14 December under the owner's rulings 1–3 ([DEC-14](DEC-14-EDITORIAL-DECISIONS.md#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)); the ledger is now schema version 2, and its header records the migration.* The ruling: "Represent authorship, factual support, editorial approval, release approval and implementation status independently." So each entry carries them as separate fields. A sentence can be collaborative, factually supported, editorially approved and not yet published at once.

**Authorship.** Origin is one of the owner's five categories, or null where no record says who wrote the passage. The owner, ruling 1: "Unrecorded provenance describes a limitation of documentation. It is not an authorship category or judgment of validity." A second field says how well the origin is documented, and assigned origins stay provisional where the records are indirect (ruling 3).

| Origin | Meaning | Entries |
|---|---|---|
| owner-authored | The owner's own words, as given | 16 |
| owner-approved | Drafted by someone else; the owner approved the exact wording | 1 |
| collaborative | Developed between the owner and an assistant; the owner chose, corrected or directed the wording | 18 |
| factual-record | A released case record, bound by digest; sentence-level drafting is not recorded | 69 |
| generated-proposal | Drafted by an assistant without the owner's wording | 29 |
| *none (null)* | No available record says who wrote it | 115 |

| Origin documentation | Meaning | Entries |
|---|---|---|
| documented | A record says who wrote it | 46 |
| provisional | Assigned from indirect records: collaborative and factual-record | 87 |
| none-found | No record found; origin is null | 115 |

**Approvals, publication and support.** Migrated mechanically from the single approval field of version 1.

| Property | Values | Entries |
|---|---|---|
| Editorial approval | approved (a record approves the exact wording) · none recorded | 29 · 219 |
| Release approval | approved (in a digest-bound release record) · not applicable | 82 · 166 |
| Publication | merged (the owner's merge approves publication, not authorship) · unmerged | 228 · 20 |
| Factual support | not assessed: the C1 review assessed expression and provenance, not support | 248 |
| Implementation status | recorded · proposed · ruled · deferred · implemented | see below |

The 115 passages with no authorship record are mostly interface and page copy merged before anyone recorded who drafted what. They are not thereby unsupported, invented, invalid, or an assistant's. Only the owner's memory or the session histories could recover their origin, and the ledger does not guess.

### What it found

| | |
|---|---|
| Dispositions | strong 107 · revise 137 · unreviewed 2 · not applicable 2 |
| Status | recorded 103 · proposed 129 · deferred 15 · implemented 1 (C1-D-037 deferred to PR #54's branch, 14 December) |
| Owner decision needed | 144 |
| Gate | C3 24 · C5 15 · C6 150 · C7 17 · C8 41 · C9 1 |
| Dimension | EI1 9 · EI2 13 · EI3 18 · EI4 38 · EI5 34 · EI6 44 · EI7 92 |

Counts locate the work; they do not measure it. Most findings concern provenance and representation, not phrasing:

- status tags, labels and descriptions that say more than their records (EI7);
- one case template used for every kind of work (EI5);
- first-person reflections an assistant drafted, and blurred contributions (EI4);
- figures whose form claims more than the record (EI6).

Repeated formula comes mostly from templates printing the same sentence in several slots, not from the writing of single sentences (EI1 and EI2, 22 entries together). The passages the reviewers rated strong are the specific ones: tables of who did what, stated limits, encodings that say what they do not measure, and the owner's own sentences. [DEC-14](DEC-14-EDITORIAL-DECISIONS.md#passages-to-protect) lists the ones a template change could flatten.

### What the test holds

`tests/editorial-ledger.spec.ts` checks the ledger against the source:

- every entry has every field, with values from the stated sets; origin is one of the owner's five categories, or null with "none-found";
- every excerpt is still in its source file unless the owner's decision implemented a change; then the new text must be in the source, and a replacement must have removed the old text;
- every route exists in the build;
- a proposal for the owner's own words is a question or a clearly labelled alternative ("Alternative for the owner’s decision:"), never an unlabelled rewrite (ruling 4);
- a proposal waits for the owner, and a ruled or implemented entry records the owner's decision.

Ruling 4: "Tests protect approved language against unauthorized changes. They must not prevent reviewers from proposing clearly identified alternatives." The test protects by holding each excerpt to its source; it does not stop the owner, and it does not stop a reviewer from offering an alternative the owner can take or leave.

### Implemented: the footer's process paragraph

C1-E-001 observed that the footer disclosed AI assistance in the code and in structure, but not that assistants also draft wording. The owner decided on 14 December and supplied the paragraph, now in `src/components/ExperimentNote.tsx`:

> My writing, research, observations and creative interests inform the development of Producing Curiosity. I work with AI to investigate questions, explore relationships, develop language, construct experiments and implement ideas. I direct the inquiry, challenge interpretations, examine what is produced and determine what carries forward. The website itself is part of that investigation.

It replaces: "My writing, research and observations inform the design. Agents suggest structures and connections; I review their interpretation. We build small examples, inspect them, record sources and uncertainties, and revise." The implementation paragraph ("developed with LLM assistance") and the approval sentence ("published only after my approval") are unchanged, as the owner asked, and `tests/experiment-note.spec.ts` checks all three without JavaScript. The paragraph is recorded as owner-authored (C1-E-006). One consequence went back to the owner: *The idea* now makes the same point a sentence earlier (C1-E-007).

## C1/C6 observation: every discovery is written as a distinction (14 December)

*Sami Belina, 14 December: "Determine whether this pattern originates in my work, its editorial representation, the case-study template or their interaction. … Record this as a C1/C6 expressive-integrity observation with implications for C2–C4. It does not authorize rewriting existing cases." The finding came from building the question field ([DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-directed-refinement-14-december-question-oriented-organization)). This section is Claude's investigation and interpretation, for the owner's judgment (EI2 rhetorical formula, EI5 structural homogeneity). No case is changed.*

**The observation.** All nine published cases open their "relationship discovered" with the same form, an accented `==X ≠ Y.==`:
- Delivered ≠ verified
- Agreement ≠ trust
- 38 proposals ≠ 38 needs
- Usability ≠ recommendation
- Voting categories ≠ residents' questions
- Automation ≠ judgment
- Repetition ≠ judgment
- Available ≠ findable
- Same quarter ≠ same tag

**Where it comes from: the evidence in this repository.**

| Possible source | What the record shows | Who |
|---|---|---|
| The work | Whether the investigations themselves found distinctions cannot be settled here: the case texts were written afterwards, and contemporaneous records are private. The case bodies do describe other kinds of finding, listed below. | Not determinable from the public record |
| The owner's representation of the work | The owner's portfolio deck already pairs four cases this way: "agreement ≠ trust · delivered ≠ verified · 38 proposals ≠ 38 needs · passing checks ≠ accessible" ([deck foundation](../design-system/DECK-FOUNDATION.md)). "Related. Not equivalent." is the owner's intellectual signature (AGENTS.md). The repository's first import, on 28 October under the owner's account, already proposes a "Delivered ≠ Complete" pattern. The owner adopted "Delivered ≠ verified" on 23 November, and approved the ≠ title pattern on 7 December ([DEC-07](DEC-07-APPLIED-RESEARCH-AMENDMENT.md)). | Owner-authored deck; owner decisions |
| The case template | The schema, added on 30 October under the owner's account and with no record of who wrote the code, names the field `relationshipDiscovered`. That name presupposes the discovery is a relationship. Every case must also carry a `visual` with a left and a right term, so a binary pair is required whatever the finding. Every card draws "a structure drawing with its ≠ pair" (C1-B-001). | Unrecorded authorship (the code); the structure is a template constraint |
| Drafting within the template | Five of the nine pairs were first written in Claude's commits between 23 and 30 November, extending the deck's four to the later cases: Usability ≠ recommendation, Repetition ≠ judgment, Available ≠ findable and Same quarter ≠ same tag. Voting categories ≠ residents' questions predates them (first import). They were published when the owner merged. A generated line gives all nine cases one origin ("Every case study here began where two related things had been taken for one", C1-A-012, EI5 *revise*). | Generated proposals, owner-approved for publication |

**Interpretation (Claude's, for review): it is the interaction.** The form starts in the owner's own framing: the deck, and the signature "Related. Not equivalent." A template then requires it of every case, through a field named for relationships, a mandatory two-term visual and a card that draws the pair. Drafting extended it from the deck's four cases to all nine. Each layer reinforces the others, so the published form alone cannot show whether a given case's finding was a distinction or something else.

**The case bodies record other forms of discovery.** Under the ≠ headline, the texts describe findings of different kinds (Claude's reading):
- Claims operations: *a mechanism of timing* ("a question of when sufficiency was checked").
- Telematics: *a measured contrast between two instruments* (SUS against NPS).
- Enterprise AI: *a grouping* (38 proposals into eight challenge areas).
- Operational automation: *a decomposition* (most of each entry identical).
- Knowledge publishing: *an absence* (nonvisible and cognitive disabilities not represented).
- Vote Huntsville: *a mismatch of organization* (sorted by office, asked by step).

The ≠ form makes these read as one kind.

**Can the content architecture accommodate other forms?**
- *Partly.* `relationshipDiscovered` is free text, and statements already separate epistemic kinds: direct observation, measured result, interpretation and the rest.
- *But the structure favors one form.* The field's name, the required two-term `visual`, the card's ≠ drawing and the accent styling all presume a binary distinction.
- *The visual is not wholly uniform.* The composition enum (boundary, comparison, network, revision) gives some variety, but every composition still carries a left and a right term.
- *No case needs to change for this to be addressed.*

**Implications (not authorized changes):**
- **C1/C6.** The owner's decision on whether the ≠ form should remain universal, characteristic or optional. Related: decision 5 (one case template for every kind of work) and C1-A-012.
- **C2.** The question field calls these elements discoveries, never distinctions. Each shows a *form* only as Claude's interpretive reading, marked as such, and never as a property of the case.
- **C3.** Whether discovery marks in a figure should vary by form, once forms are recorded with the owner's approval and not inferred.
- **C4.** A content-model extension to test, not adopt:
  - an optional, typed discovery form (distinction, mechanism, grouping, measurement, absence, decomposition, sequence and others), each with its own representation;
  - a `visual` that is not always a pair.

  It should be tested against heterogeneous records, including creative and exploratory kinds, which I03 and I07 already ask to keep their own grammar. Changing released case records would go through a release.

## A representation contract for heterogeneous discoveries (C4 investigation, ruled 14 December)

*Sami Belina's C3 ruling 3, 14 December ([verbatim](DEC-14-EDITORIAL-DECISIONS.md#the-owners-c3-rulings-of-14-december-the-question-field-continues)):*

> "Retain the finding concerning the influence of the case template. Develop a representation contract capable of accommodating heterogeneous discoveries, including distinctions, mechanisms, relationships, decompositions, absences, capabilities, creations and questions. These are examples of possible expressions, rather than a compulsory classification system. Investigate this during C4 and reconcile existing editorial representations at C6 through the established approval process. Preserve Related. Not equivalent. as an expression of my intellectual practice."

*Claude's proposal for C4 follows. Nothing is adopted. No case record, schema, card or figure changes now.*

**The finding is retained.** The interaction described above stays the record of where the ≠ form comes from: the owner's framing, a template that requires it, and drafting that extended it.

**The earlier implication is corrected.** The C4 implication above proposed "an optional, typed discovery form (distinction, mechanism, grouping …)". A typed list of forms would be a compulsory classification by another name. The ruling sets examples, not categories, so the contract below has no list of forms.

### Principles

1. **The finding comes first.** A discovery is its statement, in the case's approved words, with its evidence. Everything else is optional.
2. **How it is expressed is open.** The expression's label is free words, such as "a distinction", "an absence" or "a way of working", written by whoever expresses it and carrying their provenance. No list of allowed labels exists, and no label is required.
3. **The structure describes the parts, not a type.** An expression may hold:
   - terms, for something related or distinguished (any number, not always two);
   - steps, for a mechanism or a sequence;
   - parts, for a decomposition or a grouping;
   - what was expected and not found, for an absence;
   - what now exists, for a creation or a capability;
   - what it opens, for a question.

   An expression may combine these, or hold none.
4. **A drawing shows only what the expression holds.**
   - An expression with no structure is drawn as its statement alone, never as an inferred pair.
   - A two-term drawing appears only when the expression holds two terms and the owner approved them.
   - The ≠ glyph is kept for distinctions the owner approved as distinctions.
5. **"Related. Not equivalent." stays the owner's.** It remains an expression of the owner's intellectual practice: the site's signature and the ≠ titles the owner approved. The contract keeps it as one expression among others, and never as the template's default.
6. **Provenance stays apart.** For the expression, as for questions, these are recorded separately:
   - who expressed it (the case's words, the owner's, Claude's reading);
   - whether it is approved;
   - what evidence supports it.

### A shape to test at C4

This is not code and not adopted. It shows what the contract would hold, beside the existing `relationshipDiscovered`, not in place of it:

```ts
type DiscoveryExpression = {
  statement: string                     // the finding, in the case's approved words
  evidence: readonly string[]           // statement ids, as now
  expression?: {
    label?: string                      // free words; never an enum
    terms?: readonly string[]           // related or distinguished terms, any number
    steps?: readonly string[]           // a mechanism or sequence
    parts?: readonly string[]           // a decomposition or grouping
    absent?: string                     // what was expected and not found
    made?: string                       // what now exists: a creation or capability
    opens?: string                      // a question the finding opens
    wording: 'case' | 'owner' | 'claude'
    approval: 'owner' | 'none'
  }
}
```

### Tested against the ten discoveries in the question field

The specimen shows one reading for each discovery, in free words (`form`). The table below sets each reading beside the parts the shape would hold. All of it is Claude's reading, for review.

| Case | Statement (approved) | Claude's reading of how it is expressed | Parts it would hold |
|---|---|---|---|
| Claims operations | Delivered ≠ verified | a mechanism of timing: when sufficiency was checked | terms (2); steps (when the check happens) |
| Telematics | Usability ≠ recommendation | a measured contrast between two instruments | terms (2) |
| AI accessibility | Automation ≠ judgment | a limit of an instrument | terms (2); made (*human in the lead*) |
| Vote Huntsville | Voting categories ≠ residents' questions | a mismatch of organization | terms (2); parts (several offices behind one question) |
| Brand trust | Agreement ≠ trust | a separation within an instrument | terms (2) |
| Enterprise AI | 38 proposals ≠ 38 needs | a grouping | parts (eight areas) |
| Operational automation | Repetition ≠ judgment | a decomposition | parts (identical fields; security inputs and choices) |
| Knowledge binder | Available ≠ findable | a gap in findability | absent (one place to look) |
| Knowledge publishing (tags) | Same quarter ≠ same tag | a mechanism of matching | steps (a report matches spellings) |
| Knowledge publishing (audit) | published ≠ representative | an absence | absent (nonvisible and cognitive disabilities) |

What this shows (counted from the table):
- Two of the ten readings need only two terms (telematics, brand trust).
- Three hold two terms and something a pair cannot hold: steps, parts or something made.
- Five need no pair at all, only parts, steps or an absence.
- Every one is written with ≠ in the case. Two of them (the knowledge binder and the representation audit) report what was missing.
- No reading needed a category the shape does not have, and none needed a list of forms.

### What reconciles at C6, through approval

Each of these is the owner's decision at C6. Released case records change only through a release:
- whether `relationshipDiscovered` keeps its name;
- whether the `visual` two-term pair stays required;
- whether the card's ≠ drawing is drawn only for distinctions the owner approved;
- which of the cases' ≠ titles and accents stay as the owner's expression.

## C3 rulings implemented

*Recorded first, implemented after, in separate commits on this branch ([the rulings](DEC-14-EDITORIAL-DECISIONS.md#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)). The rulings were recorded in `c8b13ff`, the ledger and its test changed in `431e84d`, and the specimens changed in the commit after it.*

Each change below carries out a ruling. Where a ledger candidate matched the ruling, the entry is marked implemented with its new text, and the ledger test holds that text to the source. Nothing was changed in response to automated or AI review alone. All new wording is a proposal for the owner's review, like all specimen copy.

**Decision 1: voice and identifiers**

- *Named attribution* replaces direct address and "the owner" in public specimen copy:
  - the spiral's sources lines ("Domain name: Sami Belina, 13 December 2026.", C1-D-053);
  - the accent item ("the words are Sami Belina’s");
  - both specimen kickers, the two pages' descriptions in `src/content/site-map.ts`, and the `/system/` construction kicker;
  - F3's facets and its column in the comparison table.
- *An AI interpretation labelled as one:* F3's echo of About's guiding principle now reads "An interpretation, offered for review" (C1-D-047). The quoted principle is unchanged.
- *Namespaced identifiers:* the console's legends and status lines read **Spiral · S01**–**S05**, and the Still open item names **Spiral · S01**–**S08** (C1-D-054). The `/system/` specimen headings read **Construction · S01**–**S05**. The short codes stay in the records and the code. F1–F3 are unique and unchanged.
- *Decision history:* both specimen pages have a Decision history section before Still open. Each decided item moved there with its date and Sami Belina's name (C1-D-046 on the field studies). On the spiral page the zone question became a 14 December entry, and a narrower open item remains: where each destination is placed for navigation.

**Decision 2: what the spiral's height means**

- *Height is development, not classification:*
  - the Examine form lens line, the zones' sources lines and How it is built (F3 · Organization) say so;
  - the reading alternative opens its domains with a paragraph on what height means, ending "Decided by Sami Belina, 14 December 2026." (added beside the zone descriptions, which are unchanged; C1-D-049).
- *Placement apart from relationships:*
  - `spiralZones` is now `spiralPlacements`, documented as a position for navigation that classifies nothing;
  - in the model, the placement's source and the `places` link's rationale say so, and the test checks it (evidence stays hypothetical, space spatial);
  - the inspector, the Inspect understanding lens and the figure's per-height link lists name the placement as navigation;
  - the inspector shows a stated membership before the placement.
- *The reading alternative restructured:* the three domains with their descriptions and no links, then every destination apart from them in the site's order, each saying where the figure places it, then the paths and the stated relationship. The no-JavaScript test checks both halves.
- *Reading paths:* the double helix is kept and explained in the reading alternative and in Trace connections. Each strand holds one path's cases in reading order, the height follows that order and ranks no case, and where the strands cross is drawn, not stated (C1-D-050).
- *Vocabulary:*
  - "baseline form" replaces "published form", and "experiment in form" replaces "hypothesis" (C1-D-051) in the control, its status lines, How it is built, the CSS class (`pc-spiral-experiment`), the comments and the tests;
  - "Sources, construction and interpretation" replaces "evidence for each part" and titles the inspector's panel (C1-D-052).

**Decision 3: F3**

- *A conceptual construction study:* F3's label, its column in the comparison table and its Changes facet now say so. "It explains the practice" is gone.
- *Classified by element:* a new Elements facet says what each element communicates (C1-D-043):
  - the overlap is diagrammatic;
  - the ring marks the overlap and is not a destination (C1-D-044);
  - the path shows traversability, not a required sequence, and its turns carry no stated meaning;
  - the fibers are art.
- *In the model:* the path's crossings into each domain are schematic and spatial, never semantic; its exact course stays artistic (tested).
- *In the spiral:* the "In the spiral" facet says the spiral develops this model spatially and developmentally.
- *F1's naming:* "the Atlas of Inquiry is one of the Experiments pages", and the arrow runs from Experiments (C1-D-045).
- *The typeface label:* "Headline sample in Montserrat; alphabet in Spline Sans; both under the SIL Open Font License" (C1-D-036).
- *The Threshold:* C1-D-037 is deferred to PR #54's branch; nothing changed here.

**Not changed:** the headline and its proposed accent, the zone descriptions, the S1 baseline marker, F1–F3's codes, the zones' order and camera, the figure's geometry and the stills. Under ruling 6, every C3 ledger entry concerns a construction specimen, so none was moved to another gate. Under ruling 5, gate assignments stay reversible.

## C2 interaction review

The addendum's interaction review, applied to the spiral specimen at `accee64`. The extended lens contracts are in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#lens-contracts-c2-pc-wd-04-71).

| Interaction | The failure to avoid | The specimen now | Open |
|---|---|---|---|
| Hover and focus | Glow with no information | Hovering or focusing a point holds its label still and the inspector names it; every point is a native link, reachable by keyboard. | Screen-reader pass (A08). |
| Lens | A colour switch only | Each lens draws something different and states what it shows (tested); the contracts say what stays and what is left out. | Whether the page's own lens text says what is left out (C1). |
| Navigation | Moving decoration with invented destinations | Destinations come from the site map; paths from `workPaths`; arrows from stated relations. | Modified clicks and Back on the specimen (A03). |
| Motion | Identical loops | Own clocks per strand, bounded ripple, glides that deform rather than cut; pause; reduced motion holds a still. | Comfort judged by a person (A09). |
| Zoom | Magnifying an image | Each zone has its own camera; points keep identity across fields of view (tested). | 200% browser zoom and 320px (A08). |
| Weather | Implying prediction | Observed or labelled synthetic; one value per fixture; "predicts nothing". | A real Worker-to-weather request on an authorized preview (A10). |
| Investigation | A set reveal presented as discovery | The studies are authored variations, labelled Spiral · S01–S08; the one open operation is a bounded experiment in form with Restore (named so 14 December). | Nothing further on the specimen. |

## C3 construction register

Every element of the spiral, what it is for, its evidence kind and what it must not be read as (EI6). The kinds are the ones carried in the subject (`src/construction/living-spiral.ts`). Geometry and motion are art: they carry no data. The parameters are in the [parameter sheet](DEC-13-LIVING-SPIRAL.md#parameter-sheet-art-deterministic).

| Element | Built from | Intention | Kind | Not to be read as |
|---|---|---|---|---|
| The bed: strata, bodies of material, dust | Nested strata dense toward the root; three small swept families; seeded dust | What exists, as dense and varied material with relationships not yet drawn out (decision 4) | Art | A dataset, a count, or disorder as a judgment |
| Currents (S02) | Streamlines of a steady field: swirl, a gentle inflow, a vortex per body | The material visibly feeding the rise | Art (a mathematical field, measuring nothing) | Flows of people, money or information |
| Strands | One profile point swept from bed to crown, each on its own clock | One continuous rise through all three zones; identity kept | Art | People, cases or careers |
| Bold and fine strands (S05) | Width and brightness | The optical range of the owner's references (decision 6) | Art | Importance or emphasis on content |
| Lattice and graduated rings | A counter-wound lattice and rings in silver and steel | How we understand it: frames, measures, structures | Art | A particular method or taxonomy; the rings have no units |
| Crown: spectral rings, fibers, filaments | Dotted rings, fraying strands, filaments in the wind | Opening into what else is possible; fraying, not closing | Art | Outcomes or predictions |
| Returns (S03) | Six threads from the crown to the bed | A possibility can become a condition again | Art | A recorded cycle or a causal loop between particular items |
| Risers | Grains drawn up, changing material as they rise | Material transformed by the rise | Art | Data points |
| The ember line | One line from the bed to the crown, in the turn colour | The inquiry rising through the zones | Art (hidden in Inspect understanding, so it is never mistaken for a statement) | A measured path or a particular investigation |
| Destination points | Routes from the site map, placed on the spiral | Navigation: every point is a real link | Link: schematic. Place: art. Placement height: hypothetical, for navigation | A ranking, a classification, or a claim about the destination |
| Reading paths and case rings | `workPaths` orders, drawn as a double helix | Sami Belina's two curated reading orders; each strand holds one path, rising in its reading order | Order: schematic. Shape: art | Anything stated by the helix's shape, crossings or nearness; a case's height ranks nothing |
| Stated arrows | The site's stated relations | The only relationships the figure claims | Schematic | Evidence strength |
| Placement leaders | Dashed steel leaders | Where each destination is placed so it can be found (navigation) | Hypothetical, pending review | A classification or a stated relationship (ruled 14 December) |
| The three zones' heights | Bands along the axis, named in Sami Belina's words | The development of understanding: what exists, how we understand it, what else is possible (ruled 14 December) | Names: schematic. Bands: art | Rank, importance, completion, chronology, or a classification of the site's sections |
| Zone hazes | Zone tone; density from humidity | The zones as regions of one environment | Art, driven by an observed or synthetic value | Air quality or any measured field |
| Weather mapping | Observed conditions through the Worker, or a labelled fixture | Temperature turns the spectrum by up to three of twelve steps; humidity thickens haze and bed; wind sways axis and fibers | Input: observed or synthetic. Mapping: art | A forecast; colour is not a temperature scale |
| Time trails | Each strand 1.4 s earlier by its own clock | Rates differ | Model time | History or observation time |
| Possibilities outline | The baseline form in dashed steel | The baseline an experiment in form is compared against | Hypothetical, bounded | A plan, a prediction or a tested hypothesis |
| Core haze (S05) | A faint light up the axis, strongest at the waist | A source for the brightest marks | Art | Insight or importance |
| Spectral palette | A twelve-step spectral ramp whose lightness rises and falls | Spectral richness kept (decision 6) | Art | A measurement scale: nothing is encoded, so there is no legend |
| Viewpoints (S01) | A change of projection | Seeing the form as rings within rings, or as heights | View only | A change in the subject |

### The question field (14 December)

At Sami Belina's direction of 14 December, the question field on `/system/question-field/` places four investigations by the questions they investigate, over the spiral's body ([refinement](DEC-13-LIVING-SPIRAL.md#owner-directed-refinement-14-december-question-oriented-organization)). Its kinds are carried in its subject (`src/construction/question-field.ts`).

**Provenance of its words:**
- Excerpts from the cases are the owner-approved case text, verbatim, and a test checks them against the release.
- Labels of original elements are the same words.
- Reconstructed questions, the three visitors' questions and all other page copy are generated proposals by Claude, for the owner's review.
- The analysis sections are Claude's observations, attributed on the page as such.

| Element | Built from | Intention | Kind | Not to be read as |
|---|---|---|---|---|
| Where a work sits (ember ring) | The originating question's place; in the baseline, the reading path's strand | Where an inquiry starts, as a proposal | Place: hypothetical. Link: schematic | A rank, a classification or an achievement |
| An element's height | The domain it concerns, in the spiral's bands | What exists, how we understand it, what else is possible | Hypothetical, proposed by Claude | Maturity, importance, progress or time |
| An element's angle | The investigation's meridian, alphabetical; the order the case lists it | Separation | Art | Similarity, subject, practice area or path |
| Question rings, solid and dashed | The case's own words, or Claude's reconstruction | Whose wording it is, visibly | Words: schematic, or hypothetical | A question the owner asked, where it is dashed |
| Steps, solid and dashed | The order the case records, or Claude's reconstruction | How one inquiry moved between domains | Recorded: schematic. Reconstructed: proposed | Cause, or progress |
| A change returning to what exists | The case's status (in use) and its record of what changed | A possibility that became part of what exists | Schematic | A measured effect |
| Reading paths (ember lines) | `workPaths` order among the cases shown | The curated order, traveling through the field | Order: schematic. Course: art | A place for the work, or anything stated by the course |
| A visitor's question and its dashed steel lines | Three questions and six links written by Claude | Whether a question from outside can gather work across the paths | Proposed | A question a visitor asked, or a relationship the site states |
| A perspective | Meridians moved for a visitor's question or a followed investigation | Bringing work forward to be read together | View only | A relationship between the work brought forward |

## Acceptance for the addendum

The addendum's eight review gates, numbered EA1–EA8 here, alongside A01–A15. *Revised 14 December under owner ruling 7: "Report completed activities, automated validation, reviewer judgments and owner acceptance separately."* The reviewer's judgment is the assistant's; it is not acceptance. Owner acceptance is recorded only where the owner gave it.

| ID | Requirement, in short | Done | Automated validation | Reviewer's judgment (AI) | Owner acceptance |
|---|---|---|---|---|---|
| EA1 | The exact approved headline is intact wherever it appears | The specimen carries it | Tested with and without JavaScript | Met on the specimen; the homepage, metadata and tests change at C5 | Not given |
| EA2 | Factual claims and release digests change only through review | No case record, release approval or claim changes on this branch | The full suite and the build's artifact audit pass at the last verified revision | Met | Not given |
| EA3 | Each significant edit has a purpose and a traceable source; new first-person claims are authorized | The footer paragraph is the owner's wording (C1-E-001); the ledger traces existing copy; assistant-drafted reflections go back to the owner ([DEC-14 §7](DEC-14-EDITORIAL-DECISIONS.md#7-first-person-reflections-an-assistant-drafted)) | The ledger test holds each excerpt and each implementation to its source | Partly met: specimen wording written to carry out the 14 December rulings is new and awaits review | The footer wording (the owner supplied it); the C3 rulings of 14 December |
| EA4 | No compulsory template, uniform card treatment or unsupported symbolism introduced | Nothing introduced; the construction register states each element's intention | None applies | Met here; the ledger's EI5 findings on existing pages go to C6 | F3's function ruled, 14 December |
| EA5 | Each lens says what changes, what stays and what can be examined | Contracts written for all six lenses | Each lens is tested to draw something different and state what it shows | Partly met: the page's lens text is revised under decision 2 and awaits review | Decision 2 ruled, 14 December |
| EA6 | Provenance and AI-assistance wording are truthful; no detector evasion or falsified imperfection | The footer states the division of responsibility in the owner's words; every ledger entry records its origin, or that none is recorded | The footer's three sentences are tested without JavaScript | Partly met: whether pages disclose individual assisted lines is open ([DEC-14 §7](DEC-14-EDITORIAL-DECISIONS.md#7-first-person-reflections-an-assistant-drafted)) | The footer wording; rulings 1 and 2 on provenance |
| EA7 | Research and technical checks are recorded with revision, conditions and limits | Sources recorded with method and limits; checks with revision | None applies | Met | Ruling 10: supplemental verification kept with its provenance and limits |
| EA8 | Unresolved issues stay visible and assigned; passing tests do not establish expressive integrity | Each ledger item names its gate; the criteria are reported separately | The ledger test checks every item has a gate and a status | Met | Ruling 7 sets this reporting form |

## C9 evaluation study (not run)

The addendum proposes a small comparative study. **It has not been run.** It extends the existing [reader evaluation protocol](READER-EVALUATION-PROTOCOL.md) and inherits its rules: voluntary readers, notes only, no names, no analytics, nothing stored in this repository.

- **Question.** Does subject-specific editing and representation increase perceived authorial presence, originality and comprehension without reducing accessibility or professional clarity?
- **Comparisons.** The baseline against an owner-reviewed revision, with facts held constant. Text alone in matched layouts isolates the writing; the same text in different compositions isolates the design; then the whole interactive experience.
- **Readers.** People unfamiliar with the project: hiring-oriented readers, possible collaborators, exploratory visitors, with varied access needs and experience of AI writing. Small rounds support qualitative iteration, not population claims.
- **Tasks.** Identify the site and practitioner; find an investigation and its evidence; explain the difference between two lenses; follow a real destination; find the reading alternative; tell an artistic trajectory from a stated relationship; describe a question the site raised. Include keyboard-only, reduced motion and a real phone.
- **Constructs, asked separately.** Specificity; authorial presence; originality; clarity and comprehension; credibility and verifiability; usefulness or interest; task success. Perceived AI-likeness only optionally. Never combined into one index.
- **Disclosure.** AI assistance is disclosed truthfully, in publication and in debriefing. Belief about origin can change ratings by itself (R15), so it is recorded separately. Any experimental treatment of attribution needs separate ethical planning and the owner's consent.
- **Reporting.** Counts with denominators, disagreements, trade-offs; observations kept apart from interpretation and hypothesis.

## Limitations

- **Who reviewed.** The ledger's reviewers are AI models, the same kind of system that drafted much of the copy they read. Starting each from a fresh context gives some independence, but not much. Their dispositions are evidence for the owner, not a verdict.
- **Sources.** Checked here through search, not read; the owner's supplemental check of R04, R05 and R08 was made outside this environment. See the table above.
- **Scope.** The ledger covers the built site at `accee64`: every prerendered route, the shared header and footer, the 404 page and the metadata files. **Excluded, not evaluated** (owner ruling 8): the private Field Notes capture, the password-protected deep dives, private drafts and staged cases in `private/`, and the private directives. Nothing is said about their expression or provenance.
- **No measurement of voice.** Nothing here measures authorship or human-likeness, and nothing should.

## Verification

### The C3 rulings, `4b4091b`

Run on 14 December, on the working tree committed as `4b4091b`. Reported by criterion; none of these results says anything about expressive integrity, which is the owner's judgment, or about whether the new wording is accepted.

**Computational**

- `npm run build`: passed; 26 routes prerendered, and the public artifact audit passed (120 files).
- `npm run check:deploy`: passed (Worker dry run).
- Full Chromium suite, with the employer-name check list: **498 passed, 1 failed** (4.8 minutes). The failure is the homepage case of `experiment-note.spec.ts`: at 320px, Enter on the footer note's summary did not open it.
  - Repeated ten times on this commit, that case failed twice.
  - Repeated ten times on `accee64`, before any change in this PR, it failed three times, at the same assertion.
  - It predates this PR, which does not change the homepage or the note's behaviour. The test already records the same intermittent failure in other browsers as under investigation.
  - It is neither fixed nor skipped here. CI retries a failed test once.
- TypeScript: the project (`tsc --noEmit`) and the three changed specs passed. *(Corrected 14 December: `tsc --noEmit -p .` checks no files under the root solution tsconfig. The app's typecheck in that run was the `tsc -b` inside `npm run build`, which passed. See I33 in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#structural-revision-v2-14-december-i01i43-against-the-implementation).)*

**Epistemic**

- The ledger test passed: each implemented entry's new text is in its source, and approved language is unchanged.
- The specimen tests passed:
  - every placement says it classifies nothing;
  - F3's crossings are schematic and spatial, and its course is artistic;
  - without JavaScript, the reading lists every destination with its placement, and the domain sections hold no links.
- In the built pages, the domains with the height paragraph, the destinations list, both decision histories, Still open and F3's "Its elements" render.
- A search of the diff for restricted names, counts and contact details found nothing.

**Accessibility**

- The suite's automated checks passed on the specimen pages: axe, contrast, keyboard paths and target sizes. No manual check was made: neither a screen reader on the new headings and lists, nor zoom.

**Documents**

- Links, anchors and code fences in the four changed records: 0 problems.

**Not verified**

- How the specimens look after the change; the owner's review of the preview covers this.
- The owner's acceptance of the new wording.
- Live production behaviour, since nothing was deployed.

### The footer paragraph and ledger, `6bf0893`

Run on 14 December, on the working tree committed as `6bf0893` (the footer change and ledger from `a1fb7a3`, plus these records). Reported by criterion; none of these results says anything about expressive integrity, which is the owner's judgment.

**Computational**

- `npm run build`: passed; 26 routes prerendered, and the public artifact audit passed.
- `npm run check:deploy`: passed (Worker dry run).
- Full Chromium suite: **499 passed**, none failed, flaky or skipped (4.1 minutes). That is the 496 recorded at `accee64` plus the ledger's three. The run used the employer-name check list.
- TypeScript: the project (`tsc --noEmit`) and the two changed specs, which no tsconfig covers, passed. *(Corrected 14 December: `tsc --noEmit -p .` checks no files under the root solution tsconfig. The app's typecheck in that run was the `tsc -b` inside `npm run build`, which passed. See I33 in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#structural-revision-v2-14-december-i01i43-against-the-implementation).)*

**Epistemic**

- The ledger test passed: every excerpt is in its source, every route is in the build, and the owner's words are not rewritten.
- `experiment-note.spec.ts` confirms the owner's paragraph and the unchanged implementation and approval sentences, without JavaScript.
- A search of the new documents and the ledger for restricted names, counts and contact details found nothing.

**Accessibility**

- The suite's automated checks (axe, contrast, keyboard paths) passed. No manual check was made for this step; the only visible change is one footer paragraph.

**Documents**

- Links, anchors and code fences in the changed records, AGENTS.md and the index: 0 problems.

**Not verified**

- A human review of the ledger's dispositions.
- The owner's judgment on the sixteen decisions.
- Live production behaviour, since nothing was deployed.

## Rollback

This branch adds documents, the ledger and its test, and changes one paragraph of the footer. To roll back the footer alone, revert the paragraph in `src/components/ExperimentNote.tsx` and the assertion in `tests/experiment-note.spec.ts`, and set C1-E-001 back to proposed. To roll back the C3 rulings' implementation alone, revert `4b4091b`; its twelve ledger entries return with it to their earlier status (eleven *proposed*, one *recorded*), and the rulings stay recorded in DEC-14. To roll back the whole step, delete the branch; PR #55 is untouched.
