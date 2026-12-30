import type { ScrollPosition as Orbit } from './follow-scroll'
import { BASE_Y, BED_STRIDE, LEAD_PHASE, LEAD_TURNS, SPIN, SPIRAL_PITCH_LIMIT, TONE, spiralPointAt, spiralProjector, windingAt, type SpiralDetail, type SpiralModel, type SpiralSink, type SpiralView } from './living-spiral'
import type { Stage } from './living-field'

const unit = (value: number) => Math.max(0, Math.min(1, value))
const ease = (value: number) => { const x = unit(value); return x * x * (3 - 2 * x) }

/** Follow the part of the page where the drawing is in view. On a stacked
 * page let the opening enter first. On a wide screen start with the first scroll. */
export function orbitProgress(top: number, height: number, viewport: number, scroll: number) {
  const start = Math.min(top + scroll, Math.max(viewport - height * .85, viewport * .36))
  return unit((start - top) / Math.max(1, start + height * .10))
}

/** An oblique view of the illuminated mouth at entry. The first approach
 * yields to scrolling, and resolves to the same close-up at every speed. */
export function heroTravel(scroll: number, seconds: number) {
  const arrival = .32 + .27 * ease(seconds / 2.25)
  return arrival + (1 - arrival) * scroll
}

const bank = (progress: number) => ease(progress / .32) * (1 - ease((progress - .485) / .31))

/** Pan with the oblique rim so the illuminated edge clears the sides. On
 * departure the closing ring stays below the compact site header. */
export function frameOrbit(stage: Stage, at: number) {
  // Tall stages are limited by width once the mouth turns towards us.
  stage.scale -= Math.max(0, stage.scale - stage.width * .376) * ease(at / .32)
  const span = stage.scale / .4
  stage.cx += span * .13 * bank(at)
  stage.cy += span * (.115 * ease((at - .8) / .2) - .13 * ease((at - .09) / .26) * (1 - ease((at - .55) / .32)))
}

/** Approach the open end, then draw back. Manual rotation and the forward
 * strand clock belong to the visitor's view, never to the scroll offset. */
export function orbitView(view: SpiralView, { progress }: Orbit): SpiralView {
  if (!progress) return view
  const turn = ease(progress / .85)
  const approach = bank(progress)
  return {
    ...view,
    roll: .74 * approach,
    winding: view.inquiry && view.lens === 'structure' && !view.zone ? 4.6 * ease(progress) : 0,
    pitch: Math.max(-SPIRAL_PITCH_LIMIT, view.pitch - 1.58 * turn),
    yaw: view.yaw + 2.35 * progress,
    zoom: view.zoom * (1 + .14 * approach + .035 * turn - .40 * ease((progress - .71) / .29)),
  }
}

/** Optical dust, drawn from the spiral's existing seeded bed. The particles
 * fall into the plane of its wide rim. Their bearings follow the camera and
 * their own orbital clock. They carry no destination or evidence information. */
