/**
 * The living field: the homepage figure (PC-EX-01 living-field candidate, owner-authored 12 December 2026;
 * integrated 13 December). Three overlapping, nonrigid systems of seeded filaments and dust, each changing at its own
 * rate, with the site's destinations registered as points among them. Art: every geometric signal is artistic. The
 * only relationships stated are the semantic links the content registry supplies (navigation membership).
 *
 * Layers (docs/design-system/CONSTRUCTION.md):
 * - subject: `livingFieldSubject`, an immutable system-language snapshot with its own revision;
 * - model: `fieldModel`, the constant numbers derived from that snapshot (and the seeded dust);
 * - view: `FieldView`, the ephemeral state (time, camera, lens, detail, conditions), never written into a snapshot;
 * - frame: `renderField` and `renderPoints` walk one frame into a `FieldSink`; the Canvas adapter
 *   (src/design/living-field-canvas.ts) draws it, and the build writes the same frame as the SVG still (`fieldStillSvg`);
 * - material: `fieldPalette` develops the colours from the token ramps; nothing here is a literal colour.
 *
 * Pure TypeScript, no DOM.
 */
import { seeded } from './identity'
import { fromOklab, toOklab, type RGB } from './materials'
import { signal, snapshot, statedLinks, type Entity, type Link, type Snapshot } from './system'

const TAU = 2 * Math.PI
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))

export const FIELD_SEED = 7171
/** The three systems: centre, depth, size, rate, phase and lean, as authored in the candidate. */
export const SYSTEMS = [
  { x: -.48, y: -.29, z: .03, r: .38, rate: .22, phase: .2, lean: .6 },
  { x: .37, y: -.12, z: -.15, r: .46, rate: .13, phase: 2.1, lean: -.7 },
  { x: -.2, y: .44, z: .1, r: .36, rate: .31, phase: 4.2, lean: 1.15 },
] as const
export const COUNTS = { filaments: 68, dust: 1450, ambient: 900, bridges: 24, hues: 9 } as const
/** Full and light detail: how many of each element a frame draws, and how finely. */
export const DETAIL = {
  full: { filamentStep: 1, dustStep: 1, segments: 100, ambient: 900, bridges: 24 },
  light: { filamentStep: 3, dustStep: 4, segments: 56, ambient: 350, bridges: 9 },
} as const
export type Detail = { filamentStep: number; dustStep: number; segments: number; ambient: number; bridges: number }
/** The still: every filament, drawn more coarsely, and a third of the dust, so the file stays small. */
export const STILL_DETAIL: Detail = { filamentStep: 1, dustStep: 3, segments: 40, ambient: 450, bridges: 24 }
/** The one cross-system trajectory drawn brighter (art; it states nothing). */
export const HIGHLIGHT_BRIDGE = 11
/** Where each registered destination sits: its system and its place near it (artistic layout, from the candidate). */
export const SLOTS: Readonly<Record<string, { system: 0 | 1 | 2; x: number; y: number }>> = {
  investigations: { system: 0, x: -.56, y: -.23 },
  practice: { system: 0, x: -.18, y: -.45 },
  about: { system: 1, x: .46, y: -.45 },
  writing: { system: 1, x: .63, y: .05 },
  observatory: { system: 2, x: -.48, y: .45 },
  atlas: { system: 2, x: .01, y: .62 },
  collaborate: { system: 1, x: .48, y: .38 },
  contact: { system: 2, x: -.18, y: .1 },
}

export const lenses = ['structure', 'relationships', 'conditions', 'time', 'knowledge'] as const
export type Lens = (typeof lenses)[number]
export type Quality = keyof typeof DETAIL
/** Conditions in [0, 1] (wind to 1.5): what the weather, or the field's own defaults, give the motion and colour. */
export type Conditions = { temp: number; humidity: number; wind: number }
export const neutralConditions: Conditions = Object.freeze({ temp: .3, humidity: .6, wind: 0 })
/** The ephemeral view: changes every frame or on every control; never part of the subject. */
export type FieldView = { t: number; yaw: number; pitch: number; zoom: number; lens: Lens; quality: Quality; conditions: Conditions }
export const restView: Readonly<FieldView> = Object.freeze({ t: 0, yaw: -.08, pitch: .12, zoom: 1, lens: 'structure', quality: 'full', conditions: neutralConditions })
export const ZOOM = { min: .7, max: 1.6, step: .05 } as const
export const PITCH_LIMIT = 1.1

