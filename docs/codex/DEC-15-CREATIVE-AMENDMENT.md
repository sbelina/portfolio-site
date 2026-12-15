# PC-WD-04 Creative and Experiential Amendment: reconciliation and C3 specimens (15 December 2026)

**Status:** a proposed refinement for owner review within gates C0–C10. It authorizes no merge or deployment, no change to the production homepage, no rewrite of approved content, and no publication. C3 remains open.

**Source:** the owner's message and the amendment's private file, with its hash, are in [DEC-14-EDITORIAL-DECISIONS](DEC-14-EDITORIAL-DECISIONS.md#the-owners-creative-and-experiential-amendment-proposed-for-review-15-december). The amendment is private. This record refers to its sections by number (§) and does not quote it. It changes none of the binding rules (I01–I44, the evidence, privacy and release rules, the typefaces, the semantic colours, the intro contract) and none of the owner's decisions.

**Visual references:** the owner sent eight images after the message. They are private and kept out of this repository. They are listed below by the operative principle each one shows. Nothing is copied from them pixel for pixel.

## The visual references: principles taken and content left out

Each image is named by the first eight characters of its SHA-256 hash. A generated reference is art direction. Its words, numbers, categories and routes are not content authority (§0, §13).

| Reference | Operative principle, as translated | Left out, and why |
|---|---|---|
| `9a92dd2c` homepage | The field takes most of the band, on a deep, pigmented ground. Its saturated strands carry luminous highlights, and one ember trajectory rises through the three domains with a return. The words sit at the left: the identity, the research philosophy in ink above the H1, the H1, then one primary and one secondary action. The H1 is set heavy and large. → **Specimen A**, optical material and the "introduction in ink" composition. The trajectory and the return threads **already exist**: the INQUIRY line, and Spiral · S03. | The name as printed. The coordinates in the footer, which are an invented location. The gradient on the last phrase of the H1, which singles out one dimension (§10). The "01 / Inquiry" numbering. The card descriptions, which misdescribe the Observatory and the Atlas. The nav labels. |
| `9581308a` modes | Different kinds of work take different grounds and forms. Examining is paper, a heavy display distinction and the evidence beneath it. Reflecting is spacious. Experimenting is a distorted grid. → **Specimen B**: the Claims distinction in heavy display on paper, with the sign carrying the mark. | The mode labels as categories of the site's sections (14 December ruling: no section is classified into one zone or mode). |
| `1f923d46` compositions | A small repertoire of compositions: exploratory, editorial, reflective, comparative, experimental and functional. → Specimen B's editorial split and instrument field. | The repertoire stays a set of capabilities, not templates (§7). |
| `da2f5107` colour roles | Four uses of colour: expressive, optical, analytical (it needs a legend) and functional. → Specimen C: the relationship colours carry a legend and a second channel, and the art layer is labelled as art. | — |
| `02b1e49d` Atlas | A spectral sheaf behind a relational network of luminous nodes and lines, with a legend row. → **Specimen C**: the sheaf is an art layer that can be switched off, and every node and line comes from the model. | Its coloured category circles and its nodes. They are not in the model, and the model has no categories to colour (§13). |
| `94d5082a` visitor, `7a0ff676` intention | Many entry points with no required route. One intention, expressed through several capabilities (language, typography, colour, composition, mathematics, interaction). → **Already exists**: the question field, the reading paths and the five capability areas in §18. | The verbs paired with each destination, which would classify sections. |
| `bb569072` instrument | Visitor-controlled parameters accumulate into a consequence. → A candidate for operational automation (see the instrument candidates below). **Not built.** | Its defaults and its output (eligible people, minutes, adoption, hours per year). They are invented, and the output depends on an unstated number of working days. An instrument built on it would have to show every input and assumption, and label the result as a hypothetical scenario. |

## Reconciliation against `5f2e710`

Inspected for this reconciliation, and nothing else:

- the spiral specimen and its canvas, material and studies;
- the origination study;
- the Claims renderer, its lenses and "Move the checkpoint";
- the Atlas proof and its model;
- the ramps and surface tokens;
- the evidence vocabulary.

No repository-wide audit was run (§23).

### Already exists (reused as it is)

| Amendment | What is already in place |
|---|---|
| §9 interactive identity | The living spiral is a canvas over a still, with six lenses, the studies S01–S05, the reading paths, the weather, pause, the frame budget and a complete reading alternative. The question field (`/system/question-field/`) places nine works by their questions. Reading order is a separate operation in both. |
| §4 colour | The five registered ramps are spectral, thermal-inspired, mineral, silver and cyanotype, each sequential or artistic, all developed in OKLab. The cobalt surface. Violet for unresolved, coral for friction and teal for learning. Focus blue. CH-01–CH-10. `tests/palette.spec.ts` guards all of it. |
| §6 origination | I44 admission (`src/construction/origination.ts`), 18 proposed selections, and the origination study on the spiral page. Admission does not set scale or position, which is already true there. |
| §5 type | Montserrat and Spline Sans, both variable, so a full weight axis is available. Bold, italics, the accent, and labels written as `FIG · TYPE · caveat`. |
| §8 construction | Subject → frame → analysis → encoding → material → renderer (`src/construction/`). Artistic ramps are never used for measurement. |
| §12.3 instruments | `src/design/Interactions.tsx` (LayerStack, PinnedStory, SourceCites and others). The Claims lenses (`CaseLenses`). "Move the checkpoint". Ask it differently. Proposals to problems. |
| §11, §17 evidence | Statement kinds, contribution, decision implications (`unproven`, "Not established"), figure basis, How I know, and the editorial ledger with EI1–EI7. |
| §11 the two rework observations | **Neither figure appears on the released Claims page.** Its measurement passage and its "Not established" implication both say the two observations have different scopes and are never compared. Three tests (`oct27-editorial`, `oct30-investigation`, `design-system`) fail if the withdrawn comparison comes back. |
| §13 Atlas | The Atlas is a typed, inspectable relational model: documented, interpreted and proposed relationships, an MDS layout with a pair ledger and calculation record, a text account, and a CSS-only filter. It is synthetic by authorization (16 November). |
| §19 review environments | `/system/living-spiral/`, `/system/question-field/` and `/system/field-studies/`, all noindex, with stills and reading alternatives. |

### Needs a localized extension (made in this slice)

| Capability area (§18) | Extension | Where |
|---|---|---|
| A. Material | An **optical** development of the spiral's own spectrum. Its ground is a registered ramp anchor, deep and richly pigmented. Its midtones are more saturated, and its highlights are additive light. Switched as a study, against the material as built. No new token. | `src/construction/living-spiral.ts`, `src/design/living-spiral-canvas.ts` |
| B. Typography | Two treatments of the successor H1. One sets the three dimensions in **equal weight**, on Montserrat's weight axis, without orange. The other is unaccented. Ordinary labels can also be **neutral** where they compete with the H1 (§6). | `src/design/LivingSpiral.tsx`, `src/design/living-spiral.css` |
| C. Composition | Specimen A compares the introductions inside the band. This extends the origination study's hero control and does not add a second one. Specimen B adds a `composition` flag to the existing reading renderer. Specimen C adds an `optical` composition to the existing Atlas renderer. | as above, `src/reading/`, `src/experiments/atlas/` |
| I44 | One more admitted statement: About's guiding principle, exact and already published. It serves as a broader introduction. | `src/content/origination.ts` |
| E. Interaction | The instrument contract (§12.2) is applied to the one instrument that already exists, "Move the checkpoint", as a disclosure. | `src/content/instruments.ts`, `src/reading/MoveTheCheckpoint.tsx` |

### Genuinely missing (not built now, and why)

- **Instruments for the other eight cases (§12.1).** These are candidates only (see the contract table below). Building all nine is out of scope (§20).
- **A shared instrument shell.** One instrument does not justify it (§12.3).
- **A supplemental typeface.** The existing weight axis, scale and spacing carry every distinction the specimens need. No benefit has been demonstrated (§5.2).
- **A palette entry for a new surface.** None was introduced. If the owner adopts the optical ground as a surface, it needs its own token and contrast tests, which belong to C4.
- **An Atlas of the real investigations.** The Atlas is synthetic by authorization. Its own text says other kinds of item need a separately justified comparison model. Plotting the nine works needs that model and the owner's approval.
- **Human evaluation of interpretation (§22).** This needs people. It is not simulated here.

## Specimens

All three specimens are review-only and noindex. They render the release's own content through the site's own renderers. The production homepage, the Claims page and `/lab/atlas/` are unchanged.

### A · the homepage band, on `/system/living-spiral/`

- **Reused.** The spiral band, its canvas and still, the origination study's hero treatments, I44 admission, the spectral ramp and the INQUIRY line with the S03 returns.
- **New.**
  - A *Specimen A · compose the band* control above the band. It changes four properties one at a time: introduction, H1, material and labels. It also offers three whole compositions: as built, proposed with the introduction in ink, and proposed with the introduction in orange.
  - A live line naming every property that differs from the band as built.
  - The optical material (`spiralMaterials`, `setMaterial`).
  - The equal-weight H1 (`.pc-dimension`), which fails closed to plain text.
  - The neutral identity line.
  - The statement `about.principle`, selection `hero:principle`.
- **Decided here (Claude's proposal).** The two proposed compositions differ only in the introduction, so ink and orange can be compared with everything else held constant.
- **Preserved.**
  - The H1's words in every option.
  - The published accent, as built.
  - The still and reading alternative, the frame budget, pause, reduced motion and the weather.
  - The origination study's four treatments, now presets of the same two choices.
- **Limits.** The optical material is a canvas development. The still stays the material as built. With JavaScript off, the band is as built and a note says so.

### B · Claims operations, on `/system/compositions/claims-operations/`

- **Reused.**
  - `ReadingPage` and `InvestigationNarrative` (the case's own renderer).
  - `CaseLenses`, "Move the checkpoint", the decision layer's `unproven` implication and the release entry at revision 3.
- **New.**
  - A `composition: 'c3'` flag on the page data.
  - The distinction "Delivered ≠ verified." in heavy display, in ink. The legacy accent is narrowed to the sign: nothing is added, and the whole phrase is orange today.
  - One numbered field: 01 the lenses, 02 the instrument.
  - The instrument contract (`src/content/instruments.ts`, §12.2) as a disclosure.
  - The checkpoint's result labelled "In this conceptual model:", without its ✓ and ⚠ marks.
  - The decision's own "Not established" limits, shown beside *What changed*.
- **The two rework observations (§11).** Neither figure appears on the released page, as recorded in the reconciliation above.
  - What the specimen changes in presentation: the limits now sit beside the observed change, and the explorable's result is labelled as a model's.
  - What the specimen leaves alone: three phrases in approved text can still read as a reduction or an estimate. They are proposals only, and wait for the owner (decision 4 below).
- **Preserved.** Every word of the case, its order, its evidence threads and How I know. The tests compare the distinction's passage with the release word for word.
- **Limits.**
  - No mathematical artwork was added. The case's centre is a sequence, which the lenses already draw. A waveform would suggest timing that was not measured.
  - The rail labels and the contract are Claude's specimen copy.

### C · Atlas of Inquiry, on `/system/compositions/atlas-of-inquiry/`

- **Reused.** `AtlasProof`, the fixture, the layout and the CSS-only filter, all unchanged in what they compute.
- **New.** An `optical` composition:
  - a deep, registered ground;
  - every case drawn as the same luminous ring;
  - relationship colour by recorded type, petrol and amber, each with a legend and a line style;
  - an art layer, a spectral sheaf derived from the frame alone, which can be switched off;
  - a reading route marked by order numbers only, chosen with native radio buttons.
- **Fixed on the published Atlas too.** The tag filter's selector now keys on its own checkbox (`#atlas-tag-filter`). It used to react to any checked checkbox. Its behaviour on `/lab/atlas/` is unchanged, which the Atlas suite confirms.
- **Preserved.** The tests check that node ids and coordinates, edge ids and the layout digest are identical to `/lab/atlas/`. Nothing is added: no case, relationship, category, cluster or count.
- **Limits.**
  - Where the sheaf happens to pass a case means nothing, as the legend says, but a reader may still look for meaning in it.
  - Whether to keep the art layer is the owner's judgment.

### Files

- `src/construction/living-spiral.ts`, `src/design/living-spiral-canvas.ts`, `src/design/LivingSpiral.tsx`, `src/design/OriginationStudy.tsx`, `src/design/living-spiral.css`
- `src/content/living-spiral.ts`, `src/content/origination.ts`, `src/content/instruments.ts`
- `src/reading/InvestigationNarrative.tsx`, `src/reading/MoveTheCheckpoint.tsx`, `src/reading/ReadingPage.tsx`, `src/reading/page-data.ts`
- `src/design/compositions.css`, `src/design/foundation.css`
- `src/experiments/atlas/AtlasProof.tsx`, `src/experiments/atlas/proof.css`, `scripts/build-atlas.tsx`, `scripts/prerender.tsx`, `src/public-routes.ts`
- `tests/compositions.spec.ts`, `tests/interactions.spec.ts`

## The owner's direction on figure legends (15 December)

The owner sent it on 15 December, with a screenshot of Specimen C's caption and legend. Verbatim:

> Legends such as this should be an asterisk on the top of a figure, found in the bottom right corner of the figure, that spawns a drop down or similar from under the figure div with context

**Built.** `FigureNote` (`src/design/FigureNote.tsx`, re-exported from `Interactions.tsx`; styles in `src/design/figure-note.css`):

- An asterisk mark (44 px) sits on the graphic's bottom-right corner.
- It is a native `<details>`, closed by default. It opens by click, touch, Enter or Space, with no script.
- Its accessible name says what it holds ("Legend and context for this figure").
- When open, the legend drops down beneath the graphic and pushes what follows rather than covering it. The mark inverts.
- Forced-colour and focus styles are included. A figure on another ground sets its own note colours.

**Applied, on the specimens only.**

- Specimen C: the Atlas's caveat and legend.
- Specimen B: the process dial's legend and FIG line.

The published pages keep their open legends until the owner chooses where the rule applies. `tests/compositions.spec.ts` checks placement, keyboard opening, the drop below the graphic, and that the published pages are unchanged.

**Other figures with a legend** (candidates for the same treatment):

- the process dial on the Claims page;
- the layer stack (`Interactions.tsx`);
- Practice in motion (Practice);
- the question field's console legend.

The Atlas's own caption on `/lab/atlas/` is a candidate too.

**Points for the owner.**

1. The asterisk already marks the experiments in the menu (Experiments\*, Atlas of Inquiry\*) and is the provisional logo. A reader may read the figure's asterisk as "experimental".
2. Some legends carry an evidence caveat. The Atlas's "Approximate semantic dissimilarity, not measured similarity…" is one. Behind the asterisk, that caveat needs a click to read. It is still in the graphic's own accessible description, so a screen reader announces it with the figure. Whether caveats go behind the mark, or only legends, is the owner's call.

## The owner's review of A and B (15 December)

Verbatim:

> A is overwhelming with choices- find the research for why. B needs a blueprint visual, and added other visuals connected to the walls of text.

### Why A overwhelmed: what the research says

- **Measured.** The production build at `d182064` was checked at 1440 × 900 with the browser's own visibility test.

  | | Controls on the page | In the first screen | Composition panel | Spiral console |
  |---|---|---|---|---|
  | Before | 58 | 18 | 16 | 29 |
  | After | 28 | 6 | 3 | 12 |

  - Before, the composition panel alone allowed 5 × 4 × 2 × 2 = 80 combinations. The console's studies, lenses and forms multiplied that further.
  - After, the composition panel shows three whole compositions, and the console keeps the six lenses, its four tools and the weather.
- **Choice overload is real when moderators are present.** Chernev, Böckenholt and Goodman (2015, *Journal of Consumer Psychology*; 99 observations, N = 7,202) found that four factors make large assortments overwhelming:
  - choice-set complexity;
  - decision-task difficulty;
  - preference uncertainty;
  - a goal of minimizing effort.

  A review page has all four:
  - its options are multi-attribute compositions;
  - the task is to judge one against another;
  - the preferred direction is what is being discovered;
  - a review is done in passing.
- **The effect depends on context.** Scheibehenne, Greifeneder and Todd (2010, *Journal of Consumer Research*; 63 conditions, N = 5,036) found a mean effect near zero but wide variance. More options are not always worse. They are worse under the conditions above. The jam study, where 30% bought from 6 jams and 3% from 24 (Iyengar and Lepper, 2000), is the famous example. It has not always replicated, so it is cited here as an illustration, not proof.
- **Working memory holds about four chunks.** Cowan (2001, *Behavioral and Brain Sciences*) puts the limit at about four in adults, the range being three to five. Comparing two compositions on four properties already fills it.
- **Each added option costs time.** Hick (1952) and Hyman (1953) found choice reaction time grows with the logarithm of the number of alternatives. The law has exceptions and is easily misapplied, so it is supporting evidence here, not the case for "less".
- **Progressive disclosure is the established remedy** (Nielsen Norman Group): show the primary options, and put the secondary ones behind a clearly marked control. People learn and decide better when the core comes first.

**Applied.**
- Specimen A shows three whole compositions. "Change one property at a time" opens the single-property controls.
- The console's form, level of detail and construction studies sit behind one closed "Construction" disclosure.
- Nothing was removed: every option remains one activation away.
- Tests: `tests/compositions.spec.ts` checks that three choices are in view and both disclosures are closed. `tests/living-spiral.spec.ts` opens the disclosure before using the studies, with every assertion kept.

### B: a blueprint visual, and visuals connected to the text

Measured before at 1440 px. The page was 20 screens. The longest passages had no figure:

| Passage | Words |
|---|---|
| The decision | 317 |
| The blueprint table | 352 |
| How I knew | 417 |
| What I did | 184 |
| What was the problem | 180 |
| What changed | 145 |
| Artifacts | 400 |

Three visuals were added (`src/reading/BlueprintMap.tsx`). Each is drawn only from the released record:

1. **The service blueprint as a diagram.**
   - **Layout.** Lanes are rows and stages are columns, with the lines of interaction and visibility. Before sits above after, so the moved check is read by comparison. On a phone the diagram turns, stages down and lanes across (§16).
   - **Marks.** One mark per documented cell, by shape: a circle for a step, a triangle for a failure point, a diamond for a change. Colour (friction, learning) repeats the shape and never replaces it.
   - **Annotations.** A shaded column is a stage the blueprint annotates. A thread joins the stages in order, passing each at its change, else its failure point, else its first cell.
   - **Reading the cells.** Pointing at a mark reads its cell in the line beneath. Every mark has a title, and the full table stays behind "Read every cell, as a table". The key and the provenance sit in the figure note.
2. **The decision as a fork.** The explanation people held branches to the three options: solid and filled for chosen, dashed and hollow for not chosen. The options list beside it carries the same numbers.
3. **A process thread in the pinned panel** beside the four questions. It shows the stages of the current view, with each stage's documented failure points and changes, and switches from before to after as the reader passes the sections. The panel then shows only the current summary.

Tests check one mark per released cell, of the cell's own kind, in both views and both orientations. They also check that the fork follows the options' statuses and that the published case carries none of this.

**Not added.**
- Visuals for *Working artifacts* (400 words) and *How I know*: the artifacts are their own records, and a figure there needs the owner's choice of what to show.
- Any visual that would count, time or rank anything.

## Instrument candidates (§12.1): not built

| Case | Candidate mechanism | What its contract would have to settle first |
|---|---|---|
| Claims operations | Order of verification relative to payment | **Exists:** "Move the checkpoint", with its contract on Specimen B |
| Customer trust | Agreement and trust as independent dimensions | Ask it differently exists. Whether the instrument may use the case's survey structure without its responses |
| AI accessibility | Perceptual conditions and redundant state indicators | A simulation is not a person's experience (§16). Say so in the instrument |
| Telematics | Usability and retention as separate observations | Two measures, never one scale |
| Enterprise AI | Alternative groupings of the same requests | Proposals to problems exists. The groupings must be the case's own |
| Operational automation | Frequency, coverage, adoption and accumulation | The reference's defaults are invented. Every input must belong to the visitor, every assumption (such as working days) must be visible, and the result must be labelled a hypothetical scenario |
| Administrative knowledge architecture | Fragmented and organized retrieval paths | A reconstructed condition, not a measured search time |
| Vote Huntsville | Information pathways and practical access | No attendance or registration counts |
| Knowledge publishing | Metadata, categories and discoverability | The case records an assignment. Any instrument is conceptual |

## Findings

1. **Length.** Measured on the local build, the current homepage is 5.7 screens at 1440 × 900 and 11 screens at 375 × 812. Selected work starts at the top of the second screen on a desktop and in the third screen on a phone.
   - The homepage reference (`9a92dd2c`) is a statement with a figure, four doors and a footer: about 2½–3 desktop screens.
   - Nielsen Norman Group (2018) found 57% of viewing time above the fold and 74% within the first two screens.
2. **The reference's H1 gradient singles out "possible".** The published spiral accent does the same. Specimen A's equal-weight treatment is the alternative.
3. **Orange labels.** With the neutral identity line, the band's only editorial orange is the introduction, where one is chosen. The functional orange (zone controls, focus) and the artistic orange (the ember line) keep their roles.
4. **A pre-existing break.** On the published Claims page, the evidence-kind label "Open question" breaks inside the word in the narrow column beside the pinned figure (seen at 1440 px). It is recorded here and not changed.

## Owner decisions (none is taken here)

1. **The band.** Choose among:
   - the H1 as published, unaccented, or with its three dimensions in equal weight;
   - the introduction: none, the research philosophy or the guiding principle, each in ink or in orange;
   - the material: as built or optical;
   - the identity line: orange or neutral.
2. **The homepage's length and order.** Choose between:
   - the 9 December order and its space shares (about 5.7 desktop screens);
   - a gateway like the reference (about 2½–3 screens), with capabilities and experience one click away.

   Claude can add the two lengths to Specimen A as a measured comparison.
3. **Whether the amendment's candidate introduction may appear on a noindex specimen.** It is private, so it is shown only on the owner's private review page.
4. **Claims.** Whether to adopt the composition: the display distinction, the field, the contract, and the limits beside what changed. Separately, whether to revise three passages of approved text that a reader could take as a measured outcome:
   - "so fewer problems start", in the decision options;
   - "measured instead of estimated", in *What I'd do differently* (ledger C1-B-019);
   - the explorable's ✓ and ⚠ marks on the published page.
5. **The Atlas.** Keep or drop the art layer. Keep or change the relationship colours. Decide whether route marking moves to `/lab/atlas/`.
6. **Instruments.** Which of the candidates above to develop next, if any.
7. **Figure notes.** Whether the asterisk note applies to every figure legend on the site, including the published pages, and whether evidence caveats go behind it or stay visible.
8. **B's visuals on the published case.** Whether the blueprint diagram, the decision fork and the pinned process thread replace the table-first presentation on `/investigations/claims-operations/`, and whether the same pattern should be built for the other eight cases.
