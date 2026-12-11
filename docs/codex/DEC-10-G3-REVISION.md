# v2.1 G3 revision · Copy and evidence review (10 December 2026)

*The first of three pull requests that rework G3 (professional coherence) under the [Unified Website Directive v2.1](PC-WD-02-WEBSITE-DIRECTIVE.md), §1.1 and §7.2. The owner judged the merged G3 rough and supplied more context: the career evidence transcript, the current résumé and a profile summary. Those stay private. This pull request applies two corrections to public copy and the owner's answers of 10 December, and proposes everything else for review. It changes no layout. Merging approves the two corrections, and approves the proposals marked* recommended *as the brief for the second pull request. Every item marked* your answer *stays open until the owner answers it. G3 as merged is recorded in [DEC-09-WEBSITE-DIRECTIVE-V21.md](DEC-09-WEBSITE-DIRECTIVE-V21.md#g3--professional-coherence-10-december). The first pull request merged as #51 on 10 December. The second, [PR 2 · The two views](#pr-2--the-two-views-11-december-merged-as-52), applied the approved proposals and the owner's answers of 11 December, and merged as #52. The third, [PR 3 · Practice proof](#pr-3--practice-proof-11-december), adds Proposal 4 and records the reader test's status.*

## Applied in PR 1 (#51, merged 10 December)

1. **The publishing assignment's dates.** The career history said `2021`. It now says `Jun–Dec 2021`, in the same form as the other assignments. Source: the owner, 10 December (“June to December”), which agrees with the private career record. `tests/directive-pc-2026-11-25.spec.ts` checks it.
2. **The foresight program without the company's size.** Recognition read “Selected for a cohort of 12 in an enterprise strategic foresight program, at a company of more than 66,000 employees.” It now ends at “program.” On About, the same employer is described as “one of the largest U.S. auto insurers, known for usage-based pricing”. Put the headcount beside that description and it points to one company, while the site keeps employers unnamed and avoids combinations of details that identify them (7 December amendment). This reverses wording set by the 9 December evidence directive. [EVIDENCE-RULES.md](EVIDENCE-RULES.md) and [DEC-09-EVIDENCE-DIRECTIVE.md](DEC-09-EVIDENCE-DIRECTIVE.md) now say so, and the test asserts that the count is absent. If you'd rather keep the count, revert this one line, the two rule lines and the test lines. The profile summary's form, “1 of 12 employees from an enterprise of 66,000+”, is the ratio the 9 December rule excludes, so the site keeps “a cohort of 12”.
3. **The paper-form business case, as a proposal.** The owner, 10 December: “Yes the carbon-copy business case can be public while it's still pending as it's not specific enough to be an issue I think.” It joins the 2022– stage as `paper-form-alternatives`: “Investigated alternatives to carbon-copy forms, comparing document requirements, form fields and supplier options, and shared a business case with leadership; it remains a proposal, under feasibility review.” Three things stay out: its projected figures, the agency that issues the form it would use (which would locate the office), and the return-envelope alternative listed beside it on the résumé (its record names a carrier, so it needs a separate answer). It has no case study, so it appears in the thread only, not in the view by practice area. [EVIDENCE-RULES.md](EVIDENCE-RULES.md) records the boundary, and a test checks it.
4. **Records.** The G4 gate row in DEC-09 and the note in [DEC-10-G5-VALIDATION.md](DEC-10-G5-VALIDATION.md) now say that PRs #48 and #49 merged. That commit landed on the G5 branch after PR #50 had merged; it is carried here unchanged.
5. **The trust survey: proposed and co-designed.** The owner's answer: “co-designed based on my proposal”. It supersedes “helped design” (9 December) everywhere it appeared:
   - the Brand trust case: its summary, contribution, response, call, ownership and method note;
   - About's readiness example;
   - the career item, which now reads “Proposed a survey and co-designed its measures, keeping agreement and trust influence apart”.

   [EVIDENCE-RULES.md](EVIDENCE-RULES.md) and [DEC-09-EVIDENCE-DIRECTIVE.md](DEC-09-EVIDENCE-DIRECTIVE.md) record the change. The survey is still never described as Sami's alone. Case content changed, so the release is re-prepared.