/**
 * Where the field sits: centred in a region of its stage (wide screens: the space beside the words and above the
 * controls; narrow screens: the whole stage), at a scale relative to that region's width and height.
 */
export const COMPOSITION = { wide: { x: .54, y: .5, sx: .44, sy: .43 }, narrow: { x: .5, y: .5, sx: .46, sy: .44 } } as const
export type Stage = { width: number; height: number; cx: number; cy: number; scale: number }
export type Bounds = { left: number; top: number; right: number; bottom: number }
export function stageFor(width: number, height: number, composition: keyof typeof COMPOSITION, region: Bounds = { left: 0, top: 0, right: width, bottom: height }): Stage {
  const c = COMPOSITION[composition], w = Math.max(1, region.right - region.left), h = Math.max(1, region.bottom - region.top)
  return { width, height, cx: region.left + w * c.x, cy: region.top + h * c.y, scale: Math.max(1, Math.min(w * c.sx, h * c.sy)) }
}

// ── Subject ─────────────────────────────────────────────────────────────────────────────────────────────────────

export type FieldPoint = { id: string; href: string }
export type FieldRelation = { from: string; to: string; kind: string; rationale: string }

/**
 * The subject: systems, filaments and destinations as entities, with membership in the model as simulated links and
 * the registry's relationships as semantic ones. Same parameters, same revision. Fails closed if a destination has
 * no place in the field, or a relationship names something that is not a destination here.
 */
export function livingFieldSubject(points: readonly FieldPoint[], relations: readonly FieldRelation[]): Snapshot {
  const random = seeded(FIELD_SEED)
  const art = (value: number, unit: string | null = null) => signal(value, unit, 'artistic')
  const entities: Entity[] = [{ id: 'environment', kind: 'environment', signals: { ambient: art(COUNTS.ambient), seed: art(FIELD_SEED) } }]
  const links: Link[] = []
  SYSTEMS.forEach((s, k) => {
    const id = `system-${k}`
    entities.push({ id, kind: 'system', signals: { x: art(s.x), y: art(s.y), z: art(s.z), radius: art(s.r), rate: art(s.rate, 'rad/s'), phase: art(s.phase, 'rad'), lean: art(s.lean, 'rad'), dust: art(COUNTS.dust) } })
    for (let i = 0; i < COUNTS.filaments; i++) {
      const filament = `s${k}-f${i}`
      entities.push({ id: filament, kind: 'filament', signals: { phase: art(i * .073, 'rad'), radius: art(.45 + i * .012), twist: art(1.9 + random() * 1.7), speed: art(.65 + random() * .9), hue: art((i + 2 * k) % COUNTS.hues) } })
      links.push({ id: `${id}-contains-${filament}`, from: id, to: filament, kind: 'contains', space: 'simulated', evidence: 'artistic', rationale: 'Membership in the model, as authored.' })
    }
  })
  const ids = new Set<string>()
  for (const point of points) {
    const slot = SLOTS[point.id]
    if (!slot) throw new Error(`no place in the field for ${point.id}`)
    ids.add(point.id)
    entities.push({ id: point.id, kind: 'destination', signals: { href: signal(point.href, null, 'schematic', ['site-map']), system: art(slot.system), x: art(slot.x), y: art(slot.y) } })
  }
  for (const relation of relations) {
    if (!ids.has(relation.from) || !ids.has(relation.to)) throw new Error(`a stated relationship names something outside the field: ${relation.from} → ${relation.to}`)
    links.push({ id: `${relation.from}-${relation.kind}-${relation.to}`, from: relation.from, to: relation.to, kind: relation.kind, space: 'semantic', evidence: 'schematic', rationale: relation.rationale })
  }
  return snapshot({ id: 'living-field', parent: null, branch: 'living-field', entities, links })
}

// ── Model ───────────────────────────────────────────────────────────────────────────────────────────────────────

export type SystemParams = { x: number; y: number; z: number; r: number; rate: number; phase: number; lean: number }
/** Per filament: system, phase, radius, twist, speed, hue. */
export const FILAMENT_STRIDE = 6
/** Per particle: system, a, b, radius, size, light. */
export const DUST_STRIDE = 6
export type FieldModel = {
  revision: string
  systems: readonly SystemParams[]
  filaments: Float64Array
  dust: Float64Array
  points: readonly { id: string; system: number; x: number; y: number }[]
  stated: readonly { from: string; to: string; rationale: string }[]
}

