# DEC-14 · Editorial decisions from the C1 ledger

*14 December 2026. Branch `claude/expressive-integrity-1797197667`, from PR #55's verified head `accee64`. Nothing here is merged or deployed. Each option below is a candidate, and nothing changes until the owner chooses it.*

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
| C3 · specimens | [1](#1-the-specimen-pages-speak-to-the-owner-not-to-visitors), [2](#2-what-the-spirals-shape-may-be-read-as), [3](#3-f3s-path-and-the-stale-labels-on-system) | With the review of S01–S08 |
| C5 · landing | [4](#4-the-homepages-names-for-things) | When a landing is built from the spiral |
| C6 · site-wide | [5](#5-one-case-template-for-every-kind-of-work) to [13](#13-the-footer-says-one-thing-twice) | After C5, before C9 |
| C7 · writing | [14](#14-field-notes-and-the-illustrations) | At each piece's review |
| C8 · Observatory | [15](#15-relationships-drawn-without-saying-what-they-are) | At the C8 gate |
| C9 · evaluation | [16](#16-what-readers-found) | After a reader round |

## C3 · decide with the specimens

### 1. The specimen pages speak to the owner, not to visitors

- **Context.** The spiral page says "Name: yours, approved 13 December.", "Zone: proposed, pending your review." and "the words are yours". The field-studies page opens its first open item with "Decided 13 December", repeating its own lead. The spiral page's "S01–S05 above" means console studies that appear only when JavaScript runs, while `/system/` uses S01–S05 for different specimens.
- **Why.** A noindex page is still publicly reachable, so any visitor is told the zone names are theirs (EI4, EI7). The copy is the assistant's, on unmerged branches.
- **Options.** (a) Third person, "the owner's", as the field-studies page already does. (b) Keep "you" while the page is a review instrument, and change it at C5. For the codes: qualify the reference, or give one set a prefix. The codes come from the directive, so renaming them is the owner's call.
- **Touches.** Specimen copy only.
- **Recommendation.** (a), and qualify the codes without renaming them.
- **Ledger.** C1-D-053, C1-D-046, C1-D-054.

### 2. What the spiral's shape may be read as

- **Context.**
  - Height follows the headline's three phrases from bed to crown, so the zones can read as a ranking or a sequence.
  - The two reading paths are drawn as a double helix, which suggests that cases at the same height are paired.
  - The *Explore possibilities* lens is called "a bounded hypothesis", but what it changes is one drawing parameter: how far the body opens, from 60% to 160%.
  - The source panel's title, "What this is made of", introduces a list of evidence classes.
- **Why.** The construction register says what each element must not be read as. The page's own text does not always say it, so a visitor sees the shape without its limits (epistemic integrity; EA5).
- **Options.** (a) One caveat line each, drafted from the register: "A zone is where a section sits in the figure, not a ranking or a sequence of the work"; the paths "share no case"; the lens "changes the drawing, not the work". (b) Rename the lens for what it does. (c) Leave the specimen wording until C5.
- **Fact needed.** What a section's height means to the owner, and so whether a case study can span zones. This joins the open zone-grouping decision in [DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#owner-decisions-still-open).
- **Recommendation.** (a) now. Whether to rename can wait for the C5 landing.
- **Ledger.** C1-D-049, C1-D-050, C1-D-051, C1-D-052.

### 3. F3's path, and the stale labels on /system/

- **Context.**
  - F3's own States call its path art. Elsewhere the same study says the diagram "explains the practice", and its canvas label calls it "one inquiry path through all three".
  - Ringed points and the ember line mean a destination and a stated order in F1 and F2, and something else in F3.
  - F1 names one section differently from the destination list beside it.
  - On `/system/`, the type specimen is still labelled "System-font specimen / no licensed typeface claimed", on a page that names Spline Sans and Montserrat. S04's caption still points to the retired Threshold.
- **Why.** These are representations that contradict each other on one page (EI6, EI7).
- **Options.** For F3, either label the path as an expressive figure of an inquiry, not a stated order of the practice (the wording comes from the record's principle P8), or keep "explains the practice" and say what in the practice it is drawn from. The `/system/` labels are corrections of stale text; the candidate wording is in the ledger.
- **Recommendation.** Label F3 as expressive, and make the two `/system/` corrections.
- **Ledger.** C1-D-043, C1-D-044, C1-D-045, C1-D-036, C1-D-037.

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
