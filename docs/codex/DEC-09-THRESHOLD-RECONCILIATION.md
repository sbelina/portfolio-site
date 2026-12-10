# Threshold architecture: reconciliation, decisions and validation (9 December 2026)

> **Superseded for execution, 9 December 2026.** The owner adopted the [Unified Website Directive v2.1](PC-WD-02-WEBSITE-DIRECTIVE.md), which replaces handoff PC-BA-01 as an instruction. This record stays as history and provenance. The code it describes stays unless the [v2.1 record](DEC-09-WEBSITE-DIRECTIVE-V21.md) says otherwise: the homepage scroll-following withdrawal and its *Follow scroll*, *Opening* and *Withdrawn* views were replaced by the point-targeted entrance; the construction modules, specimens, Claims lenses, role map and contents rail are kept.

*Record of the owner's implementation handoff PC-BA-01 (“Integrated architecture implementation”), gates G0–G2 implemented and G5 validated on branch `claude/threshold-architecture-1796847853`, based on PR #41's branch. A draft for owner review: nothing is merged, published or deployed. The handoff package and its reference photographs stay private; none of them is in this repository, its bundles or its screenshots. How the architecture works: [CONSTRUCTION.md](../design-system/CONSTRUCTION.md).*

## What the owner asked for

Reusable, inspectable construction and rendering capabilities with separate layers (subjects and evidence, mathematics, frames, encoding, chromatic development, rendering, editorial composition, reader interaction). Integrate CD-01–12 and CH-01–10, keep the helical-family direction, and follow gates G0–G5. Implement and evaluate one vertical slice (homepage → Work → Claims → How I know → return) before expanding. Deliver working code, specimens, browser demonstrations, accessibility and performance results, evidence validation, a decision log and reversible branches. Do not merge, publish unapproved content or deploy.

## G0 · Reconciliation

Compared on 9 December: production (the live site, recorded with screenshots), PR #41's branch (`e89dbc7`, this branch's base) and the handoff. The handoff's repository notes covered only part of the code, so the current code took precedence where they differed.

| Disposition | What | Files |
|---|---|---|
| **Preserve** | All routes, released case content and its evidence model; the release loader and public-artifact audit; the opt-in intro on `/lab/` with its cosmos; homepage copy, order and featured cases; *Move the checkpoint*, the service blueprint, the process dial and the pinned before/after story; the Instrument palette, the fonts and the cascade layers; the Field Notes Worker; the deep dives | `content/`, `scripts/release.ts`, `scripts/audit-public.ts`, `src/design/Cosmos.tsx` (intro use), `src/reading/MoveTheCheckpoint.tsx`, `ServiceBlueprint.tsx`, `src/design/Interactions.tsx` |
| **Refine** | The hero grid (text and figure side by side on wide screens, stacked on narrow ones); the case contents list, which becomes a sticky rail on wide screens; the `/system/` font sentence, which still named the retired typefaces | `src/design/foundation.css`, `src/reading/reading.css`, `src/design/FoundationPage.tsx` |
| **Extend** | Tokens (material ramps and the cobalt surface); the palette reader; prerender (writes the Threshold still); `/system/` (construction specimens); the Claims narrative (three lenses); the case page (role map, `aria-current`) | `src/design/tokens.css`, `scripts/palette.ts`, `scripts/prerender.tsx`, `src/construction/`, `src/reading/` |
| **Consolidate** | Geometry and colour recipes in one place, so the still and the live canvas draw the same scene, and specimens and pages share them | `src/construction/` |
| **Replace** | The homepage hero's background cosmos with the Threshold figure; the hero cosmos tests with Threshold tests | `src/BuildIndex.tsx`, `src/design/Threshold.tsx`, `tests/dec09-homepage.spec.ts` |
| **Remove** | Hero-only cosmos parts and ambient homepage motion | see the subtraction ledger |

### Conflicts and how they were resolved