/** The constant numbers a frame needs, read from the subject once (and the seeded dust, which is material, not identity). */
export function fieldModel(subject: Snapshot): FieldModel {
  const num = (entity: Entity, key: string) => { const value = entity.signals[key]?.value; if (typeof value !== 'number') throw new Error(`${entity.id}.${key} is not a number`); return value }
  const systems = subject.entities.filter(entity => entity.kind === 'system').map(entity => ({ x: num(entity, 'x'), y: num(entity, 'y'), z: num(entity, 'z'), r: num(entity, 'radius'), rate: num(entity, 'rate'), phase: num(entity, 'phase'), lean: num(entity, 'lean') }))
  const filamentEntities = subject.entities.filter(entity => entity.kind === 'filament')
  const filaments = new Float64Array(filamentEntities.length * FILAMENT_STRIDE)
  filamentEntities.forEach((entity, n) => {
    const k = Number(entity.id.slice(1, entity.id.indexOf('-')))
    filaments.set([k, num(entity, 'phase'), num(entity, 'radius'), num(entity, 'twist'), num(entity, 'speed'), num(entity, 'hue')], n * FILAMENT_STRIDE)
  })
  const dust = new Float64Array(systems.length * COUNTS.dust * DUST_STRIDE)
  systems.forEach((_, k) => {
    const random = seeded(FIELD_SEED + 1 + k)
    for (let i = 0; i < COUNTS.dust; i++) dust.set([k, random() * TAU, random() * TAU, .5 + random() * .55, .2 + random() ** 5 * 1.4, random()], (k * COUNTS.dust + i) * DUST_STRIDE)
  })
  const points = subject.entities.filter(entity => entity.kind === 'destination').map(entity => ({ id: entity.id, system: num(entity, 'system'), x: num(entity, 'x'), y: num(entity, 'y') }))
  return { revision: subject.revision, systems, filaments, dust, points, stated: statedLinks(subject).map(({ from, to, rationale }) => ({ from, to, rationale })) }
}

// ── Frame ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** Tones: 0–8 are the developed hues; the rest are named roles. A sink maps a tone to a colour. */
export const TONE = { ambient: 9, dust: 10, dustBright: 11, spark: 12, link: 13, leader: 14, highlight: 15 } as const
export const TONES = 16
/** A system's haze at its centre, before the lens's multiplier (about 8.5%). */
export const HAZE = .085

export type FieldSink = {
  haze(x: number, y: number, radius: number, tone: number, alpha: number): void
  dot(x: number, y: number, r: number, tone: number, alpha: number): void
  /** A polyline of `count` points in `xy` (x0, y0, x1, y1, …). The buffer is reused: read it during the call only. */
  line(xy: Float64Array, count: number, tone: number, width: number, alpha: number): void
  glow(x: number, y: number, active: boolean): void
}

export type Projected = Float64Array
/** The camera: yaw about the vertical axis, then pitch, then a gentle perspective; writes [x, y, depth, scale] into `out`. */
export function projector(view: FieldView, stage: Stage) {
  const cosY = Math.cos(view.yaw), sinY = Math.sin(view.yaw), cosP = Math.cos(view.pitch), sinP = Math.sin(view.pitch), k = stage.scale * view.zoom
  return (x: number, y: number, z: number, out: Projected) => {
    const xx = x * cosY + z * sinY, z0 = -x * sinY + z * cosY
    const yy = y * cosP - z0 * sinP, zz = y * sinP + z0 * cosP
    const p = 2.9 / (2.9 + zz)
    out[0] = stage.cx + xx * k * p; out[1] = stage.cy + yy * k * p; out[2] = zz; out[3] = p
  }
}

/** A system's moving centre at time t, and its phase q. */
export function systemOrigin(s: SystemParams, k: number, t: number, wind: number, out: Float64Array) {
  const q = s.phase + t * s.rate
  out[0] = s.x + .075 * Math.sin(q * .47 + k) + wind * .035 * Math.sin(t * .19 + k); out[1] = s.y + .065 * Math.cos(q * .38 + k); out[2] = s.z + .08 * Math.sin(q * .3); out[3] = q
}

const scratch = { origin: new Float64Array(4), point: new Float64Array(4), line: new Float64Array((DETAIL.full.segments + 21) * 2) }