6. **The 2024 session under its own title.** *A correction to this record:* question 2 said this session was not on the site. It was, under Speaking, as “Identifying AI-generated images”, with no year. The owner answered “yes”, so it now carries:
   - its title, *Is It Real or AI? How to Spot AI*;
   - its year;
   - that it was co-presented;
   - its five checks;
   - what generated images mean for authenticity and trust.

   All of these come from the session's deck of 17 June 2024, which stays private. The co-presenter is not named.

   **Sami's part, from the owner's account (10 December).** The entry now opens: “Originated the session, secured support for it and presented the idea to senior colleagues, then co-presented it with a colleague”. The deck shows the two presenters and the content; it does not show who began the session. The origination, the support and the pitch are the owner's account, which the private evidence record holds, dated, apart from what the deck establishes. Wording that names Sami's actual part is not weakened by default (7 December amendment, §15). Three things stay out: the words someone used to introduce Sami at the session, the audience and registration counts (they conflict in the record), and any learning effect, which nobody measured. [EVIDENCE-RULES.md](EVIDENCE-RULES.md) records the boundary, and a test checks it.
7. **The seller program's size, once.** The owner's answer: “yes”. The Knowledge publishing case gains one figure: about 10,000 sellers across 73 partner organizations, the program's size in 2021, labelled as scope. It reuses the figure id from the 4 December change that never merged. Its measurement line no longer says the program's size is private. A test expects the figure exactly once across the case pages; it is not on About.

## PR 2 · The two views (11 December; merged as #52)

*Applies Proposals 1–3 as approved on 10 December, with the owner's answers of 11 December. Merging approves the wording flagged under* For your review *below. Practice's “Also in the career” lines (Proposal 4) and the reader test are PR 3.*

### The owner's answers, 11 December

- “38 synthesis was 2025.” The synthesis of 38 AI proposals carries 2025.
- “Ai accessibility was 2026.” The AI accessibility experiment carries 2026.
- Question 7: “make it [consistent] elsewhere but remove the stand alone line”. The owner wrote “assistant”; it is read here as *consistent*. `accessibility-in-the-build` and its *Later work:* link are gone. The 2017–2018 standards item now ends “making accessibility part of the build, not a review at the end”. If the owner meant something else, only that clause changes.
- The owner will correct the attendee count in the private record. The site never carried it.

### About, top to bottom

1. **Lead:** the owner's words, verbatim: “I know people, and I know tech. My expertise is making it easier for each to improve the work of the other.” (`aboutLead` in `src/content/about.ts`).
2. **Specialization:** the four approved statements are unchanged. The three moves now sit under the guiding principle, each in the owner's own clause: **Test**, testing assumptions; **Show**, communicating potential futures; **Enable**, empowering teams to lead their own investigations. The continuing-questions line closes the section.
3. **Career** (`src/design/CareerThread.tsx`):
   - It opens with the differentiator, the résumé request and a key to *upstream* and *downstream*.
   - Then a switch with two buttons, *By time* and *By method*, in a group named “Show the career”.
   - It closes with the *Next* note.
4. **Education:** its own section, after the career.
5. **Counting choice:** unchanged.

**Moved to Practice.** The earlier About lead (“I investigate the human, informational, and operational conditions…”) now follows Practice's lead, as its scope. *Where my work begins* (the research philosophy and the three statements) is now a Practice section, after the philosophical one.

### One record, two views

`src/content/career.ts` holds every item once, in `careerRecords`. Each item records its context (`careerContexts`), and optionally its assignment, year, talk, move, direction, proof and practice areas.

- **By time.** Three eras, newest first. Each era holds employment bands, and each band gives its years, role, setting and note, which carries what the history table carried. Dated assignments sit inside their band. Vote Huntsville (2020) and the university guest work (2023) are dashed bands *alongside* the employment of their time. The foresight cohort is recognition under its employment, as before.
- **By method.** Test, Show and Enable, each with the owner's clause. Within a move, items run newest first by start year. The repair item is named as left out.
- **Every item, in both views:** its period, its words, a direction mark where its words support one (↑ upstream; ↓ downstream with its status), its practice areas as labels, and its proof link. The same id carries the same words and proof in both views.
- **The storm workflow** folds into its item as a disclosure, *How the shared response worked*. It keeps its FIG label, its steps, its outcome and why it matters.
- **The *Next* note** takes in *What I'm ready to lead* as one line: “Ready to lead complex discovery initiatives, cross-functional research programs and strategic problem framing; each is already part of the work above.”
- **The AI work, under the auto insurer:** “The AI work, as I read it: anticipate (2023), educate (2024), organize (2025), investigate (2026).” This is stated as the owner's reading of their own work, with no arrows and no claim that one led to the next. The four items carry their years.
- **Frame labels:**
  - `FIG · BY TIME · all 26 items, in the employment or volunteer work each belongs to, newest first · dates outside recorded assignments are not inferred`
  - `FIG · BY METHOD · the same items, grouped by the move each shows: 25 of 26 · one left out: the repair work shows none of the three moves · side by side means the same move, not that one led to another`
