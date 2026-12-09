/**
 * The Threshold (handoff §7.1, H-A "the illuminated channel"): one deterministic scene recipe, used by both the
 * prerendered still and the live Canvas renderer, so the two can never disagree.
 *
 * Subject: the helical family (src/construction/helix.ts), three turns long, in world space, plus a sparse field of
 * points on three spiral arms around the same axis (the lineage of the earlier particle field and the homepage
 * cosmos). Frame: a pinhole camera. At rest the camera sits just outside the near end of the family and looks
 * down its axis off-centre, so the near coils sweep past the crop and the far end becomes a lit opening in the
 * upper-right third. Withdrawing, the camera dollies back and turns to an oblique view that shows the family's
 * length: the same subject, seen from further away. Nothing here is data; it is an expressive mathematical study.
 *
 * Material: identity colour by trajectory index (an explicit, artistic mapping on the spectral ramp), selective
 * illumination from a light at the far end of the channel, and a faint registration pass on the brightest marks.
 */
import { basis, helixSubject, orbitCamera, projectPolyline, simplify, toCamera, projectCamera, type Camera, type HelixFamily, type Vec3 } from './helix'
import { revisionOf, seeded } from './identity'
import type { SubjectRef } from './model'
import { fromOklab, toOklab, type RGB } from './materials'

/** The same family form as specimen 5, in the proportions of the endorsed Threshold reference (T01): more, finer
 *  trajectories over a wider range of radii, two turns. */
export const thresholdFamily: HelixFamily = { count: 42, r0: 18.7, dr: 2.13, dphi: .045, pitch: 18.1, turns: 2 }
/** The art's own coordinate system: every frame is laid out in this viewBox and sliced to its container. */
export const VIEW = { width: 1000, height: 720 } as const

export type Particle = { id: string; position: Vec3; tone: 'dust' | 'bright' }

export function thresholdParticles(count = 170, seed = 9): Particle[] {
  const random = seeded(seed)
  return Array.from({ length: count }, (_, n) => {
    const onArm = n % 6 !== 0
    const radius = 130 + random() ** .8 * 380
    const arm = (n % 3) * (2 * Math.PI / 3)
    const angle = arm + radius / 160 + (onArm ? (random() - .5) * .5 : random() * 2 * Math.PI)
    const z = (random() - .5) * 900
    return { id: `p${n}`, position: { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, z }, tone: n % 11 === 0 ? 'bright' : 'dust' }
  })
}

export const thresholdSubject = (() => {
  const helix = helixSubject(thresholdFamily, 360, 'threshold-helix')
  const particles = thresholdParticles()
  const ref: SubjectRef = { id: 'threshold', revision: revisionOf({ family: thresholdFamily, particles: particles.length, seed: 9 }), evidenceKind: 'artistic', sourceIds: [] }
  return { ref, helix, particles }
})()

/** One world-space light inside the channel; the same position in every frame (T01: (.15, .32, .45) × 28.8). */
export const LIGHT: Vec3 = { x: 4.3, y: 9.2, z: 13 }

/** Named views, as orbit parameters. Withdrawal is a smooth interpolation between them; nothing else moves the camera.
 *  opening: 60° to the axis, close (the T01 frame); withdrawn: further out and nearly side-on, so the family's
 *  length and its sinusoidal profile come into view. */
export const views = {
  opening: { theta: 60 * Math.PI / 180, distance: 213, focal: 2.79, shift: { u: .5, v: 0 } },
  withdrawn: { theta: 84 * Math.PI / 180, distance: 430, focal: 2.4, shift: { u: .2, v: .05 } },
} as const
export type ViewName = keyof typeof views

const smooth = (k: number) => { const x = Math.min(1, Math.max(0, k)); return x * x * (3 - 2 * x) }

/** The camera at withdrawal progress k ∈ [0, 1] (clamped; out-of-range or non-finite input never extrapolates). */
export function cameraAt(k: number): Camera {
  const s = Number.isFinite(k) ? smooth(k) : 0, a = views.opening, b = views.withdrawn, mix = (x: number, y: number) => x + (y - x) * s
  return orbitCamera(mix(a.theta, b.theta), mix(a.distance, b.distance), mix(a.focal, b.focal), { u: mix(a.shift.u, b.shift.u), v: mix(a.shift.v, b.shift.v) })
}

