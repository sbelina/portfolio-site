# DEC-13 · Authorship and expressive integrity in the C0–C10 gates

*13 December 2026. Branch `claude/expressive-integrity-1797197667`, a successor of PR #55 started from its verified head `accee64`. PR #55 and PR #54 are unchanged and stay open as development milestones.*

*Nothing here is merged or deployed. No public copy, case record, release approval or route changes on this branch. Every proposed revision in the ledger is a candidate for the owner's review.*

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

**Precedence.** The addendum adds requirements to the gates in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#gate-ledger-pc-wd-04-13); its last column carries them. It does not replace the master directive's spatial direction, the owner decisions, the evidence, privacy and release rules, accessibility, the typefaces and semantic colours, or the intro contract. It authorizes no change of branch topology, merge, deployment or publication.

## Four review criteria

The owner's words, 13 December: "Passing CI establishes technical stability. The remaining work concerns intellectual, aesthetic and experiential fidelity." Every gate reports these separately. A result under one says nothing about another, and none is combined into a score.

| Criterion | The owner's question | How it is checked here | Who decides |
|---|---|---|---|
| Computational integrity | "Does the system behave according to its governing principles?" | Tests of stated invariants (identity, finite geometry, forward clocks, lens and hypothesis isolation), frame measurements, the build and the suites, each tied to a revision. | The checks, reported as run. |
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
- Approved owner wording and authored work are protected. Meaningful contrasts and deliberate triads stay: the governing headline is a deliberate three-part proposition.
- Different kinds of work may keep different forms, within one functional design system and one evidence contract.
- Visual and computational elements need a construction intention. Art need not be instrumental, but it is labelled as art.

## C0 baseline for this cycle

### Revisions

