/**
 * Local choreography (website directive v2.1, §§2.2, 6.2 and 9.3): one normalized progression `p ∈ [0, 1]` drives a
 * surface's camera, its material and the revelation of its text, so nothing runs on a separate clock. A beat names
 * existing DOM content (never new copy), the window of the progression in which it enters, and how it enters.
 *
 * Presentation only: sampling a choreography never changes a subject, a frame or any content. Pure functions, no
 * DOM and no dependencies, so the sampler is deterministic (same progress, same result) and testable on its own.
 */

/** mask: a moving aperture uncovers the whole block; registration: a mark is drawn beside content that was already
 *  there (emphasis, not revelation); occlusion: the art moves out from in front of it; none: present from the start. */
export type Reveal = 'none' | 'mask' | 'occlusion' | 'registration'

export type Beat = {
  id: string
  /** Existing DOM ids the beat reveals or emphasizes. */
  contentIds: readonly string[]
  purpose: string
  /** A persistent world or figure identity the beat is about (e.g. the Threshold's `sami-point`). */
  focalId?: string
  /** The window of the shared progression in which the beat enters: ordered, inside [0, 1]. */
  enter: readonly [number, number]
  reveal: Reveal
  /** A frame the beat corresponds to, by reference; a beat never mutates a frame or its source. */
  frameId?: string
}

export type Choreography = {
  id: string
  kind: 'editorial' | 'observational' | 'explanatory' | 'model'
  /** optional-entry: may start once on its own, interruptible, never a gate; native-scroll: follows the reader's
   *  scroll; explicit: starts only when the reader asks. */
  trigger: 'optional-entry' | 'native-scroll' | 'explicit'
  beats: readonly Beat[]
  restFrameId: string
  /** Everything the settled, immediately usable state shows: the content every beat names. */
  finalContentIds: readonly string[]
}

/** ready: nothing has moved; running: progressing; settled: reached rest; skipped: the reader or a guard settled it
 *  early; failed: the renderer or the timeline could not run (the rest state shows). All but `running` are at rest. */
export type ChoreographyState = 'ready' | 'running' | 'settled' | 'skipped' | 'failed'

/** The one easing used for presentation: smoothstep, symmetric and bounded. */
export const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k) }

/**
 * Fails closed. A choreography is valid when beat ids and content ids are unique, every window is finite, ordered and
 * inside [0, 1], beats enter in order, and the settled state names exactly the content the beats name.
 */
export function checkChoreography(choreography: Choreography): string[] {
  const problems: string[] = []
  const ids = new Set<string>(), content = new Set<string>()
  let previous = -Infinity
  for (const beat of choreography.beats) {
    if (ids.has(beat.id)) problems.push(`${beat.id}: duplicate beat id`)
    ids.add(beat.id)
    const [start, end] = beat.enter
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end > 1 || start > end) problems.push(`${beat.id}: window must be ordered inside [0, 1]`)
    if (start < previous) problems.push(`${beat.id}: beats must enter in order`)
    previous = start
    if (!beat.contentIds.length) problems.push(`${beat.id}: a beat names the content it reveals`)
    for (const id of beat.contentIds) { if (content.has(id)) problems.push(`${beat.id}: ${id} belongs to two beats`); content.add(id) }
  }
  const final = new Set(choreography.finalContentIds)
  if (final.size !== content.size || [...content].some(id => !final.has(id))) problems.push(`${choreography.id}: the settled state must name exactly the beats' content`)
  return problems
}

/**
 * How far each beat has entered at progress `p` (0 = not yet, 1 = complete), eased. Cumulative and monotonic: a
 * later `p` never un-reveals a beat. A beat with `reveal: 'none'` is always complete. Non-finite progress samples the
 * settled state, so a broken clock can only show everything.
 */
export function sampleBeats(choreography: Choreography, p: number): Record<string, number> {
  const progress = Number.isFinite(p) ? Math.min(1, Math.max(0, p)) : 1
  const sample: Record<string, number> = {}
  for (const beat of choreography.beats) {
    const [start, end] = beat.enter
    sample[beat.id] = beat.reveal === 'none' ? 1 : end <= start ? (progress >= end ? 1 : 0) : ease((progress - start) / (end - start))
  }
  return sample
}
