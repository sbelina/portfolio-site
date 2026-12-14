# Construction architecture

*Implemented 9 December 2026 from the private handoff PC-BA-01 (gates G0–G2) and merged with PR #42. Revised the same day for the [Unified Website Directive v2.1](../codex/PC-WD-02-WEBSITE-DIRECTIVE.md) (PC-WD-02, which supersedes PC-BA-01): the homepage Threshold now runs the point-targeted entrance and the choreography layer was added ([record](../codex/DEC-09-WEBSITE-DIRECTIVE-V21.md)). The directive's private references supply rules, not imagery, and none of them is in this repository. Revised 13 December 2026 for the living field (PC-EX-01, a review candidate until the owner merges it): the homepage figure is now the living field, built on the Phase II system language, and the Threshold entrance is retired ([record](../codex/DEC-13-LIVING-FIELD.md)).*

Figures on this site are built, not drawn one by one. Each one is a chain of separate values, and changing one link never silently changes another:

```
subject → frame → analysis → encoding → material → renderer → editorial composition → reader interaction
```

| Layer | What it holds | Where | Rule it enforces |
|---|---|---|---|
| Subject | Persistent entities with stable ids and a revision (`revisionOf`, FNV-1a over sorted-key JSON); for the living field, a system-language snapshot whose signals carry an evidence kind and sources and whose links carry a space, evidence and a rationale | `src/construction/model.ts`, `identity.ts`, `system.ts`, `helix.ts`, `threshold.ts`, `living-field.ts`; released case data for schematics; `src/content/site-map.ts` for destinations | Changing a model parameter makes a new revision; it is never a silent edit (A01, A02). A snapshot is checked and frozen; an observed signal needs sources and enters only as a child revision; a semantic link is never artistic or hypothetical |
| Frame | Question, proposition, operation, invariants, what changed, what is omitted, text equivalent, caveat | `Frame` and `checkFrames` in `model.ts`; `src/content/case-lenses.ts` | One idea per frame (CD-04, CD-09); a sequence fails closed on mixed revisions, unknown invariants, duplicate ids and unlabelled interventions |
| Analysis | Exact mathematics: helix points, orthographic and perspective projection, conic and interference fields, marching-squares contours | `helix.ts`, `fields.ts` | Pure functions; numerical endpoints are tested (A03) |
| Encoding | How a value becomes a mark: a scalar binding with a fixed domain, units, and policies for missing and out-of-range values | `ScalarBinding`, `mapScalar` in `materials.ts` | Missing values are masked, never coloured as data; out-of-range values are reported (A04) |
| Material | Ramps and surfaces: silver, cyanotype and mineral (sequential), thermal-inspired and spectral (artistic), and the cobalt surface | `src/design/tokens.css` (material block), `materials.ts` | Development reads samples and never writes them (A04); only sequential ramps may carry magnitude (A05, CH-07) |
| Renderer | SVG for the stills and for schematics; one small Canvas 2D adapter for the homepage figure | `scripts/prerender.tsx` (stills), `src/design/living-field-canvas.ts` | The still and the canvas walk the same frame through one sink interface; the canvas loads after the page is readable; per-frame state never goes through React |
| Editorial | Captions in `FIG · TYPE · caveat` form, text versions, source marks to How I know | components in `src/design/` and `src/reading/` | Every figure says what it is and what it is not (CD-03, A07) |
| Choreography | One normalized progression `p ∈ [0, 1]` per surface, sampled into a camera pose and into beats that reveal existing text blocks | `src/construction/choreography.ts` (no surface uses it since the homepage entrance was retired, 13 December) | Pure, deterministic and cumulative; a beat names existing ids and never adds copy; non-finite progress samples the rest state (directive v2.1 §9.3) |
| Interaction | Reader-chosen lens steps, previous and next; the homepage field's lenses, view controls and destinations | `LivingField.tsx`, `CaseLenses.tsx` | Native scroll; analysis never advances on its own; the field's destinations are links in reading order with or without JavaScript; it moves only under `prefers-reduced-motion: no-preference`, can be paused, and fails closed to the still (CD-10) |

## Modules

