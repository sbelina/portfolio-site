/**
 * The Threshold (website directive v2.1 §6, candidate T03): one deterministic scene recipe, used by both the
 * prerendered still and the live Canvas renderer, so the two can never disagree.
 *
 * Subject: the helical family (src/construction/helix.ts), two turns long, in world space; a sparse field of points
 * on three spiral arms around the same axis (the lineage of the earlier particle field); and one registered point,
 * `sami-point`, on trajectory h8. The point is symbolic: it stands for the person being introduced, not for any
 * value. Frame: a pinhole camera. The entrance starts far down the family's axis, where the field looks nearly
 * circular, then approaches the fixed point while pitching about the camera's horizontal axis, so the depth and the
 * helical structure the first view concealed come into view. Nothing here is data; it is an expressive mathematical
 * study.
 *
 * Material: identity colour by trajectory index (an explicit, artistic mapping on the mineral ramp), selective
 * illumination from a light inside the channel, a faint registration pass on the brightest marks, and the point in
 * the turn's ember.
 */
import { basis, helixPoint, helixSubject, lerp3, orbitCamera, projectPolyline, simplify, toCamera, projectCamera, type Camera, type HelixFamily, type Vec3 } from './helix'
import { revisionOf, seeded } from './identity'
import type { SubjectRef } from './model'
import { fromOklab, toOklab, type RGB } from './materials'

/** The same family form as specimen 5, in the proportions of the endorsed Threshold reference (T01): more, finer
 *  trajectories over a wider range of radii, two turns. */
export const thresholdFamily: HelixFamily = { count: 42, r0: 18.7, dr: 2.13, dphi: .045, pitch: 18.1, turns: 2 }
/** The art's own coordinate system: every frame is laid out in this viewBox (16:9, the wide hero stage) and sliced to
 *  its container. */
export const VIEW = { width: 1600, height: 900 } as const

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

/** The registered point (directive §6.3): a stable world-space position derived from a trajectory id and a curve
 *  parameter, at the top of h8's first coil near the family's near end. It never moves; only the camera does. */
export const samiPoint = (() => {
  const index = 8, t = Math.PI / 2 - index * thresholdFamily.dphi
  return { id: 'sami-point', trajectoryId: `h${index}`, index, t, position: helixPoint(thresholdFamily, index, t) }
})()

export const thresholdSubject = (() => {
  const helix = helixSubject(thresholdFamily, 360, 'threshold-helix')
  const particles = thresholdParticles()
  const ref: SubjectRef = { id: 'threshold', revision: revisionOf({ family: thresholdFamily, particles: particles.length, seed: 9, point: { trajectory: samiPoint.trajectoryId, t: samiPoint.t } }), evidenceKind: 'artistic', sourceIds: [] }
  return { ref, helix, particles, point: samiPoint }
})()

/** One world-space light inside the channel; the same position in every frame (T01: (.15, .32, .45) × 28.8). */
export const LIGHT: Vec3 = { x: 4.3, y: 9.2, z: 13 }

/**
 * The entrance path (candidate values for owner review, directive §6.3). One eased progression e = smoothstep(p)
 * samples every camera property: distance falls geometrically (d = d0·(d1/d0)^e), pitch about the camera's
 * horizontal axis rises linearly in e, the focal length widens geometrically, and the look target and principal-point
 * offset move from the family's centre to the registered point. The camera stays in front of the family's near end
 * the whole way (tests check it), so the near plane never cuts through the geometry it is approaching.
 *
 * start: far down the axis (pitch 0) through a long lens, so the coils read as a nearly circular field that runs past
 * the frame; end: close to the point, pitched 65° and through a wider lens, so the family's depth and coils show.
 */
export const entrance = {
  start: { distance: 620, pitch: 0, focal: 8.4, look: { x: 0, y: 0, z: 0 } as Vec3, shift: { u: .62, v: .02 } },
  end: { distance: 64, pitch: 65 * Math.PI / 180, focal: 1.55, look: samiPoint.position, shift: { u: .78, v: -.12 } },
} as const

const smooth = (k: number) => { const x = Math.min(1, Math.max(0, k)); return x * x * (3 - 2 * x) }

/** The camera at entrance progress p ∈ [0, 1] (clamped; non-finite input samples the rest pose, never extrapolates).
 *  Pitch is a rotation about the camera's horizontal axis: position = look + d·(0, sin φ, −cos φ), up = (0, cos φ, sin φ). */