- **No drawing.** The SVG thread, its legend and the era buttons are gone. Nothing joins one context to another (§7.2).

**Interaction.**
- The switch is two buttons with `aria-pressed`. Focus stays on the button that was pressed.
- With JavaScript, only the active view renders, and its heading is visually hidden.
- When motion is allowed, items present in both views move from their old place to their new one: a transform only, at most one screen height, 420 ms. With reduced motion they change place at once.
- Without JavaScript, both views read in order, each under its own heading.
- No analytics event is added. The retired era event is removed from the count allowlist.

**Counted:** 26 items: 7 Test, 6 Show, 12 Enable, and one left out. Show is still the thinnest move, and all of it comes from the current employment; the views show that as it is.

### Changes from the proposal table

- **`workstation-feasibility` (new, Test).** “Identified hardware and asset-organization constraints in design prototypes, and secured memory upgrades for the design workstations”. This is the history table's own line for the web design firm, already public. It becomes an item so that removing the table loses nothing.
- **`client-discovery-plan`** keeps the handout: “…with a newly hired sales manager, and co-developed a handout for sales conversations”.
- **`claims-guide`** ends “supervisors still share it across all four offices”: the Claims case's own words, in place of the proposed “it is still in use”.
- **`trust-survey`** credits the fieldwork to the research partner: “…; the research partner’s fieldwork reached more than 800 responses in nine days”. The Brand trust case already publishes the count and the nine days.
- **The talks.** Each talk is now an item with its title, venue and year:
  - *Navigating the Digital Realm* (2023) gains “, and what emerging communication technology means for them”, from its own slides.
  - *Designing for What Isn't Said* (2025) gains a description from the owner's résumé: “A participatory session with three exercises and a framework connecting perception, unarticulated needs and design action”.
  - *Inclusive UI language* stays undated.
  - *Is It Real or AI?* is an Enable item, marked downstream and delivered (recommended, approved by the merge of #51).
- **`learning-collections`** drops “on a six-month assignment”, as proposed.

### For your review (new public wording)

1. The `claims-guide` item.
2. The trust survey's added clause.
3. The two talk descriptions.
4. The `workstation-feasibility` item.
5. The *Ready to lead* line.
6. The AI reading line.
7. The 2024 session as Enable.

All of them come from published cases, the owner's own documents or the owner's answers. No figure is new.

## PR 3 · Practice proof (11 December)

*Applies Proposal 4. Merging approves the six links below, which are the only links from Practice into the career.*

**On Practice**, each move in *Six connected stages* now ends with one line, set off by a rule:

- **Test:** “Also in the career: the storm workflow (consumer technology, Aug 2020–Jun 2021) and claims verification (auto insurer, Sep 2022–present).”
- **Show:** “Also in the career, both from the current employment: the synthesis of 38 AI proposals (2025) and three talks.” The three talks carry no years here: one is undated, and dates are not inferred.
- **Enable:** “Also in the career: the administrators’ binder (auto insurer, Sep 2022–present) and Vote Huntsville (volunteer civic information, 2020).”

Each link opens About's *By method* view. Five go to the item itself, for example `/about/#career-method-storm-workflow`. “Three talks” goes to the Show group, `#career-move-show`, because no single item stands for all three. The list lives once in `alsoInTheCareer` (`src/content/career.ts`); the contexts and periods come from the records.

**On About**, a fragment of the form `#career-method-…` or `#career-move-…` opens *By method* before the first enhanced paint, then lands on the target and moves focus to it the way a fragment link moves the reading position. The target becomes focusable only until focus leaves it; it is never a tab stop. Landing from a link never animates. Back returns to the item, still in *By method*. Without JavaScript, both views are in the page and the browser lands on the target itself. Every item in *By method* now carries an id; nothing in *By time* changed.

**Tests** (`tests/g3-professional-coherence.spec.ts`):
- Practice links into the career are exactly the six reviewed links, in order.
- Each target exists inside *By method* without JavaScript, and each linked item shows the move it is listed under.
- Test and Enable each draw on two employments; Show draws on one and says so.
- Following a link from Practice at 1440 and 375 px, with motion allowed and reduced, lands on the item: By method pressed, the item focused and in view, no movement, no tab stop left behind, and Back keeps the view.

**Checks run on its branch:**
- `npm run build`, `npm run check:deploy` and the tools type check passed.
- The G3 spec on Chromium and WebKit passed: 18 tests, after one text-extraction fix in the new test.
- The full Chromium suite with the unnamed-employer scan passed, 450 of 450, with the dead-CSS and palette checks among them.
- Firefox and mobile WebKit are left to CI.

### Reader test (G3 acceptance): not run

The protocol is below under *Reader test*. It needs five people who have not seen the site, and no readers were available in this session, so **G3's reader acceptance is untested**. No simulation stands in for it.

- **The baseline was not taken.** The protocol asked for one run on About before PR 2; PR 2 merged first. The earlier About can still be compared: build `09df0ed` (the merge of #51) as a private local preview and run the same three questions on it with a separate group of readers.
- **What to record:** each reader's answers word for word, the viewport, the time taken, and any transfer a reader states that the site does not claim. Report them apart from automated checks.

## Why G3 reads rough

Observed on the live About page (`main` at `b84352f`) against §1.1: “A clear professional proposition comes before methodological sophistication. The user should not have to independently reconstruct the recurring capability from a chronological résumé.”

- **The proposition arrives late, and in many versions.** Before the career, a reader meets the H1, the lead, the tagline, the specialization sentence, the practice sentence, the guiding principle, the purpose, the research philosophy, three positioning statements, the differentiator, the continuing-questions line and three readiness examples. That is sixteen statements of what Sami does, in different words, ahead of any of the evidence for them.
- **The career appears four times.** It appears as the thread by time, as the folded view by practice area, as the history table and as the readiness examples. The storm workflow then has a section of its own after the history. Each version words the same work differently: the history row “Claims process investigation, guide and training” covers what the thread calls “Diagnosed operational failures…”, and the guide itself has no line in the thread.
- **The view by kind of work doesn't use the practice.** It groups by the five practice areas. Practice is organised by Test. Show. Enable. So About's grouping and Practice's method never meet. It also shows only 10 of the 19 contributions: the rule that keeps it honest (proof on the site from the item's own period) leaves out everything from 2012 to 2019. That earlier work is where the method first shows, and §1.1 names the transfer of methods across domains as the differentiator.
- **Diagnosis is visible; foresight barely is.** §1.1 makes them complementary: diagnosis traces outcomes upstream to conditions, and foresight traces existing capabilities downstream to possibilities. The record has downstream work (an unused kiln turned into a ceramics course; repetitive entry automated with tools already there; 38 proposals turned into 8 options). Nothing on About marks it.
- **One guard reads as an explanation.** The *Later work:* label on the accessibility item is correct: the proof is from a later period. But it gives the reader a caveat where they expected a fact.

## Proposal 1 · Lead with the main point

| | Now | Proposed |
|---|---|---|
| H1 | “I investigate why outcomes and their explanations part ways.” | Unchanged |
| Lead | “I investigate the human, informational, and operational conditions shaping outcomes…” | The owner's words, verbatim: “I know people, and I know tech. My expertise is making it easier for each to improve the work of the other.” The current lead moves to Practice, which explains those conditions (*approved 10 December*) |
| Guiding principle | “I investigate what else is possible through understanding what already exists.” (approved 8 December) | Unchanged, with the owner's three clauses as the practice's three moves below it: **Test** “testing assumptions”, **Show** “communicating potential futures”, **Enable** “empowering teams to lead their own investigations” (*approved 10 December*). The alternative is to replace the principle with the owner's longer sentence, “I investigate what's possible through understanding what currently exists, testing assumptions, communicating potential futures, and empowering teams to lead their own investigations.” That changes an approved line (not chosen) |
| Specialization, practice and purpose sentences | Kept | Kept |
| *Where my work begins*: research philosophy, three positioning statements, differentiator | On About | The philosophy and the three statements move to Practice: they describe the practice, not the person. The differentiator stays on About as the first line of the career section, because the career is its evidence (*approved 10 December*) |
| *What I'm ready to lead* | Three areas, each with an example that repeats a career item | One short *Next* note, merged with the thread's existing *Next* stage; the examples are already in the career views (*recommended*) |

## Proposal 2 · One record, two views

The thread becomes one list of the same records, shown two ways, with one switch between them (§7 About/Career Thread; CD-02, CD-09).

- **By time**: employment bands, newest first, with dated assignments and their contributions inside. Vote Huntsville is a parallel lane in 2020. This view carries each history-table row's years, role, setting and note, so the table can go (*approved 10 December*: “yes absolutely”).
- **By method**: Test, Show, Enable. Each item keeps its id, its words, its context and period, its proof link and its practice areas, which stay as labels.
- **Moving between views**: the same elements move between the views, with motion only under the rules in `src/design/motion.css`. With reduced motion they switch at once. Without JavaScript, both views read in order.
- **A frame label for each view** says what changed, what stayed and what is left out, in the form `FIG · FRAME · caveat`. For example: “FIG · BY METHOD · the same 23 items, grouped by the move each shows · one item left out: the repair work shows none of the three”.
- **No lines between contexts.** Items sharing a move are shown side by side. Nothing claims that one context led to another (§7.2: similarity is not proof of transfer).

### Every item, as proposed

Context is the employment or volunteer work the item belongs to; dates outside recorded assignments are not inferred. The direction column is explained under Proposal 3.

| Item (site id) | Context, period | Move | Direction | Proposed change to its words |
|---|---|---|---|---|
| `hosting-consulting` | Web-hosting company, 2012–2013 | Enable | — | None |
| `camp-arts-program` | Summer camp, 2015–2016 | Enable | Downstream · realized | “restored a kiln” → “restored an unused kiln” (from the record) |
| `client-discovery-plan` | Web design firm, 2017–2018 | Test | — | Keeps only the assessment, in the history row's words: “Assessed prospective clients’ websites, technology and online presence with a newly hired sales manager, for sales conversations”. Its second clause moves to the next item. The id stays |
| `design-department-standards` | Web design firm, 2017–2018 | Enable | — | Gains “built a reusable plan of sales, project-management and design handoffs” |
| `repair-technical-lead` | Device-repair provider, 2018–2019 | Left out of *By method* | — | None; named in the frame label as left out |
| `accessibility-in-the-build` | 2012–2019 era | Retired (*your answer*) | — | Its words repeat the accessibility standards in `design-department-standards`, and its only proof is later work, which `ai-development-experiment` already links. Retiring it removes the *Later work:* link |
| `storm-workflow` | Consumer technology, remote support, Aug 2020–Jun 2021 | Test | Upstream | None. The standalone storm section folds into this item as its expansion, with its FIG label |
| `representation-audit` | Consumer technology, publishing, Jun–Dec 2021 | Test | — | None |
| `tag-audit` | Consumer technology, publishing, Jun–Dec 2021 | Enable | — | None |
| `learning-collections` | Consumer technology, publishing, Jun–Dec 2021 | Enable | — | Drop “on a six-month assignment”: the period now carries it |
| `community-programming` | Consumer technology, 2019–2022 | Enable | — | None |
| `vote-huntsville` | Volunteer civic information, May–Dec 2020 | Enable | — | None |
| `claims-verification` | Auto insurer, 2022– | Test | Upstream | None |
| `claims-guide` (new) | Auto insurer, 2022– | Enable | — | “Facilitated the knowledge sessions behind a collective claims guide, and originated and delivered the roadshow that took it to other teams; it is still in use in all four offices”. The words come from the Claims case; proof goes to the Claims case (*recommended*) |
| `operational-automation` | Auto insurer, 2022– | Enable | Downstream · adopted | None |
| `administrators-binder` | Auto insurer, 2022– | Enable | — | None |
| `trust-survey` | Auto insurer, 2022– | Test | — | “Proposed and co-designed”, applied in this pull request (above). Still proposed for PR 2: add “; the survey drew more than 800 responses in nine days”, already published on the Brand trust case |
| `usability-recovery` | Auto insurer, 2022– | Test | — | None |
| `ai-proposal-synthesis` | Auto insurer, 2022– | Show | Downstream · used | None |
| `ai-development-experiment` | Auto insurer, 2022– | Show | Downstream · piloted, a bounded experiment | None |
| `paper-form-alternatives` (new, applied) | Auto insurer, 2022– | Show | Downstream · proposed | Applied in this pull request (above) |
| *Is It Real or AI?* under *Speaking* | Auto insurer, 2024 | Enable | Downstream · delivered | Corrected in this pull request (above). It joins *By method* as an item, not as one of the talks: Sami originated it, and its exercises gave people checks to use themselves, which is what Enable names (*recommended*; the alternative is Show, with the other talks) |
| The other three talks under *Speaking* (the fifth entry is the mentoring below) | Auto insurer era; years from the record (2023, 2025) | Show | — | Each talk joins *By method* as a Show item from the same `speaking` record; two gain their years |
| The guest mentoring under *Speaking* | University guest, 2023 | Enable | — | None |

Counted: 6 Test, 6 Show, 12 Enable, 1 left out, 1 retired. *By method* holds 24 of the 26 records; *By time* holds all of them but the retired one. **Show is the thinnest move:** every Show item comes from the current employment. The record does not support spreading it further, and the views will show that as it is.

## Proposal 3 · Diagnosis and foresight, both visible

- **Upstream** (an outcome traced back to its conditions) marks the storm workflow and claims verification: their own words say *traced* and *diagnosed*.
- **Downstream** (an existing capability traced forward to a possibility) marks the kiln, the automation with tools already there, the proposal synthesis, the AI experiment, the 2024 session (the generators of the time traced forward to what they mean for authenticity and trust) and the paper-form business case. Each carries its status in the record's own words: realized, adopted, used, piloted, delivered or proposed. The business case is the only one marked *proposed*: it is still pending, and its words say so.
- **No mark** on every other item. This is a mark where the words support it, not a two-way taxonomy (§7.2).

### The AI work across four years (the owner's framing, 10 December)

The owner reads the AI work as one line: 2023 *Anticipate*, 2024 *Educate*, 2025 *Organize*, 2026 *Investigate*. Checked against the private record:

| Year | The owner's word | Item | What dates it |
| --- | --- | --- | --- |
| 2023 | Anticipate | *Navigating the Digital Realm*, a company-wide conference talk | Its own slides and presenter notes (October 2023) |
| 2024 | Educate | *Is It Real or AI?* | Its deck (17 June 2024) |
| 2025 | Organize | The synthesis of 38 AI proposals into eight challenge areas | The owner, 11 December: “38 synthesis was 2025” |
| 2026 | Investigate | The AI accessibility experiment, and the foresight cohort | The cohort is 2026 on the site; the owner, 11 December: “Ai accessibility was 2026” |

Proposed for PR 2: the four items carry their years in *By time*, and the owner's four words can label them there as the owner's reading of their own work. No arrows, and no wording that says one led to the next: similarity is not proof of transfer (§7.2). “A multi-year practice in technology foresight” stays out; the foresight program is one 2026 cohort. A year that stays unconfirmed is left off, not inferred.

## Proposal 4 · Practice proof

Practice's six stages each link one case. Each move gains one line, “Also in the career”, with two items from different contexts that link to About's *By method* view:

- **Test**: the storm workflow (consumer technology) and claims verification (auto insurer).
- **Show**: proposal synthesis and the talks. Both are from the current employment, and the line will say so.
- **Enable**: the administrators' binder (auto insurer) and Vote Huntsville (civic, 2020).

These are the only new links between Practice and About, and each one is listed here for review (§7.2: show only reviewed links).

## New facts: used, held back, and questions

**Used, all already public or from the owner:** 800+ responses in nine days (Brand trust case); “June to December”; the two talk years; “unused” kiln; the paper-form business case, without figures (owner, 10 December); the 2024 session's title, date and five checks (its deck), and Sami's part in it (the owner's account, 10 December); the seller program's size, on its case (owner, 10 December).

**Held back:**

- the company's size (applied above);
- the product launch named in the storm story, which would date and identify the employer;
- collaborators' names on the talks;
- the paper-form business case's projected figures, and the agency that issues its form;
- the return-envelope alternative on the résumé, whose record names a carrier;
- the 2024 session's audience counts, which conflict in the record, and the words used to introduce Sami there;
- the 2024 deck itself (see *After G3* below).

**Your answer:**

1. **The paper-form alternatives business case.** *Answered 10 December:* public while pending. Applied above, without its figures.
2. **The 2024 session.** *Answered:* yes. Applied, with the correction in item 6 above.
3. **The trust survey.** *Answered:* “co-designed based on my proposal”. Applied above.
4. **The guiding principle.** *Answered:* kept verbatim, with the three moves under it. This is for PR 2.
5. **The current About lead and *Where my work begins*.** *Answered:* move them to Practice. This is for PR 2.
6. **The history table.** *Answered:* “yes absolutely”: the *By time* view replaces it. This is for PR 2.
7. **`accessibility-in-the-build`.** *Answered 11 December:* remove the standalone line and keep the point where the work shows it (see PR 2). *The question as asked:* About's first stage, 2012–2019, has a line reading “Made accessibility part of the build, not a review at the end”. It is followed by a link labelled *Later work:* that goes to the 2026 AI accessibility case. The 2017–2018 line already says the owner defined the design department's accessibility standards. The link is labelled “later” because the only proof is from 2026. The proposal is to delete the first line and keep the 2017–2018 one. Delete it, or keep it?
8. **The seller program's size.** *Answered:* yes. Applied above (item 7): once, on the Knowledge publishing case, as the program's scope, and not on About.

**Not in scope here:** the profile summary's lines on Field Notes (“epistemic isolation, organizational learning and emerging possibilities”) and “Human flourishing drives my work”. The research philosophy already ends on human flourishing.

## The next two pull requests

- **PR 2: the two views.** One record list in `src/content/career.ts`. `CareerThread` renders *By time* and *By method* with a switch: two buttons with `aria-pressed`, keeping focus on the switch. The same item elements move between the views. Frame labels as above. It applies the answers to Proposals 1–3.
  - Tests:
    - every record appears in each view, except the declared omission;
    - the same id carries the same words in both views;
    - no line or edge appears between contexts;
    - reduced motion switches at once;
    - the switch works from the keyboard;
    - axe;
    - no sideways scrolling at 1440 and 375 px;
    - the dead-CSS check.
  - Its subtraction ledger is below.
- **PR 3: Practice proof and the reader test.** It adds the three “Also in the career” lines, then runs the reader test below on the merged About.

### Reader test (G3 acceptance)

The protocol follows [READER-EVALUATION-PROTOCOL.md](READER-EVALUATION-PROTOCOL.md).

1. **Readers.** Five people who have not seen the site each get two minutes on About: three at 1440 px and two at 375 px.
2. **Questions,** asked with the page closed:
   - In one sentence, what does Sami do that recurs from job to job?
   - Name two places it showed up.
   - For one of them, what was Sami's part, and where would you check it?
3. **Pass.** At least four of the five name a recurring capability (not a job title or an industry), and two contexts from different employments. A reader who states a transfer the site does not claim, such as “the storm work led to the claims work”, counts as a failure of “no unsupported transfer”.
4. **Baseline.** Run it once on the current About before PR 2, so the change is measured rather than assumed.
5. **Reporting.** These are human observations. They are reported separately from automated checks and from any simulation.

## After G3: *Is It Real or AI?* as a public feature

The owner proposes, 10 December, to develop the 2024 session into the site's first educational publication after the restructuring. It would be a Field Notes piece built on one canonical record, the Speaking entry, with an optional exercise in the Observatory, linked from the career views and from Practice. This is a plan, not built here. It was checked against the deck, which stays private: 39 slides, 17 June 2024.

- **What carries over:**
  - the session's order: the tools of the time, five checks, practice, then what it means for an organization;
  - the five checks, in new words;
  - what the practice round showed: four of its seven pairs were real photographs, and some of the strangest-looking were among them.
- **What does not carry over:**
  - the slide images: third-party photographs and artwork, a news-video still, a stock-library watermark, brand logos, and a photograph of a child, none with known rights;
  - the recording notice and the employer's branding;
  - the slide that frames the implications for the employer by name;
  - the acknowledgments, which name private individuals.
- **New images, with their origin recorded.** The exercise needs its own set: photographs the owner took and images the owner generates. For each one, keep its tool, date and prompt. As in the session, some of the unusual images should be real.
- **Dated checks.** The first three checks describe flaws common in the generators of 2024. The piece dates them and says that no visual check establishes where an image came from. Whether *ask how* and *ask why* now matter more is the piece's argument to make, not a finding.
- **Credit and claims:**
  - the co-presenter is credited as “a colleague” unless they agree to be named;
  - the checks are described as the session's, not as an original framework, unless the owner confirms which parts began with them, since the first three were common advice in 2024;
  - no participant results exist, so the contribution is education design and facilitation, not measured learning;
  - attendance counts stay out, because the record's counts conflict.
- **The exercise.**
  - *Photographed*, *generated* or *not enough evidence*, with a confidence the reader sets. These are proposed extensions of the session's reveal, and are labelled as such.
  - Nothing is recorded or sent.
  - Every answer can be reached without JavaScript; keyboard use and reduced motion work as elsewhere.
- **The talks together** (2023, 2024, 2025, and the 2026 experiment) can show recurring questions. They are stated as the editor's reading, with no arrows or sequence that would claim one led to the next (§7.2).
- **Prominence (owner, 10 December):** the piece opens with Sami's part, in order: noticing the need, originating the session, securing support, presenting the idea to senior colleagues, then delivering it with a colleague. Then the checks and the exercise, then what generated images mean for authenticity and trust. The talk is the record; the piece is its fullest representation.
- **Sequence:** after G3's PR 3, as its own pull request with its own evidence review. It can move ahead of PR 3 once three things exist: which checks began with the owner or the co-presenter, whether the co-presenter agrees to be named, and the new image set.

## Subtraction ledger

**This pull request**

| Added | Subtracted or replaced |
| --- | --- |
| This record, and one README line linking it | — |
| One career item: the paper-form business case, as a proposal | — |
| Test assertions: the assignment's dates, the count's absence, and the business case's wording and boundary | The bare year `2021` on the publishing assignment; the clause naming the company's size |
| Trust: “proposed … co-designed” | “helped design”, in six case lines, one About line and the career item |
| Speaking: the 2024 session's title, year, five checks, authenticity and trust, and Sami's part (originated it, secured support, presented the idea) | Its generic title and one-line description; “Co-presented” as its only stated part |
| Knowledge publishing: one figure (program scope) | “program size are kept private” in its measurement line |

**PR 2**

| Added | Subtracted or replaced |
| --- | --- |
| *By method* (Test, Show, Enable), with direction and status marks | The folded view by practice area (the areas stay as labels on each item) |
| Frame labels for the two views | `accessibility-in-the-build` and its *Later work:* link (its point joins the 2017–2018 standards item) |
| The claims guide and the workstation item | The history table (approved); its rows' years, roles, settings and notes are now the *By time* bands |
| The talks as items, with years and two descriptions | *Speaking* as a separate list |
| The storm workflow as a disclosure in its item | The standalone storm section |
| One *Ready to lead* line in the *Next* note | *What I'm ready to lead*, its three areas and their examples |
| The owner's lead on About; the three moves under the principle | The earlier lead and *Where my work begins* on About (both moved to Practice, not deleted) |
| A two-button switch, with motion that moves items only | The SVG thread, its legend, the era buttons and the era panel; the duplicate “What I owned” lists; the `career-era` count event |
| An Education section | The education rows inside the history section |

**PR 3**

| Added | Subtracted or replaced |
| --- | --- |
| Three *Also in the career* lines on Practice, six reviewed links | — |
| Ids on the *By method* items, and fragment handling that opens that view | — |
| Two tests | — |

## Checks

**Run on this branch:**

- `npm run build`: passed. That includes the type checks, a prerender of 24 routes and the public-artifact audit of 107 files.
- `npm run check:deploy`: passed.
- The specs that cover About, the career record, palette and interactions, on Chromium and WebKit with the unnamed-employer scan: 128 passed. One test had pinned the bare `2021` and now pins `Jun–Dec 2021`; a new assertion holds the business case to its wording, with no figures, agency or envelope alternative, and no proof link.
- The tools type check: passed.
- Restricted-terms scan of the diff and this record: none found.
- Internal links and fences in the changed records: all resolve.

**After the owner's answers (second commit):**

- `npm run release:prepare`: done.
- `npm run build` and `npm run check:deploy`: passed.
- The full Chromium suite with the unnamed-employer scan:
  - First run: 446 passed and 1 failed, a `toHaveAttribute` check. Its report was overwritten before the test could be named.
  - Full rerun: 447 of 447 passed.
  - The change touches content strings only. CI runs all four browsers.
- The tools type check: passed.
- The restricted-terms scan of the diff and this record: none found. The one match is the existing test asserting that a name never appears.
- Links: all resolve.

**Not run here:** Firefox, WebKit and mobile WebKit for the second commit. They are left to CI.

**PR 2, run on its branch:**

- `npm run build`: passed. That includes the type checks, a prerender of 24 routes and the public-artifact audit of 107 files.
- `npm run check:deploy`: passed.
- The tools type check: passed.
- The specs that cover About, the career record and Practice, with the unnamed-employer scan: 80 of 80 passed on Chromium and WebKit.
- The full Chromium suite with the unnamed-employer scan: 447 of 448 passed. The one failure was an older test (`tests/nov24-publication.spec.ts`) that expected *Where my work begins* and the storm section on About. It now checks the positioning on Practice and the storm workflow in its item. After the fix, it passed on Chromium and WebKit, together with the G3 and 8 December specs, the dead-CSS check and the palette check: 82 of 82.
- A new test pins About's lead, the three moves, the differentiator, and the content moved to Practice.
- The views test reads both views without JavaScript and checks:
  - the same words and proof in both views, and no `svg` in the career;
  - every proof link returns 200;
  - Enter and Space on the switch, focus kept, and Shift+Tab back;
  - movement with motion allowed, none with reduced motion;
  - no sideways scroll at 1440 and 375 px;
  - axe on both views;
  - no console errors.
- No case content changed, so the release is not re-prepared.

**Not run here:** Firefox and mobile WebKit, left to CI; the reader test, which is PR 3.

## Rollback

PR 2 changes no case content: reverting its merge commit restores the previous About, the history table and the drawing, and needs no release step. For PR 1, revert the merge commit; then run `npm run release:prepare` again only if case content is changed afterwards, since the reverted `content/public-release.json` matches the reverted cases. To undo a single change, revert its lines and their test: the company's size (the recognition line, two rule lines, two test lines), the trust wording (six case lines, one About line, the career item, two rule lines, one test), or the seller figure (the figure, the measurement line, one test), and re-prepare the release for either case change.