export function drawOrbit(model: SpiralModel, view: SpiralView, stage: Stage, sink: SpiralSink,
  detail: SpiralDetail, orbit: Orbit, trails: Float64Array) {
  const at = orbit.progress
  if (!at) return
  const project = spiralProjector(view, stage), p = new Float64Array(4), q = new Float64Array(3)
  const gather = ease((at - .12) / .84), light = ease(at / .24)
  const tail = Math.max(-.045, Math.min(.045, orbit.speed * .014))
  const rim = BASE_Y - .11
  const size = Math.max(.65, Math.min(1.3, stage.scale / 185))
  // Add light in the same plane as the dust. Reuse the trail buffer
  // before filling it with streaks. The rim comes into focus last.
  const glow = ease((at - .54) / .43)
  if (glow) {
    const n = detail.ringSamples
    for (let j = 0; j <= n; j++) {
      const angle = j * 2 * Math.PI / n
      project(.97 * Math.cos(angle), rim, .97 * Math.sin(angle), p)
      trails[2*j] = p[0]; trails[2*j+1] = p[1]
    }
    sink.line(trails, n + 1, TONE.measure, 14 * size, glow * .045)
    sink.line(trails, n + 1, TONE.measure, 4 * size, glow * .14)
    sink.line(trails, n + 1, TONE.core, size, glow * .72)
  }
  // A quarter of the dust winds in along the lead. Same seeds in both directions.
  const climb = ease((at - .04) / .96)
  const head = .12 + .76 * climb, length = .115 + .13 * Math.sin(Math.PI * climb)
  const clock = LEAD_PHASE + view.t * SPIN
  const flow = 1 - ease((at - .59) / .21)
  const edgeLight = (x: number, y: number) =>
    ease(Math.min(x, stage.width - x, y, stage.height - y) / (stage.scale * .29))
  let count = 0
  const particles = stage.width < 480 ? Math.ceil(detail.bed * .6) : detail.bed
  for (let i = 0; i < particles; i++) {
    const o = i * BED_STRIDE, distance = model.bed[o], height = model.bed[o + 2]
    if (view.winding && i % 4 === 0) {
      // At rest the grains rise along the lead. As the visitor leans in,
      // the scroll position gathers them at the aperture.
      // Bunch a few grains together to make a travelling highlight.
      const seed = i / particles
      const phase = (view.t * .16 + seed ** 2) % 1
      const h = (head + height * length) * (1 - flow) + phase * flow
      const offset = (model.bed[o + 1] - Math.PI) * .124 * (1 - flow * (1 - seed))
      const spread = 1 + .40 * (distance - .56) * (1 - flow * (1 - seed))
      const theta = clock + LEAD_TURNS * h + windingAt(view, h) + offset
      spiralPointAt(view, h, theta, spread, 0, q)
      project(q[0], q[1], q[2], p)
      const hot = Math.abs(height) < .32
      const intensity = 1 - flow + flow * Math.min(1, 12 * phase, 12 * (1 - phase))
      sink.dot(p[0], p[1], size * (.48 + model.bed[o + 3] * .62) * p[3], hot ? TONE.core : TONE.turn,
        light * edgeLight(p[0], p[1]) * intensity * (.27 + .62 * (1 - Math.abs(height))))
      if (Math.abs(tail) > .002 && i % 3 === 0) {
        const k = 4 * count++
        trails[k] = p[0]; trails[k+1] = p[1]
        const before = unit(h - tail * .52)
        spiralPointAt(view, before, clock + LEAD_TURNS * before + windingAt(view, before) + offset, spread, 0, q)
        project(q[0], q[1], q[2], p)
        trails[k+2] = p[0]; trails[k+3] = p[1]
      }
      continue
    }
    const radius = .96 + (distance - .12) * (1.15 - 1.12 * gather)
    const rate = model.bed[o + 5] / (distance + .45)
    const angle = model.bed[o + 1] - rate * (view.t * .18 + at * 1.7)
    const y = rim + height * (.78 - .76 * gather)
    project(radius * Math.cos(angle), y, radius * Math.sin(angle), p)
    const x = p[0], screenY = p[1]
    const falloff = edgeLight(x, screenY)
    const bright = model.bed[o + 4] === TONE.core
    sink.dot(x, screenY, size * (.30 + model.bed[o + 3] * .55), bright ? TONE.turn : TONE.silver,
      light * falloff * (bright ? .82 : .42 + .18 * gather))
    if (falloff > .5 && Math.abs(tail) > .002 && i % 3 === 0) {
      const before = angle + tail * (2.35 + rate * 1.7)
      project(radius * Math.cos(before), y, radius * Math.sin(before), p)
      const k = 4 * count++
      trails[k] = x; trails[k+1] = screenY; trails[k+2] = p[0]; trails[k+3] = p[1]
    }
  }
  if (count) sink.marks(trails, count, TONE.measure, .7 * size, light * .34)
}
