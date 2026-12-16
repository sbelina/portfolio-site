# Intentional revelation: comparative specimens (15 December 2026)

**Status:** the owner's direction of 15 December, received with PR #57 at `596dcfd`. It extends the existing design direction: intentional revelation becomes a governing principle across the website, and attentional integrity joins the gate criteria. The owner asked for comparative specimens and their implications *before* any site-wide change. This record authorizes no merge, no deployment and no change to published pages. C3 remains open.

## The owner's direction, verbatim

Sent as one message. SHA-256 `f1817c34dd1ee6aeee154b47ec85c62504d2bdff9811a5b430e9113e5c73242d`. A copy is kept in `private/directives/` with the other directives.

> document:
> Then we have the governing design principle for Producing Curiosity:
>
> Intentional revelation.
>
> Not minimalism. Not maximum transparency. Not an unrestricted playground. An authored experience that rewards curiosity with increasing depth.
>
> And importantly, this applies across the entire website, not just the question field.
>
> Element	What it enables
> Composition	Directs attention.
> Typography	Establishes hierarchy and communicates tone.
> Color	Expresses the character of the thinking.
> Motion	Reveals, connects and reorients.
> Nesting	Makes depth available without imposing it.
> Geography	Makes relationships discoverable.
> Evidence	Makes understanding inspectable.
> Interaction	Gives the visitor agency within an intentional experience.
>
> The directive for Claude
>
> Producing Curiosity — Intentional Revelation
>
> Extend the existing design direction with intentional revelation as a governing principle across the website.
>
> The website is not an interface for exposing everything known. It is an authored experience through which visitors encounter, investigate and develop an understanding of my capabilities, thinking, qualities and values.
>
> Author the encounter. Enable the exploration. Preserve the depth.
>
> Authorship and agency
>
> I retain control over what is communicated, its framing, the hierarchy of attention and the primary narrative. Visitors retain agency over what interests them, which opportunities they pursue and how deeply they explore.
>
> The underlying information architecture must support the experience without becoming the experience itself.
>
> Expressive structure
>
> Explore nested elements, contextual annotations, spatial relationships, selective illumination, layered compositions, typographic hierarchy, motion and alternate perspectives.
>
> These are expressive possibilities, not mandatory components or a new standardized template.
>
> Provide perceptible hints that further understanding is available. Make their discovery rewarding. Essential meaning, material qualifications and accessible navigation must never depend upon discovering a hidden interaction.
>
> Attentional integrity
>
> Add attentional integrity to the existing computational, epistemic and expressive integrity criteria.
>
> Evaluate:
>
> * What is being communicated at any given moment?
> * What receives attention, and why?
> * What is available but appropriately withheld from immediate presentation?
> * What invites further investigation?
> * What understanding does that investigation make possible?
> * Does the experience demonstrate my capabilities without requiring me to explicitly name them?
>
> Distinguish complexity that enriches understanding from complexity that burdens access to understanding.
>
> Implications for C3
>
> Retain the nine investigations and their underlying question records. Do not assume they must be simultaneously presented.
>
> Reframe the composition experiments around the conditions under which revealing an investigation, question, relationship or perspective becomes meaningful.
>
> Preserve previous experiments as comparative specimens. Do not treat this direction as approval of their compositions, interpretations or release.
>
> Explore how the question field can emerge contextually from the authored experience rather than requiring visitors to first understand the field itself.
>
> Next study
>
> Develop comparative specimens of intentional revelation using existing approved content and the established expressive direction.
>
> Investigate the experience at different depths of engagement, across desktop and mobile, including keyboard access and reduced motion.
>
> Evaluate comprehension, orientation, curiosity, discoverability and cognitive demand. Distinguish computational verification from human evaluation.
>
> Present the specimens and their implications for my judgment before implementing site-wide changes.
>
> Do not introduce another rigid visual taxonomy, duplicate existing architecture unnecessarily, merge changes or deploy.
>
> The objective is not to demonstrate how much information the website can contain.
>
> The objective is to demonstrate what becomes possible through thoughtfully communicating it.
>
> The experience we’re aiming for
>
> Come for the work.Stay for the thinking.Leave with new questions.
>
> We’re designing for the experience of discovery rather than the consumption of information. And that is itself an expression of your expertise.

