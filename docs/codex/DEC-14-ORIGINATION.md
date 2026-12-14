# DEC-14 · Origination: orange introduces the why and how

*14 December 2026. Branch `claude/question-field-1797258795` (draft PR #57), continuing from `b78eb69`. The ancestry runs through PR #56 (`c1b3415`), PR #55 (merged by the owner, `f22b063`) and PR #54 (merged by the owner, `db1dd50`). Nothing here is merged or deployed by Claude. C3 stays open for the owner.*

## What governs this step

- **The owner's adoption, 14 December**, verbatim in [DEC-14-EDITORIAL-DECISIONS](DEC-14-EDITORIAL-DECISIONS.md#the-owners-adoption-of-structural-revision-v3-origination-14-december).
- **The documents.** PC-WD-04 Structural Revision v3, Origination (SHA-256 `53b5ff81…`), and its revision register (`cb81ae42…`). Both are private, kept in `private/directives/` and not quoted here. They refine the master directive. The expressive-integrity addendum and both earlier replacement registers still apply.
- **The owner's direction inside it**, quoted there as the owner's own words: "I like the orange text in the site being the idea origination - the introduction to my why/how (look up why/how)." Orange now introduces the origin of a line of thinking: why it mattered, and how Sami came to investigate or make it.
  - This supersedes the earlier automatic accent-turn convention, one accent word per headline marking the turn.
  - It preserves authored expressions, approved factual records, the functional colour roles and the artistic spectral material.
  - The passages, spans, token names and compositions the directive proposes are candidates, not approved wording.
- **I44, new.** Editorial origination presentation is admitted independently. Selecting and showing an introduction is a separate capability from:
  - historical origination and question provenance;
  - authorship and factual support;
  - release authorization.

  A selection authorizes a display choice only. Like I01–I43, I44 is a construction target, not a claim of existing enforcement.

## What does not change in this step

- No case record, approved claim, title, route or identity.
- No site-wide colour, token value or CSS outside the specimen pages.
- No migration of the existing `==turn==` markup. It stays a recorded legacy formatting role until each use is reviewed at C6.
- The homepage, the professional descriptor and the 8 December H1 stay as they are until the owner approves a landing (C5).
- The release boundary. The proposal for it is in [DEC-14-AUTHORITY-BOUNDARY](DEC-14-AUTHORITY-BOUNDARY.md).

## The plan, by gate

| Gate | Origination work in this step | Status at the start |
|---|---|---|
| C0 | PR #57's head and ancestry pinned; the documents hashed; the inventory of colour roles below | CONDITIONAL: the route and anchor inventory beyond the built pages, and the separate Field Notes Worker, are not yet covered |
| C1 | An inventory of every orange use the build emits, by route and role, as the start of the C1 ledger's origination audit | IN PROGRESS: inventory done (below); the per-use ledger rows with roles, owners and decisions are C1 work still to do |
| C2 | The selection and role contract: source → editorial selection → display role → renderer, including absence, a stale source, an unapproved candidate and both themes | IN PROGRESS: specified and built for the specimens (below) |
| C3 | The origination study across surfaces: existing presentation, an origination-led alternative and a selective ordinary treatment, with the facts held constant. Rendered, with stills and clips | OWNER REVIEW |
| C4 | I44's admission proved inside the specimen first. Content-model adoption waits for C4 | NOT STARTED |
| C5–C10 | Unchanged in scope. They carry I44 as the directive sets out | NOT STARTED |

## C0: what this step starts from

- **The branch.** `claude/question-field-1797258795`, draft PR #57, on PR #56 (`c1b3415`, open and unchanged). Above that come PR #55 (merged into #54's branch by the owner, `f22b063`) and PR #54 (merged into `main` by the owner, `db1dd50`).
- **CI.** Red on four heads after `579c435`, and the cause was a test, not the site. The question field's live test ran 29.1s on WebKit, then hit the 30s timeout on identical code. It was split into six tests with every assertion kept (`06e0673`); on Chromium each takes 1.1–1.7s. Each run also had one flaky WebKit case in `consolidation.spec.ts`, a redirect that landed after its 5s wait and passed on retry. It is unrelated to this branch and recorded, not changed.
- **Permissions.** Unchanged since the [authority-boundary proposal](DEC-14-AUTHORITY-BOUNDARY.md): the session acts as the owner's account with admin rights, and `main` is unprotected.

## C1: the orange already on the site

`scripts/orange-inventory.ts` lists every stylesheet declaration that paints with an orange token (`--signal`, `--signal-art`, `--on-cobalt-turn`), and every orange span the built pages emit from accent markup (`==turn==`, or `pc-accent` written into a component). Run on this build, it found:

- **161 declarations.** First-classified roles, from selector and property, for review:
  - action and state: 49;
  - other: 42;
  - artistic: 40;
  - labels such as kickers and numbers: 22;
  - focus: 5 (amber focus on the cobalt surface, and hover/focus borders on figure labels);
  - the accent markup itself: 3.
- **122 orange spans on 16 public pages,** outside the noindex specimens:

| Public page | Spans | What they are |
|---|---|---|
| `/` | 18 | The H1's *early*, the proof row and the featured cards' title accents, and section headings |
| `/investigations/` | 9 | One title accent per case card |
| Each of the nine cases | 7–13 | The case's own title accent and its ≠ finding, then 5–8 title accents of *other* cases in the list of further investigations |
| `/about/`, `/practice/` | 4 each | Heading accents: *explanations*, *specialize*, *systems*, *people*; *work*, *order*, *begins*, *returning* |
| `/contact/`, `/writing/`, `/work-with-me/` | 1 each | Heading accents: *understand*, *worked*, *possible* |

What the inventory shows, for the C1 ledger and C6:
- **The accent introduces nothing on most pages.** It marks the last or most contrastive word of a heading. On a case page, most orange words belong to other cases, repeated in a list.
- **Two mechanisms carry it.** `==…==` markup in content, and `<em className="pc-accent">` written into components (About, Practice, Contact, Field Notes, Work with me). A migration has to find both.
- **Labels are orange too.** Kickers (`.pc-kicker`), the reading kicker and the deep-dive kicker print in `--signal`. In the study, the orange identity kicker sits right above an orange introduction and competes with it. Whether labels keep orange is a C1/C6 decision, not part of this study.
- **Orange already has non-editorial roles.** Hover and focus borders on figure labels, focus on the cobalt surface, and the artistic ember in every canvas palette. These keep their roles; only the editorial-origination role is new.

## C2: the selection and role contract

```text
approved text ── exact span, pinned revision ──┐
recorded site statement ── exact span ─────────┼─▶ selection (proposal, by Claude) ──▶ admission ──▶ display ──▶ renderer
attributed candidate (words no record holds) ──┘       authority: none yet            (projection)   ordinary | origination | review-proposal
```

- **Admission runs at the public projection** (`scripts/prerender.tsx`), against the approved entries at their current revisions. It returns one of three frozen displays:
  - *ordinary*: the unchanged text, with no origination role. For an absent selection, an unknown role or context, an unknown or stale source, or invented words. Also for a candidate or an unadopted selection on a public surface;
  - *review-proposal*: on a review surface only, the exact words with who proposed them;
  - *origination*: only for a selection a recorded owner decision has adopted. None exists.
- **Rendering.** `.pc-origin` is applied only to an admitted display. It binds the role to the ember token on the element itself, so paper and graphite each resolve their own accessible value. No rule colours text because of its words, its weight or its position.
- **Placement** is a lead before a heading, or a span within the heading the words come from.
- **Theme.** The same display renders on paper and on graphite. Contrast is tested on both (≥ 4.5:1).
- **Equivalence.** Without JavaScript, every surface reads in all three treatments, in the same order and with the same words. The question field's list carries each work's introduction as its inspector does.

## C3: the origination study

On `/system/living-spiral/#origination`, the noindex spiral specimen, under the directive's name "Spiral · origination study". Eleven surfaces, each shown as published, origination-led and as ordinary text:
- the hero, as a phrase in the H1 and as a sourced lead;
- one Work card;
- two case headers, claims operations and the AI accessibility evaluation;
- Practice, About and the essay;
- the Observatory piece;
- the question field's inspector;
- Contact, as the functional surface.

The ground can be switched between paper and graphite. The band above shows any treatment of the hero live, over the moving spiral.

**The facts held constant.**
- Every introduction is an exact span of approved text: a case at its pinned id and revision, or a statement the site already publishes, held word for word to its built page.
- A test checks that the origination-led and ordinary treatments differ only by the proposal's label, and the ordinary and published only by the lead.
- The directive's own candidate passages are not used, because PC-WD-04 is private (AGENTS.md). They are shown only on the owner's private review page.

**The beginnings differ by work**, as the directive asks. Each is Claude's reading of the form:
- the AI accessibility evaluation: the case's own question;
- telematics: a question Sami Belina was asked;
- claims operations: an action taken without an assignment;
- Vote Huntsville: an action with others;
- brand trust: what was at stake;
- enterprise AI, operational automation and the knowledge binder: observations;
- About: an experience (the storm account);
- the Observatory: a creative intention (the piece's own question);
- knowledge publishing: none. Its case records an assignment, not what drew the work, so no introduction is selected and none is invented.

**What the construction showed** (Claude's observations, for the owner):
- Finding first and origin first read differently with identical words. The finding stays exact in ink, and the reader meets what drew the work before what it found.
- A heading that already names an origin ("Where my work begins") takes the role whole; marking only its last word was the old convention.
- The identity kicker in orange competes with an orange lead (C1 above).
- A phrase inside the governing H1 ("what else is possible") gives the accent a meaning, but can read as ranking the third domain.
- On Contact, orange adds nothing to a functional heading.
- In the question field's inspector, the orange step labels ("Situation", "Question, an anchor in this reading") compete with the orange introduction directly above them. It is the label question in its sharpest form.
- Enterprise AI's introduction is the same sentence as its first step, the situation, so the inspector shows it twice. An introduction taken from a field the inspector already lists should either replace that line or come from another field. That is a choice for the owner, not made here.

The retain/change/reject table is on the page.

## I44 against the implementation

| | |
|---|---|
| Named boundary | The admission function at the public projection (`src/construction/origination.ts`, run in `scripts/prerender.tsx`); the `.pc-origin` class bound only to admitted displays |
| Operations and capabilities | Admit a selection; place an admitted passage as a lead or a span; render it. No operation writes to a case, a statement, a question, a provenance, a relationship or a release record |
| Admitted states | ordinary · review-proposal (review surfaces) · origination (adopted selections only) |
| Positive evidence | Every proposed selection is admitted on the review surface with its exact words; an adopted selection admits on a public surface (fixture); the specimen renders all three treatments with and without JavaScript; contrast ≥ 4.5:1 on paper and graphite |
| Adversarial evidence | Refused, and shown as ordinary text: an unknown role, an unknown context, an unknown entry, a stale revision, invented first-person words, an unknown statement, a candidate in public, a candidate without attribution, an authority the registry does not hold, and an adopted selection whose source went stale. Displays are frozen. Admission leaves the release, the selections and the statements unchanged. No built page outside the two specimens carries the role |
| Status | **PARTIAL.** Enforced at the projection for the selections that pass through it. Not enforced against other code: any component can still print orange, as 122 legacy spans do, and the scan test reports this rather than preventing it. The adopting authority is **UNENFORCED**: the decisions set is code, and an agent with repository write access could add to it. That holds until the authority boundary exists |
| External dependencies and human judgments | The owner's adoption of each selection (I30); the authority boundary ([proposal](DEC-14-AUTHORITY-BOUNDARY.md)); whether each introduction is accurate and compelling (D01–D03, D05) |

## What C4 inherits

- Admission moves from the specimen into the content model: selections versioned with the release, pinned to entry revisions, and the owner's adoption recorded through the authority boundary.
- A lint or scan of accent markup and `pc-accent` in components, reporting each legacy use against the C1 ledger. It reports; it does not prove.
- The question model's transfer to essays and instruments (the directive's C4 row), with the discovery representation contract ([DEC-13-EXPRESSIVE-INTEGRITY](DEC-13-EXPRESSIVE-INTEGRITY.md#a-representation-contract-for-heterogeneous-discoveries-c4-investigation-ruled-14-december)).
