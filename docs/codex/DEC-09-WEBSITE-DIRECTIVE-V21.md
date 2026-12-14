# Unified Website Directive v2.1: adoption, reconciliation and gate record (9 December 2026)

*Record of the owner's adoption of the [Unified Website Directive v2.1](PC-WD-02-WEBSITE-DIRECTIVE.md) (PC-WD-02) and of the first work under it, on branch `claude/website-directive-v21-1796853739`, based on `main` at `8b9d241` (PRs #41 and #42 merged). A draft for owner review: nothing is merged, published or deployed. The directive's private references and the original file stay outside this repository. The construction architecture is in [CONSTRUCTION.md](../design-system/CONSTRUCTION.md).*

## What the owner asked for

Adopt v2.1 as the single authoritative creative, design, content and technical restructuring directive; retire superseded directives from the active instruction hierarchy and archive them; preserve research, references, specimens, approved content, evidence records and governance; reconcile production, branches and completed work against the whole directive before changing anything; keep what satisfies it and consolidate, refine or replace what does not; treat the homepage section order and space shares as editorial priorities; implement the creative architecture as a whole (construction, chromatic development, editorial hierarchy, choreography); follow the gates and acceptance criteria; judge the experience in motion; keep one source of truth; document consequential decisions and open conflicts; implement rather than audit again; do not merge or deploy without approval.

## Adoption and retirement

| Item | Where | Status |
|---|---|---|
| v2.1, byte-exact original | `private/directives/PC-WEBSITE-DIRECTIVE-v2.1.md` (gitignored), SHA-256 `b206eb98…85de` | Active |
| v2.1, public copy | [PC-WD-02-WEBSITE-DIRECTIVE.md](PC-WD-02-WEBSITE-DIRECTIVE.md) | Active; differs only by the redactions listed in its adoption note |
| Creative directions v0.1–v1.0, geometry and brand addendum, live-to-goal bridge, content-design grammar, PC-BA-01, the handoff README and its task sequence | `private/directives/archive/PC-CODEX-BUILD-HANDOFF/`, every file prefixed with a superseded banner; index in `private/directives/archive/SUPERSEDED.md` | Archived, history only |
| Directive v2.0 and PC-EC-01 | Supplied in conversation; their requirements are consolidated in v2.1 (crosswalk: its Appendix D.2) | Retired |
| [DEC-09-THRESHOLD-RECONCILIATION.md](DEC-09-THRESHOLD-RECONCILIATION.md) | This repository | Superseded banner added; kept as provenance |
| `AGENTS.md`, [README](README.md), [DECISIONS-LOG.md](DECISIONS-LOG.md), [CONSTRUCTION.md](../design-system/CONSTRUCTION.md) | This repository | Updated to point to v2.1; owner decisions, evidence and release rules unchanged |

Nothing was deleted. No owner decision, evidence rule, release rule, private reference or runtime module outside the homepage hero was changed by the adoption itself.

## G0 · Reconciliation