## How it is carried out

**Page:** `/system/compositions/intentional-revelation/` (noindex; `src/design/RevelationStudies.tsx`, `src/design/revelation.css`, specimen copy in `src/content/revelation.ts`).

**Material.** Every specimen reveals the same records, the question field's (`src/content/question-field.ts`): one investigation (Claims operations, first in the owner's featured order), its situation, the explanation people held, its questions, discovery, change and what is still in place, and three questions that connect investigations. Those records point into the approved case texts, and tests hold them there. The page adds no content and states no new relationship. Only the **condition under which the next layer appears** differs, as the direction asks.

**Earlier experiments.** All of them stay as comparative specimens; this direction approves none of their compositions.

| Specimen | Condition for revealing more | Expressive means used |
|---|---|---|
| R0 · Everything at once (baseline) | None: all nine works, their questions and relationships at once | The existing question field, unchanged |
| R1 · By the visitor's depth | The visitor asks for the next layer | Nesting: four native disclosures, one inside the other. Each summary says what it holds, and a depth gauge (●○○○) says how deep it is |
| R2 · By reading | The visitor reaches the passage | Selective illumination: a figure beside the text lights each element as its passage is read. What lies ahead stays drawn, quieter |
| R3 · By interest | The visitor chooses a question | Geography emerging: the investigations a question concerns come forward, each with the passage that connects it. Each connection is marked as a proposal |
| R4 · Layers of access, in any order | The visitor opens any layer, in any order | An authored foreground (the case's approved title and summary). Beneath it are three sibling disclosures: inquiry, evidence (every released statement with its limit, and the decision's implications) and relationships. A ring for each layer darkens once that layer has been opened |

### The owner's two references for R4 (15 December)

After R1–R3, the owner sent two images with no text. They are uploads, not committed, and recorded by SHA-256 only:

| SHA-256 | Shows |
|---|---|
| `87929f7f2c7f9354a42c9ad628a230d97be1b2b84afd10e34b5123eec080a96f` | The intended experience, drawn as orbits: what draws a visitor in at the centre, what awaits discovery around it |
| `f3f0ed08daddec4cf9830e58aa5687f64446f1297b7c7a179a96af584b52020d` | The architecture beneath that experience: four layers, narrative, inquiry, evidence and relationships |

**Taken from them:**
- The layers are layers of access, not four required sections of a page.
- The deeper layers have no prescribed order.
- The foreground is the owner's authored narrative.

R1 nests its layers, so it imposes an order: the evidence can't be reached before the question. R4 tests the references' structure instead. R1 stays for comparison.

**Not taken:**
- **Wording.** The images' wording reads as commentary addressed to the owner, so none of it is site copy. R4's condition is written in this record's own words.
- **Colours.** One image says its colours are illustrative, not proposed semantic assignments, so R4 assigns no colour to any layer. The rings use ink and the soft line.

### Measured: computational verification

These are measurements, not human evaluation. Taken on the production build, at 1440 × 900 and 375 × 812, counting words and controls in view.

| | Words | Controls | Height at 1440 / 375 (px) |
|---|---|---|---|
| R1, depth 0 (the encounter) | 72 | 3 | 403 / 552 |
| R1, depth 1 (the anchoring question) | 132 | 4 | 521 / 765 |
| R1, depth 2 (how the understanding developed) | 292 | 5 | 961 / 1,709 |
| R1, depth 3 (where the question leads) | 338 | 8 | 1,301 / 2,411 |
| R1, depth 4 (the whole field) | 371 | 9 | 1,397 / 2,629 |
| R3, no question chosen | 70 | 3 | 268 / 403 |
| R3, a question chosen | 126 | 6 | 596 / 759 |
| R3, a work chosen | 155 | 7 | 650 / 895 |
| R4, nothing opened (the foreground) | 129 | 4 | 557 / 825 |
| R4, inquiry only | 223 | 4 | 810 / 1,295 |
| R4, evidence only | 486 | 4 | 1,875 / 2,789 |
| R4, relationships only | 169 | 6 | 678 / 1,081 |
| R4, all three | 620 | 6 | 2,195 / 3,430 |