1. **Hero cosmos vs Threshold.** The owner's feedback earlier on 9 December put the swirling cosmos behind the hero; the handoff, later the same day, makes the Threshold the homepage figure (§7.1, §7.5: “not a picture of the cosmos”) and asks that nothing move just to decorate (E09). The handoff is the current direction, so the Threshold replaces the hero cosmos, and the cosmos stays behind the `/lab/` intro. AGENTS.md is updated to match, and merging this PR is the owner's approval of that change.
2. **Owner review before hero expansion (G1).** G1 asks the owner to review material and composition before the hero is expanded, while G2 requires the Threshold in the vertical slice. Both are on this unmerged branch, so the owner reviews the specimens and the hero together before anything ships.
3. **Four case anchors (§7.5).** The withdrawal is meant to settle into four anchors aligned with the four featured cases. That is not built: aligning canvas anchors with a list that reflows is fragile. The handoff allows a bounded transition that ends at the existing list, and that is what ships. The anchors are in the backlog.
4. **Work taxonomy.** G2 says to reconcile the taxonomy only after checking released data and owner decisions. The 8 and 9 December decisions govern the five practice areas and two paths, so nothing in the taxonomy changed.

### Subtraction ledger

| Removed | Why | Restored by |
|---|---|---|
| The cosmos behind the homepage hero (`<Cosmos className="pc-hero-cosmos" turn/>`) and its hero rules, mask and phone padding | Replaced by the Threshold (conflict 1) | Revert `src/BuildIndex.tsx` and `src/design/foundation.css` |
| Cosmos `turn` prop, ember centre point and dashed orbit; `.pc-cosmos-orbit--turn`, `.pc-cosmos-turn`, `.pc-cosmos-centre` | Used only by the hero; dead CSS would fail `tests/interactions.spec.ts` | Revert `src/design/Cosmos.tsx`, `field.css`, `motion.css` |
| Ambient homepage animation (rings turning) | E09: nothing moves just to decorate; the homepage figure moves only with the reader's scroll on eligible screens | Same |
| Hero cosmos tests (ring count, ring speeds, reduced-motion stars on the homepage) | Replaced by Threshold tests; the intro's cosmos tests remain | Revert `tests/dec09-homepage.spec.ts` |
| Stale `/system/` sentence naming retired typefaces | Inaccurate | Revert `src/design/FoundationPage.tsx` |

No content, case, evidence statement, route or owner-approved copy was removed.

## Content-to-representation audit

| Surface | Subject and evidence kind | Relation (CD-02) | Form chosen | Must not imply |
|---|---|---|---|---|
| Homepage Threshold | 42 helical trajectories, seeded particles; **artistic** | none: expressive | Perspective study, still first; reader-driven withdrawal on eligible screens | Data, cases, rank or similarity; the caption says “a geometric study, not data” |
| Claims · three lenses | The released blueprint's *before* stages; **schematic** | Sequence | Process diagram, one symbolic packet, three frames | Counts, rates, durations, individual claims, or that every packet failed |
| Claims · *Move the checkpoint* (existing) | The same process under a changed condition; **intervention** | Counterfactual | Existing explorable, kept separate and after the lenses | That the intervention is an observation |
| Claims · role map | Released role statements | Attribution | List: contributed beside decided | That contribution is decision authority, or any role beyond the released text |
| Case contents rail | Section structure | Navigation | Sticky list with `aria-current="location"` | Anything beyond position |
| `/system/` S01–S05 | Mathematical and material specimens | Projection, level set, field, order, surface | Exact SVG and canvas specimens with legends | Any empirical finding |

The other featured cases (Brand trust, AI accessibility, Vote Huntsville) are unchanged. §7.6 asks that the Claims geometry never be copied where it would misrepresent the method; proposals for them are in the backlog.

## Material and geometry registry

