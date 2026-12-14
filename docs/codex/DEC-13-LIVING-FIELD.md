# DEC-13 · The living field on the homepage (PC-EX-01 integration)

*13 December 2026. Review candidate on branch `claude/living-field-integration`, built on `research/pc-ex-01-system-language` (7c76766), which sits on main 33a83bc. Not merged, not deployed. The owner approves by merging; nothing here verifies a claim or approves new copy.*

## What was asked

The owner asked to continue from `experiments/pc-ex-01/living-field/` and follow the integration gate in its README: keep the candidate as a review candidate; preserve AGENTS.md, the adopted content, evidence and publication safeguards, and the Observatory's four-action intro; replace the candidate's hand-written directory with the route registry, keeping ids, content and relationships; show only confirmed navigation membership (Observatory → Atlas) as a factual edge; use the existing tokens, fonts and native navigation; keep the full reading homepage, its section priorities, and its no-JavaScript and deep-link behavior; port the geometry and lifecycle into a renderer-independent adapter in the Phase II language, with ephemeral numbers kept apart from immutable snapshots and no per-frame React state; preserve the visual character; test 1440 and 375 for keyboard, touch, hitboxes and overlap across motion, pause and failure, low data, restoration, weather failure and privacy; verify main and production; run the pinned checks; benchmark Canvas against WebGL; and review the exact revision before any merge.

The standalone candidate (`experiments/pc-ex-01/living-field/index.html`, blob 98090c3b…) is unchanged and stays outside the build.

## What was built

| Layer | Where | What it does |
|---|---|---|
| Route registry | `src/content/site-map.ts` | One place for the menu (stable ids: `investigations`, `practice`, `writing`, `observatory`, `about`, `collaborate`, `contact`), the Experiments section's members, and the approved descriptions of the foundation pages, the Work collection and the Atlas. The menu, page metadata, prerender and Atlas build now read it; their output is byte-for-byte what it was. |
| Field content | `src/content/landing-field.ts` | The field's destinations: the menu in order, then the Atlas of Inquiry (the one section member the candidate marks), each with its page's own approved description. The one stated relationship, `observatory → atlas` (*contains*), is read from the registry's section membership. Lens names and lines, and every line a reader is told about the field. |
| System language | `src/construction/system.ts` | The Phase II language (`experiments/pc-ex-01/phase2/language.ts`) reconciled with the construction modules: `Snapshot` (schema 2, content revision via `revisionOf`, parent, branch), entities with signals that carry an evidence kind and sources, links that carry a space (`semantic`, `simulated`, `spatial`), evidence and a rationale. `snapshot()` fails closed and freezes; `observe()` is the only way an observed signal enters, as a child revision. Time is not in a snapshot: animation time is view state. |
| Recipe | `src/construction/living-field.ts` | The candidate's geometry, ported exactly (seed 7171; three systems; 68 filaments and 1,450 dust particles each; 900 ambient particles; 24 bridges, one brighter). `livingFieldSubject` builds the immutable subject (every geometric signal *artistic*; each destination's address *schematic*, sourced to the registry); `fieldModel` reads it once into typed arrays; `renderField` and `renderPoints` walk one frame into a sink, from a `FieldView` (time, camera, lens, detail, conditions) that is never written back. Label placement, the weather encoding and the material are here too. Pure TypeScript, no DOM. |
| Renderer | `src/design/living-field-canvas.ts` | Canvas 2D, loaded after the page is readable. Colors are read from the tokens at mount. Draws continuously only while motion is allowed, the tab is visible and the figure is on screen. A frame budget steps down on slow devices: fewer pixels, then light detail, then a pause, each recorded in `data-cause`. |
| Component | `src/design/LivingField.tsx`, `living-field.css` | The figure, its destinations as real links (the same anchors are the list without JavaScript and the labels on the live field), the console (lenses, pause, reset, rotate, scale, detail, weather) and the inspector. React holds only the visitor's choices. |
| Still | `scripts/prerender.tsx` → `/art/living-field-rest.svg` | The rest frame from the same subject and recipe, colored from the tokens: 224 KB, 68 KB compressed. |
| Weather | `worker/conditions.ts`, `src/design/living-field-weather.ts` | `/api/conditions` on this site's Worker (see below). |

### Weather, privacy and bounds

The browser asks only this site. `?place=madison` returns the latest observation at KMSN; `?lat=..&lon=..` takes a location the visitor chose to share, rounded in the browser to two decimals (about a kilometer) and checked again by the Worker, which finds the nearest NWS station. Outside NWS coverage the answer is *unsupported*, never someone else's weather. Only GET and HEAD; exact parameter formats; at most three upstream requests, each limited to 4 seconds and 200 KB, from `api.weather.gov` only; values kept only in the expected unit (°C, %, km/h), otherwise null; point and station lookups cached at the edge for a day, observations for ten minutes; Madison answers are publicly cacheable for five minutes, location answers privately. Nothing is logged and no cookie is set; the only thing kept is the edge cache of NWS answers, whose keys hold the rounded coordinates; the response never echoes them. The upstream User-Agent names the application only (`living-field-weather/1.0`). Madison is requested once when the field goes live, unless the visitor's browser asks for less data.

