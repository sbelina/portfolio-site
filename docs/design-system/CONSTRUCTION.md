# Construction architecture

*Implemented 9 December 2026 on branch `claude/threshold-architecture-1796847853`, from the private handoff PC-BA-01 (gates G0–G2). This is a draft for owner review: nothing here is merged or deployed. The handoff package stays private. Its reference photographs supply rules, not imagery, and none of them is in this repository.*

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
| Interaction | Reader-chosen views, previous and next, scroll-following only where the motion gate allows | `Threshold.tsx`, `CaseLenses.tsx` | Native scroll; nothing advances on its own; the gate fails closed (CD-10, A09) |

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
| `src/construction/threshold.ts` | The homepage scene recipe: `thresholdFamily`, `thresholdSubject`, `views`, `cameraAt`, `develop`, `frameThreshold`, `stillSvg` | helix, materials, identity |
| `src/design/threshold-canvas.ts` | `mountThreshold` (Canvas 2D; DPR capped at 1.5; draws only when progress changes by more than 0.002) | threshold |
| `src/design/Threshold.tsx` | The hero figure, `thresholdStillPath`, `thresholdMotionQuery` | deco; lazy-imports the canvas |
| `src/construction/ConstructionSpecimens.tsx` | Specimens S01–S05 on `/system/#construction` | all of the above |
| `src/content/case-lenses.ts`, `src/reading/CaseLenses.tsx` | The Claims three-lens figure | frames, identity |
| `src/content/case-roles.ts`, `src/reading/RoleMap.tsx` | Who did what, and who decided | nothing |
| `src/reading/useCurrentSection.ts` | `aria-current="location"` for the case contents rail | React |

Run-time code imports `identity.ts` and `frames.ts`, never `model.ts`, so zod stays out of page bundles: the renderer's deferred chunks total about 5.4 KB gzipped (`threshold-canvas` 2.5, `materials` 2.6, `identity` 0.3), and the Claims page checks its lenses with the dependency-free `checkSequence`. The full schema (`checkFrames`) runs in the tests.

## The homepage figure: the Threshold

- **Subject.** A family of 42 helical trajectories (`thresholdFamily`) and 170 seeded particles, one world-space light inside the channel. Art, not data: the caption says “a geometric study, not data”.
- **Frames.** Two named orbit views: *opening* (60° to the axis, close; the T01 composition) and *withdrawn* (84°, further out, so the family's length and its sinusoidal profile come into view). `cameraAt(k)` interpolates between them with smoothstep and clamps; it never extrapolates.
- **Still.** `scripts/prerender.tsx` writes `/art/threshold-opening.svg` from the same recipe at build time. It is the image every reader gets first, and the whole of what a reader gets without JavaScript, on narrow screens, with reduced motion, or when the renderer fails.
- **Motion gate.** `(width > 961px) and (prefers-reduced-motion: no-preference)`. This includes fractional widths above 961 px and excludes 961 px itself. Only then does the figure follow scroll. Anywhere, a reader can choose *Opening* or *Withdrawn*; the chosen view is drawn once.
- **Lifecycle.** The renderer is imported only when it has something to draw. It draws on change only (no frame loop), stops measuring while the figure is off screen (IntersectionObserver), and gives the still back if the context is lost.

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

`tests/construction.spec.ts` covers acceptance checks A01–A05 from the handoff (identity, exact projections, field invariants, material independence, ramp order, frame validation), A09 (the gate, including a 961.5 px iframe), A10 (no frame loop while the reader is still), A11 (axe at 1440 px and 320 px), the still, no-JS and renderer-failure paths, the lenses, the role map and the rail. `tests/palette.spec.ts` checks the cobalt roles' contrast. A06 (Deco and colour fidelity) and A13 (reader comprehension) need owner review and moderated sessions; automated checks do not establish them.