- **Counting:** each row counts the whole specimen, its heading and condition included (for R4, 61 of the 129 words).
- **R4's evidence layer** is the longest single layer on the page: 10 statements, each with its limit, and 3 implications.
- **R2:** with the section's heading at the bottom of the screen, nothing is lit yet. At the sixth passage, 6 of 9 elements are lit.
- **R0, for comparison:** the question field opens with the whole figure and its full console.
- **Robustness:**
  - Without JavaScript, every layer is in the page: R1's four disclosures, all 9 of R2's elements lit, R3's three questions each with their works, and R4's three layers, closed, with every released statement in the evidence layer.
  - Lighting in R2 is a change of state, not motion, so it is the same with reduced motion.
  - No horizontal scrolling at either width, and no script errors.
- **Keyboard:** each R1 and R4 layer opens with Enter on its summary. R3's questions and works are buttons. R4's rings are one image whose text names the layers opened so far ("Layers opened so far: 2 of 3 (Inquiry, Relationships)").
- **Tests:** `tests/compositions.spec.ts`, "revelation specimens", checks:
  - every element shown is its record's label;
  - every interpretive question carries its attribution;
  - each layer names what it holds;
  - opening by keyboard works at both widths;
  - R3 brings forward exactly the works a question concerns.

  It passes on Chromium (repeated), WebKit and Firefox.

  "revelation R4" checks:
  - the foreground is the case's approved summary;
  - the three layers are siblings, closed, each naming what it holds;
  - every released statement is in the evidence layer, in the release's order, with its own limitation;
  - opened by keyboard out of order (relationships first, then inquiry), the rings' text names exactly the layers opened, and the evidence layer stays closed.

### Attentional integrity: an agent's reading, evidence for the owner's judgment

| | What is communicated first | What is available but withheld | What invites more, and what it makes possible | Risk |
|---|---|---|---|---|
| R0 | Everything: nine works, their questions, their relationships, every control | Nothing | Exploration for a visitor who already understands the field | Complexity that burdens access: the field must be understood before it helps |
| R1 | One work: its title and the situation it found | The question, how understanding developed, where it leads, the field | Each summary names what it holds and how deep it is. A visitor who opens all four can follow an inquiry from situation to open question, then to other work | Depth is in the page, but a visitor who never opens a layer never meets the question. A layer that states an outcome must carry its qualification in the same layer |
| R2 | The inquiry's whole shape (the figure), and the passage being read | Nothing is withheld; what is ahead is only quieter | The figure shows how far through the inquiry the reader is and what remains | Needs a long passage to be meaningful. On a phone the figure sits above the text, so the lighting is seen less |
| R3 | Three questions | Every work, until a question is chosen | Choosing a question brings forward the works it concerns and why. Choosing a work adds the question it is placed by | Three questions are a curated entry, an authored choice. The connections are Claude's proposals and say so |
| R4 | The foreground: one work's title and what it found, as approved | The inquiry, the evidence and the relationships, each behind its own summary | Each summary names what it holds and how much. A visitor can go to the evidence without the questions, or to other work without either | The foreground states an outcome ("in use in all four offices") whose limit is in the evidence layer, not beside it. The guarantee below asks for a material qualification in the layer that states the claim; whether this one is material is the owner's judgment. Opened, the evidence layer adds 357 words |

**Capabilities shown without being named.** R1 and R3 show the practice in action, reasoning from a situation to a question to a change, and connecting work by shared questions, without stating "I investigate…".

### What needs people: human evaluation, not run