export type Chunk = { id: string; index: number; d: string; points: [number, number][]; depth: number; width: number
  /** 0–1: how much light the chunk receives (glow from the channel light, shaded by depth). Drives opacity. */
  exposure: number
  /** 0–1: how much of the light's warmth it takes on (cool pigment at 0, ember and amber at 1). */
  warmth: number
  /** A registration pass: a faint, offset copy of a brightly lit chunk (optical spectral separation). */
  registration?: true }
export type Dot = { id: string; x: number; y: number; r: number; alpha: number; tone: Particle['tone'] }
export type ThresholdFrame = { revision: string; chunks: Chunk[]; dots: Dot[]; opening: { x: number; y: number } | null }

/** Map normalized camera coordinates (focal units, half-height = 1) into the viewBox. */
const toView = (u: number, v: number) => ({ x: VIEW.width / 2 + u * VIEW.height / 2, y: VIEW.height / 2 - v * VIEW.height / 2 })

const CHUNK = 16
const step = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const r1 = (n: number) => Math.round(n * 10) / 10, r2 = (n: number) => Math.round(n * 100) / 100

/**
 * Material for one chunk: a dark near foreground, a lit middle around the channel light, a softer far distance.
 * Exposure only scales visibility; warmth only mixes colour. Neither moves a point.
 */
export function develop(depth: number, toLight: number) {
  const glow = Math.exp(-(toLight * toLight) / 2600)
  const foreground = step(70, 230, depth), distance = 1 - .55 * step(380, 760, depth)
  return { exposure: r2(Math.min(1, .1 + .42 * foreground * distance + .62 * glow)), warmth: r2(Math.min(1, glow * 1.25)) }
}

/**
 * One frame of the scene for a camera: projected, near-clipped, split into short chunks, and ordered far to near
 * (painter's order). Each chunk carries its depth, exposure, warmth and stroke width, so the still and the Canvas
 * draw exactly the same marks. `tolerance` simplifies paths for the still (in viewBox units); 0 keeps every point.
 */
export function frameThreshold(camera: Camera, tolerance = 0): ThresholdFrame {
  const b = basis(camera), lightCam = toCamera(LIGHT, camera, b)
  const chunks: Chunk[] = []
  for (const trajectory of thresholdSubject.helix.trajectories) {
    const runs = projectPolyline(trajectory.points, camera)
    let c = 0
    for (const run of runs) {
      for (let start = 0; start < run.length - 1; start += CHUNK) {
        const part = run.slice(start, Math.min(run.length, start + CHUNK + 1))
        const screen = part.map(p => toView(p.u, p.v))
        if (screen.every(p => p.x < -60 || p.x > VIEW.width + 60 || p.y < -60 || p.y > VIEW.height + 60)) continue
        const depth = part.reduce((sum, p) => sum + p.depth, 0) / part.length
        // Distance to the light, measured in camera space (a rigid transform, so it equals the world distance).
        const mid = part[Math.floor(part.length / 2)], shift = camera.shift ?? { u: 0, v: 0 }
        const toLight = Math.hypot((mid.u - shift.u) * mid.depth / camera.focal - lightCam.x, (mid.v - shift.v) * mid.depth / camera.focal - lightCam.y, mid.depth - lightCam.z)
        const kept = tolerance > 0 ? simplify(screen, tolerance) : screen
        const points = kept.map(p => [r1(p.x), r1(p.y)] as [number, number])
        const material = develop(depth, toLight)
        const chunk: Chunk = { id: `${trajectory.id}-${c++}`, index: trajectory.index, d: 'M' + points.map(([x, y]) => `${x} ${y}`).join('L'), points, depth, width: r1(Math.min(2.6, Math.max(.8, 330 / depth))), ...material }
        chunks.push(chunk)
        if (material.warmth > .55) {
          const offset = points.map(([x, y]) => [r1(x + 1.6), r1(y - 1.1)] as [number, number])
          chunks.push({ ...chunk, id: `${chunk.id}-r`, points: offset, d: 'M' + offset.map(([x, y]) => `${x} ${y}`).join('L'), exposure: r2(material.exposure * .35), warmth: 0, width: r1(chunk.width * .8), depth: depth + .01, registration: true })
        }
      }
    }
  }
  chunks.sort((a, z) => z.depth - a.depth)
  const dots: Dot[] = []
  for (const particle of thresholdSubject.particles) {
    const p = projectCamera(toCamera(particle.position, camera, b), camera)
    if (!p) continue
    const { x, y } = toView(p.u, p.v)
    if (x < -10 || x > VIEW.width + 10 || y < -10 || y > VIEW.height + 10) continue
    dots.push({ id: particle.id, x: r1(x), y: r1(y), r: r1(Math.min(2.6, Math.max(.6, 230 / p.depth))), alpha: r2(Math.min(.85, Math.max(.3, 420 / p.depth))), tone: particle.tone })
  }
  const lit = projectCamera(lightCam, camera)
  return { revision: thresholdSubject.ref.revision, chunks, dots, opening: lit ? toView(lit.u, lit.v) : null }
}

