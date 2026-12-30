# Turning the Home spiral with the page

Local review proposal for Producing Curiosity, based on `f739e2e`. Sami requested the movement studied at [Be of DAO](https://be-of-dao.com/). The visual reference informed the response to scrolling, camera turn, particle trails and closing ring. Codex proposed the treatment and implemented it using the existing spiral model. No source, media or branding from that site ships here.

**Question.** Can a visitor see the open end of the same spiral while moving from the introduction to Selected investigations, without losing a place in the page? A forced stop, a clipped turn, moving targets while navigating or a shift in the meaning of the drawing would count against this approach.

## Construction and boundaries

- Home in its default Structure view uses the visible travel of the drawing. On a narrow layout, most of the drawing enters before the turn starts. No extra page height, scroll interception, scroll snapping or delayed access to an investigation.
- A critically damped camera follows the page. The underlying clock and manual turn remain separate. The existing seeded bed supplies optical particles. They orbit at different speeds, stretch briefly with the turn and gather into a rim. The warm thread remains visible. These are artistic marks.
- Showing destinations, choosing a lens or inspecting a zone gives the controls priority. The map and its links share a projection. Pause, reduced motion, the offscreen stop, the frame budget, the still image and direct Read remain in place. The existing controller owns the only animation loop.
- No new library, asset, storage, tracking or weather request. No change to research copy, IDs, relationships, reading order, proof or routes. The extra implementation note in the footer is a generated proposal. This is a homepage adaptation. Gallery navigation remains explicit so that ordinary scrolling never changes the selected investigation.

## Review

| Criterion | Check |
| --- | --- |
| Computational | Verify refresh-rate independence, reversal, depth and settlement. Exercise desktop and phone scrolling, Pause, reading and the public build. |
| Epistemic | The additional layer uses only artistic seeds and time. The orange path and case evidence keep their existing roles. |
| Expressive | Compare the side and axial views. Sami should judge whether the returning thread still reads as one inquiry. |
| Attentional | Does the turning rim guide the eye toward the work or pull attention away from the evidence? Requires human review. |
| Accessibility | Check the still, keyboard reach, touch, zoom, reduced motion and focus separately. Browser tests cannot establish comfort or assistive technology usability. |

Expressive review dimensions for the change. Linguistic uniformity, rhetorical formula and semantic generality are not applicable to the geometry. Authorial presence, structural homogeneity and visual meaning await owner review. Provenance is recorded above. No publication approval or reader outcome is implied.

Rollback is a revert of the local orbit commit. No data migration or configuration change is involved.

## Verification record

- Node 22 with the locked install. Production build, public artifact audit and Wrangler dry run passed. The lazy renderer went from 4.07 to 4.99 kB gzip in these builds.
- The affected Playwright run covered spiral-orbit, home-reading, home-spiral-continuity, dec09-homepage, encounter-controls, experiment-note and palette. Chromium, WebKit and Firefox gave 118 passes and two existing skips for the legacy fixture footer on WebKit and Firefox. The full repository suite was not run.
- Observed the slow-device pause during repeated screen captures. Reduced the number of particles on small canvases and skipped layout of hidden labels. The built-in performance stop remains active. A separate 390 × 844 Chromium touch simulation on the revised build scrolled forward and back from the canvas, opened destinations and retained the viewport width. The demonstration uses a controlled browser clock, so it illustrates the motion without measuring device performance.
- No human accessibility, hardware phone or reader evaluation. No change to the live site.

## Follow-up • Give the hero more presence

Sami wanted the additions retained and the homepage introduction to have more pull. Codex proposed and implemented this second Home camera pass on top of the [inner turn and reading threads](FIGURE-MOTION.md) at `0227993`. It changes the opening composition and the light on the existing drawing. The question for Sami is whether the first turn makes you want to follow that thread into the work while still leaving enough quiet to read the examples.

- **Expression.** A diagonal view exposes the wide end on arrival. Over the first 2.25 seconds of visible animation the camera turns towards that opening. A bright group of grains runs along the orange line. Scrolling gathers them inward and pulls back to the ring. The camera eases out of the diagonal as the circle comes into view. Compare the opening, the first small scroll and the reverse turn at both phone and desktop sizes.
- **Attention.** Increased the size of the name and statement, widened the desktop drawing column and gave the stage more height. Adjusted spacing to keep the first example in the phone viewport. The words, both italic stresses, proof order, links and map controls remain. No overlay, wait to enter, pinned section or automatic page movement. This is separate from the optional piece at the Observatory.
- **Meaning.** No new statement, classification, evidence or selected origin. An early trial coloured one phrase orange. Keeping both phrases in ink leaves the orange in the drawing as an optical mark. The moving grains use seed order to distribute highlights and have no evidentiary meaning.
- **Construction.** The existing renderer uses a camera roll, pan and zoom, with the smaller dimension limiting scale. The initial trial clipped the wide rim. Framing now follows the rim on its way around the axis. The opening and scroll targets meet at one end view, and scrolling can begin at any time. The map still takes priority. The particle count and frame budget remain. The still renderer receives the opening camera so that loading the live view preserves the first angle.
- **Access.** Reduced motion holds the opening angle. The static SVG uses the same projection without the moving particles. Pause keeps the current frame. Direct Read stays available. The review dimensions and human evaluation limits above still apply.

Revert the hero follow-up to return to the previous upright entrance while keeping the additional movement within and beyond the spiral. This proposal has no publication approval.

### Hero verification

- Compared the drawing with its frame through the transition at four proportions. Sampled the surface around the full circumference, including the angled approach and the turn back to the labelled view. Also checked the hero at 18 widths from 320 to 1920 pixels in Chromium. At 390 × 844 the first work example ends at 453 px, the heading ends at 668 px and the drawing enters at 674 px. No horizontal overflow detected.
- The final build prerendered 38 routes. The public audit passed for 142 files. The Worker dry run completed. HTML from 17 routes in the static preview matched the build. The renderer chunk measured 5.46 kB gzip. In a separate Chromium phone simulation, two forward swipes and a reverse swipe scrolled the document, the map opened on tap and the width stayed at 390 px. Under concurrent load the renderer stepped down in pixel density and then detail. The 15.64-second desktop and 9.4-second phone recordings use scripted scrolling and a controlled clock. They show the live camera and make no claim about performance on hardware.
- The focused hero run covered visibility, navigation, lens and form changes, surface geometry, scroll and withdrawal of motion across Chromium, WebKit and Firefox. It passed 59 of 60 checks. The Firefox Pause comparison reported different pixels across a scroll during concurrent recording. After matching the static opening camera, all 15 focused checks for the fallback, phone layout, reduced motion and map passed in the three engines. The static image and the live rendering share the same angle. Their light and detail differ.
- Repeated the same Pause test in Firefox three times on its own. All three passed with the existing pixel tolerance and timing. The discrepancy under load remains unexplained. This was a targeted review. Physical phones, assistive technology, the full repository suite and reader comfort remain unverified.