## Reconciliation with the candidate

| Candidate | Production | Why |
|---|---|---|
| A hand-written directory of eight routes with its own one-line descriptions | The registry's menu plus the Atlas, with the same eight ids; labels are the menu's (*Work*, *Notes*, *Experiments* for the candidate's *Investigations*, *Field Notes*, *Observatory*); descriptions are each page's approved search description | The gate: one route registry, exact ids, approved content only. **Owner check:** the menu labels on the field. |
| Points linked to `#id` entries in a reading directory | Points are links to the pages themselves | Native navigation. |
| Read mode, a reading directory, *Prefer a conventional reading view?*, *Explore investigations* | Not carried. The homepage itself is the reading view; *Skip past the field* goes to Selected investigations | "Preserve the full reading homepage"; no second copy of the site's content. |
| Hero lines: the guiding principle, and *Explore a point. Change your lens. Follow a relationship.* | The hero's words are unchanged. The hint opens the inspector's orientation. The guiding principle stays on About | DEC-08 places the guiding principle on About; "do not remove existing homepage content". **Owner decision:** add the guiding principle to the hero. |
| The bright link "Observatory → Atlas" | A straight line with an arrowhead at the Atlas, drawn only in the Relationships lens, read from section membership; the lens line names it: "Stated here: Atlas of Inquiry is one of the Experiments pages." | Directed, stated, and the only one. |
| Lens lines | Kept, with small edits: the serial comma; "show" for "reveal"; Relationships reworded for the arrowed line; Knowledge: "Registered destinations and their contexts stay put as the field develops." | House style. **Owner review.** |
| Caption "FIELD 01 / LIVING SYSTEMS · EXPRESSIVE MODEL · NOT DATA" | "FIG · Living systems, 8 destinations marked · an expressive model, not data" | `FIG · TYPE · caveat` (deck foundation). |
| System font, literal colors | Spline Sans and Montserrat; the observatory surface's tokens; nine filament hues developed in OKLab from the spectral ramp | AGENTS.md visual system; `tests/palette.spec.ts`. |
| Browser fetches NWS directly | Same-origin Worker, bounded and cached | The candidate's own note: prototype only. |
| Touch drag ignored | Touch turns the field sideways; vertical swipes still scroll the page | Touch parity without trapping scroll. |
| Reduced motion starts paused; Play available | Reduced motion: the field never loops; drag, rotate, scale and lenses each draw one frame | AGENTS.md: motion runs only under `prefers-reduced-motion: no-preference`. **Owner decision** if Play should stay available. |
| Labels held on hover | Held on hover or focus, and placed so they never overlap (nearest free place: the point, then rows and columns around it); every label is at least 44 px tall | Readable targets across motion. |
| Inspector link *All destinations* | Removed | No reading directory; the destinations are already links. |

Kept as authored: three systems, their rates, phases and leans; filament and dust counts; ambient and bridge counts; the brighter bridge; lens effects; Pause, Reset view, Rotate (a 0.28 rad step), Scale 0.7–1.6, Detail full or light; Madison as the default weather; the arrow keys on the field.

## Conflicts with standing decisions (for the owner)

1. **The Threshold is retired as the homepage figure.** Directive v2.1 §6 and handoff T01 gave the hero the Threshold and its bounded entrance; the owner's living-field candidate (12 December) replaces both. AGENTS.md's interface paragraph and positioning note are updated on this branch to say so.
2. **E09, "nothing moves just to decorate".** The field moves continuously while visible. It can be paused, stops off screen and in hidden tabs, never loops under reduced motion, and pauses itself on slow devices. The candidate is the later owner direction; the test that encoded E09 now checks that no CSS animation turns on the homepage.
3. **"Never the Atlas or Observatory" in the hero.** The hero's words still never link there. The field marks every destination, the Experiments section and the Atlas included, as the candidate does; the test is scoped to the words.
4. **Section shares (directive §7.0).** Measured on production and on this build, with JavaScript and the console present:

   | Width | Hero, production | Hero, this build |
   |---|---|---|
   | 1440 | 716 px, 16.5% | 967 px, 21.1% |
   | 375 | 1,098 px, 15.0% | 2,040 px, 24.7% |

   The nominal share is 15%. Above 961 px the console sits under the words and the band keeps one height before and after the field goes live, so nothing below moves. On phones the field and its console follow the words, under the first screen. **Owner decision:** keep the console open on phones, or fold it behind one control.
5. **Location detail.** The candidate names Madison as the default weather. It names a city only, no employer or office.
6. **Image register (DEC-09, G4).** The page's one image is now `/art/living-field-rest.svg` (below); `/art/threshold-rest.svg` is no longer built.
7. **Preview access.** The README asks for an authenticated preview. Branch previews on workers.dev are public and noindex; everything in this build is already public content.

## Subtraction ledger

Removed from the site: the Threshold component, its canvas adapter and entrance controller (`src/design/Threshold.tsx`, `threshold-canvas.ts`, `threshold-entrance.ts`), `threshold.css`, the entrance rules in `motion.css`, the boot script in the homepage head, the hero's `data-beat` and `data-reveal` attributes, and `/art/threshold-rest.svg`.
Removed from the tests: the eleven tests of the Threshold entrance (`construction.spec.ts`) and the hero-beat test (`choreography.spec.ts`), replaced by `tests/living-field.spec.ts` (24 tests) and a check that the retired entrance left nothing behind.
Kept: the Threshold recipe (`src/construction/threshold.ts`, which the profile-cover script still uses) and its tests; `src/construction/choreography.ts`, now tested on fixtures; the ember rule under *See the case studies*.
Not carried from the candidate: Read mode and its directory; the hero's extra lines and *Explore investigations*; direct NWS requests; its font and literal colors; *All destinations*; its own descriptions.
Added: the registry, the field content, the system language, the recipe, the renderer, the component and its stylesheet, the still, the weather route and its client, and a console under the hero (lenses, five tools, weather, inspector). The homepage gains the field's eight links, one image and one same-origin request.

## Image register

| Image | Source | Rights | Alt text |
|---|---|---|---|
| `/art/living-field-rest.svg` | Generated at build time from the site's own construction (`src/construction/living-field.ts`), colored from the tokens | The site's own code; no third-party material | "Three overlapping systems of fine colored filaments and dust on a dark ground, with the site’s destinations marked as points of light." |

*Register note, 13 December: the field studies candidate ([record](DEC-13-FIELD-STUDIES.md#image-register)) adds three generated images on its noindex specimens page; if the owner merges it, the register has four entries.*

## Verification

Ran in this container (Node and lockfile as pinned; Chromium from the environment):

- `npm ci`; `npm run build` (type checks for the app, tools and Worker; public artifact audit passed, 108 files); `npm run check:deploy` (Wrangler dry run).
- Playwright, Chromium, the full suite on the final build: **464 passed**. The first full run found two things, both fixed: the prerendered homepage carried an empty `<canvas>` without JavaScript (a standing test requires none; the canvas now exists only once the renderer mounts), and the palette checks, which read the files git tracks, had not yet seen the new files (once staged, they pass on them). The Atlas (22), studio (11) and inquiry-studio (1) suites pass. WebKit and Firefox are not installed here, and the environment forbids installing them: CI runs both.
- Tests that load the homepage without stubbing the weather route make the test Worker ask api.weather.gov for Madison; here those requests fail (no DNS in this sandbox) and the field keeps its own conditions. In CI they may reach NWS; no test depends on the answer.
- The weather route against a stand-in for api.weather.gov (formats, bounds, units, caching, failures, timeouts, oversized and malformed answers, unsupported places, privacy of the response). Live NWS from the Worker is **not verified**: this sandbox cannot reach api.weather.gov.
- Production: main is 33a83bc; all eight destinations answer 200 on producingcuriosity.com; `/api/conditions` is 404 there until this is deployed.

Measured (headless Chromium, 4 vCPU, software rendering; a simulation, not a device):

- Sustained Canvas, 10 seconds: 60 frames a second at 1440 (full and light detail) and at 375, no step-down.
- CPU throttled (measured again after early judgment was added): at 1440, at 4× and 8×, the field steps to light detail, then pauses and says so. At 375 (pixel ratio 3), at 4× and 6×, it drops density, then detail, and keeps moving (about 27 frames a second at 6×, a median frame of 33 ms, just inside the budget). An earlier run, before the change and on a busier machine, slowed to about 8 frames a second at 6×: these figures move with the machine's load.
- CI's headless WebKit (pixel ratio 2, software painting) draws this canvas at about one or two frames a second. It was what showed that the budget, which first judged only full windows of 24 frames, took many seconds to react on so slow a device; frames are now judged as soon as a few of them take as long as a full window would.
- Bundles: the canvas adapter is a deferred 2.6 KB (compressed) chunk; the recipe and field content, 5.0 KB, load with the homepage.
- **Canvas against WebGL:** no WebGL renderer was built. Canvas holds the frame budget here with room to spare, so this scope does not need one. A comparison on real devices (phones, integrated graphics) remains open, together with the earlier question of the WebGL lens prototype.

Not verified: real devices and touch screens, screen readers and a manual accessibility audit (axe passes on the hero at 1440 and 320 in Chromium), WebKit and Firefox until CI runs, live NWS, and the owner's review of every new line in `src/content/landing-field.ts`.

## Rollback

Revert the merge commit on main; Workers Builds redeploys the previous version. Alternatively, promote the previous version in the Cloudflare dashboard. `/api/conditions` is new and keeps no state; reverting removes it.

## Open decisions

1. Approve the field's copy (`fieldCopy`, the lens lines), its menu labels, and the caption.
2. Add the guiding principle to the hero, as the candidate does, or keep it on About.
3. Keep the console open on phones, or fold it (section shares above).
4. Reduced motion: no loop at all (as built), or an explicit Play.
5. Keep Madison as the default weather, and the automatic request when the field goes live.
6. A real-device comparison of Canvas and WebGL.