/** Identity binding (an explicit, artistic mapping): trajectory index → position on the cool mineral ramp. The light
 *  then mixes in warmth from the thermal-inspired ramp. Neither colour stands for a value. */
export const trajectoryTone = (index: number) => .28 + .3 * index / (thresholdFamily.count - 1)
export const WARM = { ramp: 'thermal', from: .62, to: .86 } as const

/** Where the art is anchored when its container crops it (CSS object-position: 72% 40%). Keeps the opening in view. */
export const ALIGN = { x: .72, y: .4 } as const
/** How the viewBox is cropped into a container (object-fit: cover at ALIGN), so Canvas pixels match the still. */
export function sliceTransform(width: number, height: number) {
  const scale = Math.max(width / VIEW.width, height / VIEW.height)
  return { scale, dx: (width - VIEW.width * scale) * ALIGN.x, dy: (height - VIEW.height * scale) * ALIGN.y }
}

export type ThresholdAnchors = { mineral: readonly RGB[]; thermal: readonly RGB[]; spectral: readonly RGB[]; ground: RGB; dust: RGB; bright: RGB }

const at = (anchors: readonly RGB[], t: number) => { const n = anchors.length - 1, x = Math.min(1, Math.max(0, t)) * n, i = Math.min(n - 1, Math.floor(x)); return mixOklab(anchors[i], anchors[i + 1], x - i) }
function mixOklab(a: RGB, b: RGB, k: number): RGB { const p = toOklab(a), q = toOklab(b); return fromOklab([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]) }

/** The developed colour of a chunk: cool identity pigment, warmed by the light; registration passes are cool cyan. */
export function chunkColour(chunk: Chunk, anchors: ThresholdAnchors): RGB {
  if (chunk.registration) return at(anchors.spectral, .36)
  return mixOklab(at(anchors.mineral, trajectoryTone(chunk.index)), at(anchors.thermal, WARM.from + (WARM.to - WARM.from) * chunk.warmth), chunk.warmth)
}

/** The light's own colours: amber at its centre, ember at its edge (thermal-inspired ramp; not a temperature). */
export const lightColours = (anchors: ThresholdAnchors) => ({ warm: at(anchors.thermal, .8), ember: at(anchors.thermal, .64) })

const hex = (rgb: RGB) => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('')

/**
 * The still: the same frame, written as a standalone SVG (an image asset, so it cannot read CSS variables). The
 * build passes colours read from src/design/tokens.css through scripts/palette.ts; nothing here is a literal.
 */
export function stillSvg(frame: ThresholdFrame, anchors: ThresholdAnchors): string {
  const o = frame.opening, light = lightColours(anchors), warm = hex(light.warm), ember = hex(light.ember), ground = hex(anchors.ground)
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW.width} ${VIEW.height}" data-revision="${frame.revision}"><rect width="${VIEW.width}" height="${VIEW.height}" fill="${ground}"/>`]
  if (o) parts.push(`<defs><radialGradient id="l" cx="${r1(o.x)}" cy="${r1(o.y)}" r="330" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${warm}" stop-opacity=".34"/><stop offset=".3" stop-color="${ember}" stop-opacity=".1"/><stop offset="1" stop-color="${ground}" stop-opacity="0"/></radialGradient></defs><rect width="${VIEW.width}" height="${VIEW.height}" fill="url(#l)"/>`)
  for (const dot of frame.dots) parts.push(`<circle cx="${dot.x}" cy="${dot.y}" r="${dot.r}" fill="${hex(dot.tone === 'bright' ? anchors.bright : anchors.dust)}" opacity="${dot.alpha}"/>`)
  parts.push('<g fill="none" stroke-linecap="round">')
  for (const chunk of frame.chunks) parts.push(`<path d="${chunk.d}" stroke="${hex(chunkColour(chunk, anchors))}" stroke-width="${chunk.width}" stroke-opacity="${chunk.exposure}"/>`)
  parts.push('</g></svg>')
  return parts.join('')
}