- **Ramps** (`tokens.css`, `materials.ts`): silver (6 anchors), cyanotype (6) and mineral (9) are sequential, and their lightness rises at every anchor (tested). Thermal-inspired (10, “Not a temperature”) and spectral (12) are artistic and cannot carry magnitude.
- **Cobalt surface**: `--cobalt`, `--cobalt-deep` and the on-cobalt roles. Text roles, including the turn colour used for short labels, read at 4.5:1 or better; the line role at 3:1 or better (tested).
- **Helix families**: `specimen5` (24 trajectories; S01) and `thresholdFamily` (42; the homepage). **Views**: *opening* θ 60°, *withdrawn* θ 84°. **Fields**: conic sum, conic difference, two-source interference. **Deco**: setbacks at ratio 0.618, fans, flutes.

## Decision log

| Package | Chosen approach | Rejected alternative | Reason | Limitation | Validation |
|---|---|---|---|---|---|
| G0 | Reconcile against the live site and PR #41's branch, and resolve conflicts in favour of the latest owner direction | Treat the handoff's repository notes as current | They covered only part of the code | Production was observed, not instrumented | Screenshots of the live site and the base; matrix above |
| G1 · modules | Plain TypeScript modules with no new runtime dependency | three.js or d3 | Exact 2D/3D projection is a few dozen lines; the bundle budget matters more | Canvas 2D only; no GPU effects | `tests/construction.spec.ts` A01–A05 |
| G1 · specimens | S01–S05 on `/system/`, each with a formula, legend, caveat and no-JS SVG | A separate specimen site | One design system, one test suite | Owner review of fidelity (A06) still to come | Browser tests; screenshots 09-* |
| G2 · hero | Prerendered SVG still from the same recipe as the canvas; renderer only when the gate allows or the reader chooses *Withdrawn* | WebGL scene loaded on every visit | The still is complete, accessible and cheap | Still is 35 KB gzipped; four-case anchors not built | Gate, no-JS, failure, idle-loop and axe tests; videos |
| G2 · motion gate | `(width > 961px) and (prefers-reduced-motion: no-preference)` | `min-width: 962px` | Includes fractional widths just above 961 (A09) | Lab check only | 961.5 px iframe test |
| G2 · Claims lenses | One figure, three frames over the released stages, on the cobalt surface; small multiples without JS | Scrollytelling with pinned steps | §7.6 asks for buttons, previous/next and a text version; scroll-driven steps hide content | Vertical layout is long on phones | Lens tests (no digits, valid frames, live caption) |
| G2 · role map | Disclosure in *Contribution and scope*, restating released text | A new “My role” section | Keeps the case grammar; no new claims | New copy needs owner approval | Role tests; axe with it open |
| G2 · rail | Sticky float in the left gutter at ≥ 90rem; scroll-measured `aria-current` | Grid relayout of the article | No reflow of the text column | Only where the gutter fits | Rail test at 1440 and 1024 |
| G5 · bundles | Keep zod out of page bundles (`frames.ts`) | Run the schema check in the browser | It added 26 KB gzipped to every case page | The browser checks structure only; the full schema runs in tests | Chunk sizes below |
| Pre-existing fix | Let evidence-thread labels wrap (`flex: 0 1 auto`) | Leave it | The Claims page scrolled sideways at 320 px with 200% text, on the base too | — | Reflow test |

## G5 · Validation

**Checks run** (repository-pinned Node, existing lockfile):

- `npm run build`: passed.
- Full Playwright suite (`--project=chromium`), first run: 422 passed, 1 skipped, 2 failed. Both failures were `/system/` overflowing at 320 px with 200% text, caused by the new specimens' grid minimum; fixed. The final run is recorded in the pull request.
- `tests/construction.spec.ts` (29 tests), `design-system`, `reading-browser`, `palette`, `interactions` and `dec09-homepage`: all pass after the fixes.
- Employer-name scan, `npm run check:deploy`: recorded in the pull request.