/** Writes one filament's polyline at time t into `xy`; returns the number of points. */
function filamentLine(model: FieldModel, n: number, t: number, segments: number, view: FieldView, project: ReturnType<typeof projector>, xy: Float64Array) {
  const f = n * FILAMENT_STRIDE, k = model.filaments[f], s = model.systems[k], wind = view.conditions.wind
  const o = scratch.origin; systemOrigin(s, k, t, wind, o)
  const [x0, y0, z0, q] = o, fPhase = model.filaments[f + 1], fRad = model.filaments[f + 2], twist = model.filaments[f + 3], speed = model.filaments[f + 4]
  const p = fPhase + q * speed, tilt = s.lean + .24 * Math.sin(q * .56), cosT = Math.cos(tilt), sinT = Math.sin(tilt), breathe = 1 + .15 * Math.sin(q * .71 + fPhase)
  for (let i = 0; i <= segments; i++) {
    const u = i / segments * TAU, a = u + p * .37, b = u * twist + p
    const rr = s.r * fRad * (breathe + .1 * Math.sin(3 * u + p))
    const xx = rr * (Math.cos(a) + .29 * Math.sin(b)), yy = rr * (.78 * Math.sin(a) + .27 * Math.cos(2 * u - p)), zz = rr * (.69 * Math.sin(b) + .19 * Math.cos(2 * u + q))
    project(x0 + xx * cosT - yy * sinT + wind * .025 * Math.sin(u + q), y0 + xx * sinT + yy * cosT, z0 + zz, scratch.point)
    xy[2 * i] = scratch.point[0]; xy[2 * i + 1] = scratch.point[1]
  }
  return segments + 1
}

/** Everything but the destinations: the ambient field, then each system far to near (haze, filaments, dust), then the cross-system trajectories. */
export function renderField(model: FieldModel, view: FieldView, stage: Stage, sink: FieldSink, detail: Detail = DETAIL[view.quality]) {
  const project = projector(view, stage), out = scratch.point, xy = scratch.line, lens = view.lens, t = view.t
  for (let i = 0; i < detail.ambient; i++) {
    const a = i * 2.399963, rr = Math.sqrt((i + .5) / COUNTS.ambient) * 1.52
    project(Math.cos(a) * rr, Math.sin(a) * rr * .78, .36 * Math.sin(i * 1.73), out)
    sink.dot(out[0], out[1], i % 53 === 0 ? 1.1 : .35, TONE.ambient, .13 + (i % 13) * .023)
  }
  const hueShift = Math.floor(clamp(view.conditions.temp, 0, 1) * 2)
  const order = model.systems.map((s, k) => k).sort((a, b) => model.systems[b].z - model.systems[a].z)
  const filamentAlpha = lens === 'knowledge' ? .14 : lens === 'relationships' ? .21 : lens === 'conditions' ? .4 : .47
  const dustAlpha = lens === 'conditions' ? .25 + clamp(view.conditions.humidity, 0, 1) * .5 : lens === 'knowledge' ? .27 : .72
  const perSystem = COUNTS.filaments
  for (const k of order) {
    const s = model.systems[k], o = scratch.origin
    systemOrigin(s, k, t, view.conditions.wind, o)
    project(o[0], o[1], o[2], out)
    sink.haze(out[0], out[1], Math.max(1, stage.scale * s.r * view.zoom * 1.7), [1, 4, 7][k], lens === 'conditions' ? 1 : .6)
    for (let j = 0; j < perSystem; j += detail.filamentStep) {
      const n = k * perSystem + j, hue = (model.filaments[n * FILAMENT_STRIDE + 5] + hueShift) % COUNTS.hues
      const count = filamentLine(model, n, t, detail.segments, view, project, xy)
      // Every eighth filament carries a bright spark that travels along it.
      const at = j % 8 === 0 ? Math.floor((.5 + .49 * Math.sin(t * s.rate + model.filaments[n * FILAMENT_STRIDE + 1])) * (count - 1)) : -1
      const sparkX = at >= 0 ? xy[2 * at] : 0, sparkY = at >= 0 ? xy[2 * at + 1] : 0
      sink.line(xy, count, hue, j % 11 === 0 ? 1.4 : .72, filamentAlpha * (j % 7 === 0 ? 1.8 : 1.2))
      // Time: every seventh filament also shows where it was a moment ago.
      if (lens === 'time' && j % 7 === 0) sink.line(xy, filamentLine(model, n, t - 1.5, 60, view, project, xy), hue, .55, .18)
      if (at >= 0) sink.dot(sparkX, sparkY, 1.2, TONE.spark, .8)
    }
    systemOrigin(s, k, t, view.conditions.wind, o)
    const [x0, y0, z0, q] = o
    for (let i = 0; i < COUNTS.dust; i += detail.dustStep) {
      const d = (k * COUNTS.dust + i) * DUST_STRIDE, a = model.dust[d + 1] + q * .32, b = model.dust[d + 2] + q * .48
      const rr = s.r * model.dust[d + 3] * (1 + .11 * Math.sin(b + q)), light = model.dust[d + 5]
      project(x0 + rr * (Math.cos(a) + .19 * Math.sin(b)), y0 + rr * (.78 * Math.sin(a) + .19 * Math.cos(b)), z0 + rr * .63 * Math.sin(b), out)
      sink.dot(out[0], out[1], model.dust[d + 4] * out[3], light > .91 ? TONE.dustBright : TONE.dust, dustAlpha * (.5 + .5 * light))
    }
  }
  for (let j = 0; j < detail.bridges; j++) {
    const p = j * .047, phase = t * .17 + p
    for (let i = 0; i <= 120; i++) {
      const a = i / 120 * TAU
      project(.73 * Math.cos(a + phase * .16) + .2 * Math.sin(2 * a + p) + .03 * Math.sin(phase), .46 * Math.sin(2 * a + .62 + phase * .24) + .17 * Math.cos(a + p) + j * .003 - .035, .23 * Math.cos(2 * a + p + phase), out)
      xy[2 * i] = out[0]; xy[2 * i + 1] = out[1]
    }
    const highlighted = j === HIGHLIGHT_BRIDGE
    sink.line(xy, 121, highlighted ? TONE.highlight : (j + 4) % COUNTS.hues, highlighted ? 1.65 : .5, lens === 'relationships' ? .69 : highlighted ? .92 : .24)
  }
}