Comprehension, orientation, curiosity, discoverability and cognitive demand cannot be established by automated checks. A small protocol to run with 5–8 people, specimens counterbalanced:

1. **Orientation:** after 10 seconds on a specimen's first view, "What is this, and what could you do here?"
2. **Comprehension:** "What did the Claims investigation find, and what does it say it did not establish?"
3. **Discoverability:** "Find how this work connects to another investigation." Record success, time and steps.
4. **Curiosity:** "What would you look at next, and why?" Also a 1–5 interest rating.
5. **Cognitive demand:** the Single Ease Question after each task.
6. **Recall** (added with the owner's orchestration direction): a day later, "What do you remember about the Claims investigation, and about how this person works?" Unprompted, then with the specimen's headings as cues.

Report observations by specimen, never a score of the specimen's quality.

### Implications for the owner's judgment (proposals, not implemented)

- **The question field could emerge contextually, as the direction asks.** R3 is the most direct form: the field begins as a few questions and grows from the one chosen. R1's last layer arrives at the field after one inquiry has been followed. Either could be how the homepage or Explore introduces the field, instead of presenting R0 first.
- **Where each condition fits:**
  - R1 suits case pages and the Work index, where evidence and qualification are already layered (*How I know*, the figure notes).
  - R2 suits long narrative passages: a case's *How I knew*, essays.
  - R3 suits entries into exploration.
- **The guarantee to keep everywhere:** essential meaning and material qualifications stay in the layer that states the claim, and no layer is reachable only by a hidden gesture.
- **Order is a choice, not a default.** R1 decides what comes before what. R4 decides only what comes first: the foreground is authored, and the rest is the visitor's to take in any order. R4 matches the references; R1 suits a passage whose meaning depends on sequence.
- **R4 suits case pages,** whose *How I know* sections already separate evidence from narrative, and the Work index.
- **Not proposed:** a new template or taxonomy. These are four conditions, used where each enriches understanding.

### Owner decisions

1. Which conditions to develop further (R1, R2, R3, or a combination), and for which surfaces.
2. Whether the question field should be introduced through R3's question-first entry, or reached at the end of R1's depth.
3. Which three questions to offer first. These are Claude's selection: two generative proposals and one question from the work.
4. Whether to run the evaluation protocol, and with whom.
5. Whether R4's layers of access, in any order, replace R1's nesting where order isn't needed.
6. Whether a foreground claim may keep its qualification in the evidence layer, or must carry it beside the claim.

## The owner's later direction: integration (15 December)

Three messages followed the R1–R4 report: an image naming the governing philosophy, a direction titled "Orchestrating the experience", and a decision on the specimens. They are recorded here before anything is built on them. Copies of the two texts are kept in `private/directives/` with the other directives. The image is an upload, not committed, and recorded by SHA-256 only.

### The governing philosophy (image)

SHA-256 `2ef932be86ef518ef8b97071e65846a403d62e7f40a37faad121107a3eccfe56`. Transcribed:

> The complete governing philosophy
>
> **Intentional revelation.** What becomes visible, when and why.
> **Expressive integrity.** How the character of thinking shapes its expression.
> **Attentional integrity.** How the experience guides and respects human attention.
> **Epistemic integrity.** How knowledge remains trustworthy and inspectable.
> **Computational integrity.** How technology reliably makes the experience possible.

**Provenance:** sent by the owner as the complete governing philosophy. No record says who drafted the definitions, so their authorship is unrecorded; the owner sent them as theirs to govern by.

### Orchestrating the experience, verbatim

SHA-256 of the text as kept `f39db8e656d60dea3fef9c381612aca8893d1fc9b73d71d6372f8db9f60e4165`.

> Orchestrating the experience
>
> Treat attention, curiosity and understanding as evolving throughout the visitor’s journey.
>
> Use perceptible hints, partially revealed structures, contextual invitations and expressive details to suggest that more exists beneath the immediate experience. Reward exploration with meaningful discoveries.
>
> Consider the cumulative effect of revealed information. Explore how elements can expand, recede, transform, reorganize or change emphasis as attention shifts. Preserve the visitor’s orientation and provide intuitive ways to return to the primary narrative.
>
> Design for multiple depths of engagement:
>
> * A brief encounter communicates my professional value.
> * A longer encounter develops an understanding of my approach.
> * Sustained exploration reveals the breadth, depth and interconnectedness of my thinking.
>
> Each depth offers a satisfying experience in its own right.
>
> Carry this expressive continuity across investigations, practice areas, writing and the question field. Let discoveries naturally create opportunities to encounter other parts of the website.
>
> Support equivalent opportunities for discovery across screen sizes, keyboard interaction, reduced motion and assistive technologies.
>
> Evaluate the experience through human comprehension, recall, curiosity, orientation, discoverability and cognitive demand, alongside computational verification.
>
> The richness of the experience comes from what becomes possible to discover, when it becomes meaningful to discover it, and how that discovery develops understanding.

### The owner's decision on the specimens, verbatim

SHA-256 of the text as kept `f32299e8b1bced8b494a8f0aeeea713f0a942384f3946b6fc3384086d6d2e83d`.

> Yes. The revelation specimens establish the complementary capabilities we want to carry forward.
>
> R1 supports our architectural intention. R2 supports our expressive intention. R3 supports our intellectual intention. R4 brings them together.
>
> The improvement is in how we compose with them.
>
> Develop an integrated experience in which reading directs attention, contextual interactions reveal depth, evidence becomes accessible where claims are encountered, and emerging interests open relationships to other investigations.
>
> Consider placement, scale, timing, typography, color, motion, nesting and spatial organization as complementary means of guiding attention and inviting exploration. Each composition should communicate why something might be interesting through its own expressive character.
>
> Apply intentional revelation to epistemic information, too. Make provenance, attribution, methodological decisions and qualifications available through thoughtfully integrated elements that preserve the continuity of the experience.
>
> The visitor should encounter my thinking, with opportunities to discover the architecture, evidence and reasoning supporting it.
>
> Use the four mechanisms fluidly, according to what each investigation communicates and what further understanding it offers. Their expression should reflect the individual character of the work.
>
> The authored narrative establishes the encounter. The composition guides attention. The visitor’s curiosity determines the depth of exploration.
>
> Extend this approach through the established visual identity and expressive direction, preserving the vibrancy, intellectual rigor and playfulness we have been developing.
>
> Evaluate the resulting composition through attentional, expressive, epistemic and computational integrity, alongside the existing comparative specimens.
>
> Author the encounter. Enable the exploration. Preserve the depth.
>
> Yes to the capabilities demonstrated here. The next development is their integration into a cohesive, expressive experience that communicates my skills, qualities and values through the experience itself.
> Ok

### Reconciliation

1. **Decisions this answers.**
   - Decision 1 (which conditions to develop): all four, integrated rather than chosen between.
   - Decision 5 (R4 against R1): R4 "brings them together". R1's nesting is kept as a capability used inside the integration, not replaced.
   - Decision 6 (where a foreground claim's qualification sits): "evidence becomes accessible where claims are encountered". The integrated composition places each qualification at the claim it qualifies, the foreground included. The owner confirms this at review.
   - Decisions 2–4 stay open.
2. **The gate criteria.** The philosophy names intentional revelation as the principle and four integrities. These four are already gate criteria. Accessibility is the fifth reported criterion and is not in the image. It stays: PC-WD-04 does not supersede accessibility, and the orchestration direction itself asks for equivalent discovery across screen sizes, keyboard interaction, reduced motion and assistive technologies. The owner confirms whether it stays a separately reported criterion (decision 7).
3. **The image's colours are not adopted.** A colour per principle would be a new visual taxonomy, which the 15 December direction rules out. It would also collide with existing roles: orange is the origination (Structural Revision v3), violet means unresolved, and teal means learning.
4. **Evaluation.** The orchestration direction adds recall to the human evaluation, and the protocol above now includes it. The integration message names attentional, expressive, epistemic and computational integrity as the evaluation.
5. **Scope.** The integration is a composition of one investigation, Claims operations, on a noindex address, beside the existing specimens. Published pages, the homepage and the case's own page are unchanged.
6. **Writing.** No record relates the Claims investigation to a piece of writing, so the composition does not invent one.

### The integrated composition

**Page:** `/system/compositions/integrated/claims-operations/` (noindex). Code: `src/reading/IntegratedInvestigation.tsx`, `src/design/integrated.css`, the composition's own labels in `src/content/integrated.ts`, and its motion in `src/design/motion.css`. Linked from the specimens page and to it. It is built from the same approved entry as Specimen B, at its released revision. The published case page is unchanged.

**How each capability is used, according to what this investigation communicates.** Claims is a change in the order of work: verification moved before payment.
- **The encounter (authored).** The case's approved title, descriptor and summary, set large and complete on their own. The summary's outcome claim ("still in use in all four offices") has its qualifier one line beneath it, from the case's headline figure: "Measures distribution and continued use. Effectiveness was not measured." The contribution is one disclosure away. Two invitations lead in: to the reading, and to the question the work opens.
- **Reading directs attention (R2).** Each passage's left rule darkens as it is reached; the text never changes. Beside the reading, the inquiry's elements fill in, and each links to its passage. *The order of work* is this case's own expression: two steps whose order the change reversed. Its rows are the blueprint's approved labels ("Before: pay → verify", "After: verify → pay"). The check, in the verification colour, slides to its place before payment when the reading reaches *What I did*. On phones, the same figure and the current chapter form a strip at the top of the reading.
- **Contextual depth (R1).** What bears on a passage opens beside it:
  - the method, at *How I knew*;
  - the options considered, what was not owned and the service blueprint, at *What I did*;
  - the measurements and limitations, at *What changed*.
- **Evidence at the claim (R4).** Every released statement sits as one line under the passage it supports, marked by kind: a filled circle for what was seen, a ringed dot for an interpretation, a square for what was decided or recorded, a violet ring for an open question. Each opens to my part, its limit and its source with the source's own limit. The "Not established" limits stay visible beside the outcome, not behind a disclosure.
- **Emerging interest opens other work (R3).** At the discovery ("Delivered ≠ verified.", set as Specimen B sets it), the question the field connects it by opens in place. It is marked as a generative proposal by Claude. It says why this work belongs to it, then which other investigations it concerns: dashed, because each link is a proposal. It links on to the question field.
- **Where this leads (sustained).** The open question (Claude's wording, attributed), what I'd do differently, the practice areas the case shows (to Work, filtered), the next case on its reading path, and a way back to the beginning.
- **Without JavaScript:** every passage is reached and every mark filled. The order figure rests at the result, and each disclosure opens natively. Motion only moves: the check, and the question's investigations sliding out. It runs only under `prefers-reduced-motion: no-preference`.

**Measured** (production build). These are counts, not human evaluation:

| | 1440 × 900 | 375 × 812 |
|---|---|---|
| The encounter | 81 words | 81 words |
| First screen | 6 controls | 2 controls |
| The page, disclosures closed | 1,138 words, 38 controls, 4,700 px | 1,017 words, 29 controls, 7,028 px |
| Every disclosure opened | 2,612 words, 43 controls, 10,034 px | 2,440 words, 34 controls, 16,971 px |

No horizontal scrolling at either width, and no script errors.

**Test:** `tests/compositions.spec.ts`, "integrated composition", checks:
- noindex;
- the encounter is the approved summary, with its qualifier;
- every released statement is under its own passage, with its own limit, and none is added;
- the unproven limits are visible;
- the question opens exactly the two works the record names;
- every element is in the thread;
- the order figure rests at the result without script, and turns from *before* to *after* at the change;
- the invitation opens the question;
- no overflow at 1440 and 375.

**An agent's reading, evidence for the owner's judgment:**
- **Attentional.** First comes the claim and what it means, then the way in. Withheld until asked for: method, options, ownership, blueprint, measurements, the evidence details and the connected work. Each says what it holds. The risk is density in *What I did*, where three layers and two statements meet one long passage.
- **Expressive.** The order-of-work figure is specific to this case and would not suit another. Other investigations would need their own expression, not this one copied.
- **Epistemic.** Every claim's evidence is beside it, and provenance is said separately for each kind: the case's words, Claude's wording, generative proposals, reconstructed figures.
- **Computational.** The specs, at the end of this record's verification.
- **Not run:** human evaluation, the screen-reader pass and the zoom pass.

### Owner decisions on the integration

7. Whether accessibility stays a separately reported gate criterion beside the four integrities (recommended: yes).
8. Whether this composition's use of the four capabilities is the direction to develop, and what to change in it.
9. Which investigation to compose next, to test that the expression changes with the character of the work. A suggestion: AI accessibility, whose question stayed open, or Vote Huntsville, whose change was a structure of information.
10. Whether the composition's labels (`src/content/integrated.ts`, Claude's wording) are acceptable, or which to rewrite.

### The owner's rulings on decisions 7–10 (15 December)

Recorded from the owner's message; a copy is kept privately with the other directives.

- **7. Yes.** Accessibility stays an independently reported criterion, operating across intentional revelation and all four integrities. It is evaluated both through computational verification and through the human experience of encountering, understanding and exploring the work.
- **8. Yes: this is the direction to develop.** The next improvement is editorial choreography:
  - develop the composition around the investigation's significant intellectual moments;
  - give discoveries expressive presence through scale, placement, proportion, typography, colour, motion and space;
  - let the inquiry path support orientation, anticipation and revisitation;
  - integrate evidence through contextual annotations, nested elements and inspectable artifacts;
  - develop the before-and-after process as an experiential explanation, with the service blueprint supporting further investigation;
  - let relationships emerge contextually from discoveries;
  - consider how elements expand, recede, transform and reorganize;
  - continue the vibrant, playful and rigorous identity.

  Evaluate the composition by what it communicates about the owner's skills, qualities and values at each depth of engagement.
- **9.** AI accessibility next, then Vote Huntsville: expressive continuity across substantially different kinds of work, each composition reflecting the character of its inquiry.
- **10. Yes.** The labels are acceptable as working editorial language. Develop their tone, placement and hierarchy by function:
  - navigational language supports orientation;
  - evidence language supports evaluation;
  - exploratory language invites curiosity.

The five governing principles carry forward, with accessibility throughout and evaluated independently. In the owner's words: "Author the encounter. Enable the exploration. Preserve the depth."

**Release, same day.** The owner asked for the work to go live today. PR #57 is retargeted to `main` so that one merge by the owner publishes it. What goes live is the noindex specimens under `/system/` and these records; published pages are unchanged. The choreography (8) and the next compositions (9) are not yet built.

### Into the published portfolio (owner, 15 December: "Bring forward the resulting public-facing experience for my release review and authorization")

The integrated reading now composes three published case pages: Claims operations, AI accessibility and Vote Huntsville (`integratedSlugs`, `src/reading/IntegratedInvestigation.tsx`). Every other case keeps its narrative. The case page's frame is unchanged: header, short read, contents rail, contribution and role map, deep dive, connections and next steps. Its reading is integrated:
- passages mark when reached;
- each statement sits at its claim, with my part, its limit and its source;
- the discovery is set at full scale on its own ground, and the question it opens leads to other investigations;
- a strip at the top of the reading orients: the case's own figure, where you are, what comes next, a way back to the beginning, and a return to where you were after jumping.

Each case has its own expression:
- **Claims:** the order of work turns at the change. The lenses and the checkpoint instrument stay at the discovery. The process walk-through is the experiential before and after, and the service blueprint is one disclosure away.
- **AI accessibility:** "Checks passed" carries a check, "Question settled" stays an open ring, and ≠ sets them apart at the discovery.
- **Vote Huntsville:** the same pieces of information, arranged by office, are reorganized into the order a resident asks in. It is an arrangement, not a count.

**Subtraction ledger (published Claims page):**
- The layer stack ("Observed, interpreted, decided") and the pinned before-and-after panel leave the page. Evidence at each claim and the order-of-work figure replace them; both remain on Specimen B.
- The service blueprint moves into a disclosure.
- Nothing is removed from AI accessibility or Vote Huntsville: their before-and-after, decision, method and artifacts all remain.

**Checks:** build, `check:deploy`, and the full Chromium suite (535 of 535). Three tests that asserted the Claims page was unchanged now check the same features where they live: the blueprint behind its disclosure, the contents beside the integrated reading, and the layer stack and pinned panel on Specimen B. Not run: a screen-reader pass, a zoom pass beyond the 320 px / 200% reflow test, and evaluation with people.

### The owner's direction on the three characters (15 December), verbatim

A copy is kept privately with the other directives.

> Yes. This is the public-facing integration I wanted to reach.
>
> The three investigations establish a shared foundation for intentional revelation. Each also offers a distinct expressive opportunity:
>
> Claims — sequence, timing, movement and consequence.
>
> AI accessibility — loops, boundaries, perception and human judgment.
>
> Vote Huntsville — branching structures, human journeys, convergence and information reorganization.
>
> Develop these individual expressive characteristics through the shared architecture, allowing each investigation’s intellectual discovery to shape its composition.
>
> Apply intentional revelation to evidence, attribution and editorial governance as well, integrating their depth into the reading experience.
>
> For Vote Huntsville, let the before-and-after comparison culminate in the transformation of information organization around residents’ questions.
>
> Carry these developments forward through our five governing principles and independent accessibility evaluation.
>
> The integration is a significant milestone. Bring the resulting experience and verification results forward for release authorization.

### The three characters, carried out

Each investigation's discovery shapes its own figure, through the shared architecture. All labels are the case's approved text; each figure is marked *Conceptual*.
- **Claims: sequence, timing, movement and consequence.**
  - Before the change, the blueprint's own last stage, *Rework*, loops back over the work (coral: friction).
  - The check moves from after payment to before it when the reading reaches the change.
  - After the change, the loop recedes.
- **AI accessibility: loops, boundaries, perception and human judgment.**
  - The automated check loops inside a dashed boundary: what it was written for.
  - *Question settled* sits outside it, as an open violet ring, and ≠ appears at the discovery.
  - The case's own term, *human in the lead*, comes forward at the response.
- **Vote Huntsville: branching, journeys, convergence and reorganization.**
  - One resident's question branches to several offices; at the change, the pieces converge onto one line, the steps a resident takes.
  - **The culmination**, at *What I did*: the case's approved artifact "What residents ran into, and what we did" (FIG · Retrospective synthesis · intended benefits, not measured effects). It is first scattered *Organized by office*, then rearranged *Asked by step* as the reading arrives, with each barrier, what was done and what the record shows.
  - Either arrangement can be chosen again with buttons. The items move to their new places without fading.
  - Without JavaScript it rests rearranged.

**Editorial governance in the reading.** *How this reading is made* (one disclosure, in *Where this leads*) states:
- that the case text and statements are the approved release at its revision;
- how many questions are in the case's words and how many in Claude's unapproved interpretive wording;
- that links to other investigations are Claude's proposals;
- that the figure is a conceptual drawing from the case's labels;
- that the reading was composed with AI assistance under the owner's direction and is published only with the owner's approval.

**Checks:**
- Build and `check:deploy` passed.
- The full Chromium suite passed 536 of 536.
- The new test "published integrated readings" also passed on WebKit and Firefox.
- No horizontal scrolling at 1440, 375, or 320 px with text at 200%.
- Not run: a screen-reader pass, and evaluation with people. Accessibility is reported independently and needs that human evaluation.