| File | Exports | Depends on |
|---|---|---|
| `src/construction/identity.ts` | `revisionOf`, `seeded` (mulberry32) | nothing |
| `src/construction/model.ts` | `EvidenceKind`, `Operation`, `SubjectRef`, `Frame`, `frameSchema`, `checkFrames` | zod |
| `src/construction/frames.ts` | `checkSequence`: the structural rules (one subject revision, known invariants, unique ids, labelled interventions) | nothing |
| `src/construction/helix.ts` | `specimen5`, `helixPoint`, `helixSubject`, `orthographic`, `orbitCamera`, `basis`, `toCamera`, `projectCamera`, `projectPolyline`, `toScreen`, `simplify` | identity |
| `src/construction/fields.ts` | `makeField` (conic sum, conic difference, interference), `sampleField`, `contour` | identity |
| `src/construction/materials.ts` | `ramps`, `rampCss`, `readRamp`, `parseColour`, `toOklab`, `fromOklab`, `rampLut`, `mapScalar`, `developField` | nothing |
| `src/construction/deco.ts` | `setbackPath`, `setbackSteps`, `fanRays`, `flutePositions` | nothing |
| `src/construction/threshold.ts` | The former homepage scene recipe (`thresholdFamily`, `samiPoint`, `thresholdSubject`, `entranceCamera`, `frameThreshold`, `stillSvg` and the rest), kept for the profile-cover study (`scripts/render-cover-candidate.ts`) and its tests; no page draws it since 13 December | helix, materials, identity |
| `src/construction/choreography.ts` | `Reveal`, `Beat`, `Choreography`, `ChoreographyState`, `ease`, `checkChoreography`, `sampleBeats` | nothing |
| `src/construction/system.ts` | The Phase II system language: `Signal`, `Entity`, `Link`, `Snapshot`, `checkSnapshot`, `snapshot` (checks, then deep-freezes), `signal`, `signalOf`, `observe` (a child revision carrying observed, sourced signals), `statedLinks` | identity, model (types) |
| `src/content/site-map.ts` | The route registry: `menuDestinations` (stable ids), `observatoryMembers`, `foundationPages`, `workCollectionDescription`, `atlasDescription` | nothing |
| `src/content/landing-field.ts` | The field's destinations (`fieldDestinations`), its one stated relationship (`statedMemberships`), lenses and every line of its copy (`fieldCopy`) | site-map |
| `src/construction/living-field.ts` | The homepage recipe: `livingFieldSubject`, `fieldModel`, `FieldView`, `renderField`, `renderPoints`, `destinationPositions`, `placeLabels`, `conditionsFrom`, `fieldPalette`, `fieldStillSvg` | system, identity, materials |
| `src/design/living-field-canvas.ts` | `mountLivingField` (Canvas 2D; density capped at 1.5; the frame budget `FIELD_BUDGET`, `overBudget`, `nextStep`) | living-field, materials |
| `src/design/living-field-weather.ts` | `conditionsUrl` (coordinates rounded to two decimals), `parseConditions`, `requestConditions` (same origin, no credentials), `describeObservation` | nothing |
| `src/design/LivingField.tsx` | The hero figure: still, destinations, console and inspector; `livingFieldStillPath` | landing-field, living-field, living-field-weather; lazy-imports the canvas |
| `worker/conditions.ts` | `/api/conditions`: the bounded, cached NWS observation for Madison or a shared, rounded location | nothing |
| `src/construction/ConstructionSpecimens.tsx` | Specimens S01–S05 on `/system/#construction` | all of the above |
| `src/content/case-lenses.ts`, `src/reading/CaseLenses.tsx` | The Claims three-lens figure | frames, identity |
| `src/content/case-roles.ts`, `src/reading/RoleMap.tsx` | Who did what, and who decided | nothing |
| `src/reading/useCurrentSection.ts` | `aria-current="location"` for the case contents rail | React |

Run-time code imports `identity.ts` and `frames.ts`, never `model.ts` (`system.ts` takes only its types), so zod stays out of page bundles: the homepage loads the field's recipe and content with the page (about 5.0 KB gzipped) and the canvas adapter after it is readable (about 2.6 KB), and the Claims page checks its lenses with the dependency-free `checkSequence`. The full schema (`checkFrames`) runs in the tests.

