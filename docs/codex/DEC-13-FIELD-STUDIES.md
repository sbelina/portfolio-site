# DEC-13 · Field studies: successors to the living field (C0 record)

*13 December 2026. Successor candidate on branch `claude/field-studies-1797177000`, stacked on the unmerged living-field candidate ([DEC-13](DEC-13-LIVING-FIELD.md), PR #54, head 76b8a03). Not merged, not deployed. Nothing here approves copy, a claim or a placement: the owner decides by merging, and may merge PR #54 without this. Every line of new copy on the specimens page is a proposal for owner review.*

> **Superseded gates, 13 December.** The master directive PC-WD-04 (private) arrived after this record was written. Its gates C0–C10 and criteria A01–A15 replace the provisional checkpoints and criteria below. Those results carry over as evidence. The ledger is in [DEC-13-LIVING-SPIRAL.md](DEC-13-LIVING-SPIRAL.md#gate-ledger-pc-wd-04-13).

> **Update, 13 December (later the same day).** The owner decided that F1, F2 and F3 are complementary contributions to one living environment, not alternatives:
>
> - F1 supplies the construction primitives, F2 the navigational primitives and F3 the organization;
> - the three domain names are approved for public use;
> - the palette keeps its spectral range;
> - phones get their own composition.
>
> The synthesis, the living spiral, is recorded in [DEC-13 · The living spiral](DEC-13-LIVING-SPIRAL.md). There, open decisions 1, 2, 4 and 6 below are settled, and decision 3 becomes a lens.
>
> The owner says a master directive, PC-WD-04, exists, but its file has still not arrived. The provisional checkpoints below stay in force until it does.

## C0 · What governs this cycle

The owner asked (13 December) to adopt "the attached PC-WD-04 master directive" for the next cycle: start from the head of PR #54 and keep its implementation; develop a successor candidate without waiting for PR #54 to merge; follow the directive's checkpoints, guided start, construction studies and acceptance criteria; reconcile earlier requirements explicitly; keep established evidence, functionality and development knowledge; use the owner's visual references as sources of transferable construction principles; build working interactive specimens and bring meaningful alternatives supported by observation; record what was discovered, what must persist, what changes and what remains uncertain; and never merge or deploy without approval. The owner asked to begin at C0.

**No document named PC-WD-04 was attached.** None exists in this repository or its branches, the session's uploads, or the owner's Drive (searched for "WD-04", "PC-WD-04" and "master directive", and the recent files). Asked, the owner did not recognise the name; it most likely came from whatever drafted the message. With the message came two reference images. This cycle is therefore governed by **the owner's message and those two references**, and by everything below that still binds. The checkpoints and acceptance criteria that follow are **mine and provisional**. If the owner supplies a directive, it replaces them and this record is reconciled against it.

### Checkpoints (provisional)

| | Checkpoint | Done when |
|---|---|---|
| C0 | Reconcile and record | This record: what governs, what persists, what the references teach. |
| C1 | Construction studies | Pure recipes for each principle, on the Phase II system language, rendering stills deterministically. |
| C2 | Interactive specimens | Each study live on one noindex page, with the living field's lifecycle and fallbacks, beside the baseline. |
| C3 | Validation | Focused tests, the full suite, throttled measurement and screenshots at 1440 and 375. |
| C4 | Review | A stacked review PR presenting the alternatives and the owner's decisions. The owner decides; nothing merges. |

### Acceptance criteria (provisional)

| | Criterion | How it is checked |
|---|---|---|
| A1 | PR #54's implementation and the homepage are unchanged. | The diff touches no homepage file; the full suite, including `living-field.spec.ts`, passes. |
| A2 | Each study is a working specimen on the system language, and its subject says what it states and what is art. | `tests/field-studies.spec.ts` (subjects, frames). |
| A3 | Nothing invented: destinations and membership from the route registry, paths and their order from `workPaths`, case names from `caseNames`, the three domain names in the owner's words. | Subject tests; the page lists its sources in each figure's facets. |
| A4 | The living field's safeguards hold: motion only when allowed and on screen, pause, the frame budget, the still and links without JavaScript, the still on any failure. | Browser tests; throttled runs. |
| A5 | Links are real and at least 44 px; controls are buttons with `aria-pressed`; each figure has a text version; no horizontal scroll at 375. | Browser tests at 1440 and 375. |
| A6 | The reference images stay private: their principles are recorded here, not the pictures. | Nothing from them is committed. |
| A7 | The page is noindex and on no menu; no new third-party request, analytics, font or price. | Tests; public artifact audit. |
| A8 | The pinned checks pass. | Verification, below. |

## Reconciliation with earlier requirements

| Requirement (source) | How this cycle treats it |
|---|---|
| AGENTS.md: plain CSS in the declared layers and tokens; motion only under `prefers-reduced-motion: no-preference`, never fading text; the homepage figure's rules (DEC-13). | The studies use `@layer pc-components`, the tokens and the living field's lifecycle and frame budget; nothing fades; reduced motion draws one frame and every control redraws it. |
| Owner decisions, 8 December (identity, H1, principles, featured cases, intro). | Untouched. The guiding principle stays on About; F3 only proposes that its figure could sit beside it. |
| Website directive v2.1 (PC-WD-02): section order and shares, gates, V-criteria. | The homepage is not changed, so its measured shares (DEC-13) stand. Any study that moves onto the homepage is re-measured then. |
| DEC-13, the living field (in review). | The baseline. Kept whole, including its subject, renderer, budget, still and tests. The studies reuse its projector, label placement, palette and budget, and change none of them. |
| Deck foundation: one accent word per headline, `FIG · TYPE · caveat`, the case grammar. | Each study has one `==turn==` headline and a `FIG · TYPE · caveat` label. Its facets follow the case grammar's spirit: where it comes from, what it keeps, what it changes, what it states, where it could go. |
| Evidence rules: separate fact from art and interpretation; invent nothing. | The subject marks every geometric signal *artistic*; only addresses, names, path membership and order are *schematic*, with sources. F2 says the paths cross in the picture and share no case. |
| Publication boundaries; privacy (no employers, vendors or private material). | No private material. The references are not committed. Case names are the approved public names. |
| Palette rules: tokens only; contrast 4.5:1 for text, 3:1 for marks. | Colours come from the ramps and `--signal-art` at mount and from `scripts/palette.ts` at build. The three domain tones are developed in OKLab from the spectral ramp at low chroma. The studies' lines are art, not text or UI marks. |
| Image register (DEC-09 G4; DEC-13). | Three new generated images, registered below; the register test is updated. |

## What the references teach

The two images are owner-supplied, private and not committed. What follows is what I observed in them and the principle I took from each, worded so it can be built without the pictures.

*Status, 14 December.* P1–P8 are the assistant's interpretations of the owner's references, written to build from. They are not established principles of the owner's practice. The owner, on P8: "P8 remains an interpretation, not an established principle of my practice." What the images show (the two paragraphs below) is kept apart from what was taken from them (the table).

**Reference 1: swept forms and trajectories.** Three overlapping forms, each one closed profile curve repeated as nested contours that twist and taper gradually, so that each reads as a ruled surface with moiré where the contours turn edge-on. Fine hairlines in a pale spectral gradient by contour (cyan to lavender to peach), with sparse stipple along some contours. Two thick ember trajectories cross the forms: a long S-curve, and a long diagonal from bottom left to top right. Registered points (a pale core in an ember ring) sit on the trajectories; grey, unringed points sit inside the forms. Ember is the only saturated, thick element, in a wide composition with generous negative space.

**Reference 2: three domains and one path.** Three overlapping circles on black, named *What exists* (cool slate), *How we understand it* (warm khaki) and *What else is possible* (sage), each holding faint branching fibres in its own hue. A small ember ring and dot mark the triple overlap. One continuous ember path threads all three domains, loops back once at the right, and descends.

| | Principle | Used in |
|---|---|---|
| P1 | **Sweep, don't scatter.** One curve repeated with gradual twist, taper and drift makes depth without shading. | F1, F2 |
| P2 | **Moiré is depth.** Where nested contours turn edge-on, density rises; let that carry the form instead of light. | F1, F2 |
| P3 | **One thick, saturated line.** Fine hairlines for everything that is art; one ember stroke for what the figure is about. | F2, F3 |
| P4 | **Ring what is registered; leave context grey.** A ringed point is a destination with a link; a grey point is a place of interest with none. | F1, F2 |
| P5 | **A path is an order.** A trajectory can carry a stated sequence (points in order, an arrow at the end) while its course stays art. | F2 |
| P6 | **Domains are bounded textures.** Each domain is a boundary and its own faint texture; overlap is where they meet. | F3 |
| P7 | **Mark the overlap once.** A single small ring where all domains meet; nothing else competes. | F3 |
| P8 | **Revisiting is a loop.** An inquiry path that turns back once says *returned to this* without words. | F3 |

## What was built

| Layer | Where | What it does |
|---|---|---|
| Recipe | `src/construction/field-studies.ts` | Three subjects on the system language (`familiesSubject`, `pathsSubject`, `domainsSubject`, and `studySubject` for a page's inputs). `studyModel` reads a subject once. `renderStudy` and `renderStudyPoints` walk one frame from an ephemeral `StudyView` (time, camera, option, focus) into a `StudySink` (lines, dots, rings, discs). It also holds `studyPalette` (the living field's nine hues plus the studies' roles) and `studyStillSvg`. Pure TypeScript, no DOM; it reuses the living field's projector, label placement and palette. |
| Renderer | `src/design/field-studies-canvas.ts` | Canvas 2D, loaded on demand, one mount per study. It follows the living field's rules and uses its frame budget (`FIELD_BUDGET`, `overBudget`): it steps down to fewer pixels, then light detail, then a pause, recorded in `data-cause`. Drag and the arrow keys turn F1 and F2; F3 is flat and does not turn. |
| Page | `src/design/FieldStudies.tsx`, `field-studies.css`; `/system/field-studies/` | The baseline, the three studies, a comparison table and what remains open. Each figure is complete without JavaScript (its still and a plain list); live, the same list items become its labels. On phones, F2's case names stay listed under its figure. |
| Copy | `src/content/field-studies.ts` | Every word on the page, flagged for owner review, and the three domain names in the owner's words. `studyPaths` builds F2's paths from the published cases. |
| Route | `src/content/site-map.ts` (`studies`, noindex), `src/public-routes.ts` | A foundation page that no menu lists. |
| Stills | `scripts/prerender.tsx` → `/art/studies/{families,paths,domains}.svg` | Each study's rest frame, from the same subject and recipe, coloured from the tokens. Each carries its subject's revision. |
| Tests | `tests/field-studies.spec.ts` (13), `g4-extension.spec.ts` (register), `interactions.spec.ts` (dead-CSS list) | Subjects, frames and palette; the page without JavaScript, live at 1440 and 375, choices, keyboard, pause, reduced motion, the budget and failure. |

The page loads none of this until it is readable: the recipe and renderer are one lazy chunk (16.5 kB, 7.2 kB compressed). Other foundation pages carry only the page's words and component.

## The alternatives

The baseline is the living field in PR #54: three systems of moving filaments, eight destinations, five lenses, the weather. Each study keeps its safeguards.

**F1 · Swept families (P1, P2, P4).** The same eight destinations and the one stated relationship, built as three swept surfaces instead of filament clouds. Destinations are ringed points on the surfaces; grey points are context with no link. *Observed while building:* the forms read as depth at rest, without motion, which the filament clouds do not; the moiré needs a strong twist (3.2–3.9 radians across a family) to appear; at phone width the surfaces become small beside eight labels. *Could go:* the homepage hero, with no change to its content.

**F2 · Paths through the field (P3, P4, P5).** The owner's two curated paths become two ember trajectories across the swept surfaces: *Research & design strategy* as the S-curve, *Business process & transformation* as the diagonal. Each case is a numbered, ringed point on its path, in the path's order, linking to the case. *Observed:* this is the only study that puts the work, not the site's sections, in the figure. The two paths cross in the picture but share no case, so the figure says so. Nine case names do not fit on a phone's figure, so there they stay listed under it. *Could go:* introducing the paths in Selected work, or the hero.

**F3 · Three domains (P3, P6, P7, P8).** The second reference as a working diagram: three bounded domains with their own fibres, one inquiry path that passes through all three and loops once, and a ringed point at the overlap. A choice brings one domain forward. *Observed:* it explains the practice rather than mapping anything; it is flat and calm, so it costs least to draw; its three names echo the guiding principle on About. *Could go:* About, beside the guiding principle, or the opening of Practice.

*Ruled 14 December* ([DEC-14](DEC-14-EDITORIAL-DECISIONS.md#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)): "F3 is a conceptual construction study of relationships among the three domains of inquiry. Its overlap expresses coexistence and the possibility of traversing domains. The spiral develops this model spatially and developmentally." "The path can communicate traversability without prescribing a universal investigative sequence. Do not establish a philosophical meaning for every turn, loop or intersection without supporting owner direction." "Evaluate each element according to its communicative function. Diagrammatic representation and artistic expression may coexist within one figure." The observation above that F3 "explains the practice" is superseded by this ruling; P8 stays an interpretation. Carried out the same day ([list](DEC-13-EXPRESSIVE-INTEGRITY.md#c3-rulings-implemented)):

- F3 gains an *Its elements* facet, and the ring is named as the mark of the overlap, not a destination.
- In the model, the path's crossings into the domains are schematic and spatial, and its course stays artistic.
- F1 names the stated relationship by its visible label, Experiments.
- The page moves its decided items into a decision history.

**Not built: a synthesis.** F1 in the hero, F2 in Selected work and F3 on About would give each section one figure that states one thing. That is a page-structure decision for the owner, not a study.

## Measurements

Headless Chromium in this container, CPU throttled through the DevTools protocol, 12 seconds per study with that study on screen. These are simulations, not measurements on real devices. For comparison, the living field paused at 4× and 8× at 1440, and at 375 (pixel ratio 3) it stepped to light detail and kept moving at 4× and 6× (DEC-13).

| Viewport | CPU | F1 · Swept families | F2 · Paths | F3 · Domains |
|---|---|---|---|---|
| 1440, ratio 1 | 1× | moving | moving | moving |
| 1440, ratio 1 | 4× | light detail, moving | paused | moving |
| 1440, ratio 1 | 8× | paused | paused | light detail, moving |
| 375, ratio 3 | 4× | moving | moving | moving |
| 375, ratio 3 | 6× | fewer pixels, moving | fewer pixels, moving | moving |

Stills: families 97 KB, paths 102 KB, domains 126 KB (the living field's is 224 KB).

## What must persist

Everything in PR #54 and DEC-13; every rule in AGENTS.md and the owner decisions; the homepage as it is; the evidence discipline. In every study, the subject says what is stated and what is art, the still and the links come first, motion is optional and pausable, and slow devices step down.

## What changes (in this candidate)

One noindex page and three generated images are added. Nothing is removed and no public page changes. The image register grows by three.

## What remains uncertain: owner decisions

1. **What the homepage figure is about:** the site (baseline or F1), the work (F2) or the practice (F3), or one figure per section.
2. **The three domain names.** They are the owner's words, from a private reference. May they be public, and where: About, Practice or the hero?
3. **F2's placement:** the hero or Selected work; and whether a case's point may lead to its page from there.
4. **Hue.** F1 and F2 keep the living field's nine developed hues; F3's domains are muted slate, khaki and sage. Is the pastel walk across a family (reference 1) wanted on the site, or should the hairlines stay closer to silver?
5. **PC-WD-04.** If a directive by that name exists, it replaces the provisional checkpoints and criteria above.
6. **Phones.** F1's surfaces are small at 375 beside eight labels; a phone composition (stacked families, fewer labels on the figure) is a possible next study.

## Subtraction ledger

Removed: nothing. Changed: the image-register test (four images), the dead-CSS list, and `FoundationPage` (one more page kind and its data). Added: the recipe, renderer, component, stylesheet, copy, route, three stills and their tests. The homepage gains nothing.

## Image register

| Image | Source | Rights | Alt text |
|---|---|---|---|
| `/art/studies/families.svg` | Generated at build time from `src/construction/field-studies.ts`, coloured from the tokens | The site's own code; no third-party material | "Three twisting surfaces of fine nested curves in pale cyan, green, amber and violet on a dark ground, with the site’s destinations marked as ringed points." |
| `/art/studies/paths.svg` | The same | The same | "Two thick orange trajectories crossing fine twisting surfaces on a dark ground: a long S-curve and a long diagonal, each with the cases marked as ringed points in order and an arrow at its end." |
| `/art/studies/domains.svg` | The same | The same | "Three overlapping circles on a dark ground, in muted slate, khaki and sage, each holding faint fibers. One orange path passes through all three, loops once, and leaves; a small orange ring marks where all three overlap." |

The references that informed them are not in the repository and are not reproduced: the studies are constructions from the principles above, not copies of the pictures.

## Verification

See the review PR for the exact runs. In short: `npm run build` (type checks; public artifact audit), `npm run check:deploy`, the focused files and the full Chromium suite, against this build. WebKit and Firefox run in CI. Screenshots at 1440 and 375 were taken locally for review and are not committed.

## Rollback

The page is additive. Reverting this branch's commit removes the page, its images and its tests; the homepage and PR #54 are unaffected. PR #54 can merge with or without this candidate. If it merges first, this branch is rebased onto main and its PR re-targeted.