export function entranceCamera(p: number): Camera {
  const e = Number.isFinite(p) ? smooth(p) : 1, a = entrance.start, b = entrance.end
  const distance = a.distance * (b.distance / a.distance) ** e, pitch = a.pitch + (b.pitch - a.pitch) * e, focal = a.focal * (b.focal / a.focal) ** e
  const look = lerp3(a.look, b.look, e)
  return { position: { x: look.x, y: look.y + distance * Math.sin(pitch), z: look.z - distance * Math.cos(pitch) }, target: look, up: { x: 0, y: Math.cos(pitch), z: Math.sin(pitch) }, focal, near: 4, shift: { u: a.shift.u + (b.shift.u - a.shift.u) * e, v: a.shift.v + (b.shift.v - a.shift.v) * e } }
}

/** Historical comparison study only (directive §6.4): the superseded withdrawal-first path, from the earlier opening
 *  view out to a nearly side-on one. Not used by the homepage. */
export const withdrawal = {
  opening: { theta: 60 * Math.PI / 180, distance: 213, focal: 2.79, shift: { u: .5, v: 0 } },
  withdrawn: { theta: 84 * Math.PI / 180, distance: 430, focal: 2.4, shift: { u: .2, v: .05 } },
} as const
export function withdrawalCamera(k: number): Camera {
  const s = Number.isFinite(k) ? smooth(k) : 0, a = withdrawal.opening, b = withdrawal.withdrawn, mix = (x: number, y: number) => x + (y - x) * s
  return orbitCamera(mix(a.theta, b.theta), mix(a.distance, b.distance), mix(a.focal, b.focal), { u: mix(a.shift.u, b.shift.u), v: mix(a.shift.v, b.shift.v) })
}

export type Chunk = { id: string; index: number; points: [number, number][]; depth: number; width: number
  /** 0–1: how much light the chunk receives (glow from the channel light, shaded by depth). Drives opacity. */
  exposure: number
  /** 0–1: how much of the light's warmth it takes on (cool pigment at 0, ember and amber at 1). */
  warmth: number
  /** A registration pass: a faint, offset copy of a brightly lit chunk (optical spectral separation). */
  registration?: true }
export type Dot = { id: string; x: number; y: number; r: number; alpha: number; tone: Particle['tone'] }
/** The registered point as seen: screen position and depth, so renderers can draw it in painter's order. */
export type Focal = { id: string; x: number; y: number; depth: number }
export type ThresholdFrame = { revision: string; chunks: Chunk[]; dots: Dot[]; opening: { x: number; y: number } | null; focal: Focal | null }

/** Map normalized camera coordinates (focal units, half-height = 1) into the viewBox. */
const toView = (u: number, v: number) => ({ x: VIEW.width / 2 + u * VIEW.height / 2, y: VIEW.height / 2 - v * VIEW.height / 2 })

const CHUNK = 16
/** Path simplification, in viewBox units (under half a CSS pixel at the hero's size). The still and every live frame
 *  use the same value, so the entrance's last frame and the still are the same marks, and a frame strokes about half
 *  the points it would unsimplified. */
export const TOLERANCE = .4
const step = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const r1 = (n: number) => Math.round(n * 10) / 10, r2 = (n: number) => Math.round(n * 100) / 100

/**
 * Material for one chunk: a darker near foreground, a lit middle around the channel light, a softer far distance.
 * Depth is read relative to the camera's distance from what it looks at, so a long lens far away and a wide lens up
 * close develop the field alike. Exposure only scales visibility; warmth only mixes colour. Neither moves a point.
 */
export function develop(depth: number, toLight: number, reference = 213) {
  const relative = depth / reference
  const glow = Math.exp(-(toLight * toLight) / 2600)
  const foreground = step(.12, .45, relative), distance = 1 - .5 * step(1.3, 4.5, relative)
  return { exposure: r2(Math.min(1, .16 + .5 * foreground * distance + .6 * glow)), warmth: r2(Math.min(1, glow * 1.25)) }
}

/**
 * One frame of the scene for a camera: projected, near-clipped, split into short chunks, and ordered far to near
 * (painter's order). Each chunk carries its depth, exposure, warmth and stroke width, so the still and the Canvas
 * draw exactly the same marks. `tolerance` simplifies each chunk, in viewBox units (both renderers pass TOLERANCE);
 * 0 keeps every point.
 */
