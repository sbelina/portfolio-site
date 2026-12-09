/**
 * The helical family (handoff specimen 5): a mathematical specimen, not a model of a career, an organization or any
 * case. One subject, in arbitrary model units:
 *
 *   for i = 0..count-1:  r_i = r0 + dr·i,  φ_i = dφ·i
 *   x = r_i cos(t + φ_i),  y = r_i sin(t + φ_i),  z = pitch·(t − T/2),  t ∈ [0, T],  T = 2π·turns
 *
 * Frames never redraw the paths: they project the same 3D points. `orthographic` is the exact benchmark
 * (u = x cosθ + z sinθ, v = y; θ = 0 end-on circle, θ = 90° side-on sinusoid). `perspective` is a pinhole camera
 * with near-plane clipping, used by the Threshold. Screen y grows downward, so renderers invert v (documented here
 * once, applied in `toScreen`).
 */
import { revisionOf } from './identity'
import type { SubjectRef } from './model'

export type Vec3 = { x: number; y: number; z: number }
export type HelixFamily = { count: number; r0: number; dr: number; dphi: number; pitch: number; turns: number }

/** The favoured specimen 5, exactly as specified. */
export const specimen5: HelixFamily = { count: 24, r0: 42, dr: 2.8, dphi: .05, pitch: 18, turns: 2 }

export const span = (family: HelixFamily) => 2 * Math.PI * family.turns

export function helixPoint(family: HelixFamily, i: number, t: number): Vec3 {
  const r = family.r0 + family.dr * i, phase = t + family.dphi * i
  return { x: r * Math.cos(phase), y: r * Math.sin(phase), z: family.pitch * (t - span(family) / 2) }
}

export type Trajectory = { id: string; index: number; points: readonly Vec3[]; ts: readonly number[] }
export type HelixSubject = { ref: SubjectRef; family: HelixFamily; trajectories: readonly Trajectory[] }

/** The subject: stable ids h0…h{n-1}; the revision is derived from the parameters, so a parameter change is a new
 *  subject (A02) and a frame change is not. `samples` is resolution only: it changes no point's position. */
export function helixSubject(family: HelixFamily, samples = 240, id = 'helix-family'): HelixSubject {
  const ts = Array.from({ length: samples + 1 }, (_, k) => span(family) * k / samples)
  return {
    ref: { id, revision: revisionOf(family), evidenceKind: 'mathematical', sourceIds: [] },
    family,
    trajectories: Array.from({ length: family.count }, (_, i) => ({ id: `h${i}`, index: i, ts, points: ts.map(t => helixPoint(family, i, t)) })),
  }
}

export type UV = { u: number; v: number }

/** Exact orthographic benchmark: rotate about the vertical (y) axis by θ, then drop depth. */
export function orthographic(p: Vec3, theta: number): UV {
  return { u: p.x * Math.cos(theta) + p.z * Math.sin(theta), v: p.y }
}

/** focal: focal length in half-heights of the image; shift: principal-point offset (off-axis framing), same units. */
export type Camera = { position: Vec3; target: Vec3; up: Vec3; focal: number; near: number; shift?: { u: number; v: number } }

/** A camera orbiting the vertical axis: θ = 0 looks down the helix axis (end-on), θ = 90° looks at its side. */
export function orbitCamera(theta: number, distance: number, focal: number, shift = { u: 0, v: 0 }, near = 4): Camera {
  return { position: { x: distance * Math.sin(theta), y: 0, z: -distance * Math.cos(theta) }, target: { x: 0, y: 0, z: 0 }, up: { x: 0, y: 1, z: 0 }, focal, near, shift }
}

const sub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z })
const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z
const cross = (a: Vec3, b: Vec3): Vec3 => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x })
const norm = (a: Vec3): Vec3 => { const l = Math.hypot(a.x, a.y, a.z) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l } }
export const lerp3 = (a: Vec3, b: Vec3, k: number): Vec3 => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k })

/** Camera basis: forward toward the target, right and up orthonormal. */
export function basis(camera: Camera) {
  const forward = norm(sub(camera.target, camera.position))
  // Right-handed world, image x to the right: matches the orthographic benchmark u = x cosθ + z sinθ.
  const right = norm(cross(camera.up, forward))
  const up = cross(forward, right)
  return { forward, right, up }
}

/** Camera-space coordinates: x right, y up, z depth along the view direction. */
export function toCamera(p: Vec3, camera: Camera, b = basis(camera)): Vec3 {
  const d = sub(p, camera.position)
  return { x: dot(d, b.right), y: dot(d, b.up), z: dot(d, b.forward) }
}

/** Pinhole projection of a camera-space point; null behind the near plane (never divides through the singularity). */
export function projectCamera(c: Vec3, camera: Camera): (UV & { depth: number }) | null {
  if (c.z < camera.near) return null
  return { u: camera.focal * c.x / c.z + (camera.shift?.u ?? 0), v: camera.focal * c.y / c.z + (camera.shift?.v ?? 0), depth: c.z }
}

/**
 * Project a polyline through a perspective camera, clipping each segment at the near plane, and split it into
 * runs that stay in front of the camera. Depth is kept per point so renderers can order and shade by distance.
 */
export function projectPolyline(points: readonly Vec3[], camera: Camera): (UV & { depth: number })[][] {
  const b = basis(camera), runs: (UV & { depth: number })[][] = []
  let run: (UV & { depth: number })[] = []
  let previous: Vec3 | null = null
  for (const point of points) {
    const c = toCamera(point, camera, b)
    if (previous) {
      const inPrev = previous.z >= camera.near, inThis = c.z >= camera.near
      if (inPrev !== inThis) {
        const k = (camera.near - previous.z) / (c.z - previous.z)
        const edge = projectCamera({ x: previous.x + (c.x - previous.x) * k, y: previous.y + (c.y - previous.y) * k, z: camera.near }, camera)!
        run.push(edge)
        if (!inThis) { runs.push(run); run = [] }
      }
    }
    const projected = projectCamera(c, camera)
    if (projected) run.push(projected)
    previous = c
  }
  if (run.length > 1) runs.push(run)
  return runs.filter(r => r.length > 1)
}

/** Map model-plane (u, v) to a viewport of width × height around a centre, with one uniform scale and y inverted. */
export const toScreen = (p: UV, scale: number, cx: number, cy: number) => ({ x: cx + p.u * scale, y: cy - p.v * scale })

/** Ramer–Douglas–Peucker: fewer points for a still, within `tolerance` screen units of the exact path. */
export function simplify<T extends { x: number; y: number }>(points: readonly T[], tolerance: number): T[] {
  if (points.length < 3) return [...points]
  const keep = new Uint8Array(points.length); keep[0] = keep[points.length - 1] = 1
  const stack: [number, number][] = [[0, points.length - 1]]
  while (stack.length) {
    const [a, b] = stack.pop()!
    const A = points[a], B = points[b], dx = B.x - A.x, dy = B.y - A.y, length = Math.hypot(dx, dy) || 1
    let worst = -1, index = -1
    for (let i = a + 1; i < b; i++) { const d = Math.abs(dy * points[i].x - dx * points[i].y + B.x * A.y - B.y * A.x) / length; if (d > worst) { worst = d; index = i } }
    if (worst > tolerance) { keep[index] = 1; stack.push([a, index], [index, b]) }
  }
  return points.filter((_, i) => keep[i])
}
