# Construction architecture

*Implemented 9 December 2026 from the private handoff PC-BA-01 (gates G0–G2) and merged with PR #42. Revised the same day for the [Unified Website Directive v2.1](../codex/PC-WD-02-WEBSITE-DIRECTIVE.md) (PC-WD-02, which supersedes PC-BA-01): the homepage Threshold now runs the point-targeted entrance and the choreography layer was added ([record](../codex/DEC-09-WEBSITE-DIRECTIVE-V21.md)). The directive's private references supply rules, not imagery, and none of them is in this repository.*

Figures on this site are built, not drawn one by one. Each one is a chain of separate values, and changing one link never silently changes another:

```
subject → frame → analysis → encoding → material → renderer → editorial composition → reader interaction
```

| Layer | What it holds | Where | Rule it enforces |
|---|---|---|---|
| Subject | Persistent entities with stable ids and a revision (`revisionOf`, FNV-1a over sorted-key JSON) | `src/construction/model.ts`, `identity.ts`, `helix.ts`, `threshold.ts`; released case data for schematics | Changing a model parameter makes a new revision; it is never a silent edit (A01, A02) |
| Frame | Question, proposition, operation, invariants, what changed, what is omitted, text equivalent, caveat | `Frame` and `checkFrames` in `model.ts`; `src/content/case-lenses.ts` | One idea per frame (CD-04, CD-09); a sequence fails closed on mixed revisions, unknown invariants, duplicate ids and unlabelled interventions |
| Analysis | Exact mathematics: helix points, orthographic and perspective projection, conic and interference fields, marching-squares contours | `helix.ts`, `fields.ts` | Pure functions; numerical endpoints are tested (A03) |
| Encoding | How a value becomes a mark: a scalar binding with a fixed domain, units, and policies for missing and out-of-range values | `ScalarBinding`, `mapScalar` in `materials.ts` | Missing values are masked, never coloured as data; out-of-range values are reported (A04) |
| Material | Ramps and surfaces: silver, cyanotype and mineral (sequential), thermal-inspired and spectral (artistic), and the cobalt surface | `src/design/tokens.css` (material block), `materials.ts` | Development reads samples and never writes them (A04); only sequential ramps may carry magnitude (A05, CH-07) |
| Renderer | SVG for the still and for schematics; one small Canvas 2D adapter for the homepage figure | `scripts/prerender.tsx` (still), `src/design/threshold-canvas.ts` | The still and the canvas use the same scene recipe; the canvas loads only when it has something to draw |
| Editorial | Captions in `FIG · TYPE · caveat` form, text versions, source marks to How I know | components in `src/design/` and `src/reading/` | Every figure says what it is and what it is not (CD-03, A07) |
| Choreography | One normalized progression `p ∈ [0, 1]` per surface, sampled into a camera pose and into beats that reveal existing text blocks | `src/construction/choreography.ts`; `src/design/threshold-entrance.ts` | Pure, deterministic and cumulative; a beat names existing ids and never adds copy; non-finite progress samples the rest state (directive v2.1 §9.3) |
| Interaction | Reader-chosen lens steps, previous and next; the one bounded homepage entrance, which any input settles | `Threshold.tsx`, `CaseLenses.tsx` | Native scroll; analysis never advances on its own; the entrance runs once, only where the motion gate allows, and fails closed (CD-10, A09, directive v2.1 §8.2) |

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
| `src/construction/threshold.ts` | The homepage scene recipe: `thresholdFamily`, `samiPoint`, `thresholdSubject`, `entrance`, `entranceCamera`, `develop`, `frameThreshold`, `pointMark`, `stillSvg`; the retired `withdrawal`/`withdrawalCamera` path, kept only as a historical comparison study | helix, materials, identity |
| `src/construction/choreography.ts` | `Reveal`, `Beat`, `Choreography`, `ChoreographyState`, `ease`, `checkChoreography`, `sampleBeats` | nothing |
| `src/design/threshold-entrance.ts` | `heroEntrance` (the homepage choreography), `ENTRANCE_MS`, `ENTRANCE_FAILSAFE_MS`, `entranceKey`, `thresholdMotionQuery`, `entranceBootScript` | choreography (types) |
| `src/design/threshold-canvas.ts` | `mountThreshold` (Canvas 2D; density capped at 1.5 and lowered to 1 when frames run slow; opacity carried in each colour, not `globalAlpha`; draws only when asked, once per entrance frame, never in a loop of its own) | threshold |
| `src/design/Threshold.tsx` | The hero figure and its entrance controller, `thresholdStillPath` | deco, choreography, threshold-entrance; lazy-imports the canvas |
| `src/construction/ConstructionSpecimens.tsx` | Specimens S01–S05 on `/system/#construction` | all of the above |
| `src/content/case-lenses.ts`, `src/reading/CaseLenses.tsx` | The Claims three-lens figure | frames, identity |
| `src/content/case-roles.ts`, `src/reading/RoleMap.tsx` | Who did what, and who decided | nothing |
| `src/reading/useCurrentSection.ts` | `aria-current="location"` for the case contents rail | React |

Run-time code imports `identity.ts` and `frames.ts`, never `model.ts`, so zod stays out of page bundles: the renderer's deferred chunks total about 6.0 KB gzipped (`threshold-canvas` 3.1, `materials` 2.5, `identity` 0.4), loaded only for an eligible entrance, and the Claims page checks its lenses with the dependency-free `checkSequence`. The full schema (`checkFrames`) runs in the tests.