| Ref | Head | Checked |
|---|---|---|
| `main` | `33a83bc` | Unchanged. |
| PR #54, `claude/living-field-integration` | `76b8a03` | Unchanged; an ancestor of `accee64`. |
| PR #55, `claude/field-studies-1797177000` | `accee64` | Unchanged. Its checks on `accee64` completed green on 13 December: `build` success and Cloudflare Workers Builds success. GitHub reported it mergeable, with no reviews. |
| This branch | from `accee64` | Adds documents and one data-integrity test; no runtime change. |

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
- The ledger's proposed revisions: none changes until the owner chooses (C6).
- How the footer should describe AI assistance in the writing, not only in the code ([below](#c1-editorial-ledger)).
- Whether to recover, in the owner's own words, the creative origins the addendum names as possible sources. Nothing is drafted for them.

### Research sources (R01–R16): what could be checked here

The addendum cites sixteen sources and asks that any source that cannot be opened be recorded as such. **None of the source pages could be opened from this environment:** its network policy refuses every one of their hosts (13 December, DNS refusal for all sixteen links). Web search was used instead to confirm what indexes, abstracts, publishers' summaries and preprints state. That checks citations and headline findings; it is not a reading of the papers.

| ID | Source | Result of the check |
|---|---|---|
| R01 | Jakesch, Hancock & Naaman, *Human heuristics for AI-generated language are flawed*, PNAS 120(11), 2023 | Confirmed: six experiments, 4,600 participants; self-presentations in professional, hospitality and dating contexts. |
| R02 | Reinhart et al., *Do LLMs write like humans? Variation in grammatical and rhetorical styles*, PNAS 122(8), 2025 | Confirmed through the university's summary and the preprint: present participial clauses at 2–5×, nominalizations at 1.5–2× the human rate. The journal text itself was not seen. |
| R03 | Russell, Karpinska & Iyyer, *People who frequently use ChatGPT for writing tasks are accurate and robust detectors of AI-generated text*, ACL 2025 | Confirmed: five frequent users' majority vote misclassified 1 of 300 articles. |
| R04 | *When Human Writing Looks Artificial: Perceived AI-Likeness as a Property of Text* (2026) | **Not found.** No record under this title. Unverified; not to be cited until located. |
| R05 | *What Distinguishes AI-Generated from Human Writing? A Rapid Review of the Literature* (2026) | **Partly.** Found as a preprint (Preprints.org, January 2026). Its publication in *Big Data and Cognitive Computing* 10(2), 55, and the count of 40 studies, were not confirmed. |
| R06 | Wilson & Rose, *A Genre, Scoring, and Authorship Analysis of AI-Generated and Human-Written Refusal Emails*, BPCQ, 2025 | Confirmed: generated texts were formulaic and largely followed the same moves, whatever the audience. |
| R07 | Doshi & Hauser, *Generative AI enhances individual creativity but reduces the collective diversity of novel content*, Science Advances 10(28), 2024 | Confirmed. |
| R08 | *The shrinking landscape of linguistic diversity in the age of large language models*, Nature Human Behaviour, 2026 | Confirmed: more than 880,000 texts. **Discrepancy:** the addendum says three studies, the preprint says four; the journal's own count was not seen. |
| R09 | Liang et al., *GPT detectors are biased against non-native English writers*, Patterns, 2023 | Confirmed: seven detectors; more than half of the non-native essays tested were flagged as generated. |
| R10 | Nielsen Norman Group, *Good from Afar, But Far from Good: AI Prototyping in Real Design Contexts*, 2025 | Confirmed. The full title is longer than the addendum's. |
| R11 | Goree, Doosti, Crandall & Su, *Investigating the Homogenization of Web Design: A Mixed-Methods Approach*, CHI 2021 | Confirmed: about 200,000 images from 10,000 sites; growing similarity, layout most. The interview count was not seen. |
| R12 | *Looks Good, But Is It Usable? Evaluating Usability in AI-Generated Mobile User Interfaces*, CHI EA 2026 | The record exists (DOI registry). Its findings were not seen. |
| R13 | Fogg, *Stanford Guidelines for Web Credibility*, 2002 | Confirmed, with guidelines seen in part (verifiability, a real organization behind the site, ease of use). |
| R14 | NIST AI 100-4, *Reducing Risks Posed by Synthetic Content*, 2024 | Confirmed: provenance tracking and synthetic-content detection. |
| R15 | Raj, Berg & Seamans, *The artificial intelligence disclosure penalty*, Journal of Experimental Psychology: General 155(4), 2026 | Confirmed: 16 preregistered experiments, 27,491 participants; mediated by perceived authenticity. |
| R16 | Park et al., *Bridging Gulfs in UI Generation through Semantic Guidance*, CHI 2026 | Confirmed. |

Nothing on the site depends on these sources. If any of them ever supports public copy, read the paper first.

## C1 editorial ledger

*In progress; filled when the audit completes.*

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
| Investigation | A set reveal presented as discovery | The studies are authored variations, labelled S01–S08; the one open operation is a bounded hypothesis with Restore. | Nothing further on the specimen. |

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
| Destination points | Routes from the site map, placed on the spiral | Navigation: every point is a real link | Link: schematic. Place: art. Zone: hypothetical | A ranking, or a claim about the destination |
| Reading paths and case rings | `workPaths` orders, drawn as a double helix | The owner's two curated reading orders | Order: schematic. Shape: art | Anything stated by the helix's shape, crossings or nearness |
| Stated arrows | The site's stated relations | The only relationships the figure claims | Schematic | Evidence strength |
| Proposed-zone leaders | Dashed steel leaders | Where each destination is proposed to sit | Hypothetical, pending the owner | A decided classification |
| Zone hazes | Zone tone; density from humidity | The zones as regions of one environment | Art, driven by an observed or synthetic value | Air quality or any measured field |
| Weather mapping | Observed conditions through the Worker, or a labelled fixture | Temperature turns the spectrum by up to three of twelve steps; humidity thickens haze and bed; wind sways axis and fibers | Input: observed or synthetic. Mapping: art | A forecast; colour is not a temperature scale |
| Time trails | Each strand 1.4 s earlier by its own clock | Rates differ | Model time | History or observation time |
| Possibilities outline | The published form in dashed steel | The baseline a hypothesis is compared against | Hypothetical, bounded | A plan or a prediction |
| Core haze (S05) | A faint light up the axis, strongest at the waist | A source for the brightest marks | Art | Insight or importance |
| Spectral palette | A twelve-step spectral ramp whose lightness rises and falls | Spectral richness kept (decision 6) | Art | A measurement scale: nothing is encoded, so there is no legend |
| Viewpoints (S01) | A change of projection | Seeing the form as rings within rings, or as heights | View only | A change in the subject |

## Acceptance for the addendum

The addendum's eight review gates, numbered EA1–EA8 here, alongside A01–A15. Status at this branch's head.

| ID | Requirement, in short | Status | Evidence, or what is missing |
|---|---|---|---|
| EA1 | The exact approved headline is intact wherever it appears | CONDITIONAL | The specimen carries it, with and without JavaScript (tested). The homepage, metadata and tests change at C5. |
| EA2 | Factual claims and release digests change only through review | PASS | No case record, release approval or claim changes on this branch. |
| EA3 | Each significant edit has a purpose and a traceable source; new first-person claims are authorized | CONDITIONAL | No public copy changes here. The ledger traces existing copy to its records. The unmerged specimen copy awaits the owner. |
| EA4 | No compulsory template, uniform card treatment or unsupported symbolism introduced | CONDITIONAL | Nothing introduced here; the construction register states every element's intention. The ledger's EI5 findings on existing pages go to C6. |
| EA5 | Each lens says what changes, what stays and what can be examined | CONDITIONAL | The contracts do. Whether the page's own lens text does is in the ledger. |
| EA6 | Provenance and AI-assistance wording are truthful; no detector evasion or falsified imperfection | CONDITIONAL | No such work here. The footer discloses AI assistance in development; whether it should also name drafting of wording is an owner decision. |
| EA7 | Research and technical checks are recorded with revision, conditions and limits | PASS | Sources above with method and limits; checks below with revision. |
| EA8 | Unresolved issues stay visible and assigned; passing tests do not establish expressive integrity | PASS | Each ledger item names its gate; the criteria are reported separately. |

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
- **Sources.** Checked through search, not read. See the table above.
- **Scope.** The ledger covers the built site at `accee64`: every prerendered route, the shared header and footer, the 404 page and the metadata files. It does not cover the private Field Notes capture, the password-protected deep dives or private drafts.
- **No measurement of voice.** Nothing here measures authorship or human-likeness, and nothing should.

## Verification

*Filled at commit.*

## Rollback

This branch adds documents, a ledger and one test. Nothing in the built site changes. To roll back, delete the branch, or revert its commit; PR #55 is untouched.