## The homepage figure: the living field

*Integrated 13 December 2026 from the owner's PC-EX-01 candidate (`experiments/pc-ex-01/living-field/`, unchanged); a review candidate until the owner merges it. Reconciliation and open decisions: [DEC-13](../codex/DEC-13-LIVING-FIELD.md).*

- **Subject.** `livingFieldSubject` builds one system-language snapshot: three systems, each with 68 filaments and seeded dust, ambient particles, bridges, and the site's destinations. Every geometric signal is *artistic*; each destination's address is *schematic*, sourced to the route registry. The destinations are the menu plus the Atlas of Inquiry, with their stable ids and their pages' approved descriptions (`fieldDestinations`). The only link between destinations is navigation membership (Experiments → Atlas of Inquiry, *contains*), a semantic link with a rationale, read from `observatoryMembers`. Art, not data: the caption says “an expressive model, not data”.
- **Model and view.** `fieldModel` reads the snapshot once into typed arrays. `FieldView` (time, camera, lens, detail, weather conditions) is ephemeral: it lives in the renderer's variables, never in the snapshot and never in React state. Weather enters the view, not the subject; an observation would enter a subject only through `observe`, as a child revision with its source.
- **Frames.** `renderField` and `renderPoints` walk one frame into a `FieldSink` (lines, dots, glows, haze). The Relationships lens draws the stated link as a straight line with an arrowhead at the member; the curved bridges are art. `placeLabels` puts each label at the nearest place that overlaps no other label (tested at 1440 and 375 px over time and rotation), and keeps a held label where it is.
- **Still.** `scripts/prerender.tsx` writes `/art/living-field-rest.svg`, the rest frame at the still's detail, coloured from the tokens. It is the first paint, the art every reader gets without JavaScript, and what returns when the renderer fails or its context is lost.
- **Layout.** Above 961 px the figure is the hero band's background, edge to edge, behind a scrim under the words; the console (lenses, tools, weather) sits under the words and the inspector beside it, so the band keeps one height before and after the field goes live. At 961 px and below the words come first, then the field (5:6 on phones, 16:10 from 40rem), then the console. Without JavaScript the destinations are a plain list of links.
- **Lifecycle.** The canvas adapter is imported after the page is readable. It draws continuously only while motion is allowed, the tab is visible and the figure is on screen; under reduced motion it never loops, and each control draws one frame. Pause stops the loop; the last frame stays and every control still works. A lost context or a failed import returns the still.
- **Frame budget.** A frame's cost is the longer of its drawing and the wait since the previous frame, both from `performance.now`. After a three-frame warm-up, when the median of 24 frames exceeds 34 ms, the field steps down once and starts a new window: first density 1, then light detail, then a pause with a note and Play. Frames are judged sooner, by the median of those measured, once at least three together take as long as a full window would at budget (816 ms), so a device drawing a frame or two a second steps down in seconds; one long frame among quick ones is not enough. One drawing over 250 ms steps down at once. The figure records the step in `data-cause`. In this container, headless Chromium holds about 60 frames a second at 1440 and 375 px; at 4× and 8× CPU slowdown it steps to light detail and pauses at 1440; at 375 px (pixel ratio 3) it drops density and detail and keeps moving at 4× and 6×. CI's headless WebKit paints it in software at one or two frames a second, which is why frames are judged early.
- **Weather.** `/api/conditions` on the site's own Worker: Madison (station KMSN) by default, or a location the visitor shares, rounded to two decimals in the browser and checked again on the Worker. Bounded upstream requests to api.weather.gov only, cached at the edge; failures and places outside NWS coverage leave the field on its own conditions and say so. Weather changes motion and colour, never the destinations.

**Field studies** (13 December, a successor candidate; [record](../codex/DEC-13-FIELD-STUDIES.md)). `src/construction/field-studies.ts` builds three alternatives on the same language and reuses the living field's projector, label placement, palette and frame budget: swept families (one closed curve repeated with gradual twist and taper), curated paths as ember trajectories with their cases in order, and three bounded domains with one inquiry path. They are specimens on `/system/field-studies/` (noindex); none is on the homepage.