export function frameThreshold(camera: Camera, tolerance = 0): ThresholdFrame {
  const b = basis(camera), lightCam = toCamera(LIGHT, camera, b)
  const reference = Math.hypot(camera.target.x - camera.position.x, camera.target.y - camera.position.y, camera.target.z - camera.position.z)
  const chunks: Chunk[] = [], shift = camera.shift ?? { u: 0, v: 0 }
  // Called once per frame of the entrance, so it works in place: each run is mapped to the viewBox once, and chunks
  // are index ranges over it (no copies, no path strings; the still writes its own, see stillSvg).
  for (const trajectory of thresholdSubject.helix.trajectories) {
    const runs = projectPolyline(trajectory.points, camera)
    let c = 0
    for (const run of runs) {
      const screen = run.map(p => toView(p.u, p.v))
      for (let start = 0; start < run.length - 1; start += CHUNK) {
        const end = Math.min(run.length, start + CHUNK + 1)
        let outside = true
        for (let i = start; outside && i < end; i++) { const p = screen[i]; outside = p.x < -60 || p.x > VIEW.width + 60 || p.y < -60 || p.y > VIEW.height + 60 }
        if (outside) continue
        let sum = 0
        for (let i = start; i < end; i++) sum += run[i].depth
        const depth = sum / (end - start)
        // Distance to the light, measured in camera space (a rigid transform, so it equals the world distance).
        const mid = run[start + Math.floor((end - start) / 2)]
        const toLight = Math.hypot((mid.u - shift.u) * mid.depth / camera.focal - lightCam.x, (mid.v - shift.v) * mid.depth / camera.focal - lightCam.y, mid.depth - lightCam.z)
        const kept = tolerance > 0 ? simplify(screen.slice(start, end), tolerance) : screen.slice(start, end)
        const points = kept.map(p => [r1(p.x), r1(p.y)] as [number, number])
        const material = develop(depth, toLight, reference)
        const chunk: Chunk = { id: `${trajectory.id}-${c++}`, index: trajectory.index, points, depth, width: r1(Math.min(3, Math.max(.9, 1.4 * reference / depth))), ...material }
        chunks.push(chunk)
        if (material.warmth > .55) {
          const offset = points.map(([x, y]) => [r1(x + 1.6), r1(y - 1.1)] as [number, number])
          chunks.push({ ...chunk, id: `${chunk.id}-r`, points: offset, exposure: r2(material.exposure * .35), warmth: 0, width: r1(chunk.width * .8), depth: depth + .01, registration: true })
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
  const seen = projectCamera(toCamera(samiPoint.position, camera, b), camera)
  const focal = seen ? { id: samiPoint.id, ...(({ x, y }) => ({ x: r1(x), y: r1(y) }))(toView(seen.u, seen.v)), depth: seen.depth } : null
  return { revision: thresholdSubject.ref.revision, chunks, dots, opening: lit ? toView(lit.u, lit.v) : null, focal }
}

/** Identity binding (an explicit, artistic mapping): trajectory index → position on the cool mineral ramp. The light
 *  then mixes in warmth from the thermal-inspired ramp. Neither colour stands for a value. */
export const trajectoryTone = (index: number) => .2 + .52 * index / (thresholdFamily.count - 1)
export const WARM = { ramp: 'thermal', from: .62, to: .86 } as const

/** Where the art is anchored when its container crops it (CSS object-position: 70% 45%). Keeps the point in view. */
export const ALIGN = { x: .7, y: .45 } as const
/** How the viewBox is cropped into a container (object-fit: cover at ALIGN), so Canvas pixels match the still. */
export function sliceTransform(width: number, height: number) {
  const scale = Math.max(width / VIEW.width, height / VIEW.height)
  return { scale, dx: (width - VIEW.width * scale) * ALIGN.x, dy: (height - VIEW.height * scale) * ALIGN.y }
}

export type ThresholdAnchors = { mineral: readonly RGB[]; thermal: readonly RGB[]; spectral: readonly RGB[]; ground: RGB; dust: RGB; bright: RGB; point: RGB }

const at = (anchors: readonly RGB[], t: number) => { const n = anchors.length - 1, x = Math.min(1, Math.max(0, t)) * n, i = Math.min(n - 1, Math.floor(x)); return mixOklab(anchors[i], anchors[i + 1], x - i) }
function mixOklab(a: RGB, b: RGB, k: number): RGB { const p = toOklab(a), q = toOklab(b); return fromOklab([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]) }

/** The developed colour of a chunk: cool identity pigment, warmed by the light; registration passes are cool cyan. */
export function chunkColour(chunk: Chunk, anchors: ThresholdAnchors): RGB {
  if (chunk.registration) return at(anchors.spectral, .36)
  return mixOklab(at(anchors.mineral, trajectoryTone(chunk.index)), at(anchors.thermal, WARM.from + (WARM.to - WARM.from) * chunk.warmth), chunk.warmth)
}

/** The light's own colours: amber at its centre, ember at its edge (thermal-inspired ramp; not a temperature). */
export const lightColours = (anchors: ThresholdAnchors) => ({ warm: at(anchors.thermal, .8), ember: at(anchors.thermal, .64) })

/** The light's glow radius, in viewBox units. */
export const GLOW = 420

/** The point's mark, constant on screen (it is a symbol, not a body with size): a solid ember disc inside a thin ring
 *  separated by a sliver of ground, so it reads in monochrome too. */
export const pointMark = (point: Focal) => ({ x: point.x, y: point.y, disc: 6.5, ring: 13, gap: 9 })
const pointSvg = (mark: ReturnType<typeof pointMark>, colour: string, ground: string) =>
  `<g data-focal="sami-point"><circle cx="${mark.x}" cy="${mark.y}" r="${mark.gap}" fill="${ground}"/><circle cx="${mark.x}" cy="${mark.y}" r="${mark.ring}" fill="none" stroke="${colour}" stroke-width="1.5"/><circle cx="${mark.x}" cy="${mark.y}" r="${mark.disc}" fill="${colour}"/></g>`

/** A colour as #rrggbb, which both the still (SVG) and the live renderer (Canvas) use. */
export const hex = (rgb: RGB) => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('')

/**
 * The still: the same frame, written as a standalone SVG (an image asset, so it cannot read CSS variables). The
 * build passes colours read from src/design/tokens.css through scripts/palette.ts; nothing here is a literal.
 */
export function stillSvg(frame: ThresholdFrame, anchors: ThresholdAnchors): string {
  const o = frame.opening, light = lightColours(anchors), warm = hex(light.warm), ember = hex(light.ember), ground = hex(anchors.ground)
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW.width} ${VIEW.height}" data-revision="${frame.revision}"><rect width="${VIEW.width}" height="${VIEW.height}" fill="${ground}"/>`]
  if (o) parts.push(`<defs><radialGradient id="l" cx="${r1(o.x)}" cy="${r1(o.y)}" r="${GLOW}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${warm}" stop-opacity=".34"/><stop offset=".3" stop-color="${ember}" stop-opacity=".1"/><stop offset="1" stop-color="${ground}" stop-opacity="0"/></radialGradient></defs><rect width="${VIEW.width}" height="${VIEW.height}" fill="url(#l)"/>`)
  for (const dot of frame.dots) parts.push(`<circle cx="${dot.x}" cy="${dot.y}" r="${dot.r}" fill="${hex(dot.tone === 'bright' ? anchors.bright : anchors.dust)}" opacity="${dot.alpha}"/>`)
  parts.push('<g fill="none" stroke-linecap="round">')
  const point = frame.focal, mark = point ? pointMark(point) : null
  let placed = false
  for (const chunk of frame.chunks) {
    // Painter's order: the point is drawn among the chunks at its own depth, so nearer coils pass in front of it.
    if (mark && !placed && chunk.depth < point!.depth) { parts.push('</g>', pointSvg(mark, hex(anchors.point), ground), '<g fill="none" stroke-linecap="round">'); placed = true }
    parts.push(`<path d="M${chunk.points.map(([x, y]) => `${x} ${y}`).join('L')}" stroke="${hex(chunkColour(chunk, anchors))}" stroke-width="${chunk.width}" stroke-opacity="${chunk.exposure}"/>`)
  }
  parts.push('</g>')
  if (mark && !placed) parts.push(pointSvg(mark, hex(anchors.point), ground))
  parts.push('</svg>')
  return parts.join('')
}