/** Where each destination's point of light is at time t (screen space). */
export function destinationPositions(model: FieldModel, view: FieldView, stage: Stage) {
  const project = projector(view, stage), out = new Float64Array(4)
  return model.points.map(point => {
    const s = model.systems[point.system], q = view.t * s.rate + s.phase
    project(point.x + .036 * Math.sin(q * .64 + point.x * 6), point.y + .033 * Math.cos(q * .57 + point.y * 7), s.z * .5, out)
    return { id: point.id, x: out[0], y: out[1] }
  })
}

/**
 * The destinations: in the Relationships lens, each stated relationship as a straight line with an arrowhead at the
 * member (direction kept: section → member); then every point's light, and a leader to its label where one is placed.
 */
export function renderPoints(model: FieldModel, view: FieldView, positions: readonly { id: string; x: number; y: number }[], labels: ReadonlyMap<string, readonly [number, number]>, active: string | null, sink: FieldSink) {
  const at = new Map(positions.map(position => [position.id, position]))
  const xy = scratch.line
  if (view.lens === 'relationships') for (const link of model.stated) {
    const a = at.get(link.from), b = at.get(link.to)
    if (!a || !b) continue
    xy[0] = a.x; xy[1] = a.y; xy[2] = b.x; xy[3] = b.y
    sink.line(xy, 2, TONE.link, 2, .85)
    // The arrowhead: two short strokes back from the member's point, outside its glow.
    const angle = Math.atan2(b.y - a.y, b.x - a.x), tipX = b.x - Math.cos(angle) * 9, tipY = b.y - Math.sin(angle) * 9
    for (const side of [-1, 1]) {
      xy[0] = tipX; xy[1] = tipY; xy[2] = tipX - Math.cos(angle + side * .45) * 11; xy[3] = tipY - Math.sin(angle + side * .45) * 11
      sink.line(xy, 2, TONE.link, 2, .85)
    }
  }
  for (const position of positions) {
    sink.glow(position.x, position.y, position.id === active)
    const label = labels.get(position.id)
    if (label) { xy[0] = position.x; xy[1] = position.y; xy[2] = label[0]; xy[3] = label[1]; sink.line(xy, 2, TONE.leader, .7, view.lens === 'knowledge' ? .75 : .38) }
  }
}

// ── Labels ──────────────────────────────────────────────────────────────────────────────────────────────────────

export type LabelBox = { width: number; height: number }
const GAP = 6