**Browser journeys** (recorded as video; held privately for review, not committed): home → Work → Claims → three lenses → *Source: How I know* → Back → Back → Back, at desktop 1440, phone 390, reduced motion, and keyboard only. In all four: no page errors; Back returned to the exact scroll position (for example, 9380 px before and after); the rail marked “How I know” on arrival; the hero came back in the same mode it left.

**Lab performance** (local Worker, same machine and browser, median of five loads; base `e89dbc7` vs this branch; not field data):

| Profile | Route | LCP ms | CLS | TBT ms | Transfer KB gz | JS KB gz |
|---|---|---|---|---|---|---|
| Desktop 1440 | `/` | 172 → 168 | 0 → 0.0018 | 0 → 0 | 226.6 → 264.7 | 89.0 → 95.2 |
| Desktop 1440 | Claims | 192 → 208 | 0 → 0 | 16 → 25 | 225.3 → 233.2 | 88.9 → 92.6 |
| Phone 390, 4× CPU | `/` | 260 → 308 | 0 → 0 | 83 → 54 | 226.6 → 259.4 | 89.0 → 89.9 |
| Phone 390, 4× CPU | Claims | 360 → 424 | 0 → 0 | 246 → 309 | 225.3 → 233.2 | 88.9 → 92.6 |

Homepage transfer grows by the 35 KB gzipped still, while the HTML shrinks by 3.5 KB without the inline cosmos. Desktop adds about 6 KB of deferred renderer code; phones download none. The Claims page adds 3.6 KB gzipped of JavaScript for the lenses, role map and rail. Every figure is inside the handoff's budgets (still ≤ 200 KB; deferred enhancement ≤ 50 KB; no renderer in eager routes). The Claims page's main-thread time rises under 4× CPU throttling (TBT +63 ms); that cost is real and is reported here rather than hidden. The small homepage CLS comes from the viewpoint buttons appearing after hydration.

**Not established by these checks:** A06 (Deco and colour fidelity) and A13 (whether readers recognize the distinction and the recurring capability) need owner review and moderated sessions. Screen-reader passes with real assistive technology were not run; axe and keyboard checks are not WCAG conformance.

## For owner review

1. The Threshold as the homepage figure, replacing the hero cosmos (conflict 1), and its composition and colour (A06).
2. New public copy, all restating released case text: the lens titles, propositions, text versions and caveats (`src/content/case-lenses.ts`); the role map rows (`src/content/case-roles.ts`); the `FIG ·` captions.
3. The specimens on `/system/#construction` (S01–S05) as the material and geometry vocabulary.

## Backlog: G3–G4 (assessed, not built)

The handoff asks that the slice be evaluated before the architecture spreads, so these are proposals.

- **G3 · Career Thread method lens.** `src/design/CareerThread.tsx` draws chronology only: eras, proof points and the next step. A method lens could be drawn from released data alone (`methodsOf` in `src/content/capabilities.ts`): each method's cases placed on the same thread, so a reader sees a method recur across eras. It must say “the same method appears in”, never “transferred to”, because no cross-domain transfer is documented. Acceptance: a reader names one recurring capability and two supporting cases (a moderated task with recorded results).
- **G4 · Case-specific representations** (§7.6): Brand trust, agreement versus reported influence (aligned comparison, no causal claim); AI accessibility, automated check versus situated human review (two-column decomposition, not “automation fails”); Vote Huntsville, only the approved participation ≠ access distinction. Each needs released data checked and owner approval of new copy.
- **G4 · Threshold anchors** (§7.5): end the withdrawal on four anchors aligned with the featured list, or a bounded transition into it.
- **G4 · Static exports** for publishing (§G4), derived from the same recipes, as a separate candidate.

## Rollback

Everything is on one branch, in reviewable commits, and nothing is deployed. To roll back, close the pull request. To roll back after a merge, revert its merge commit. No data migration, no content change and no new service is involved.
