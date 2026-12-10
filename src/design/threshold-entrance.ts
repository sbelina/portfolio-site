/**
 * The homepage entrance (website directive v2.1 §§2.1, 6.2, 8.2; candidate T03): one bounded editorial sequence.
 * The background camera and the foreground text share one progression; previously revealed text stays; the work
 * action is visible and operable from the first paint and only receives emphasis at the end. Copy is the approved
 * copy, in the document's own order: beats name existing ids and never add or reword text.
 *
 * Beat order follows the reading order of the approved layout (identity, purpose, H1, proof, lead, actions). The
 * directive's storyboard proposed capability before evidence; that would make the reveal jump upward on the page,
 * so the proof line (directly under the H1) enters before the paragraph below it. Recorded in the v2.1 decision log.
 */
import type { Choreography } from '../construction/choreography'

/** Strictly wider than 961 CSS px with motion allowed (directive §8.2); a browser that cannot evaluate the range
 *  query reads it as false, so the entrance fails closed. */
export const thresholdMotionQuery = '(width > 961px) and (prefers-reduced-motion: no-preference)'
/** The whole sequence, start to rest. Candidate value for owner review. */
export const ENTRANCE_MS = 4800
/** Once per browser tab: the entrance never replays on Back, reload or a later visit to the homepage in the session. */
export const entranceKey = 'pc-threshold-entrance'
/** If the page's script has not taken over by then, the masks lift and the page rests complete (never a gate). */
export const ENTRANCE_FAILSAFE_MS = 2500
/**
 * The entrance must never cost the page its responsiveness (directive V08, V16): input waits at most one frame, so a
 * frame must stay short. A frame's cost is the longer of its own drawing and the wait since the previous frame (which
 * includes the browser painting it; some engines paint a canvas on the main thread). The first frame has no wait to
 * measure, and the `warmUp` frames after it are not judged (they include compiling and the canvas's first paint).
 * Frames are judged once `window` have been measured, or sooner on a very slow device: as soon as `slowWindow` frames
 * add up to `slowTotalMs` (a device drawing a few frames a second would otherwise finish the entrance before it was
 * judged). When the median frame exceeds `frameMs` (fewer than 15 frames a second: the motion reads as broken, and
 * input can wait that long), the renderer first draws fewer pixels (density 1 instead of up to 1.5, directive §8: "DPR
 * cap initial 1.5, adapt measured"), but only within `densityHelpsMs` (fewer pixels paint up to 2.25 times faster, so
 * beyond about twice the budget it cannot catch up). If frames are still too slow, or slower than that, or any one
 * drawing takes longer than `stallMs`, the entrance gives way at once: the still returns, every block shows, and the
 * figure says why (state "failed", cause "frame-budget").
 */
export const ENTRANCE_FRAME_BUDGET = { frameMs: 66, window: 5, warmUp: 2, slowWindow: 3, slowTotalMs: 660, densityHelpsMs: 132, stallMs: 250 } as const

export const heroEntrance: Choreography = {
  id: 'home-threshold-entrance',
  kind: 'editorial',
  trigger: 'optional-entry',
  restFrameId: 'threshold-rest',
  beats: [
    { id: 'encounter', contentIds: ['pc-hero-identity', 'index-title'], purpose: 'Identity context and the dominant professional H1 establish the proposition.', focalId: 'sami-point', enter: [0, 0], reveal: 'none', frameId: 'threshold-start' },
    { id: 'purpose', contentIds: ['pc-hero-purpose'], purpose: 'The purpose line follows as the approach begins.', enter: [.1, .26], reveal: 'mask' },
    { id: 'evidence', contentIds: ['pc-hero-proof'], purpose: 'The four investigations that show the proposition.', enter: [.3, .46], reveal: 'mask' },
    { id: 'capability', contentIds: ['pc-hero-lead'], purpose: 'The explanatory paragraph: what the practice does, as the pitch discloses depth.', enter: [.5, .68], reveal: 'mask' },
    { id: 'invitation', contentIds: ['pc-hero-work'], purpose: 'The work action receives emphasis; everything earlier stays; the camera settles on the point.', focalId: 'sami-point', enter: [.78, .94], reveal: 'registration', frameId: 'threshold-rest' },
  ],
  finalContentIds: ['pc-hero-identity', 'index-title', 'pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead', 'pc-hero-work'],
}

/**
 * Runs in the homepage's head before first paint (written by scripts/prerender.tsx): decides whether this visit is
 * eligible, so the masked blocks never flash in and out. Eligible means motion allowed above 961 px, no fragment, not
 * a Back or Forward navigation, and not yet seen in this tab. Anything unexpected leaves the page complete.
 *
 * Until the page's script takes over, it also settles the page itself: any pointer, key, wheel or touch input (a
 * press on "Show all" included) lifts the masks at once, and so does the failsafe. Once the controller has claimed
 * the entrance (data-entrance="running"), these listeners do nothing.
 */
export const entranceBootScript = `(function(){try{var d=document.documentElement,k=${JSON.stringify(entranceKey)},n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(location.hash||(n&&n.type==='back_forward')||!matchMedia(${JSON.stringify(thresholdMotionQuery)}).matches||sessionStorage.getItem(k))return;d.setAttribute('data-entrance','pending');var s=function(){if(d.getAttribute('data-entrance')!=='pending')return;d.removeAttribute('data-entrance');try{sessionStorage.setItem(k,'seen')}catch(e){}};['pointerdown','keydown','wheel','touchstart'].forEach(function(t){addEventListener(t,s,{capture:true,passive:true,once:true})});setTimeout(s,${ENTRANCE_FAILSAFE_MS})}catch(e){}})()`