**The living spiral** (13 December, a construction specimen; [record](../codex/DEC-13-LIVING-SPIRAL.md)). The owner decided that the three studies are complementary parts of one environment. `src/construction/living-spiral.ts` builds them as one body:

- One swept curve, turning as it rises, is the whole form: it gathers a dense bed of material to a waist, runs through graduated structures and opens into a crown. A cone and a vortex profile can morph into each other.
- The destinations are registered points with fixed places, and they keep their identity in every view. The curated paths rise as a double helix in a Paths lens.
- The owner's three zones are heights of the one body, and each zone's name is a control that moves the camera.

The subject marks which zone a destination sits in as a proposal (hypothetical), not a statement. The canvas adapter is `src/design/living-spiral-canvas.ts`. It reuses the living field's label placement, conditions and frame budget, docks labels whose points leave the view, and on phones labels a zone's destinations only once that zone is chosen. The specimen is on `/system/living-spiral/` (noindex).

The Threshold (42 helical trajectories and the registered point `sami-point`, with its point-targeted entrance) was the homepage figure from 9 to 13 December; its recipe stays for the profile-cover study, and its component, canvas adapter and entrance are in the history (DEC-13 subtraction ledger).

## The Claims case: three lenses

The subject is the released service blueprint's *before* view. Stage labels are the stable ids (`stageId`), so a lens can point only at stages the released case already shows; if the lenses and the released stages disagree, the component shows only the text version (fails closed). The lenses are **Delivery** (every packet reads “Delivered”), **Verification** (a second state: not yet verified at payment; the salvage partner decides sufficiency) and **Handoff** (the check comes after payment; rework after the claim closed). Shape, not colour, separates verified from not yet verified. There is one symbolic packet mark and no counts, rates or durations: the tests reject any digit in lens copy. The intervention (verify before paying) is **not** a lens: it stays in the separately labelled *Move the checkpoint* explorable that follows the lenses.

Without JavaScript the three lenses are shown in order (small multiples). With it, one figure steps through them, with step buttons (`aria-pressed`), previous and next, a polite live caption, and *Changed / Left out* for the current lens. A text version is always in the page.

## Adding a figure

1. Name the subject and its evidence kind (`artistic`, `mathematical`, `schematic`, `observed`, `hypothetical`). Use released content only; a new claim goes through the evidence rules first.
2. Choose the form by relation (CD-02): a sequence gets a process diagram, a dependency gets directed links, a measured difference gets aligned position. Do not reuse the helix or the Claims geometry where it would misrepresent the method.
3. Write the frames as data, and run `checkFrames` against the subject's entity ids.
4. Encode with a `ScalarBinding` if values are shown. Use a sequential ramp for magnitude; spectral and thermal are for art only.
5. Render the still first and make it complete. Add a renderer only if a bounded scene needs one, behind the same gate.
6. Caption it `FIG · TYPE · caveat`, give it a text version and a source mark to How I know, and add tests (see `tests/construction.spec.ts`).

## Tests

`tests/construction.spec.ts` covers acceptance checks A01–A05 from the handoff (identity, exact projections, field invariants, material independence, ramp order, frame validation), the Threshold recipe's path (the point in view and in front of the near plane, a monotonic approach, arrival at the point), A11 (axe at 1440 px and 320 px, with the field live), the lenses, the role map and the rail. `tests/choreography.spec.ts` covers the choreography layer on fixtures (validation that fails closed, deterministic and cumulative sampling) and that the retired entrance left nothing behind. `tests/living-field.spec.ts` covers the field: destinations and ids from the registry, the one stated relationship, snapshot checks and immutability, the ephemeral view, deterministic frames, label overlap at 1440 and 375 px, the frame budget, the weather route (bounds, units, failures, privacy) and, in the browser, the no-JavaScript list, hitboxes and overlap, keyboard and touch, pause and suspension, reduced motion, renderer failure, low data, geolocation rounding and Back restoration. `tests/palette.spec.ts` checks the cobalt roles' contrast. A06 (Deco and colour fidelity) and A13 (reader comprehension) need owner review and moderated sessions; automated checks do not establish them.
