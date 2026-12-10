# v2.1 G5 · Validation of G3 and G4 together (10 December 2026)

*Gate G5 of the [Unified Website Directive v2.1](PC-WD-02-WEBSITE-DIRECTIVE.md) for the work built under G3 (PR #48) and G4 (PR #49). Both were open for owner review when this was run; the owner merged them afterwards, PR #48 as `ce2847d` and PR #49 as `005f907`. `main` at `005f907` has the validated tree, with one line of the DEC-09 record changed (the G3 gate row). Results are from headless browsers in this container: lab measurements and automated checks, not field data and not a human observation. The v2.1 gate record stays in [DEC-09-WEBSITE-DIRECTIVE-V21.md](DEC-09-WEBSITE-DIRECTIVE-V21.md); this record is a separate file so that it does not touch the one file both pull requests edit.*

## What was validated

| Tree | Commit | Note |
|---|---|---|
| `main`, the baseline (live) | `a6c7253` | |
| G3, PR #48 | `d6745b7` | |
| G4, PR #49 | `095c4df` | |
| Combined candidate | `159ae64`, on branch `claude/g5-validation-1796933045` (for reference, not for merge) | `main`, then G3 (fast-forward), then G4. No code file is changed by both pull requests; they share only the DEC-09 record, resolved as described under *Merge order* |

The combined candidate is what production would serve once both merge, in either order, with that resolution. They merged G3 first; the conflict in #49 was resolved that way (`8c99b74`).

## Results

| Check | Result |
|---|---|
| `npm run build` | Passed: type checks, Vite, prerender of 24 routes, public-artifact audit of 107 files with no fixture or private canaries |
| `npm run check:deploy` | Passed |
| Full suite on Chromium, Firefox, WebKit and mobile WebKit, with the unnamed-employer scan | 1256 passed, 16 skipped, 1 failed: WebKit could not open the intro piece once. A test race, not a site defect; diagnosed and fixed in this pull request (finding 1). The failed test, rerun alone: 12 of 12 |
| axe (WCAG 2.0, 2.1 and 2.2 A and AA rules), 29 routes at 1440 and 375 px, plus two interacted states: About's view by practice area opened, and Enterprise AI's figure switched to *One by one* | 0 violations, on the candidate and on `main` |
| Page and console errors on the same loads | None, on either build |
| Animation frames in the 2 s after a page settles: the homepage, About, Work, Enterprise AI, Claims, Practice, the Observatory and Field Notes | 0 on each, on either build; the homepage entrance settled |
| Sideways scrolling, the same 29 routes at 1440 and 375 px | None, on either build. About's career-history table scrolls inside its own labelled, focusable region, as on `main` |
| V19 homepage shares | Identical to `main` (below): G3 and G4 do not change the homepage's layout |
| Pointer reach of About's career links: every line of each of the 19 links, in the view by time and the view by practice area, in Chromium and WebKit at 1440 and 375 px | Every line reaches its link (see finding 2 for a test-tool note) |
| Recordings at 1440 and 375 px, headless Chromium | About by time; *The same work, by practice area* opened from the keyboard and each area in turn; a case link followed and Back; Enterprise AI's header drawing and its figure switched from the keyboard; Trust's header; the cards on Work. No page errors. Kept with the session's files, not in this repository |
| Public-artifact and privacy scan of the combined build | No employer or vendor names from the private list and no unpublished figures; the site's one image is first-party, with alt text (G4's register test) |

### Performance (lab)

Built JavaScript and CSS, gzip: 494,081 → 494,849 bytes (+768, 0.16%). The largest increases are the engagement chunk (+551 B, the Claims example read from its record), foundation (+155 B), the case header drawings (+171 B) and the practice-area registry (+110 B). Retiring the count removed about 225 B across the interactions, the build index and two stylesheets.

Timing: each build loaded in turn, twice, with Chromium's CPU slowed four times and nothing else running; each figure is the median of three loads.

| Route | LCP, `main` (ms) | LCP, candidate (ms) | CLS, `main` / candidate |
|---|---|---|---|
| `/` | 360, 372 | 308, 368 | 0 / 0 |
| `/about/` | 280, 392 | 372, 272 | 0 / 0 |
| `/investigations/` | 296, 260 | 344, 272 | 0 / 0 |
| `/investigations/enterprise-ai/` | 324, 300 | 440, 292 | 0 / 0 |
| `/investigations/brand-research/` | 388, 388 | 412, 392 | 0 / 0 |
| `/practice/` | 244, 372 | 368, 300 | 0.001 / 0 |

Two runs of the same build differ by up to about 150 ms, more than any difference between the builds, so no difference can be distinguished here. About gains 68 elements (403 → 471): the view by practice area, closed until opened. Real-device LCP, CLS and INP were not measured.

### V19 (unchanged from `main`)