Compared on 9 December: production (`main` at `8b9d241`, live through PRs #41 and #42), this checkout, the open branches, and the whole directive. Baseline captures, kept with the session's working files rather than in this public repository: homepage stills at 320, 375, 768, 961, 962 and 1440 px; motion recordings of the live hero at desktop and phone widths; full-page V19 measurements at seven widths. No other branch held uncommitted work for these routes.

### Route ledger

| Route | Preserve | Refine / extend | Consolidate / replace | Remove |
|---|---|---|---|---|
| Home | Section order, all approved copy, featured cases and work paths, identity, H1 and proof line | Hero layout (full-bleed figure behind the words above 961 px); capabilities show each area's approved line and all its deliverables; next steps show the pathway titles | The hero sequence: PC-BA-01's scroll-following withdrawal becomes v2.1's point-targeted entrance | *Follow scroll*, *Opening* and *Withdrawn* buttons; pathway descriptions on the homepage (still on Contact); the second Deco setback |
| Work, investigations, How I know | Everything, including the Claims lenses, role map and contents rail from PR #42 | — | — | — |
| About, Practice, Contact, Work with me | Everything | — | — | — |
| Observatory (`/lab/`) and its intro | The owner's intro contract (Start, three steps, Dive, Back a step, text version) | — | — | — |
| Field Notes, `/system/` | Everything, including specimens S01–S05 | — | — | — |

G3 (professional coherence) and G4 (extension) are not started; the [PC-BA-01 backlog](DEC-09-THRESHOLD-RECONCILIATION.md#backlog-g3g4-assessed-not-built) still describes them.

### Module map

| Module | Role | Change |
|---|---|---|
| `src/construction/threshold.ts` | Scene recipe: family, `samiPoint`, `entrance`, `entranceCamera`, framing, still | Extended: the fixed point on trajectory `h8` and the entrance path; the withdrawal kept as a study |
| `src/construction/choreography.ts` | Beats, validity check, deterministic sampling over one progression `p` | New (directive §2.2, §9.3) |
| `src/design/threshold-entrance.ts` | The hero's beats, motion query, duration, failsafe, boot script | New |
| `src/design/threshold-canvas.ts` | Canvas renderer, draws a requested progression only | Refined: entrance camera, point drawn in depth order |
| `src/design/Threshold.tsx` | Figure and entrance controller | Rewritten from the scroll-follow controller |
| `src/design/motion.css` (layer `pc-motion`) | Masks and registration, inside `@supports` and the motion gate | Extended |
| `src/design/threshold.css`, `foundation.css`, `field.css` | Figure, hero band, capabilities and pathways layout | Refined |
| `scripts/prerender.tsx` | Writes the rest still and inlines the boot script on the homepage | Refined |
| `tests/choreography.spec.ts`, `tests/construction.spec.ts`, `tests/dec09-homepage.spec.ts` | Contracts below | New and extended |

### Motion inventory

| Surface | Trigger | Purpose | Stops | Fallback |
|---|---|---|---|---|
| Homepage Threshold entrance | First eligible homepage visit in a tab session, above 961 px, motion allowed, no fragment, not Back/Forward | Find Sami's point in the field while the proposition assembles | After 4.8 s, or at once on *Show all*, a press, key, wheel, touch, focus, scroll, hidden tab, preference change or renderer failure; the boot script's 2.5 s failsafe if the app never starts | Complete hero and rest still |
| Claims lenses | Reader's buttons | One frame per step | Reader | Small multiples without JavaScript |
| Opt-in intro on `/lab/` | Reader's *Start the sequence* | Unchanged owner contract | Reader | Text version |
| Scroll reveal, accent underline, details, view transitions | Unchanged from earlier releases | — | — | — |

Removed: the homepage canvas following the reader's scroll on every visit.

### Choreography inventory (directive §2.2)

**Surface `home-threshold`.** Audience: a first-time visitor deciding whether to read on. Focal identity: `sami-point`, a fixed world position on trajectory `h8` (symbolic, not data). Entry composition: a distant, near-axial view through a long lens, the coils reading as one immense circle, the point near the top. Rest composition: close to the point, pitched 65°, the family's depth and coils visible, the point to the right of the words. One progression `p ∈ [0, 1]` over 4.8 s drives the camera and the beats; nothing else keeps time.

| Beat | Window of `p` | Foreground (existing block, unchanged copy) | Reveal | Background |
|---|---|---|---|---|
| Encounter | at 0 | Identity line and H1 | Present from first paint | Distant circular field, point visible |
| Purpose | .10–.26 | Line under the identity | Mask | Approach begins |
| Evidence | .30–.46 | “Shown in four investigations…” | Mask | Pitch starts to show depth |
| Capability | .50–.68 | Lead paragraph | Mask | Coils separate as the camera nears |
| Invitation | .78–.94 | Work action row: an ember rule registers under *See the case studies*; every link is visible and operable throughout | Registration | Camera settles |

Invariants: the subject's revision, the point's world position, the copy, the DOM order and the layout never change; masks clip from the bottom edge up and never fade; nothing is `aria-hidden`, `inert` or removed from the tab order. Handoff: native scroll into Selected work (no spatial transition yet, see conflicts). Static equivalent: the prerendered rest still and the complete hero. Evidence dependency: none (art). Reviewer: the owner. Verification: below.

### Conflicts and how they were resolved

1. **Motion rule vs the hero entrance.** `AGENTS.md` required motion to start from a complete resting state; v2.1 §2.1 explicitly revises that for the homepage entrance alone. Resolved for v2.1 (the owner adopted it): `AGENTS.md` now carries the bounded exception, and every other page still opens complete.
2. **Beat order vs reading order.** §6.2 proposes purpose → capability (lead) → evidence (proof line), but the approved layout puts the proof line directly under the H1 (8 December decision) and §2.2 asks that DOM reading order be preserved. The owner decision ranks above the directive, so the blocks are revealed in reading order: purpose → evidence → capability → invitation. The background beats keep their §6.2 order. Alternative for the owner: move the proof line below the lead, which changes an approved layout.
3. **Links inside a masked block.** The proof line contains the four investigation links. §6.2 keeps “controls, navigation and action links” visible from first paint; §8.2 allows masking “only noninteractive text blocks or settle before any focused target could be obscured”. The proof line is masked for 1.4–2.2 s at most, under the second clause: any focus, press or key settles the entrance before a link can be reached, before and after hydration, and the same four cases are linked in Selected work. Alternative for the owner: reveal the proof line with the H1 and keep three masked beats.
4. **Hero-to-work handoff (§6.5).** §6.3 defers any spatial handoff until after the entrance review, so attention moves to the work by native scroll only. Proposed for G4 after review.
5. **Spatial budget vs approved copy (§7.0).** See V19: next steps cannot reach 4% without truncating approved copy, and showing every deliverable makes capabilities exceed 21% on phones. Both are reported, not forced.
6. **Compact widths.** §8.2: 961 px and below get the static figure and the complete hero. The figure is stacked under the words there, which makes the hero 25% of the page at 961 px; it is reported as a responsive departure rather than cropped further.

### Subtraction ledger

| Removed | Why | Restored by |
|---|---|---|
| *Follow scroll*, *Opening* and *Withdrawn* buttons, and the canvas following the reader's scroll on every visit | v2.1 §6.3: no automatic return travel; scrub controls belong in a private specimen, not the public hero | Revert `src/design/Threshold.tsx`, `threshold-canvas.ts`, `threshold.css` |
| Still `/art/threshold-opening.svg` (opening view) | The still is now the entrance's rest frame, `/art/threshold-rest.svg` | Revert `scripts/prerender.tsx` |
| Second Deco setback and the `--start`/`--end` variants | One ornament is enough over a full-bleed figure | Revert `threshold.css` |
| The 64 rem two-column hero grid and its bleed rules | Replaced by the full-bleed band (§6.1: immense field, readable type above it) | Revert `foundation.css` |
| Pathway descriptions on the homepage | §7.0: next steps should be concise; each reason's prompt is on Contact | Revert `src/BuildIndex.tsx` |
| “Delivers” run-on of two deliverables | Replaced by the area's approved line and its full list of deliverables, already published on *Work with me* | Same |

No case, evidence statement, route or owner-approved copy was removed.

## Decision register (this branch)

| Decision | Chosen | Rejected | Reason | Status |
|---|---|---|---|---|
| Point | `sami-point` on trajectory `h8` at a fixed parameter, part of the subject's revision | A screen-space dot | §6.3 | Candidate; placement for owner review |
| Camera path | Smoothstep; geometric distance 620 → 64; linear pitch 0° → 65°; focal 8.4 → 1.55; framing shift toward the point | Directive's example values (34 → 8) | Recomputed for this scene's radius so the point stays in front of the near plane throughout (tested at 41 samples) | Candidate |
| Duration | 4.8 s, one progression | Separate CSS clocks | §6.3 one timeline | Candidate; owner review in motion |
| Reveal vocabulary | Bottom-edge masks for text blocks; one ember registration rule under the primary action | Opacity, typewriter, per-glyph | §6.2 | Candidate |
| Eligibility memory | `sessionStorage`, one key, no other storage | `localStorage`; no memory | Runs once per tab session and never on Back; nothing persists past the tab | For owner review |
| Pre-hydration safety | An inline boot script marks the page pending only when eligible, settles on any press, key, wheel or touch, and after 2.5 s if the app has not started | Masks set by the app after hydration | Masks must never wait on a slow script; *Show all* works from the first eligible frame | Built |
| Still while pending | Hidden until the live canvas draws its first frame | Show the rest still, then jump to the start | Avoids a visible jump from rest to start | Built |
| *Show all* | Always in the markup, shown only while the entrance runs, 44 px tall, in the figure caption | A control in the header | §8.2 skip from the first eligible frame | New copy for owner review |
| Caption and alt text | “FIG · Helical family, one point marked · a geometric study, not data”; alt describes the angled view and the orange point | The previous caption | The point is now part of the figure | New copy for owner review |
| Hero band | Full-bleed figure behind the words above 961 px, with a paper ground under the text column fading into the art | Two-column grid | §6.1 immense field; text keeps paper contrast | Candidate |
| Hero padding | `clamp(3rem, 4.5vw, 4rem)` | `clamp(3.5rem, 6vw, 5.5rem)` | At 1440 px the hero was taller than capabilities, inverting §7.0's emphasis | Built |
| Tablet figure | 16:9 from 640 px, 4:3 on phones | 4:3 throughout | Reduces the stacked hero's share at 768–961 px without cropping the point | Built |
| Capabilities | Each area's line and all deliverables | Two deliverables in a run-on | §7.0 calls section 3 “practice areas and practical outputs”; copy already published | Built |
| No parallax, no spatial handoff | Native scroll into work | Scroll-linked camera | §6.3 and §6.5 order: review the entrance first | Deferred |
| Moiré | Not measured; mid-approach frames show close line spacing | — | §8.2 asks to avoid high-frequency moiré | **Open: owner comfort review in motion** |
| Frame budget (10 December) | After the first frame and two warm-up frames, median of the last five frames, or of three once they add up to 660 ms, over 66 ms (under 15 a second): density 1.5 → 1 if the median is within 132 ms, then give way to the still; slower, give way at once; one drawing over 250 ms: give way | Drawing time only (misses paint done on the main thread); 50 ms (gave way at 3× CPU slowdown with less margin for CI); no guard; a count of frames alone (a device drawing under about three frames a second finished the entrance before it was judged) | A frame's cost to the reader includes the browser's paint, which some engines do on the main thread; §8 “DPR cap initial 1.5, adapt measured” | Built; thresholds for owner review |
| One simplification tolerance (10 December) | The still and every live frame use `TOLERANCE` (0.4 viewBox units) | Full-resolution live frames | Halves the points a frame strokes; the entrance's last frame and the still become the same marks | Built |

## V19 · Homepage spatial budget

Measured in the settled default state (reduced motion), normal-flow border-box heights of the six sections, excluding header, footer and gaps. Production is `main` at `8b9d241`; candidate is this branch. Percentage points are candidate minus target.

| Section (target) | 1440 production | 1440 candidate | Δ pp | 375 production | 375 candidate | Δ pp |
|---|---:|---:|---:|---:|---:|---:|
| 1 Identity · value · contact (15%) | 815 px · 20.5% | 716 px · 17.3% | +2.3 | 17.8% | 1098 px · 15.3% | +0.3 |
| 2 Selected work (31%) | 33.5% | 1334 px · 32.2% | +1.2 | 35.3% | 2278 px · 31.7% | +0.7 |
| 3 Capabilities & deliverables (21%) | 470 px · 11.8% | 735 px · 17.7% | −3.3 | 13.2% | 1810 px · 25.2% | +4.2 |
| 4 Professional experience (15%) | 12.1% | 481 px · 11.6% | −3.4 | 10.7% | 690 px · 9.6% | −5.4 |
| 5 Practice & inquiry (14%) | 11.8% | 468 px · 11.3% | −2.7 | 9.0% | 579 px · 8.1% | −5.9 |
| 6 Next steps (4%) | 10.3% | 411 px · 9.9% | +5.9 | 14.1% | 719 px · 10.0% | +6.0 |
| Sections total | 3978 px | 4144 px | | 6458 px | 7175 px | |
| Page height | 4734 px | 4900 px | +3.5% | 7187 px | 7903 px | +10.0% |

Other widths (candidate share, production in brackets), hero / work / capabilities / experience / practice / next steps:

| Width | Page height | Shares |
|---|---|---|
| 1024 | 4694 → 5014 | 17.1 (18.7) · 33.1 (35.7) · 20.2 (13.6) · 9.5 (10.3) · 10.6 (11.5) · 9.5 (10.3) |
| 962 | 5426 → 5063 | 16.5 (29.7) · 32.5 (30.0) · 20.4 (12.0) · 9.3 (8.6) · 10.4 (9.6) · 10.8 (10.0) |
| 961 | 5425 → 5562 | 25.0 (29.7) · 29.2 (30.0) · 18.4 (12.0) · 8.4 (8.6) · 9.4 (9.6) · 9.7 (10.0) |
| 768 | 6173 → 6400 | 18.5 (22.0) · 37.2 (38.7) · 19.9 (10.9) · 7.5 (7.8) · 7.9 (8.2) · 9.0 (12.3) |
| 320 | 7850 → 8485 | 14.3 (16.3) · 32.5 (35.4) · 24.5 (13.2) · 10.1 (11.0) · 8.8 (9.6) · 9.7 (14.4) |

Reading the numbers:

- **Order of emphasis.** At 1440 px the candidate's order is work > capabilities > hero > experience > practice > next steps; production had the hero second and capabilities fourth. On phones, capabilities are second as §7.0 asks, but next steps (10.0%) still exceed experience (9.6%) and practice (8.1%).
- **Hero.** Within 2.3 points of 15% at 1440 px and 0.3 at 375 px. At 961 px and below the figure stacks under the words (§8.2); 25% at 961 px is a responsive departure.
- **Capabilities** rose from 12% to 18–25% because each area now shows its approved line and full deliverables. This is the main reason the page grew: +166 px at 1440 px and +716 px at 375 px. It moves desktop toward 21% and overshoots on phones. Owner choice: keep, or show fewer deliverables on phones (truncating the list there).
- **Next steps** stays near 10%: the organizational-benefit statement, three contact actions and three pathways are approved copy. 4% would need cutting that copy, which §7.0 rules out.
- **Experience and practice** sit 3–6 points under target. Nothing was added to pad them.

A larger page is not counted as success. The owner's review of these targets is still pending (§7.0: “confirm these targets at owner review”).

## Performance (lab, this container, not field data)

| Asset | Production | Candidate | Note |
|---|---:|---:|---|
| Homepage HTML, gzip | 15.7 KB | 16.4 KB | Boot script and deliverables |
| Rest still SVG, gzip | 34.8 KB | 38.1 KB | Now the rest frame with the point; an ordinary image with `decoding="async"` |
| Eager JavaScript on the homepage (entry and static imports), gzip | 63.9 KB | 63.8 KB | Unchanged |
| Homepage chunk (lazy, holds the hero), gzip | 7.2 KB | 8.1 KB | Controller and choreography |
| Canvas renderer (lazy, eligible screens only), gzip | 2.5 KB | 2.9 KB (3.1 KB after the 10 December frame budget) | Production loaded it on every eligible visit; the candidate loads it only for the one entrance |

The renderer is destroyed when the entrance settles and no animation frame is requested after rest (test A10). DPR stays capped at 1.5. LCP, CLS and INP were not measured on real devices; masks are clip-paths, so the layout never moves.

## Gate status

| Gate | Result |
|---|---|
| G0 Reconcile | **Done:** this record; baselines and recordings captured; superseded directives archived. |
| G1 Foundation | **Reused**, unchanged: specimens S01–S05 and the material registry from PR #42. One new primitive, the choreography module. Owner material and composition review still pending (V05). |
| G2 Threshold and vertical slice | **Built, awaiting owner review in motion.** A/B recordings at 1440 px (A: camera with complete words; B: camera with cumulative reveal) at the same viewport, duration, content and renderer; a reconstructed comparison with the retired withdrawal path; scrub frames at p = 0, .25, .5, .75 and 1; the journey home → work → Claims → How I know → Back → Back; skip, keyboard, phone, reduced-motion and no-JavaScript variants. Not accepted until the owner reviews it. |
| G3 Professional coherence | **Built (10 December); merged by the owner as PR #48 (`ce2847d`)** (below): one record behind the Claims example, one duplicate removed, the career by time and by practice area from the same records, and one later-period proof labelled. Reader comprehension not tested. |
| G4 Extension | **First slice built (10 December); merged by the owner as PR #49 (`005f907`)** (below): the remaining cases reviewed surface by surface, one figure and two header drawings corrected, one header caption reworded, one animation retired, a profile-cover candidate, and the rights and alt register. Field Notes figures are blocked on the owner's text; the §6.5 handoff and the Observatory study stay deferred. |
| G5 Validation | **Run, with two test findings** (below). Owner review before merge. G3 and G4 together: validated on 10 December, one test race fixed ([DEC-10-G5-VALIDATION.md](DEC-10-G5-VALIDATION.md)). |

## Acceptance criteria

| ID | Status on this branch |
|---|---|
| V01 | Automated pass: the point is part of the subject's revision; far and rest frames share it; the still carries `data-focal="sami-point"`. |
| V02 | Not affected (no intervention). |
| V03 | Automated pass: the approach keeps the point in view, in front of the near plane, monotonic, and arrives at it. |
| V04 | Not affected. |
| V05 | Owner review pending. |
| V06 | Built; recordings and path tests; owner review pending. |
| V07 | Automated pass for order, persistence, no opacity and no rAF after rest (A10); recordings A/B. Owner review pending. |
| V08 | Automated pass for *Show all* (a press, and a click with no press), wheel, key, pointer, preference change, Back, fragment link, renderer failure, stalled script and no-JS; since 10 December also a device too slow to draw the entrance (it gives way) on Chromium, Firefox and WebKit. Touch and canvas context loss have handlers but were not exercised on a device. |
| V09 | Automated pass at 960, 961, 961.5, 962 and 1440 px; reflow at 320 px. |
| V10 | Hero links to the four investigations and the work collection. Journey recorded at 1440 px (entrance → Selected work → Claims → How I know → Back → Back): Back returns to the scroll position the reader left and the entrance does not replay; the same journey at phone width, with reduced motion and without JavaScript, opens complete. No spatial handoff yet. |
| V11–V13 | Not affected (Claims lenses unchanged from PR #42). |
| V14 | Public-artifact audit passed (107 files); full Chromium regression suite 433 of 434, the one failure a recorded pre-existing defect (below). |
| V15 | axe passes on the hero at desktop and 320 px. Manual screen-reader and touch checks not done. |
| V16 | No loop after rest; renderer destroyed; eager JavaScript unchanged. Frame timing measured in the lab on 10 December (below) and guarded by the frame budget. Memory not measured. |
| V17 | No comprehension study run. The protocol in §12 is the next step. |
| V18 | Rollback below; no automatic release. |
| V19 | Measured above; owner review of targets and departures pending. |

## G5 · Validation (9 December, this container)

| Check | Result |
|---|---|
| `npm run build` (type checks, Vite, prerender of 24 routes, public-artifact audit) | Passed; audit found no fixture or private canaries in 107 files |
| `npm run check:deploy` (`wrangler deploy --dry-run`) | Passed |
| Full suite, Chromium, with the unnamed-employer scan | 433 passed, 1 failed: the experiment note on the fixture homepage `/` ignored Enter once. It is the open defect recorded in [EDGE-CASE-PROTOTYPE.md](EDGE-CASE-PROTOTYPE.md) (fixture homepage, no boot script, 320 px with reduced motion, so the entrance cannot run); rerun 15 of 15 passed |
| Changed specs (construction, choreography, homepage, interactions, palette) on Firefox and WebKit | 123 passed, 1 failed: WebKit's reduced-motion check on `/practice/` read the travelling mark's pause once at load, before hydration applied it (main 0 of 24, this branch 4 of 28). The test now waits for the same condition; afterwards WebKit 20 of 20, Firefox 10 of 10, Chromium interactions 36 of 36 |
| Motion recordings (headless Chromium, automated, not a human observation) | A/B at 1440 px on the final build; journey, skip, keyboard, phone, reduced-motion and no-JavaScript variants; no page errors in these runs |
| Not run here | Full Firefox, WebKit and mobile WebKit suites (CI runs them on the pull request); `npm run test:thoughts` and `npm run test:atlas` (their code is untouched); manual screen-reader, touch-device and comfort checks |

## After merge: the entrance under load (10 December)

PR #43 merged as `e5d7d31`; Workers Builds deployed it and the live homepage was checked (desktop with motion: running, then settled at progress 1.000, no page errors; reduced motion and phone: the still). The browser-checks job on `main` then failed two of the new entrance tests that had passed on the pull request with the same tree: WebKit's A10 sampled 10 frames where it required more than 10, and Firefox's input test timed out waiting to click *Show all*, its log ending in “Script terminated by timeout” inside the canvas draw when the page was closed. A10 depends on the machine's speed, and it pointed at a real question: what the entrance costs a slower machine. The Firefox timeout was first read the same way; it is a race in the test's click, not drawing cost (see the correction below).

**Measured here**: `main` at `e5d7d31` against this branch, same scripts, same container (lab, headless; not field data and not a real device):

| Measure | `main` | This branch |
|---|---:|---:|
| `frameThreshold` per frame, Node | 5.9 to 7.4 ms | 1.6 to 3.6 ms |
| Points stroked per frame | 13,800 to 16,800 | 6,000 to 8,700 |
| Script per entrance frame, median / p90, Chromium | 6.2 to 6.4 / 8.7 ms | 3.6 to 3.7 / 4.5 to 5 ms |
| Same, Firefox | 18 to 20 / 26 ms | 15 to 16 / 19 to 20 ms |
| Delay of a 10 ms timer during the entrance, p90, Chromium / Firefox | 34 / 19 ms | 11 to 23 / 11 to 16 ms |
| Chromium interval between the first frames, unslowed / 2× / 3× / 4× CPU slowdown | 22 to 32 / 54 to 86 / 79 to 121 / 116 to 138 ms | 15 to 35 / 35 to 63 / 56 to 85 / 76 to 104 ms (two runs) |
| Headless WebKit, delay of a 10 ms timer during the entrance, density 1 / 2 | median 86, worst 138 / p90 186, worst 202 ms | none: the entrance gives way within a second |

Headless WebKit is the outlier. Its script per frame is about 8 ms on `main` (5 on this branch), but it paints the canvas in software on its main thread afterwards, so on `main` the entrance held its main thread for most of its 4.8 s (58 frames in all at density 1). Without strokes, frames came every 16 to 17 ms; batching strokes did not fix it (at best 93 ms a frame at density 2), so the cost is the painted area, not the number of calls.

Where the entrance runs with the frame budget (this container): Chromium unslowed and at 2× runs to rest. At 3× it sits at the edge of the budget: in one run of two it gave way after six frames, in the other it ran to rest at 56 to 68 ms a frame. At 4× and 6× it gives way within six frames (on `main` it ran there at about 8 to 12 frames a second). Firefox runs to rest. Headless WebKit gives way at density 1 and 2 (after lowering density at 2).

**What changed:**

1. `frameThreshold` maps each run to the viewBox once and builds chunks as index ranges, with no path strings (the still writes its own). The geometry is unchanged: a hash over 21 frames and the simplified rest frame matches before and after, and `/art/threshold-rest.svg` is byte-identical.
2. One `TOLERANCE` for the still and the live frames (decision register).
3. The canvas sets stroke state only when it changes, carries opacity in each colour instead of `globalAlpha`, and fills the glow only inside its own radius.
4. The frame budget (decision register; [CONSTRUCTION.md](../design-system/CONSTRUCTION.md), whose Threshold section the living field replaced on 13 December: [DEC-13](DEC-13-LIVING-FIELD.md)): measured with `performance.now`, so a test's frame clock cannot hide it; the figure records why it gave way (`data-cause`: `frame-budget`, `renderer` or `context-lost`). A first version used 50 ms and no warm-up; at 3× CPU slowdown Chromium gave way every time, and CI's Chromium, which the tests require to run the entrance, would have had little margin, so the budget is 66 ms after two warm-up frames.

**Tests.** The entrance tests pace the page's frames on a fixed clock (each frame advances a set amount of page time), so how many frames A10 samples, and where the entrance is when an input lands, no longer depend on the runner. The input test stops the clock once the purpose line has begun to enter, so the input always lands mid-reveal. Where an engine gives way on the frame budget, checks of the full run do not apply and are skipped (until 10 December Chromium was required never to; see the second correction below). A new test simulates a slow device on every engine: density drops from 1.5 to 1 first, then the entrance gives way with every block shown; a single long stall gives way at once. Tests that only need the page at rest accept either rest.

**Results here:** on the final build, the construction, choreography, homepage and palette specs on Chromium, Firefox and WebKit, twice each: 304 passed, 2 skipped (A10 on WebKit, which gives way, as designed); the input and slow-device tests 5 of 5 on each engine; `npm run check:deploy` passed. The full suite on every browser project, run on the build just before the last two adjustments (the 66 ms budget and cached colour strings): 1,224 passed, 12 skipped, 1 failed: a Firefox no-JavaScript reading test on the inquiry pages measured a scroll position one pixel off (1,840 against 1,839), on pages this change does not touch; rerun 10 of 10 passed.

**Limits.** Safari on macOS was not tested; if it paints the canvas the way headless WebKit does, Safari readers get the still without the motion, and the page is complete either way. The 66 ms and 250 ms thresholds are candidates. CPU slowdown in Chromium is an emulation, not a slower device. No real-device measurement.

**Correction, after PR #44 merged (10 December).** PR #44 merged as `b4ce0df` and deployed; the live homepage serves it (desktop Chromium: running, then settled at progress 1.000 in about 5 s, no page errors; *Show all* leaves every block shown; at phone width the entrance does not start). The browser-checks job on `main` then failed Firefox's input test again, on both attempts, at the same step as on `e5d7d31`: clicking *Show all*. The log names the cause. The click's press lands on the button, and a press is itself one of the inputs that settle the entrance, so the button is gone before the release, which lands on the still; the test's click then retries a button that is no longer shown until the test times out. A standalone script reproduced it on every attempt in Chromium and Firefox (8 of 8 each); why the suite's own click usually completed was not established. Visitors are unaffected: the press shows everything, and nothing moves under the pointer. The test now presses and releases on the button directly, and separately activates it with a click that has no press (as some assistive technology does), which only the button's own handler can answer; with that handler disabled, that check fails. Results here: the input test 10 of 10 on each engine; the construction and homepage specs on Chromium, Firefox and WebKit, 113 passed, 1 skipped (A10 on WebKit, which gives way). The frame-cost changes stand on their own measurements (WebKit's main-thread paint and A10), not on this failure.

**Second correction: Chromium on CI, and a gap for very slow devices (10 December).** PR #45 merged as `05c1691`. On its pull request, CI's Chromium once gave way on the frame budget in the motion-gate test, which required Chromium never to; the retry ran to rest. In this container Chromium keeps up, but a shared CI runner, with two browser workers in parallel, sometimes does not, and giving way there is the design working. The real-clock tests now accept a give-way on any engine, provided the cause is the frame budget. A new test makes every frame look fast to the budget (16 ms apart, drawn in no time) and requires the entrance to run to rest on Chromium, Firefox and WebKit, so a change that made it give way, or never start, everywhere still fails; with the budget set so every frame exceeds it, that test fails on all three. Results here: the new test 5 of 5 on each engine.

Running the entrance specs under load also showed the slow-device test failing on WebKit: 3 of 4 attempts in two mixed runs here, and 1 of 4 on `main` with its own tests (the new test adds load), 8 of 8 with the processor kept busy. Instrumenting it showed why: under load, WebKit drew 8 frames in the whole 4.8 s, about 600 ms apart, and the budget needs the first frame, two warm-up frames, five judged frames, a density step and five more, about 13 drawn frames, before it can give way. A device that draws fewer than about three frames a second therefore plays the whole entrance at that rate instead of getting the still. That is a gap in the budget, present since #44, not in the test; a fix (deciding on time as well as on a count of frames) is proposed separately for owner review and is not part of this change.

**The fix for very slow devices (proposed 10 December, for owner review).** Frames are now judged once five have been measured or as soon as three add up to 660 ms (about 220 ms a frame), and the density step is taken only when the median is within 132 ms: fewer pixels paint at most 2.25 times faster, so slower frames cannot catch up and the entrance gives way at once. Devices whose frames average under about 220 ms are judged exactly as before. Measured here: Chromium unslowed and Firefox still run to rest at density 1 and 2; at 2× CPU slowdown Chromium gave way in one run of three both before and after the change (2× is at the edge on this machine today) and at 3× always, after the same six frames; headless WebKit at density 2 now gives way after about 2 s (18 to 20% of the entrance) instead of about 3.3 s (46 to 51%), and at density 1 as before. The slow-device test now simulates devices on a clock of its own: 10 frames a second (density lowered first, then the still), 2 a second (the still at once, before half the entrance; with the earlier rule the entrance ran to the end and the test fails) and one real 400 ms stall. It passed 5 of 5 on each engine, and 3 of 3 on each with the processor kept busy.

On this pull request's CI (the first attempt could not install the browsers, because its runner had no Ubuntu package mirror; the re-run could), the any-input test failed on WebKit on both tries. Because WebKit now gives way sooner, it gave way between two of the test's steps: once just before the lead's mask was read, and once at the moment of the *Show all* press, before the figure recorded it, so the check for a give-way did not see it. Locally, with the processor kept busy, the same test skipped 5 times in 6 on WebKit: it rarely reached the inputs at all. The test now runs on a simulated device that keeps up (frames 16 ms apart, drawing free) while the entrance clock stops mid-reveal, so the budget never gives way during it and every input is checked on every engine, with no skip; giving way is checked on its own, by the slow-device test. It passed 5 of 5 on each engine, and 4 of 4 on WebKit and Firefox with the processor kept busy (with the fast- and slow-device tests). A second WebKit test in the same run, “skip during a Dive…” on `/lab/`, timed out on its first attempt and passed on retry; the entrance does not run on that page, and this change does not touch the intro (a different WebKit intro test was flaky on PR #44's run).

## G3 · Professional coherence (10 December)

Owner go-ahead: “Yes” to starting G3 once the frame-budget change merged (10 December). Scope: directive §11 G3 and §7.2 (Career/Practice). Approved copy is kept; the few new words are listed for review below. Built on `main` at `a6c7253`.

| Package | Current equivalent | Gap found | Change | Approval |
|---|---|---|---|---|
| Work taxonomy and paths | Five practice areas and two curated paths in one registry (`src/content/capabilities.ts`), read by the homepage, Work, cases, Practice and Work with me | None. The homepage and Work use the same area ids and path anchors; the counts (2, 4, 5, 4, 4 by area; 5 and 4 by path) follow `caseAreas` and the nine approved cases. The earlier homepage/Work mismatch is no longer present | None | — |
| The Claims example on Practice | Practice kept its own copy of Test. Show. Enable. on the Claims case; the homepage reads the case record | Practice still said the guides “have been used statewide … and every quarter’s new hires learn from them”. The evidence directive (9 December) removed quarterly onboarding from the case, which lists continuous onboarding as *not claimed*; production `/practice/` still carries it | Practice reads the example from the Claims record through `practiceExampleOf`, as the homepage does. The prerender passes it in and writes it into the page as JSON (`#foundation-data`), so hydration reads the same values | Uses the approved, corrected case text; no new copy |
| A claim stated three times | The foresight cohort of 12 appeared in the thread’s *What I owned*, the 2026 history row and Recognition | The same fact three times on one page; a selection is not something owned | Removed from the thread; it stays in the history and under Recognition | Subtraction |
| Career by time and by kind of work | By time: the thread’s stages and the dated history table. Practice’s methods list links cases, not contributions | No view put the same contributions side by side by kind of work, with the context, Sami’s part and the source together | Every thread contribution has a stable id, carried as `data-record` in both views. *The same work, by practice area* (native `<details>`, closed until opened, no JavaScript needed) is built by `contributionsByArea` from what each contribution states: its own proof link from its own period, and the practice areas its own words show (`areas`, below; always a subset of its case’s areas). Same words and proof label as the thread; newest first. A *context* is a period of the career (a stage of the thread, or the volunteer work alongside it), never a case label, so several cases from one employer count once. Contributions with no case study stay in the thread only. It says that the same work in different contexts is a recurrence, not evidence that one led to the other | New wording and the area classification, for review |
| Wording that disagreed with the case records | The thread, Practice, the Claims roles and the telematics search entry each restated a case in their own words | Four restatements said more, or other, than the approved record: the thread said Sami “moved where verification happens” (the record: leadership chose; Sami built the evidence and made the case); it merged two adoption scopes into one (“peers, a supervisor and a manager adopted it”); it and the search entry said the audio “failed” (the record: unreliable); Practice said “guides … in use statewide”, giving one guide’s reach to several resources (statement 41e8eff7: never combined); the Claims roles said administrators “built the paperwork guide” (the record: the claims processors built it from administrators’ knowledge) | Each now uses the record’s own wording; see *Evidence corrections* below. The by-area view would have repeated the first three | Evidence corrections, for review |
| A proof from a later period | “Made accessibility part of the build, not a review at the end” (Foundations, 2012–2019) linked as proof to the AI accessibility evaluation, a 2022–2026 case | The link presents later work as evidence for an earlier stage: the implied transfer §7.2 rules out | Kept, with its link labelled *Later work:*; not drawn as a proof point in the thread figure; left out of the view by practice area | New label, for review; or remove the link |
| Practice proof | Six stages, the methods list and the research agenda each link a published case; “A link shows one instance, not a formal credential” | One stage example restated a reach claim (above) | The stage example follows the record | Evidence correction |
| Diagnosis and foresight | Diagnosis is named (Practice: “Diagnose the gap…”; About: “recognizing early signals of systemic dysfunction”). Foresight appears only as the 2026 cohort and, implicitly, in *Next* (“the earliest stages of institutional decision-making”) | Foresight is not named as a professional possibility | None shipped: copy proposal below | Owner decision |

**Repetitions kept on purpose.** The homepage’s Practice fold and its distinction fold both state the Claims distinction, from the same record, so each fold reads on its own. About’s *What I’m ready to lead* and the thread both cite the Claims, trust-research and AI cases with matching figures (38 proposals into eight or 8 areas, 800+ responses, 13 people across four functions); the numeral style differs, as the owner wrote it. The homepage’s career line repeats the thread’s turns, from the same record.

**Evidence corrections.** Each before → after, the after taken from the approved case record:
- About, thread (Claims): “Diagnosed operational failures without an assignment, and moved where verification happens” → “…without an assignment, built the evidence and made the case for verifying before payment, which leadership chose” (the decision’s ownership note and its alternatives: “I recommended it and leadership chose it”).
- About, thread (automation): “…; peers, a supervisor and a manager adopted it” → “…; four peers adopted the purchasing workflow, and they, a supervisor and a manager adopted the text shortcuts” (the case’s statement 20a54ba7).
- About, thread (usability): “when the session audio failed” → “when the session audio was unreliable”. Search entry for the telematics case: title “recovering findings without audio” → “findings despite unreliable audio”, and “whose audio failed” → “whose audio was unreliable” (the case’s summary and observed condition).
- Practice, *Implementation and adoption*: “guides built from administrators’ knowledge, in use statewide” → “the guide built from administrators’ knowledge, still shared across all four offices” (statements 41e8eff7 and f3a8f704).
- Claims roles, Administrators: “Their practical knowledge, surfaced in the sessions, built the paperwork guide collectively.” → “Their practical knowledge, surfaced in the sessions. The claims processors built the paperwork guide from it, collectively.” (the case’s consequence).

**Practice areas of each contribution (proposed, for review).** Chosen from each line’s own words, never wider than the case it links. A case shows more than any one line about it, so a line does not inherit its case’s other areas: the Claims line, for example, says nothing about the guide or the sessions, so it is not listed under Information & Knowledge Systems or Organizational & Community Capacity.

| Contribution | Area | From its words |
|---|---|---|
| Tag audit (2019–2022) | Information & Knowledge Systems | condensed the tags into a structure the team kept |
| Representation audit (2019–2022) | Human Behavior & Measurement | designed the audit’s attributes |
| Claims verification (2022–2026) | Process & Program Evaluation | diagnosed the failures behind a recurring problem |
| Operational automation (2022–2026) | Technology & Resource Assessment | what tools already in hand could do |
| Administrators’ binder (2022–2026) | Information & Knowledge Systems | structured what every new administrator receives |
| Trust survey (2022–2026) | Human Behavior & Measurement | survey measures kept apart |
| Usability recovery (2022–2026) | Human Behavior & Measurement | findings recovered from behaviour |
| AI proposal synthesis (2022–2026) | Organizational & Community Capacity | shared challenge areas a group could choose among; a synthesis, not an assessment of a tool |
| AI-assisted development experiment (2022–2026) | Technology & Resource Assessment | evaluated what automated checks miss |
| Vote Huntsville (2020) | Organizational & Community Capacity | co-founded a volunteer civic effort |

The result: Human Behavior & Measurement, Information & Knowledge Systems and Organizational & Community Capacity each recur in two contexts; Process & Program Evaluation and Technology & Resource Assessment appear in one (auto insurance), and say so.

**Copy proposals (not shipped).**
1. Foresight, under Practice’s lead: “The same practice looks back and ahead: diagnosing why a recurring problem keeps happening, and noticing the early signals of the next one before it is costly.” It draws on the owner’s own specialization sentence. Foresight work beyond the cohort is an evidence question for the private registry before any case claims it.
2. The new words in this package: *The same work, by practice area* (the summary, and the same words as a heading for screen readers); its first paragraph; “One context” / “N contexts”, each context named by the stage’s field and years (“volunteer civic information, 2020” for the work alongside); and *Later work:*.

**Acceptance.** Structurally, a reader can now find a recurring capability with two contexts, the contributions and the sources. Human Behavior & Measurement, for example, appears in two contexts: consumer technology (2019–2022: the attributes for a worldwide representation audit) and auto insurance (2022–2026: survey measures that kept agreement and trust influence apart, and usability findings recovered when the audio was unreliable), each with a case link. Whether readers do this has not been tested (V17). Proposed check: five readers, two minutes on About, then asked to name one recurring capability and two settings with what Sami did there. Count the correct answers and any statement that one setting caused another.

**Independent review.** One read-only review of the first commit (evidence, correctness, accessibility, test quality) found: the “N settings” counts treated case labels as settings, so one employer read as four or five settings (high); each contribution inherited every area of its case (medium); the five record disagreements above (medium); the later-period link and an inaccurate intro sentence (low); a template change that could empty every foundation page silently; three different tests for later proof; `#contribution-*` targets that vanished once the thread hydrated; area headings at the stage level, five extra landmarks and one link named two ways; and three tests too weak to catch a regression. All are fixed here except the later-period link, kept with its label for the owner’s decision.

**Checks run.** `tests/g3-professional-coherence.spec.ts`:
- Practice and the homepage carry the Claims case’s own tension, distinction and result, and no quarterly onboarding; `FoundationPage.tsx` keeps no copy of those words.
- A JSON island holding `</script>`, a comment opener and line separators stays inside its element and parses back unchanged.
- The cohort is stated twice.
- The thread, Practice, the Claims roles and the telematics page use the corrected wording.
- The area classification equals the reviewed list above, each area within its case’s; every grouped item is the thread’s own record, with the same words, proof and context; the contexts per area are exactly those listed; the later proof is never grouped.
- Without JavaScript the view opens, has one level-3 heading and level-4 area headings, adds no landmarks, names each link as the thread does, and carries the thread’s record ids; every link returns 200.
- The view opens from the keyboard; axe passes on the thread with the view open; no console errors on About or Practice.
- The build fails if the foundation template loses its render marker.

**Rollback.** Revert the merge commit. Practice then returns to its own copy, including the uncorrected onboarding sentence.

## G4 · Extension, first slice (10 December)

Owner go-ahead: “Yes, keep going” (10 December), after G3 opened as PR #48. Scope: directive §11 G4 and §7.2. Built on `main` at `a6c7253`, independent of PR #48. Each surface was checked against its §7.2 rule in the built output, not from memory.

| Surface | Current equivalent | Gap found | Change | Approval |
|---|---|---|---|---|
| Enterprise AI: the grouped figure | *From proposals to problems*: 38 dots, regrouped into eight boxes holding 7, 6, 5, 5, 4, 4, 4 and 3 dots, captioned “group sizes are illustrative” | A reader counts the dots in each box. The record holds no group sizes, so the figure invents weights (§8.1) with countable marks (§7.1); the caption cannot undo what is counted | The 38 dots stay (a count). The eight areas are drawn alike, with nothing countable inside. The caption says how many proposals each area holds, and the areas’ names, are not published | Changed figure and caption, for review |
| Enterprise AI: the header drawing and the gallery thumbnail | *Many-to-few mapping*: seven nodes joined to four, split 2, 2, 2 and 1, the first area in orange; the same drawing is the case’s card on Work | The same invented group sizes, smaller, on two pages, and one area singled out | A field of 38 small marks, one arrow, and eight alike areas; no mark is joined to an area and none is in orange. The words: “Thirty-eight proposals onto eight challenge areas.” | Changed drawing and words, for review |
| Enterprise AI: the number | Interaction F, a scroll-driven count that ticked from 38 to 8, its only use | It turned proposals into areas mid-count: the numbers in between mean nothing, and the motion treats two units as one, the opposite of *Related. Not equivalent.* | The number is plain text, “8”. Interaction F is retired: the component, its CSS, its keyframes and the one `@property` | Subtraction |
| Trust | *Ask the question differently* (example wording, no results); 800+ responses and 13 people, each labelled with what it counts. The header drawing, *Two independent axes*, plotted six points on two axes | The body figure needs nothing. The header drawing, also the case’s card on the homepage and on Work, reads as a scatterplot: six points suggest a sample the case does not publish, and their spread suggests a result (no correlation) the case does not claim. “Independent” also reads as a statistical claim | The header draws two separate scales with no points, named *Two separate scales*: “Agreement and trust influence, asked separately.”, the record’s own wording | Changed drawing and words, for review |
| Civic participation | Before and after; four working artifacts; 16,000 shown as the organization’s own estimate | None. The places named are Vote Huntsville and the state, and the one partner organization (*Indivisible 5th District*, labelled with its role) is named in the approved record; reach is not shown as an effect | None | — |
| AI accessibility | *Checks passed ≠ question settled*; the belief that passing checks means accessible appears only as the explanation people held | None. No check is presented as proof | None | — |
| Telematics | ~70 SUS and ~−20 NPS, each with its unit, “five participants”, and “cannot be compared”; the header drawing, *Two nodes, no edge*, said the scores were “unconnected” | A figure placing the two scores on axes was considered and rejected: side by side, two marks invite the comparison the case rules out. “Unconnected” claims more than five participants can show | The drawing stays; its words follow the case: *Two nodes, kept apart*, “A usability score and a recommendation score measure different things.” | Changed words, for review |
| Automation, binder, knowledge publishing | Each figure in the body carries its `FIG · type · caveat` label; the header drawings are captioned in words, ending “Conceptual illustration.” | None found: no drawing shows a count or a size the record lacks | None | — |
| Field Notes | `/writing/` lists five pieces. Only *Conjunction Conjecture* is on the site in full; *A Spotlight on The Bends* is an excerpt | A figure that emerges from the argument (§7.2’s own example is The Bends) needs the argument, and its text is not in this repository | None. **Blocked** on the owner’s text and a decision to publish it | Owner |
| Static exports | Sharing images rendered from the tokens; no profile cover | §7.2 asks for a profile-cover candidate, 1584 × 396 | `scripts/render-cover-candidate.ts` renders one from the Threshold’s own frame, recipe and token colours, with the site’s typefaces, into `private/exports/` (gitignored), plus a copy marking the area a profile photo covers. It measures each line of text against the art behind its whole box and stops below 4.5:1 (now at least 12.5, 12.5 and 6.0 to 1). Not a public asset | Candidate, for review |
| Observatory | The optional intro on `/lab/`; the §10 study | Not justified before the foundation reviews (V05, G2 in motion) close | None | Deferred |
| Rights and alt | One image on the site, the Threshold still (generated from the site’s own construction, with alt text); the sharing images are rendered from the tokens and carry text only, each page’s with `og:image:alt`; no third-party images | None | A test fails if an image is not from the site’s own files, lacks a real description (unless hidden as decoration), or is new to this register; and if a sharing image is not first-party or undescribed | — |

*Register note, 13 December (review candidate, [DEC-13](DEC-13-LIVING-FIELD.md)): if the owner merges the living field, the site's one image becomes `/art/living-field-rest.svg`, generated from the site's own construction with alt text, and `/art/threshold-rest.svg` is no longer built. The homepage entrance described in this record (§6, the beats table, E09's application to the hero) is retired with it.*

**Case-page choreography.** Entry: the title travels from its card (a view transition, off under reduced motion). Beats: none run by themselves; every change is a reader’s choice (radio views, the Claims dial and layers, source popovers, the pinned figure). Rest: the complete page, without JavaScript too. Handoff: *Where to go next*. The only motion that carried no meaning was the count, now retired.

**New wording, for review.** The caption: “38 proposals and 8 areas as recorded; how many proposals each area holds, and the areas’ names, are not published, so the areas are drawn alike” (the record gives the figure as the owner’s own, and its cases say figures are rounded, so the caption does not call them counts); the cells’ “Challenge area 1” to “8”; the announcement when the view changes, “Showing 8 challenge areas, drawn alike.” or “Showing 38 separate proposals.”; the header drawings’ words for Enterprise AI, Trust and Telematics, above.

**Independent review.** A read-only review of the first commit (evidence and interaction) found that the fix stopped at the body figure: the header drawing and the gallery thumbnails still drew 7 proposals onto 4 areas, unevenly, and the Trust header plotted six points, so this record’s Trust row was wrong. It also found that “unconnected” overclaimed, that the record said every figure had a `FIG` label (header drawings do not), that the tagline on the cover could fall below 4.5:1 where the art shows through, that the areas were an ordered list announced item by item, and that three tests were weaker than described: one checked an animation that no longer existed, one would also have matched another class, and one accepted an empty description. All are fixed above. It found the count’s removal clean, the cover script within the colour and privacy rules, and the page complete without JavaScript.

**Checks run.** `tests/g4-extension.spec.ts`:
- Without JavaScript, the figure shows 38 dots and eight areas of equal height with nothing countable inside, and the caption and number are as above.
- The views switch from the keyboard; nothing is announced on arrival, and a change is announced in one sentence; nothing on the page counts.
- Enterprise AI’s header drawing and its card on Work draw 38 marks and eight alike areas, none joined or in orange; Trust’s header and its cards on Work and the homepage draw scales with no points; the Telematics words follow the case.
- The retired count leaves no component, CSS or markup behind (read from files, once).
- The image register, as described in the table (read from files, once).

`tests/interactions.spec.ts` was updated for the retired count; `tests/palette.spec.ts` now also scans the cover script for colour literals. Full suite on the first commit: 1240 passed, 12 skipped, none failed; on the review fixes: 1239 passed, 16 skipped (the 12 as before, and the two file-only G4 tests on Firefox and WebKit), none failed. No horizontal overflow at 1440 or 375 px on the changed pages.

**Rollback.** Revert the merge commit: the figure and the header drawings return to illustrative group sizes and the Trust scatter, and the count returns. The cover candidate lives only in `private/`.

## Pre-existing finding, not changed here

In headless Chromium, following a link from the homepage to a case sometimes logs “Transition was aborted because of invalid state. ViewTransition opt-in disabled”: the old page starts the cross-document view transition, but the new page reports no opt-in when it is revealed, so the title does not travel and the page simply loads. Instrumented on 9 December: production `8b9d241` 2 of 24 runs, this branch 2 of 12 and 3 of 12 (with and without the entrance). The navigation, focus and content are unaffected. It is a timing race in the existing view-transition setup (`src/design/motion.css`, section A), not caused by the entrance; a fix (for example making the stylesheet that opts in render-blocking for reveal) is a separate change.

## For owner review

1. The entrance in motion: direction, duration, the point's placement, reveal vocabulary, comfort and moiré (recordings supplied with the pull request).
2. Conflicts 2 and 3: reading-order beats, and the masked proof line with its links.
3. New copy: *Show all*, the caption and the alt text.
4. The V19 departures: capabilities on phones, next steps, the stacked hero at tablet widths; and the nominal targets themselves.
5. Session-only memory of the entrance.
6. G3: the view by practice area and its wording; the area of each contribution; the five evidence corrections; the *Later work:* label, or removing that link; the foresight proposal.
7. G4: the proposals figure and its caption; the redrawn Enterprise AI and Trust header drawings and the reworded Telematics one; the profile-cover candidate; whether to publish *A Spotlight on The Bends* in full, so a figure can come from its argument.

## Deferred

The §6.5 hero-to-work handoff; the rest of G4 (Field Notes figures, publication covers beyond the candidate); Observatory experiments (§10); V17 comprehension tests; manual screen-reader, touch-device and motion-comfort checks; real-device LCP, CLS and INP.

## Rollback

For the 10 December frame-budget change: revert its merge commit; production returns to `e5d7d31` (the entrance without the budget). For the v2.1 work as a whole: one branch, reviewable commits, nothing deployed. Before merge: close the pull request. After merge: revert its merge commit; production returns to `8b9d241`'s scroll-following Threshold. No data, content release, evidence record or service changes.