/**
 * Places each destination's label near its point, inside `bounds`, without overlapping another label. A held label
 * (pointed at or focused) keeps its place, so the target never moves under the pointer. Each label tries the nearest
 * free place first: its point, then rows above and below and columns to either side; if nowhere is free (a region too
 * small for every label), it takes the place it overlaps least.
 */
const OFFSETS = (() => {
  const out: [number, number][] = []
  for (let row = -10; row <= 10; row++) for (const column of [0, -1, 1, -2, 2, -3, 3]) out.push([column * .55, row])
  return out.sort((a, b) => (a[0] * 2) ** 2 + a[1] ** 2 - ((b[0] * 2) ** 2 + b[1] ** 2))
})()
export function placeLabels(positions: readonly { id: string; x: number; y: number }[], sizes: ReadonlyMap<string, LabelBox>, bounds: Bounds, held: ReadonlyMap<string, readonly [number, number]> = new Map()) {
  const placed = new Map<string, readonly [number, number]>(), boxes: { x: number; y: number; w: number; h: number }[] = []
  const overlap = (x: number, y: number, w: number, h: number) => boxes.reduce((sum, box) => sum + Math.max(0, (w + box.w) / 2 + GAP - Math.abs(x - box.x)) * Math.max(0, (h + box.h) / 2 + GAP - Math.abs(y - box.y)), 0)
  for (const position of positions) { const hold = held.get(position.id), size = sizes.get(position.id); if (hold && size) { placed.set(position.id, hold); boxes.push({ x: hold[0], y: hold[1], w: size.width, h: size.height }) } }
  for (const position of positions) {
    if (placed.has(position.id)) continue
    const size = sizes.get(position.id) ?? { width: 90, height: 44 }, w = size.width, h = size.height
    const left = bounds.left + w / 2, right = Math.max(left, bounds.right - w / 2), top = bounds.top + h / 2, bottom = Math.max(top, bounds.bottom - h / 2)
    let chosen: readonly [number, number] = [clamp(position.x, left, right), clamp(position.y, top, bottom)], least = Infinity
    for (const [column, row] of OFFSETS) {
      const x = clamp(position.x + column * w, left, right), y = clamp(position.y + row * (h + GAP), top, bottom)
      const cost = overlap(x, y, w, h)
      if (cost < least) { least = cost; chosen = [x, y] }
      if (cost === 0) break
    }
    placed.set(position.id, chosen); boxes.push({ x: chosen[0], y: chosen[1], w, h })
  }
  return placed
}

// ── Conditions ──────────────────────────────────────────────────────────────────────────────────────────────────

/** An observation, in the units the weather adapter normalizes to; null where the station did not report a value. */
export type Observation = { temperatureC: number | null; humidityPercent: number | null; windKmh: number | null }
/** The artistic encoding of an observation: what the weather does to the field. A missing value keeps the default. */
export function conditionsFrom(observation: Observation | null): Conditions {
  if (!observation) return neutralConditions
  const { temperatureC: c, humidityPercent: h, windKmh: w } = observation
  return { temp: c === null ? neutralConditions.temp : clamp((c + 25) / 60, 0, 1), humidity: h === null ? neutralConditions.humidity : clamp(h / 100, 0, 1), wind: w === null ? neutralConditions.wind : clamp(w / 45, 0, 1.5) }
}

// ── Material ────────────────────────────────────────────────────────────────────────────────────────────────────

/** The nine hues: a position on the spectral ramp and a developed lightness; chroma is capped, so they read as light on the dark ground. */
export const HUES = [[.3, .68], [.36, .785], [.41, .84], [.53, .85], [.68, .875], [.75, .79], [.91, .69], [.09, .71], [.15, .67]] as const
export const HUE_CHROMA = .105
export type FieldAnchors = { spectral: readonly RGB[]; silver: readonly RGB[]; ground: RGB; turn: RGB }

const sample = (anchors: readonly RGB[], t: number) => {
  const n = anchors.length - 1, x = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i
  const p = toOklab(anchors[i]), q = toOklab(anchors[i + 1])
  return [0, 1, 2].map(c => p[c] + (q[c] - p[c]) * k) as [number, number, number]
}
const develop = (anchors: readonly RGB[], t: number, lightness: number): RGB => {
  const [, a, b] = sample(anchors, t), chroma = Math.hypot(a, b), k = chroma > HUE_CHROMA ? HUE_CHROMA / chroma : 1
  return fromOklab([lightness, a * k, b * k])
}