| Width | Hero | Selected work | Capabilities | Experience | Practice and inquiry | Next steps | Page height |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1440 px | 17.3% | 32.2% | 17.7% | 11.6% | 11.3% | 9.9% | 4,900 px |
| 375 px | 15.3% | 31.8% | 25.2% | 9.6% | 8.1% | 10.0% | 7,903 px |

The departures from the nominal shares are the ones already recorded in DEC-09 for owner review.

## Findings

### 1. A test race in WebKit, fixed in this pull request

**Symptom.** In the full run, WebKit's `current intro requires exactly three step actions and a separate Dive` failed once: the piece never opened. Under stress (four workers, six repeats), `the homepage skip link stays out of sight until focused` failed the same way, once in 72.

**Cause.** *Start the sequence* sits far down `/lab/`, its top about 1,600 px from the top of the page. Playwright's click scrolls the button into view and presses its centre in one action. Under load, headless WebKit sometimes hit-tests that press before the scroll has settled: it lands on the list item around the button, WebKit moves focus to `main`, and nothing opens. The instrumented failures showed no DOM change, no error and no layout shift after the press. Measured: 4 failed presses in 120 on six parallel pages; 0 in 120 with two animation frames of settling first; 0 in 120 with a trial press first.

**Fix.** The tests press Start through `pressStart` (`tests/current-intro.spec.ts`), which makes a trial press first (Playwright scrolls to the button and checks it without pressing it) and then the real one. `tests/dec09-homepage.spec.ts` does the same in its two intro tests. Waiting for animation frames was not usable: several of these tests install a fake clock. The page is unchanged.

**Verified.** The two specs on all four browser projects: 55 passed, 2 skipped (as on `main`). Then WebKit and mobile WebKit, six repeats with four workers: 108 passed, 6 skipped, none failed. The test type check passes.

### 2. A note for tests: links that start with visually hidden text

Playwright aims a click at the centre of an element's first layout box. Each proof link on About starts with a visually hidden "Proof: " (1 × 1 px, clipped), so Playwright aims at that hidden box and reports the surrounding list item as covering the link. Readers are not affected: every visible line of all 19 career links reaches its link in Chromium and WebKit at 1440 and 375 px. The prefix has been on `main` since before G3. A test that clicks such a link should aim at its visible text, as the recordings do, rather than force the click.

## V criteria touched by G3 and G4

| ID | Status on the combined candidate |
|---|---|
| V14 | Public-artifact audit passed; full suite on four browser projects, one test race, now fixed |
| V15 | axe passes on 29 routes at two widths and in the interacted states. Manual screen-reader and touch checks not done |
| V16 | No frames after settling; built output +0.16%; lab timing indistinguishable from `main`. Memory and real devices not measured |
| V17 | No comprehension study run. G3 proposes one: five readers, two minutes on About |
| V19 | Unchanged from `main` |

## Changelog

What readers would see after both merge.

G3 (PR #48):
- About: *The same work, by practice area*, a closed view grouping the career's contributions by the practice areas each one's own words show, each with its period and proof.
- Practice and the homepage read the Claims example from the case record. Five restatements now follow the approved record, one repeated claim is gone, and one later-period proof is labelled *Later work:*.

G4 (PR #49):
- Enterprise AI: the figure draws eight alike areas, with no invented group sizes; the count from 38 to 8 is retired; the header drawing and its card are redrawn.
- Trust: the header drawing shows two separate scales with no points. Telematics: the header words follow the case.
- A test for the image and alt register. The profile-cover candidate is private and not published.

## Merge order

PRs #48 and #49 can merge in either order. Whichever merges second conflicts only in `docs/codex/DEC-09-WEBSITE-DIRECTIVE-V21.md`: the gate table's G3 and G4 rows, the G3 and G4 sections, and the owner-review list with *Deferred*. The resolution validated here keeps each row from its own branch, both sections (G3, then G4), G3 as owner-review item 6 and G4 as item 7, and one *Deferred* paragraph naming the §6.5 handoff, the rest of G4, the Observatory experiments, V17, the manual checks and real-device timing. It is resolved by merging `main` into the second branch, not by rebasing.

## Not tested here

- Manual screen-reader, keyboard, touch-device, zoom and motion-comfort checks. Automated checks alone do not establish WCAG conformance.
- V17 comprehension with real readers.
- Real-device LCP, CLS and INP, and Safari on macOS.
- `npm run test:thoughts` and `npm run test:atlas`: G3 and G4 do not change their code.
- The pull requests' Cloudflare preview builds: checked by CI, not loaded here.

## Decisions for the owner

1. PR #48 and PR #49: merged. Their open questions remain in their sections of the DEC-09 record (owner-review items 6 and 7).
2. Accept this pull request: two test files and this record, no change to any page.

## Rollback

This pull request changes two test files, adds this record and one line in the [Codex index](README.md): revert its merge commit. G3 and G4 each revert on their own, as their records describe.