## The homepage figure: the Threshold

- **Subject.** A family of 42 helical trajectories (`thresholdFamily`) and 170 seeded particles, one world-space light inside the channel, and one registered point, `sami-point`: a fixed position on trajectory `h8` at a fixed parameter (`samiPoint`), part of the subject's revision. It stands for Sami (“Sami is the dot”, directive v2.1 §6.1). Art, not data: the caption says “a geometric study, not data”.
- **Frames.** One path, `entranceCamera(p)`: a distant, near-axial view in which the family reads as an immense near-circle (p = 0) approaches the point while pitching about the camera's horizontal axis to 65°, so depth and the helical structure come into view (p = 1, the rest frame). With `e` = smoothstep(p), distance is geometric in `e`, pitch linear, focal length geometric, and the look target moves to the point; the point stays in front of the near plane and in the frame throughout (tested at 41 samples). Non-finite p gives the rest frame. Depth shading is relative to the camera–target distance, so both ends develop the same way. The earlier close-to-far withdrawal path is kept only as `withdrawalCamera`, a historical comparison study (§6.4).
- **Still.** `scripts/prerender.tsx` writes `/art/threshold-rest.svg`, the rest frame, from the same recipe at build time, with the point drawn in painter's order. The still and every live frame simplify their paths with the same `TOLERANCE` (0.4 viewBox units, under half a CSS pixel), so the entrance's last frame and the still are the same marks. It is the art every reader gets without JavaScript, at 961 px and below, with reduced motion, when the renderer fails, and after the entrance.
- **Layout.** Above 961 px the figure is the hero band's background, edge to edge; a solid scrim of the paper colour runs under the whole copy column and clears before the art's point, so the words' contrast never depends on the art. At 961 px and below the words come first and the still follows (16:9 from 640 px, 4:3 on phones).
- **Entrance.** `heroEntrance` has five beats on one progression: *encounter* (identity and H1 present from the first frame), *purpose*, *evidence* (the proof line), *capability* (the lead) and *invitation* (an ember rule is drawn under the work action, which is visible and operable throughout). Masked blocks are uncovered top-down by `clip-path`, cumulatively and in reading order; nothing fades, reflows or changes focusability. 4.8 s, once per tab.
- **Eligibility and escape.** `entranceBootScript`, inline in the homepage head, marks the page `data-entrance="pending"` before first paint only when `(width > 961px) and (prefers-reduced-motion: no-preference)` matches, there is no fragment, the navigation is not Back/Forward and the tab has not seen it. Until the page script claims it, any press, key, wheel or touch (including on *Show all*) settles it, and a 2.5 s failsafe lifts the masks. Once claimed, wheel, touch, pointer, key, focus, scroll, a hidden tab, a changed preference, a lost context, a failed renderer import or *Show all* settle it at once. *Show all* is in the markup from the first eligible frame and shown only while the entrance is pending or running.
- **Lifecycle.** The renderer is imported only for an eligible visit, draws p = 0, then one frame per animation frame until p = 1, and is destroyed at rest; no frame is requested after rest. `frameThreshold` builds no path strings for the canvas (the still writes its own), about 1.6 to 3.6 ms a frame in Node here.
- **Frame budget.** Input waits at most one frame, so frames must stay short (`ENTRANCE_FRAME_BUDGET`). A frame's cost is the longer of its drawing and the wait since the previous frame, which includes the browser painting it; both are read from `performance.now`, never the frame clock. The first frame has no wait to measure, and the two after it are not judged (warm-up). Frames are judged once five have been measured, or as soon as three add up to 660 ms (a device drawing a few frames a second would otherwise finish the entrance before it was judged). When the median exceeds 66 ms (fewer than 15 frames a second), the renderer first drops to density 1, but only if the median is within 132 ms (fewer pixels paint at most 2.25 times faster, so slower frames cannot catch up); if frames are still slow, or slower than that, or any one drawing takes longer than 250 ms, the entrance gives way at once: the still returns, every block shows, and the figure records `data-entrance="failed"` with `data-cause="frame-budget"`. In this container, Chromium runs it unslowed, is at the edge at 2× CPU slowdown (it gave way in one run of three, with and without the time rule) and gives way from 3×; Firefox runs it; headless WebKit, which paints this canvas in software on its main thread, gives way, at density 2 after about 2 s (3.3 s before the time rule). The tests simulate devices on a clock of their own, so a loaded machine cannot change what they check; the inputs that settle the entrance are checked on a simulated device that keeps up, so the budget cannot give way in the middle of that check.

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

`tests/construction.spec.ts` covers acceptance checks A01–A05 from the handoff (identity, exact projections, field invariants, material independence, ramp order, frame validation), the entrance path (the point in view and in front of the near plane, a monotonic approach, arrival at the point), A09 (the gate, including a 961.5 px iframe), A10 (cumulative reveal in reading order and no frame after rest), every escape route (wheel, key, preference change, *Show all*, a fragment link, Back, reload, renderer failure, stalled scripts, no JavaScript), A11 (axe at 1440 px and 320 px, at rest), the lenses, the role map and the rail. `tests/choreography.spec.ts` covers the choreography layer: validation that fails closed, deterministic and cumulative sampling, and that the beats name the hero's existing blocks in reading order. `tests/palette.spec.ts` checks the cobalt roles' contrast. A06 (Deco and colour fidelity) and A13 (reader comprehension) need owner review and moderated sessions; automated checks do not establish them.