/** Every tone's colour, plus the ground and the turn (the active point), developed from the token ramps. */
export function fieldPalette(anchors: FieldAnchors) {
  const tones: RGB[] = HUES.map(([t, lightness]) => develop(anchors.spectral, t, lightness))
  const silver = anchors.silver, warm = anchors.spectral[anchors.spectral.length - 1]
  tones[TONE.ambient] = silver[4]; tones[TONE.dust] = silver[4]; tones[TONE.dustBright] = warm; tones[TONE.spark] = warm
  tones[TONE.link] = silver[5]; tones[TONE.leader] = tones[5]; tones[TONE.highlight] = develop(anchors.spectral, .75, .85)
  // The ground lifts a little, towards cyan, at the field's centre (the candidate's radial ground).
  const ground = toOklab(anchors.ground), cyan = toOklab(tones[1]), lift = fromOklab([0, 1, 2].map(c => ground[c] + (cyan[c] - ground[c]) * .09) as [number, number, number])
  return { tones, ground: anchors.ground, lift, glowCore: silver[5], glowEdge: tones[5], turn: anchors.turn }
}
export type FieldPalette = ReturnType<typeof fieldPalette>

// ── Still ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** The still's frame: 16:9, the field in the right part, where the homepage's wide composition puts it. */
export const STILL = { width: 1600, height: 900, region: { left: 680, top: 0, right: 1600, bottom: 900 } } as const
const hex = (rgb: RGB) => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('')
const n1 = (value: number) => (Math.round(value * 10) / 10).toString()

/**
 * The still: the rest frame at light detail, written as a standalone SVG (an image cannot read CSS variables, so the
 * build passes colours read from the tokens). It is the complete figure without JavaScript, and the first paint.
 */
export function fieldStillSvg(model: FieldModel, palette: FieldPalette): string {
  const stage = stageFor(STILL.width, STILL.height, 'wide', STILL.region), view: FieldView = restView
  const groups = new Map<string, string[]>(), defs: string[] = [], shapes: string[] = []
  const flushDots = () => { for (const [style, parts] of groups) shapes.push(`<path ${style} d="${parts.join('')}"/>`); groups.clear() }
  const sink: FieldSink = {
    haze(x, y, radius, tone, alpha) {
      const id = `h${defs.length}`
      defs.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${hex(palette.tones[tone])}" stop-opacity="${(HAZE * alpha).toFixed(3)}"/><stop offset="1" stop-color="${hex(palette.ground)}" stop-opacity="0"/></radialGradient>`)
      shapes.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(radius)}" fill="url(#${id})"/>`)
    },
    dot(x, y, r, tone, alpha) {
      const style = `fill="${hex(palette.tones[tone])}" fill-opacity="${(Math.round(clamp(alpha, 0, 1) * 20) / 20).toFixed(2)}"`, size = n1(Math.max(.3, r * 1.6))
      const parts = groups.get(style) ?? []; parts.push(`M${n1(x - r)} ${n1(y - r)}h${size}v${size}h-${size}z`); groups.set(style, parts)
    },
    line(xy, count, tone, width, alpha) {
      flushDots()
      let d = `M${n1(xy[0])} ${n1(xy[1])}L`
      for (let i = 1; i < count; i++) d += `${n1(xy[2 * i])} ${n1(xy[2 * i + 1])} `
      shapes.push(`<path d="${d.trim()}" fill="none" stroke="${hex(palette.tones[tone])}" stroke-width="${width}" stroke-opacity="${clamp(alpha, 0, 1).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`)
    },
    glow(x, y) { flushDots(); shapes.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="16" fill="url(#glow)"/>`) },
  }
  defs.push(`<radialGradient id="glow"><stop offset="0" stop-color="${hex(palette.glowCore)}"/><stop offset=".2" stop-color="${hex(palette.glowEdge)}" stop-opacity=".63"/><stop offset="1" stop-color="${hex(palette.glowEdge)}" stop-opacity="0"/></radialGradient>`)
  renderField(model, view, stage, sink, STILL_DETAIL)
  flushDots()
  renderPoints(model, view, destinationPositions(model, view, stage), new Map(), null, sink)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${STILL.width} ${STILL.height}" data-revision="${model.revision}"><defs>${defs.join('')}</defs><rect width="${STILL.width}" height="${STILL.height}" fill="${hex(palette.ground)}"/>${shapes.join('')}</svg>`
}
