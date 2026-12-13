# DEC-13 · The living spiral: F1, F2 and F3 in one environment (S1)

*13 December 2026. Construction specimen on branch `claude/field-studies-1797177000` (PR #55). That branch is stacked on the unmerged living-field candidate ([DEC-13](DEC-13-LIVING-FIELD.md), PR #54) and continues the [field studies](DEC-13-FIELD-STUDIES.md).*

*Nothing here is merged or deployed, and nothing approves copy, a claim or a placement. The owner decides by merging. Every new line on the specimen page is a proposal for owner review, including the zone grouping and the headline's accent.*

## What governs this step

### The master directive did not arrive

The owner's latest message reads "PC-WD-04 does exist. I am attaching the complete master directive now". It came with a link labelled "Download PC-WD-04 — Full Master Directive". No file arrived:

- the session's uploads hold only the two reference images;
- a search of the owner's Drive for "WD-04" and "master directive" found nothing.

This step is therefore governed by:

- the message's instructions;
- the owner's seven decisions in it, recorded below;
- everything that still binds from AGENTS.md and the earlier records.

The provisional checkpoints and criteria in the [field-studies record](DEC-13-FIELD-STUDIES.md#c0--what-governs-this-cycle) are kept and reconciled below. When the directive arrives, it replaces them, and this record and that one are reconciled against it.

### What the message asks

- Keep PR #55 and its studies. Continue from its head, keeping its ancestry through PR #54. Restart nothing and require neither PR to merge.
- Reconcile the provisional checkpoints and acceptance criteria against the directive.
- Keep the discoveries and validation results as evidence of development.
- Proceed with the directive's editorial reconciliation, mathematical construction, experience design and technical architecture.
- Bring the integrated spiral construction specimens to the owner at the relevant checkpoint, "to develop the intended experience, not merely to produce successful technical demonstrations".
- Continue through authorized reversible work and address CI failures.
- Never merge or deploy without approval.

### Owner decisions, 13 December

These are verbatim.

1. "F1, F2 and F3 are complementary contributions to a single living environment rather than mutually exclusive homepage alternatives."
2. "The three domain names are approved for public use. The exact governing headline is: “I investigate what exists, how we understand it, and what else is possible.”"
3. "Develop F1’s swept families and deformable geometry as construction primitives. Develop F2’s registered points and curated trajectories as navigational primitives. Develop F3’s domains as the intellectual organization of the environment."
4. "The intended spatial synthesis is a three-dimensional living spiral or cone emerging from the dense, heterogeneous material of what exists, rising through the structures of how we understand it, and opening into what else is possible. This should be one continuous environment, not three stacked objects or a flat diagram. Preserve relationships and identities across changes in field of view."
5. "F2’s reading paths should be available through the exploratory environment’s lenses. They may also have a dedicated representation within Selected Work. The homepage must remain an entrance to the entire site."
6. "Preserve the spectral richness, optical delicacy and bold dynamic range of my references. Silver, luminous particles, spectral filaments and emphasized trajectories are complementary material treatments. Do not reduce the palette to silver or uniformly pastel colors."
7. "Develop an appropriate mobile composition rather than merely shrinking the desktop field."

These settle field-studies open decisions 1 (what the figure is about: all three, as one environment), 2 (the domain names are public) and 4 (hue: spectral, not silver or pastel). Decision 6 there (phones) is answered by building a phone composition.

## Reconciliation

### Provisional checkpoints

| | Checkpoint | Status for the spiral |
|---|---|---|
| C0 | Reconcile and record | This record. |
| C1 | Construction | `src/construction/living-spiral.ts`: one pure recipe on the system language, deterministic, with two stills. |
| C2 | Interactive specimen | `/system/living-spiral/` (noindex): the band as the homepage entrance could carry it, live, with lenses, zones, paths, form and weather. |
| C3 | Validation | `tests/living-spiral.spec.ts` (14 tests), the full suite, throttled runs, and review shots at 1440 and 375. |
| C4 | Owner checkpoint | This step. The spiral specimen is presented in PR #55 for the owner's review. Nothing merges. |

The integrated landing (the homepage itself) is **not** built. It waits for the owner's response to this specimen and for the directive.

### Provisional acceptance criteria

| | Criterion | Holds? |
|---|---|---|
| A1 | PR #54's implementation and the homepage are unchanged. | Yes. No homepage file changes; `living-field.spec.ts` passes. |
| A2 | Each specimen is on the system language, and its subject says what it states and what is art. | Yes. The subject marks geometry as art, zone membership as a proposal (hypothetical), and addresses, names and path order as stated (schematic). |
| A3 | Nothing invented. | Yes. Destinations and the one membership come from the route registry. Paths and their order come from `workPaths`. Case names come from `caseNames`. The zone names are the owner's words. |
| A4 | The living field's safeguards hold. | Yes. Motion only when allowed and on screen; pause; the frame budget; the still and every link without JavaScript; the still on any failure. |
| A5 | Real links of at least 44px, pressed buttons, a text version, no horizontal scroll at 375. | Yes, tested at 1440 and 375, in every zone. |
| A6 | The references stay private. | Yes. Nothing from them is committed. |
| A7 | Noindex, on no menu; no new third-party request, analytics, font or price. | Yes. The weather is the site's own route; the tests answer it locally. |
| A8 | The pinned checks pass. | See Verification. |

### Earlier requirements

| Requirement (source) | How the spiral treats it |
|---|---|
| Homepage H1, owner decisions of 8 December ("I help organizations catch problems early and fix the real cause.") | Decision 2 names a new governing headline, and an owner decision wins. The specimen carries it. The homepage keeps the 8 December H1 until the owner approves an integrated landing. The line and the lead under the H1 were written for the old headline; whether they still fit is open. |
| Deck foundation: one accent word per headline. | Decision 2 gives the words, not the accent. The specimen proposes `==possible==`, the turn of the sentence; it is flagged as a proposal. |
| AGENTS.md and DEC-13: the homepage figure's rules. | Kept, as in the living field: the canvas mounts only once the page is readable; motion runs only when allowed, visible and on screen; Pause; the frame budget; nothing fades; the still underneath. |
| Website directive v2.1 (PC-WD-02): section order and shares. | The homepage is unchanged, so its measured shares stand. An integrated landing is re-measured at 1440 and 375. |
| Evidence rules. | The spiral states only what the site's records state. Which zone a destination belongs in is a proposal: `hypothetical` in the subject, "Proposed zone" in the inspector, and an open item on the page. |
| Decision 5: the homepage stays an entrance to the whole site. | Every destination is a link on the figure and in the reading alternative. The band keeps "See the case studies" and "Contact me". The paths are a lens, not the figure. |

## What was built

| Layer | Where | What it does |
|---|---|---|
| Recipe | `src/construction/living-spiral.ts` | `spiralSubject` and `spiralModel` on the system language. `renderSpiral` and `renderSpiralPoints` draw one frame into a sink (haze, dots, lines, marks, rings). Also: `spiralPalette`, `spiralStillSvg`, a camera per zone and two forms (cone, vortex). It reuses the living field's label placement, conditions and budget. Pure TypeScript, no DOM. |
| Renderer | `src/design/living-spiral-canvas.ts` | Canvas 2D, loaded on demand (23.8 kB, 9.9 kB compressed). The camera glides between zones and the form morphs while motion runs; both are instant when it does not. It places the labels each frame and docks any whose point is out of view. |
| Page | `src/design/LivingSpiral.tsx`, `living-spiral.css`; `/system/living-spiral/` | The specimen band (identity, the headline, the two actions, the spiral), then the reading alternative, how it is built, and what is still open. |
| Copy | `src/content/living-spiral.ts` | Every word on the page, flagged for review. It also holds the proposed zone for each destination (`spiralZones`). |
| Stills | `scripts/prerender.tsx` → `/art/spiral/{wide,portrait}.svg` | The rest frame for each composition, from the same subject and recipe. |
| Tests | `tests/living-spiral.spec.ts` (14), `g4-extension.spec.ts`, `interactions.spec.ts` | Subject, fail-closed cases, identity across views, frames, palette range; the page without JavaScript, live at 1440 and 375, every zone, paths, lenses, form, keyboard, pause, reduced motion, the budget and failure. The register test also checks `<picture>` sources. |

### How the three studies became one environment

**F1 · Construction (decision 3).** One closed curve swept up the axis is the whole form:

- it turns as it rises (the twist eases in the crown, so the strands straighten as they open);
- its radius gathers the bed's material to a waist and opens above;
- it deforms most where the material is densest.

The two forms differ only in their profile. The cone has a low waist and a steady opening; the vortex has a higher waist and a stronger flare. A view can stand anywhere between them. Three of F1's swept families lie in the bed as bodies of material.

**F2 · Navigation (decision 3, decision 5).** The destinations are registered points with fixed places in the environment. The spiral turns past them, and their labels follow them through every change of view (the identity test checks this in every zone, lens and form). In the Paths lens, the owner's two curated paths rise as a double helix from the bed toward the crown, each case ringed and numbered in its path's order, with an arrow at the end. One path's cases are labelled at a time.

**F3 · Organization (decision 3, decision 4).** The three zones are heights of one continuous body, not three objects:

- *What exists* is the bed: a heaped mound of nested strata, dust, clumps and swept families.
- *How we understand it* is the graduated structures: counter-wound silver lattice, seven rings with steel ticks, every other strand silver.
- *What else is possible* is the opening crown: dotted spectral rings, fibres, spectral filaments and emission.

Each zone's name is a control. Choosing it glides the camera to that zone; the other zones' names and points wait at the top or bottom edge, with an arrow toward where they are.

**Material (decision 6).**

- Twelve spectral hues, each at its own lightness and chroma, so neighbours differ in both. Some are deep and saturated, some near white. The palette test fails if the spectrum turns uniformly pastel or loses its range.
- Silver for structure; luminous cores for what is marked and what rises.
- Steel for the graduations.
- One ember line for the inquiry, the turn.
- Grains rise and change material as they go: dust, then spectral, then luminous.

**Movement.** Every part has its own rate: the bed turns faster toward the root, the crown sheds light, the axis sways. Weather (Madison by default, or the visitor's area on request) changes the sway, the density and the hue. Weather is never data, and nothing is stored.

**Phones (decision 7).** A portrait stage, not a shrunken wide one:

- The spiral is scaled to the stage's width, so the bed and the crown run past its edges.
- The zone names line the left edge and are the way in. In the whole view only they are labelled; the destinations are ringed points.
- Choosing a zone brings it close and labels its destinations; the other names dock at the edges.
- Every destination is also listed after the figure.

The first version, which labelled all eight destinations and the three names at once, covered the spiral on a 375px stage. That is why the labels are now gated by zone.

### What I observed while building

- **Perspective.** At the living field's camera distance, the tall spiral distorted near the viewer and the crown flew out of frame. The spiral has its own projector at a greater distance (4.6).
- **The bed needs mass.** Scattered dust read as noise, not as material. Nested strata over a heaped mound, clumps and brighter spectral grains made it read as a dense body.
- **The waist.** Pinched to a point, the form read as two cones. A wider waist (0.17) keeps it one body.
- **The crown.** With constant twist, the opening read as horizontal streaks. Easing the twist above the structures let it open.
- **Labels.** At 1440, docked rows could cover a zone name, so it could not be pressed. Docked rows now take a band at each edge, and everything else keeps out of it (tested in every zone). The caption at the top right is kept clear the same way.
- **Editorial and geometric concerns stay apart.** Which zone a destination sits in lives in the content (`spiralZones`), not in the geometry. The recipe places each zone's members evenly in its band, so regrouping is a one-line change and the figure follows.

## Measurements

These are simulations in headless Chromium in this container, with the CPU throttled through the DevTools protocol, not measurements on real devices. Results are in the PR description.

- Stills: wide 166 kB, portrait 158 kB.
- The specimen page loads its renderer and recipe only once readable, as one lazy chunk. The homepage's initial JavaScript is unchanged.

## What must persist

- Everything in PR #54, DEC-13 and the field-studies record.
- The homepage as it is, until the owner approves a landing.
- In the spiral:
  - the subject says what is stated, what is proposed and what is art;
  - the still and every link come first;
  - motion is optional and pausable, and slow devices step down;
  - every registered point keeps its identity in every view.

## What changes (in this candidate)

- Added: one noindex page and two generated images.
- The field-studies page now presents F1–F3 as contributions to the spiral and links to it.
- No public page changes.

## Owner decisions still open

1. **Zones.** The proposal:
   - Work and About → what exists;
   - Practice and Notes → how we understand it;
   - Experiments, Atlas of Inquiry, Work with me and Contact → what else is possible.
2. **Form.** Cone, vortex, or a profile between them.
3. **The headline's accent.** `possible` is proposed.
4. **The line and lead under the headline.** Do they still fit it?
5. **Selected work.** Should the reading paths also get their own representation there (decision 5 allows it)?
6. **The landing.** When this specimen is right, building the homepage band from it is the next step. It needs the section shares re-measured and the homepage tests updated.
7. **PC-WD-04.** Upload the file itself; this record and the field-studies record will be reconciled against it.

## Subtraction ledger

Removed: nothing.

Changed:

- the image-register test (six images; picture sources now checked);
- the dead-CSS list;
- `FoundationPage` (one more page kind and its data);
- `foundation.css` (its import and the overflow rule now cover the spiral);
- the field-studies page's framing of F1–F3.

Added: the recipe, renderer, component, stylesheet, copy, route, two stills and their tests.

The homepage gains nothing.

## Image register

| Image | Source | Rights | Alt text |
|---|---|---|---|
| `/art/spiral/wide.svg` | Generated at build time from `src/construction/living-spiral.ts`, coloured from the tokens | The site's own code; no third-party material | "A spiral of fine spectral and silver lines rising out of a dense bed of material, gathering to a waist, passing through graduated rings and opening at the top, with the site’s destinations marked as ringed points." |
| `/art/spiral/portrait.svg` | The same, in the phone composition (a `<picture>` source under 40rem) | The same | The same, on the same image element. |

The owner's references are not in the repository and are not reproduced.

## Verification

See the PR description for the exact runs. In short, against this build:

- `npm run build` (type checks and the public artifact audit);
- `npm run check:deploy`;
- the focused files and the full Chromium suite.

WebKit and Firefox run in CI. Review shots at 1440 and 375 were taken locally and are not committed.

## Rollback

The specimen is additive. Reverting its commit removes the page, its images and its tests; the field studies, PR #54 and the homepage are unaffected.
