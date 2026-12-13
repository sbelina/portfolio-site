/**
 * The living spiral (S1, 13 December 2026): the synthesis the owner asked for after the three field studies. One
 * continuous environment that rises from the dense, heterogeneous material of what exists, through the structures of
 * how we understand it, and opens into what else is possible (owner decision 4, 13 December). The studies are its
 * parts, not alternatives to it (owner decisions 1 and 3):
 *
 * - F1's swept families are the construction. The whole spiral is one closed profile swept up a vertical axis: scaled
 *   by the form's radius, turned as it rises and deformed most where the material is densest. Three smaller families
 *   lie in the bed as bodies of material. The form itself can change (cone or vortex) and it morphs, never jumps.
 * - F2's registered points and curated trajectories are the navigation. The site's destinations are ringed points
 *   fixed in the environment; the owner's two reading paths are trajectories (a double helix) shown through a lens.
 * - F3's domains are the organization: three zones along the height, each with its own material and motion, named in
 *   the owner's words. A visitor looks at the whole or at one zone, and every point keeps its identity as the field of
 *   view changes.
 *
 * Art and statement, as in every study: the geometry and its motion are artistic; destinations, names, links and path
 * orders are schematic, from the site's records; which zone a destination sits in is a proposal pending owner review
 * (hypothetical, carried as a spatial placement and never as a stated relationship). Layers: subject → model → view →
 * frame (a `SpiralSink`) → still. Pure TypeScript, no DOM.
 */
import { seeded } from './identity'
import { fromOklab, toOklab, type RGB } from './materials'
import { signal, snapshot, signalOf, type Entity, type Json, type Link, type Snapshot } from './system'
import { neutralConditions, type Bounds, type Conditions, type FieldPoint, type FieldRelation, type Stage } from './living-field'
import { PATH_SPAN, type DomainId, type StudyPath } from './field-studies'

const TAU = 2 * Math.PI
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))
const smooth = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u) }
const art = (value: Json, unit: string | null = null) => signal(value, unit, 'artistic')

// ── Geometry parameters (art) ────────────────────────────────────────────────────────────────────────────────────

export const SPIRAL_SEED = 2112
/** Height h runs from the bed (0) to the crown (1); model y = BASE_Y − h·HEIGHT, so the spiral rises up the screen. */
export const BASE_Y = .9, HEIGHT = 1.8
/** Turns of the swept profile from bed to crown, and its slow spin (rad/s). */
export const TWIST = 2.3 * TAU, SPIN = .055

/** The three zones, bottom to top, with the camera that frames each (F3's domains; same ids). */
export type ZoneId = DomainId
export const zoneIds: readonly ZoneId[] = ['exists', 'understand', 'possible']
export type ZoneCamera = { focus: number; zoom: number; pitch: number }
export const ZONES: Readonly<Record<ZoneId, { from: number; to: number } & ZoneCamera>> = {
  exists: { from: 0, to: .36, focus: .12, zoom: 1.6, pitch: .52 },
  understand: { from: .36, to: .7, focus: .53, zoom: 1.8, pitch: .16 },
  possible: { from: .7, to: 1, focus: .9, zoom: 1.45, pitch: .04 },
}
/** The whole environment: centred on its full height, bed to crown fibers. */
export const WHOLE: ZoneCamera = { focus: .54, zoom: 1, pitch: .3 }
export const zoneOf = (h: number): ZoneId => h < ZONES.exists.to ? 'exists' : h < ZONES.understand.to ? 'understand' : 'possible'

/**
 * The form: the swept profile's radius r(h). Both forms gather the bed's material inward to a waist and open above it;
 * the cone gathers at once and opens steadily, the vortex gathers slowly and opens late. `shape` (0 cone, 1 vortex)
 * blends them, so a change of form is a continuous deformation.
 */
export const forms = ['cone', 'vortex'] as const
export type Form = (typeof forms)[number]
export const PROFILES: Readonly<Record<Form, { waistAt: number; waist: number; gather: number; open: number; power: number }>> = {
  cone: { waistAt: .14, waist: .17, gather: .8, open: .64, power: 1.1 },
  vortex: { waistAt: .46, waist: .22, gather: .62, open: .62, power: 1.55 },
}
const profileOf = (form: Form, h: number) => {
  const p = PROFILES[form], x = Math.max(0, h)
  if (x <= p.waistAt) { const u = 1 - x / p.waistAt; return p.waist + p.gather * u * u }
  // Above the crown the opening continues at a gentler, constant rate (fibers and light leave from there).
  if (x > 1) return p.waist + p.open + p.open * p.power / (1 - p.waistAt) * .45 * (x - 1)
  return p.waist + p.open * Math.pow((x - p.waistAt) / (1 - p.waistAt), p.power)
}
export const spiralRadius = (shape: number, h: number) => profileOf('cone', h) * (1 - shape) + profileOf('vortex', h) * shape
/** How far the surface has turned by height h, in units of TWIST: steady through the bed and the structures, then easing as the crown opens, so the strands straighten and rise as they leave. */
export const turnAt = (h: number): number => h <= .65 ? h : h <= 1 ? h - .6 * (h - .65) ** 2 / .7 : turnAt(1) + .4 * (h - 1)
/** How far the profile departs from a circle at height h: turbulent in the bed, ordered through the structures, airy at the crown. */
export const deformation = (h: number) => .05 + .3 * (1 - smooth(.06, .42, h)) + .1 * smooth(.72, 1.05, h)

/**
 * Where destinations sit (art): spread evenly up the band of their zone, in the order given, on bearings that
 * alternate between the two sides of the axis so their labels have room. Which zone a destination belongs to is
 * content (src/content/living-spiral.ts), so regrouping them is a content change and the figure follows.
 */
export const ZONE_BANDS: Readonly<Record<ZoneId, readonly [number, number]>> = { exists: [.06, .3], understand: [.42, .64], possible: [.76, .97] }
const BEARINGS = [3.35, .2, 2.9, .5, 3.75, 5.9]
export type SpiralPlace = { zone: ZoneId; h: number; theta: number }
export function spiralPlaces(points: readonly { id: string }[], zones: Readonly<Record<string, ZoneId>>): Map<string, SpiralPlace> {
  const places = new Map<string, SpiralPlace>()
  zoneIds.forEach((zone, z) => {
    const members = points.filter(point => zones[point.id] === zone), [from, to] = ZONE_BANDS[zone]
    members.forEach((point, k) => places.set(point.id, { zone, h: from + (to - from) * (k + .5) / members.length, theta: BEARINGS[k % BEARINGS.length] + z * .3 }))
  })
  return places
}
/** The reading paths: two trajectories in a double helix, fixed in the environment, rising from the bed into the structures. */
export const PATH_FROM = .06, PATH_TO = .84, PATH_TURNS = 1.1, PATH_BEARING = 3.05
/** The one emphasized trajectory outside the Paths lens (art; it states nothing): from the bed to the crown, on the surface. */
export const INQUIRY = { s: 1.7, from: -.02, to: 1.06, lift: 1.08 } as const

/** How finely a frame draws. Every strand is always drawn (they are the form); everything else thins. */
export const SPIRAL_DETAIL = {
  full: { samples: 120, lattice: 14, sediment: 16, ringSamples: 110, fibers: 3, filaments: 40, familyCurves: 18, familySamples: 64, bed: 1800, risers: 300, emission: 240, ambient: 420 },
  light: { samples: 64, lattice: 7, sediment: 9, ringSamples: 64, fibers: 2, filaments: 20, familyCurves: 10, familySamples: 40, bed: 700, risers: 140, emission: 110, ambient: 180 },
  still: { samples: 80, lattice: 10, sediment: 12, ringSamples: 84, fibers: 3, filaments: 32, familyCurves: 13, familySamples: 44, bed: 1000, risers: 150, emission: 120, ambient: 200 },
} as const
export type SpiralDetail = { [K in keyof typeof SPIRAL_DETAIL.full]: number }
const COUNTS = { strands: 14, bed: 1800, risers: 300, emission: 240, filaments: 40, lattice: 14, ambient: 420 } as const
/** The bed's bodies of material: F1's swept families, lying around the root and turning with the bed. */
export type BedFamily = { rho: number; theta: number; arc: number; size: number; ellipse: number; a2: number; p2: number; a3: number; p3: number; twist: number; rate: number; phase: number; hue: number }
export const BED_FAMILIES: readonly BedFamily[] = [
  { rho: .66, theta: .9, arc: 1.5, size: .3, ellipse: .62, a2: .24, p2: .4, a3: .13, p3: 1.3, twist: 3.4, rate: .23, phase: .3, hue: 1 },
  { rho: .82, theta: 3.1, arc: 1.25, size: .33, ellipse: .56, a2: .27, p2: 2.1, a3: .1, p3: .2, twist: -3, rate: .15, phase: 2, hue: 5 },
  { rho: .6, theta: 5, arc: 1.7, size: .27, ellipse: .66, a2: .21, p2: 4, a3: .15, p3: 2.6, twist: 3.8, rate: .31, phase: 4.1, hue: 9 },
]
/** The bed turns differentially: inner material faster (rad/s at unit radius). */
const BED_SPIN = .16
/** The bed heaps toward the root: the spiral rises out of a mound of material. */
const moundY = (rho: number, t: number, a: number) => BASE_Y + .02 - .13 * (1 - clamp(rho / 1.35, 0, 1)) ** 2 + .012 * Math.sin(t * .5 + a * 3)

// ── Subject ─────────────────────────────────────────────────────────────────────────────────────────────────────

/** What the spiral is built from: the destinations and their proposed zones, the stated relationships, the reading paths and the zones' names. */
export type SpiralInput = { points: readonly FieldPoint[]; placements: Readonly<Record<string, ZoneId>>; relations: readonly FieldRelation[]; paths: readonly StudyPath[]; zones: Readonly<Record<ZoneId, string>> }
const PROPOSAL = 'proposal, 13 December 2026: pending owner review'

/**
 * The subject. Zones carry the owner's approved names; destinations carry their link, their place (art) and their
 * proposed zone (hypothetical); paths and cases carry the owner's order (semantic links). Fails closed on a missing
 * zone name, a destination with no zone, a relationship naming something absent, more
 * paths than the double helix has strands, an empty path, or a case in two paths.
 */
export function spiralSubject(input: SpiralInput): Snapshot {
  const entities: Entity[] = [{ id: 'environment', kind: 'environment', signals: { seed: art(SPIRAL_SEED), profiles: art(PROFILES as unknown as Json), families: art(BED_FAMILIES as unknown as Json) } }]
  const links: Link[] = []
  for (const id of zoneIds) {
    const name = input.zones[id]
    if (!name) throw new Error(`no name for the zone ${id}`)
    entities.push({ id: `zone-${id}`, kind: 'zone', signals: { label: signal(name, null, 'schematic', ['owner decision, 13 December 2026']), span: art([ZONES[id].from, ZONES[id].to]) } })
  }
  const ids = new Set<string>(), places = spiralPlaces(input.points, input.placements)
  for (const point of input.points) {
    const place = places.get(point.id)
    if (!place) throw new Error(`no zone in the spiral for ${point.id}`)
    ids.add(point.id)
    entities.push({ id: point.id, kind: 'destination', signals: { href: signal(point.href, null, 'schematic', ['site-map']), place: art({ h: place.h, theta: place.theta }), zone: signal(place.zone, null, 'hypothetical', [PROPOSAL]) } })
    links.push({ id: `zone-${place.zone}-places-${point.id}`, from: `zone-${place.zone}`, to: point.id, kind: 'places', space: 'spatial', evidence: 'hypothetical', rationale: 'Proposed placement, pending owner review; it states nothing yet.' })
  }
  for (const relation of input.relations) {
    if (!ids.has(relation.from) || !ids.has(relation.to)) throw new Error(`a stated relationship names something outside the spiral: ${relation.from} → ${relation.to}`)
    links.push({ id: `${relation.from}-${relation.kind}-${relation.to}`, from: relation.from, to: relation.to, kind: relation.kind, space: 'semantic', evidence: 'schematic', rationale: relation.rationale })
  }
  if (input.paths.length > 2) throw new Error(`the spiral's double helix has two strands, not ${input.paths.length}`)
  const seen = new Set<string>()
  input.paths.forEach((path, p) => {
    if (!path.cases.length) throw new Error(`path ${path.id} has no published case`)
    entities.push({ id: path.id, kind: 'path', signals: { label: signal(path.label, null, 'schematic', ['capabilities.workPaths']), bearing: art(PATH_BEARING + p * Math.PI, 'rad') } })
    path.cases.forEach((item, i) => {
      if (seen.has(item.slug)) throw new Error(`case ${item.slug} is in two paths`)
      seen.add(item.slug)
      entities.push({ id: item.slug, kind: 'case', signals: { href: signal(item.href, null, 'schematic', ['release']), name: signal(item.name, null, 'schematic', ['primary-evidence.caseNames']), path: signal(path.id, null, 'schematic', ['capabilities.workPaths']), order: signal(i, null, 'schematic', ['capabilities.workPaths']) } })
      links.push({ id: `${path.id}-includes-${item.slug}`, from: path.id, to: item.slug, kind: 'includes', space: 'semantic', evidence: 'schematic', rationale: `${item.name} is case ${i + 1} of ${path.cases.length} in the path “${path.label}”.` })
      if (i) links.push({ id: `${path.cases[i - 1].slug}-then-${item.slug}`, from: path.cases[i - 1].slug, to: item.slug, kind: 'then', space: 'semantic', evidence: 'schematic', rationale: `Next in the path “${path.label}”.` })
    })
  })
  return snapshot({ id: 'living-spiral', parent: null, branch: 'field-studies', entities, links })
}

// ── Model ───────────────────────────────────────────────────────────────────────────────────────────────────────

export type SpiralPointModel = { id: string; href: string; kind: 'destination' | 'case'; zone: ZoneId; h: number; theta: number; path: string | null; order: number }
export type SpiralPathModel = { id: string; label: string; bearing: number; cases: readonly string[] }
export type SpiralModel = {
  id: string; revision: string
  zones: readonly { id: ZoneId; label: string; from: number; to: number; tone: number }[]
  points: readonly SpiralPointModel[]
  paths: readonly SpiralPathModel[]
  stated: readonly { from: string; to: string }[]
  /** Per strand: bearing, start height, end height, hue, width, alpha (STRAND_STRIDE). */
  strands: Float64Array
  /** Per counter-wound strand of the structures: bearing, hue. */
  lattice: Float64Array
  /** Per bed particle: radius, bearing, depth, size, tone, rate (BED_STRIDE). */
  bed: Float64Array
  /** Per rising particle: bearing, phase, speed, lift, size. */
  risers: Float64Array
  /** Per crown particle: bearing, phase, speed, spread, brightness. */
  emission: Float64Array
  /** Per spectral filament: bearing, phase, length, hue. */
  filaments: Float64Array
  /** Ambient points: x, y, z, size. */
  ambient: Float64Array
  families: readonly BedFamily[]
}
export const STRAND_STRIDE = 6, BED_STRIDE = 6
const value = <T>(subject: Snapshot, id: string, key: string) => signalOf(subject, id, key)?.value as T

/** Where along its path's span a case sits: evenly between PATH_SPAN, in the path's order. */
export const caseHeight = (order: number, count: number) => PATH_FROM + (PATH_TO - PATH_FROM) * (count === 1 ? .5 : PATH_SPAN[0] + (PATH_SPAN[1] - PATH_SPAN[0]) * order / (count - 1))
export const pathBearing = (bearing: number, h: number) => bearing + PATH_TURNS * TAU * (h - PATH_FROM) / (PATH_TO - PATH_FROM)

/** Reads the subject once into the numbers a frame needs, with the seeded material (material, not identity). */
export function spiralModel(subject: Snapshot): SpiralModel {
  const of = (kind: string) => subject.entities.filter(entity => entity.kind === kind)
  const tones = { exists: TONE.exists, understand: TONE.understand, possible: TONE.possible } as const
  const zones = of('zone').map(entity => { const id = entity.id.replace(/^zone-/, '') as ZoneId, [from, to] = value<number[]>(subject, entity.id, 'span'); return { id, label: value<string>(subject, entity.id, 'label'), from, to, tone: tones[id] } })
  const paths = of('path').map(entity => ({ id: entity.id, label: value<string>(subject, entity.id, 'label'), bearing: value<number>(subject, entity.id, 'bearing'), cases: subject.links.filter(link => link.kind === 'includes' && link.from === entity.id).map(link => link.to) }))
  const points: SpiralPointModel[] = [
    ...of('destination').map(entity => { const place = value<{ h: number; theta: number }>(subject, entity.id, 'place'); return { id: entity.id, href: value<string>(subject, entity.id, 'href'), kind: 'destination' as const, zone: value<ZoneId>(subject, entity.id, 'zone'), h: place.h, theta: place.theta, path: null, order: 0 } }),
    ...of('case').map(entity => {
      const path = paths.find(item => item.id === value<string>(subject, entity.id, 'path'))!, order = value<number>(subject, entity.id, 'order'), h = caseHeight(order, path.cases.length)
      return { id: entity.id, href: value<string>(subject, entity.id, 'href'), kind: 'case' as const, zone: zoneOf(h), h, theta: pathBearing(path.bearing, h), path: path.id, order }
    }),
  ]
  const random = seeded(SPIRAL_SEED)
  const strands = new Float64Array(COUNTS.strands * STRAND_STRIDE)
  for (let j = 0; j < COUNTS.strands; j++) {
    const bold = j % 5 === 0
    strands.set([j / COUNTS.strands * TAU + (random() - .5) * .25, -.02 + random() * .06, .86 + random() * .16, (j * 5) % 12, bold ? 1.45 : .55 + random() * .45, bold ? .72 : .34 + random() * .26], j * STRAND_STRIDE)
  }
  const lattice = new Float64Array(COUNTS.lattice * 2)
  for (let j = 0; j < COUNTS.lattice; j++) lattice.set([j / COUNTS.lattice * TAU + .2, (j * 7 + 3) % 12], j * 2)
  // The bed: dense toward the root, with clumps; mostly silver dust, some spectral grains, a few luminous ones.
  const bed = new Float64Array(COUNTS.bed * BED_STRIDE), clumps = [[.42, .6], [.9, 2.4], [.7, 4.1], [1.05, 5.4], [.3, 3.2]]
  for (let i = 0; i < COUNTS.bed; i++) {
    let rho = .12 + 1.18 * random() ** 1.6, a = random() * TAU
    if (random() < .3) { const [cr, ca] = clumps[i % clumps.length]; rho = cr + (random() - .5) * .16; a = ca + (random() - .5) * .5 }
    const roll = random(), tone = roll < .04 ? TONE.core : roll < .22 ? Math.floor(random() * 12) : roll < .42 ? TONE.silver : TONE.dust
    bed.set([rho, a, random() * 2 - 1, roll < .04 ? 1.4 + random() * .9 : .4 + random() ** 3 * 1.2, tone, .7 + random() * .6], i * BED_STRIDE)
  }
  const risers = new Float64Array(COUNTS.risers * 5)
  for (let i = 0; i < COUNTS.risers; i++) risers.set([random() * TAU, random(), .022 + random() * .03, .9 + random() * .2, .55 + random() ** 2 * .9], i * 5)
  const emission = new Float64Array(COUNTS.emission * 5)
  for (let i = 0; i < COUNTS.emission; i++) emission.set([random() * TAU, random(), .035 + random() * .04, (random() - .5) * 1.4, random()], i * 5)
  const filaments = new Float64Array(COUNTS.filaments * 4)
  for (let i = 0; i < COUNTS.filaments; i++) filaments.set([i / COUNTS.filaments * TAU + random() * .1, random() * TAU, .2 + random() * .18, i % 12], i * 4)
  const ambient = new Float64Array(COUNTS.ambient * 4)
  for (let i = 0; i < COUNTS.ambient; i++) ambient.set([(random() - .5) * 3.8, (random() - .5) * 2.6, (random() - .5) * 2, random() < .07 ? 1.1 : .4], i * 4)
  return {
    id: subject.id, revision: subject.revision, zones, points, paths, strands, lattice, bed, risers, emission, filaments, ambient,
    families: value<BedFamily[]>(subject, 'environment', 'families'),
    stated: subject.links.filter(link => link.space === 'semantic' && link.kind === 'contains').map(link => ({ from: link.from, to: link.to })),
  }
}

// ── View and stage ──────────────────────────────────────────────────────────────────────────────────────────────

export const spiralLenses = ['structure', 'paths', 'relationships', 'conditions', 'time'] as const
export type SpiralLens = (typeof spiralLenses)[number]
/**
 * The ephemeral view. `focus` is the height the camera centres on; `shape` blends the forms; `zone` is the zone being
 * looked at (null: the whole); `path` is the chosen reading path in the Paths lens.
 */
export type SpiralView = { t: number; yaw: number; pitch: number; zoom: number; focus: number; shape: number; lens: SpiralLens; path: string | null; zone: ZoneId | null; conditions: Conditions; moving: boolean }
export const spiralRest = (form: Form = 'cone'): SpiralView => ({ t: 0, yaw: -.1, pitch: WHOLE.pitch, zoom: WHOLE.zoom, focus: WHOLE.focus, shape: form === 'vortex' ? 1 : 0, lens: 'structure', path: null, zone: null, conditions: neutralConditions, moving: false })
export const zoneCamera = (zone: ZoneId | null): ZoneCamera => zone ? ZONES[zone] : WHOLE

/**
 * Where the spiral sits: centred in a region of its stage (wide screens: beside the words; phones: the whole portrait
 * stage). On a phone the scale follows the width, so the bed and the crown run to the edges: the material continues
 * past the frame rather than the figure shrinking to fit it.
 */
export const SPIRAL_COMPOSITION = { wide: { x: .5, y: .5, sx: .33, sy: .43 }, narrow: { x: .5, y: .5, sx: .5, sy: .4 } } as const
export function spiralStage(width: number, height: number, composition: keyof typeof SPIRAL_COMPOSITION, region: Bounds = { left: 0, top: 0, right: width, bottom: height }): Stage {
  const c = SPIRAL_COMPOSITION[composition], w = Math.max(1, region.right - region.left), h = Math.max(1, region.bottom - region.top)
  return { width, height, cx: region.left + w * c.x, cy: region.top + h * c.y, scale: Math.max(1, Math.min(w * c.sx, h * c.sy)) }
}
/** The camera's distance: farther than the living field's, so the tall spiral is not distorted where it nears the viewer. */
export const DISTANCE = 4.6
/** The camera, as the living field's (yaw, then pitch, then a gentle perspective), centred on the view's focus height; writes [x, y, depth, scale]. */
export function spiralProjector(view: SpiralView, stage: Stage) {
  const cosY = Math.cos(view.yaw), sinY = Math.sin(view.yaw), cosP = Math.cos(view.pitch), sinP = Math.sin(view.pitch), k = stage.scale * view.zoom, fy = BASE_Y - view.focus * HEIGHT
  return (x: number, y: number, z: number, out: Float64Array) => {
    const yy0 = y - fy, xx = x * cosY + z * sinY, z0 = -x * sinY + z * cosY
    const yy = yy0 * cosP - z0 * sinP, zz = yy0 * sinP + z0 * cosP, p = DISTANCE / (DISTANCE + zz)
    out[0] = stage.cx + xx * k * p; out[1] = stage.cy + yy * k * p; out[2] = zz; out[3] = p
  }
}
type Project = ReturnType<typeof spiralProjector>

// ── Frame ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** Tones: 0–11 the spectrum; the rest are roles. A sink maps a tone to a colour. */
export const TONE = { dust: 12, silver: 13, core: 14, turn: 15, measure: 16, exists: 17, understand: 18, possible: 19, ambient: 20 } as const
export const SPIRAL_TONES = 21
/** A zone's haze at its centre, before the lens's multiplier. */
export const SPIRAL_HAZE = .16
export type SpiralSink = {
  haze(x: number, y: number, radius: number, tone: number, alpha: number): void
  dot(x: number, y: number, r: number, tone: number, alpha: number): void
  /** A polyline of `count` points in `xy` (x0, y0, x1, y1, …). The buffer is reused: read it during the call only. */
  line(xy: Float64Array, count: number, tone: number, width: number, alpha: number): void
  /** `count` separate segments in `xy` (x0, y0, x1, y1 per segment). */
  marks(xy: Float64Array, count: number, tone: number, width: number, alpha: number): void
  ring(x: number, y: number, r: number, tone: number, width: number, alpha: number): void
}

const scratch = { p: new Float64Array(4), q: new Float64Array(3), xy: new Float64Array(1024), marks: new Float64Array(160) }

/** The axis's sway at height h: the whole spiral bends gently, more in wind and more near the crown. */
function axisAt(h: number, t: number, wind: number, out: Float64Array) {
  const sway = (.03 + .06 * wind) * h * h
  out[0] = sway * Math.sin(t * .17 + h * 1.9); out[1] = BASE_Y - h * HEIGHT; out[2] = sway * Math.cos(t * .13 + h * 1.4)
}
/**
 * A point of the swept surface: height h, profile angle s, at time t, pushed out by `lift`. The profile is one closed
 * curve (three harmonics, each at its own rate, scaled by the deformation), turned by `twist` per unit height and by
 * the slow spin, with a bounded differential sway so the turns never wind up over time.
 */
function surfaceAt(view: SpiralView, t: number, h: number, s: number, lift: number, out: Float64Array, twist = TWIST) {
  const r = spiralRadius(view.shape, h) * lift, A = deformation(h)
  const rho = 1 + A * (.55 * Math.cos(2 * s + 2.2 * h + t * .23) + .32 * Math.cos(3 * s - 6.1 * h + t * .37 + 1.1) + .18 * Math.cos(5 * s + 9.3 * h - t * .51 + 2.3))
  const phi = s + twist * turnAt(h) + t * SPIN + .45 * Math.sin(t * .09 + h * 2.6)
  axisAt(h, t, view.conditions.wind, out)
  out[0] += r * rho * Math.cos(phi); out[2] += r * rho * Math.sin(phi)
  out[1] += A * .07 * Math.sin(2 * s + t * .4 + h * 5)
}
/** One curve on the surface from height h0 to h1 at bearing s (a strand), projected into xy; returns its point count. */
function strandLine(view: SpiralView, t: number, s: number, h0: number, h1: number, n: number, lift: number, project: Project, xy: Float64Array, twist = TWIST) {
  const q = scratch.q, p = scratch.p
  for (let i = 0; i <= n; i++) { surfaceAt(view, t, h0 + (h1 - h0) * i / n, s, lift, q, twist); project(q[0], q[1], q[2], p); xy[2 * i] = p[0]; xy[2 * i + 1] = p[1] }
  return n + 1
}
/** One ring of the surface at height h, projected into xy. */
function ringLine(view: SpiralView, h: number, lift: number, n: number, offset: number, project: Project, xy: Float64Array) {
  const q = scratch.q, p = scratch.p
  for (let i = 0; i <= n; i++) { surfaceAt(view, view.t, h, offset + i / n * TAU, lift, q); project(q[0], q[1], q[2], p); xy[2 * i] = p[0]; xy[2 * i + 1] = p[1] }
  return n + 1
}
/** One stratum of the bed: a closed curve at radius rho, deformed and turning at the bed's differential rate (F1's nested copies, laid flat). */
function bedRing(view: SpiralView, rho: number, i: number, n: number, project: Project, xy: Float64Array) {
  const t = view.t, spin = t * BED_SPIN / (rho + .3) + i * .7, p = scratch.p
  for (let k = 0; k <= n; k++) {
    const s = k / n * TAU, r = rho * (1 + .16 * Math.cos(2 * s + i * 1.3 + t * .21) + .09 * Math.cos(3 * s - i * .8 + t * .33) + .05 * Math.cos(5 * s + i * 2.1 - t * .47)), a = s + spin
    project(r * Math.cos(a), moundY(r, t, a), r * Math.sin(a), p); xy[2 * k] = p[0]; xy[2 * k + 1] = p[1]
  }
  return n + 1
}
/** One curve of a bed family (F1's construction, laid around the root): u across the family, written into xy. */
function bedFamilyCurve(view: SpiralView, f: BedFamily, u: number, n: number, project: Project, xy: Float64Array) {
  const t = view.t, q = f.phase + t * f.rate, p = scratch.p
  const theta = f.theta + f.arc * (u - .5) + t * BED_SPIN / (f.rho + .3), cosT = Math.cos(theta), sinT = Math.sin(theta)
  const A = f.twist * u + .25 * Math.sin(q * .7 + u * 2), cosA = Math.cos(A), sinA = Math.sin(A)
  const size = f.size * (1 - .55 * Math.abs(u - .5) * 2) * (1 + .06 * Math.sin(q + u * 4)), rho = f.rho + .05 * Math.sin(q * .5 + u * 3)
  const cx = rho * cosT, cz = rho * sinT, cy = moundY(rho, 0, 0) - .03 - .035 * Math.sin(q * .4 + u * 2), wobble = .5 * Math.sin(q * .6)
  for (let i = 0; i <= n; i++) {
    const s = i / n * TAU, r = 1 + f.a2 * Math.cos(2 * s + f.p2 + wobble) + f.a3 * Math.cos(3 * s + f.p3)
    const along = r * Math.cos(s) * size, across = r * Math.sin(s) * f.ellipse * size
    project(cx + cosT * along - sinT * across * sinA, cy - across * cosA * .55, cz + sinT * along + cosT * across * sinA, p)
    xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
  }
  return n + 1
}
/** A reading path's point at height h, fixed in the environment (its bearing does not spin). */
function pathAt(view: SpiralView, path: { bearing: number }, h: number, out: Float64Array) {
  const theta = pathBearing(path.bearing, h), r = spiralRadius(view.shape, h) * 1.14 + .05
  axisAt(h, view.t, view.conditions.wind, out)
  out[0] += r * Math.cos(theta); out[2] += r * Math.sin(theta)
}
/** A destination's point: on the surface's radius at its height and bearing, fixed in the environment, bobbing a little. */
function destinationAt(view: SpiralView, point: SpiralPointModel, out: Float64Array) {
  const r = spiralRadius(view.shape, point.h) * 1.02 + .03
  axisAt(point.h, view.t, view.conditions.wind, out)
  out[0] += r * Math.cos(point.theta); out[2] += r * Math.sin(point.theta); out[1] += .012 * Math.sin(view.t * .5 + point.theta * 3)
}
function arrowhead(sink: SpiralSink, x0: number, y0: number, x1: number, y1: number, tone: number, width: number, alpha: number) {
  const angle = Math.atan2(y1 - y0, x1 - x0), xy = scratch.marks
  for (let side = 0; side < 2; side++) { const a = angle + (side ? .45 : -.45); xy[side * 4] = x1; xy[side * 4 + 1] = y1; xy[side * 4 + 2] = x1 - Math.cos(a) * 10; xy[side * 4 + 3] = y1 - Math.sin(a) * 10 }
  sink.marks(xy, 2, tone, width, alpha)
}
const ZONE_SPANS = zoneIds.map(id => [ZONES[id].from, ZONES[id].to] as const)

/**
 * Everything but the registered points, back to front: the ambient field and the zones' hazes; the bed (sediment
 * rings, bodies of material, dust); the structures (counter-wound lattice, graduated rings); the strands, whose
 * material changes as they rise; the crown (dotted rings, fraying fibers, spectral filaments); the material in motion
 * (rising and emitted particles); and the emphasized trajectory or, in the Paths lens, the reading paths.
 */
export function renderSpiral(model: SpiralModel, view: SpiralView, stage: Stage, sink: SpiralSink, detail: SpiralDetail = SPIRAL_DETAIL.full) {
  const project = spiralProjector(view, stage), p = scratch.p, q = scratch.q, xy = scratch.xy
  const { lens, t, conditions: c } = view
  const shift = Math.floor(clamp(c.temp, 0, 1) * 3), hue = (n: number) => (n + shift) % 12
  const loud = lens === 'relationships' ? .42 : lens === 'paths' ? .58 : 1
  const weather = lens === 'conditions' ? 1.5 : 1
  const focus = (h: number) => !view.zone || zoneOf(h) === view.zone ? 1 : .3

  for (let i = 0; i < detail.ambient; i++) { const o = i * 4; project(model.ambient[o], model.ambient[o + 1], model.ambient[o + 2], p); sink.dot(p[0], p[1], model.ambient[o + 3] * p[3], TONE.ambient, clamp((.18 + .22 * c.humidity) * weather, 0, 1)) }
  for (const zone of model.zones) {
    const h = (zone.from + zone.to) / 2
    axisAt(h, t, c.wind, q); project(q[0], q[1], q[2], p)
    sink.haze(p[0], p[1], Math.max(1, stage.scale * view.zoom * (spiralRadius(view.shape, h) + .5) * 1.3), zone.tone, (lens === 'conditions' ? 1 : .55) * (.7 + .5 * c.humidity) * focus(h))
  }

  // What exists: the bed, heaped toward the root. Nested strata, dense toward the centre; the bodies of material; the dust.
  for (let i = 0; i < detail.sediment; i++) {
    const u = detail.sediment > 1 ? i / (detail.sediment - 1) : 0
    sink.line(xy, bedRing(view, .2 + 1.12 * u ** 1.3, i, detail.ringSamples, project, xy), hue(i * 7), .5, (.4 - .18 * u) * loud * focus(0))
  }
  for (const family of model.families) for (let k = 0; k < detail.familyCurves; k++) {
    const u = detail.familyCurves > 1 ? k / (detail.familyCurves - 1) : 0, count = bedFamilyCurve(view, family, u, detail.familySamples, project, xy)
    sink.line(xy, count, hue(family.hue + Math.floor(u * 4)), .5, .42 * loud * focus(0))
    if (k % 4 === 1) for (let i = 2; i < count; i += 6) sink.dot(xy[2 * i], xy[2 * i + 1], .7, TONE.dust, .6 * loud * focus(0))
  }
  const bedAlpha = clamp((.58 + .4 * c.humidity) * weather, 0, 1) * Math.sqrt(loud) * focus(0), bedStep = Math.max(1, Math.round(COUNTS.bed / detail.bed))
  for (let i = 0; i < COUNTS.bed; i += bedStep) {
    const o = i * BED_STRIDE, rho = model.bed[o], a = model.bed[o + 1] + t * BED_SPIN * model.bed[o + 5] / (rho + .3), tone = model.bed[o + 4]
    project(rho * Math.cos(a), moundY(rho, t, model.bed[o + 1]) + model.bed[o + 2] * (.03 + .07 * (1 - Math.min(rho, 1))), rho * Math.sin(a), p)
    sink.dot(p[0], p[1], model.bed[o + 3] * p[3], tone < 12 ? hue(tone) : tone, bedAlpha * (tone === TONE.core ? 1.25 : tone < 12 ? 1.1 : 1))
  }

  // How we understand it: a counter-wound lattice and graduated rings, in silver and steel.
  for (let j = 0; j < detail.lattice; j++) {
    const o = Math.floor(j * COUNTS.lattice / detail.lattice) * 2
    for (const [h0, h1, weight] of [[.3, .42, .35], [.42, .64, 1], [.64, .76, .35]] as const)
      sink.line(xy, strandLine(view, t, model.lattice[o], h0, h1, Math.max(4, Math.round(detail.samples * (h1 - h0))), 1, project, xy, -TWIST * .85), TONE.silver, .45, .24 * weight * loud * focus((h0 + h1) / 2))
  }
  for (let i = 0; i < 7; i++) {
    const h = .39 + i * .048, m = scratch.marks
    sink.line(xy, ringLine(view, h, 1, detail.ringSamples, 0, project, xy), TONE.silver, .7, .42 * loud * focus(h))
    for (let k = 0; k < 36; k++) {
      surfaceAt(view, t, h, k / 36 * TAU, 1, q); project(q[0], q[1], q[2], p); m[k * 4] = p[0]; m[k * 4 + 1] = p[1]
      surfaceAt(view, t, h, k / 36 * TAU, k % 9 === 0 ? 1.1 : 1.045, q); project(q[0], q[1], q[2], p); m[k * 4 + 2] = p[0]; m[k * 4 + 3] = p[1]
    }
    sink.marks(m, 36, TONE.measure, .7, .62 * loud * focus(h))
  }

  // The strands: one profile point swept from bed to crown. Spectral in the bed and the crown; through the structures,
  // every other strand turns silver. A few are bold, most are fine (the references' dynamic range).
  for (let j = 0; j < model.strands.length / STRAND_STRIDE; j++) {
    const o = j * STRAND_STRIDE, s = model.strands[o], h0 = model.strands[o + 1], h1 = model.strands[o + 2], width = model.strands[o + 4], alpha = model.strands[o + 5]
    ZONE_SPANS.forEach(([from, to], z) => {
      const a = Math.max(h0, z ? from - .004 : h0), b = Math.min(h1, z === 2 ? h1 : to + .004)
      if (b <= a) return
      const n = Math.max(3, Math.round(detail.samples * (b - a))), tone = z === 1 && j % 2 === 0 ? TONE.silver : hue(model.strands[o + 3])
      sink.line(xy, strandLine(view, t, s, a, b, n, 1, project, xy), tone, width, alpha * (z === 2 ? 1.1 : 1) * loud * focus((a + b) / 2))
      if (lens === 'time' && j % 2 === 0) sink.line(xy, strandLine(view, t - 1.4, s, a, b, n, 1, project, xy), tone, .5, .2 * focus((a + b) / 2))
    })
  }

  // What else is possible: the crown. Dotted rings that run through the spectrum, the strands fraying into fibers,
  // and delicate spectral filaments fanning out, each swaying in the wind.
  for (const h of [.8, .88, .96, 1.04]) {
    const n = ringLine(view, h, 1, detail.ringSamples, h * 3, project, xy)
    for (let i = 0; i < n; i += 2) sink.dot(xy[2 * i], xy[2 * i + 1], 1.05, hue(Math.floor(i / n * 12)), .7 * loud * focus(h))
  }
  const spreads = [-2.2, 1.6, 3.1]
  for (let j = 0; j < model.strands.length / STRAND_STRIDE; j++) {
    const o = j * STRAND_STRIDE, s = model.strands[o], h1 = model.strands[o + 2]
    for (let k = 0; k < detail.fibers; k++) {
      const length = .1 + .05 * k + .03 * Math.sin(j * 2.3 + k), spread = spreads[k] * (j % 2 ? 1 : -1)
      for (let i = 0; i <= 16; i++) {
        const h = h1 + length * i / 16, d = h - h1
        surfaceAt(view, t, h, s + spread * d + c.wind * .5 * Math.sin(t * .6 + j + k) * d * 3, 1 + d * 1.5, q); project(q[0], q[1], q[2], p)
        xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
      }
      sink.line(xy, 17, hue(model.strands[o + 3] + k), .5, .55 * loud * focus(1))
    }
  }
  const filamentStep = Math.max(1, Math.round(COUNTS.filaments / detail.filaments))
  for (let f = 0; f < COUNTS.filaments; f += filamentStep) {
    const o = f * 4, s = model.filaments[o], phase = model.filaments[o + 1], length = model.filaments[o + 2]
    for (let i = 0; i <= 24; i++) {
      const d = length * i / 24
      surfaceAt(view, t, .86 + d, s + .5 * Math.sin(t * .12 + phase) * d * 3 + c.wind * .3 * d * Math.sin(t * .5 + phase), 1.02 + d * 1.2, q); project(q[0], q[1], q[2], p)
      xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
    }
    sink.line(xy, 25, hue(model.filaments[o + 3]), .45, .3 * loud * focus(1))
  }

  // The material in motion: grains drawn up from the bed, changing as they rise (dust, then silver, then spectral or
  // luminous), and light leaving the crown. Their brightness eases in and out at the ends of their travel.
  const riserStep = Math.max(1, Math.round(COUNTS.risers / detail.risers))
  for (let i = 0; i < COUNTS.risers; i += riserStep) {
    const o = i * 5, s = model.risers[o], phase = model.risers[o + 1], speed = model.risers[o + 2], lift = model.risers[o + 3]
    const travel = (tt: number) => ((phase + tt * speed) % 1 + 1) % 1 * 1.06 - .03, h = travel(t)
    const tone = h < ZONES.exists.to ? TONE.dust : h < ZONES.understand.to ? TONE.silver : i % 7 === 0 ? TONE.core : hue(i)
    const ease = clamp((h + .03) / .1, 0, 1) * clamp((1.03 - h) / .1, 0, 1)
    surfaceAt(view, t, h, s + .3 * Math.sin(t * .2 + phase * TAU), lift, q); project(q[0], q[1], q[2], p)
    if (lens === 'time') {
      const x = p[0], y = p[1], before = travel(t - .8)
      if (before < h) { surfaceAt(view, t - .8, before, s + .3 * Math.sin((t - .8) * .2 + phase * TAU), lift, q); project(q[0], q[1], q[2], p); xy[0] = p[0]; xy[1] = p[1]; xy[2] = x; xy[3] = y; sink.line(xy, 2, tone, .6, .35 * ease) }
      p[0] = x; p[1] = y
    }
    sink.dot(p[0], p[1], model.risers[o + 4] * p[3], tone, .82 * ease * Math.sqrt(loud) * focus(h))
  }
  const emissionStep = Math.max(1, Math.round(COUNTS.emission / detail.emission))
  for (let i = 0; i < COUNTS.emission; i += emissionStep) {
    const o = i * 5, u = ((model.emission[o + 1] + t * model.emission[o + 2]) % 1 + 1) % 1, bright = model.emission[o + 4]
    surfaceAt(view, t, .9 + u * .24, model.emission[o] + model.emission[o + 3] * u, 1 + u * .7, q)
    project(q[0] + c.wind * u * .28, q[1] - c.wind * u * .04, q[2], p)
    sink.dot(p[0], p[1], (bright > .8 ? 2.1 : .6 + bright * .9) * p[3], bright > .8 ? TONE.core : hue(i), .9 * Math.sin(Math.PI * u) * Math.sqrt(loud) * focus(1))
  }

  // The emphasized trajectory: one ember line from the bed to the crown, or, in the Paths lens, the reading paths.
  if (lens === 'paths') for (const path of model.paths) {
    const chosen = !view.path || view.path === path.id
    for (let i = 0; i <= 140; i++) { pathAt(view, path, PATH_FROM + (PATH_TO - PATH_FROM) * i / 140, q); project(q[0], q[1], q[2], p); xy[2 * i] = p[0]; xy[2 * i + 1] = p[1] }
    sink.line(xy, 141, TONE.turn, chosen ? 2.2 : 1, chosen ? .95 : .28)
    arrowhead(sink, xy[272], xy[273], xy[280], xy[281], TONE.turn, chosen ? 2.2 : 1, chosen ? .95 : .28)
    if (view.moving && chosen) { pathAt(view, path, PATH_FROM + (PATH_TO - PATH_FROM) * ((t * .05 + model.paths.indexOf(path) * .5) % 1), q); project(q[0], q[1], q[2], p); sink.dot(p[0], p[1], 2.8, TONE.core, .95) }
  } else if (lens !== 'relationships') {
    sink.line(xy, strandLine(view, t, INQUIRY.s, INQUIRY.from, INQUIRY.to, 150, INQUIRY.lift, project, xy), TONE.turn, 1.5, .82)
    if (view.moving) { const h = (t * .04) % 1 * (INQUIRY.to - INQUIRY.from) + INQUIRY.from; surfaceAt(view, t, h, INQUIRY.s, INQUIRY.lift, q); project(q[0], q[1], q[2], p); sink.dot(p[0], p[1], 2.6, TONE.core, .95) }
  }
}

/** Where every registered point is in this frame (destinations and cases), with its depth. */
export function spiralPositions(model: SpiralModel, view: SpiralView, stage: Stage) {
  const project = spiralProjector(view, stage), q = new Float64Array(3), p = new Float64Array(4), paths = new Map(model.paths.map(path => [path.id, path]))
  return model.points.map(point => {
    if (point.kind === 'case') pathAt(view, paths.get(point.path!)!, point.h, q); else destinationAt(view, point, q)
    project(q[0], q[1], q[2], p)
    return { id: point.id, x: p[0], y: p[1], depth: p[2] }
  })
}
/** Where each zone's name sits: at its middle height, just outside the spiral on the side away from the bearing 0. */
export function zoneAnchors(model: SpiralModel, view: SpiralView, stage: Stage) {
  const project = spiralProjector(view, stage), q = new Float64Array(3), p = new Float64Array(4)
  return model.zones.map(zone => {
    const h = (zone.from + zone.to) / 2
    axisAt(h, view.t, view.conditions.wind, q); project(q[0], q[1], q[2], p)
    const x = p[0], y = p[1], reach = Math.max(spiralRadius(view.shape, zone.from), spiralRadius(view.shape, h), spiralRadius(view.shape, zone.to)) * 1.15 + .08
    project(q[0] - reach, q[1], q[2], p)
    return { id: zone.id, x: Math.min(p[0], x - 24), y, axis: x }
  })
}

/**
 * The registered points. In the Relationships lens, each stated relationship as a straight arrow, section → member.
 * Destinations are ringed points (a cream core in an ember ring) in every lens but Paths, where the chosen path's
 * cases take the rings and the destinations become small silver marks. Points outside the zone being looked at dim;
 * the active point's ring grows. A leader runs to each label the adapter placed on the figure.
 */
export function renderSpiralPoints(model: SpiralModel, view: SpiralView, positions: readonly { id: string; x: number; y: number }[], labels: ReadonlyMap<string, readonly [number, number]>, active: string | null, sink: SpiralSink) {
  const at = new Map(positions.map(position => [position.id, position])), xy = scratch.marks
  if (view.lens === 'relationships') for (const link of model.stated) {
    const a = at.get(link.from), b = at.get(link.to)
    if (!a || !b) continue
    const angle = Math.atan2(b.y - a.y, b.x - a.x), tipX = b.x - Math.cos(angle) * 12, tipY = b.y - Math.sin(angle) * 12
    xy[0] = a.x; xy[1] = a.y; xy[2] = tipX; xy[3] = tipY; sink.marks(xy, 1, TONE.turn, 1.8, .95)
    arrowhead(sink, a.x, a.y, tipX, tipY, TONE.turn, 1.8, .95)
  }
  const paths = view.lens === 'paths'
  for (const point of model.points) {
    const position = at.get(point.id)
    if (!position) continue
    const isCase = point.kind === 'case', dim = view.zone && zoneOf(point.h) !== view.zone ? .5 : 1
    if (isCase !== paths) { if (!isCase) sink.dot(position.x, position.y, 2.2, TONE.silver, .55 * dim); continue }
    const chosen = !isCase || !view.path || view.path === point.path, focused = active === point.id, label = labels.get(point.id)
    if (label) { xy[0] = position.x; xy[1] = position.y; xy[2] = label[0]; xy[3] = label[1]; sink.marks(xy, 1, TONE.silver, .7, (chosen ? .5 : .15) * dim) }
    sink.ring(position.x, position.y, focused ? 12 : 8.5, TONE.turn, focused ? 2 : 1.4, (chosen ? (focused ? 1 : .85) : .25) * dim)
    sink.dot(position.x, position.y, 3.6, TONE.core, (chosen ? 1 : .35) * dim)
  }
}

// ── Material ────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * The spectrum: twelve hues from the spectral ramp, each at its own lightness and chroma. Neighbours differ in both,
 * so the strands read as rich and varied rather than one pastel wash: some deep and saturated, some near white. The
 * zone hazes keep F3's low-chroma hues; silver, the luminous core, steel for measurement and the ember are roles.
 */
export const SPECTRUM = Array.from({ length: 12 }, (_, i) => [.13 + .07 * i, [.66, .8, .72, .9][i % 4], [.17, .12, .15, .075][i % 4]] as const)
const ZONE_HUES: Readonly<Record<ZoneId, readonly [number, number, number]>> = { exists: [.3, .62, .07], understand: [.79, .64, .07], possible: [.5, .64, .065] }
export type SpiralAnchors = { spectral: readonly RGB[]; silver: readonly RGB[]; cyanotype: readonly RGB[]; ground: RGB; turn: RGB }
export function spiralPalette(anchors: SpiralAnchors) {
  const sample = (t: number) => {
    const n = anchors.spectral.length - 1, x = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), u = x - i
    const a = toOklab(anchors.spectral[i]), b = toOklab(anchors.spectral[i + 1])
    return [0, 1, 2].map(c => a[c] + (b[c] - a[c]) * u)
  }
  const develop = ([t, lightness, chroma]: readonly [number, number, number]) => { const [, a, b] = sample(t), c = Math.hypot(a, b) || 1; return fromOklab([lightness, a * chroma / c, b * chroma / c]) }
  const tones: RGB[] = SPECTRUM.map(develop)
  tones[TONE.dust] = anchors.silver[3]; tones[TONE.silver] = anchors.silver[4]; tones[TONE.core] = anchors.silver[5]
  tones[TONE.turn] = anchors.turn; tones[TONE.measure] = anchors.cyanotype[4]
  tones[TONE.exists] = develop(ZONE_HUES.exists); tones[TONE.understand] = develop(ZONE_HUES.understand); tones[TONE.possible] = develop(ZONE_HUES.possible)
  tones[TONE.ambient] = anchors.silver[3]
  // The ground lifts a little at the spiral's centre, toward the structures' hue.
  const ground = toOklab(anchors.ground), toward = toOklab(tones[TONE.understand]), lift = fromOklab([0, 1, 2].map(c => ground[c] + (toward[c] - ground[c]) * .1) as [number, number, number])
  return { tones, ground: anchors.ground, lift }
}
export type SpiralPalette = ReturnType<typeof spiralPalette>

// ── Stills ──────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * Two stills, one per composition: wide (the spiral in the band's right part, beside the words, as on a wide screen)
 * and portrait (a phone's stage, the spiral filling its height and running off its sides).
 */
export const SPIRAL_STILLS = {
  wide: { width: 1600, height: 900, composition: 'wide', region: { left: 760, top: 0, right: 1600, bottom: 900 } },
  portrait: { width: 750, height: 1125, composition: 'narrow', region: { left: 0, top: 0, right: 750, bottom: 1125 } },
} as const
export type SpiralStillId = keyof typeof SPIRAL_STILLS
const hex = (rgb: RGB) => '#' + rgb.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')
const n1 = (x: number) => (Math.round(x * 10) / 10).toString()

/** The rest frame as a standalone SVG, coloured with the build's token values (an image cannot read CSS variables). */
export function spiralStillSvg(model: SpiralModel, palette: SpiralPalette, still: SpiralStillId): string {
  const frame = SPIRAL_STILLS[still], { width, height } = frame, stage = spiralStage(width, height, frame.composition, frame.region)
  const fill = palette.tones.map(hex), defs: string[] = [], shapes: string[] = [], dots = new Map<string, string[]>()
  const flush = () => { for (const [style, parts] of dots) shapes.push(`<path ${style} d="${parts.join('')}"/>`); dots.clear() }
  const sink: SpiralSink = {
    haze(x, y, radius, tone, alpha) {
      const id = `h${defs.length}`
      defs.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${fill[tone]}" stop-opacity="${(SPIRAL_HAZE * alpha).toFixed(3)}"/><stop offset="1" stop-color="${hex(palette.ground)}" stop-opacity="0"/></radialGradient>`)
      flush(); shapes.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(radius)}" fill="url(#${id})"/>`)
    },
    dot(x, y, r, tone, alpha) {
      const style = `fill="${fill[tone]}" fill-opacity="${(Math.round(clamp(alpha, 0, 1) * 20) / 20).toFixed(2)}"`, size = n1(Math.max(.3, r * 1.6)), parts = dots.get(style) ?? []
      parts.push(`M${n1(x - r)} ${n1(y - r)}h${size}v${size}h-${size}z`); dots.set(style, parts)
    },
    line(xy, count, tone, w, alpha) {
      if (count < 2) return
      flush()
      let d = `M${n1(xy[0])} ${n1(xy[1])}L`
      for (let i = 1; i < count; i++) d += `${n1(xy[2 * i])} ${n1(xy[2 * i + 1])} `
      shapes.push(`<path d="${d.trim()}" fill="none" stroke="${fill[tone]}" stroke-width="${n1(w)}" stroke-opacity="${clamp(alpha, 0, 1).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`)
    },
    marks(xy, count, tone, w, alpha) {
      flush()
      let d = ''
      for (let i = 0; i < count; i++) d += `M${n1(xy[4 * i])} ${n1(xy[4 * i + 1])}L${n1(xy[4 * i + 2])} ${n1(xy[4 * i + 3])}`
      shapes.push(`<path d="${d}" fill="none" stroke="${fill[tone]}" stroke-width="${n1(w)}" stroke-opacity="${clamp(alpha, 0, 1).toFixed(2)}" stroke-linecap="round"/>`)
    },
    ring(x, y, r, tone, w, alpha) { flush(); shapes.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="none" stroke="${fill[tone]}" stroke-width="${n1(w)}" stroke-opacity="${alpha.toFixed(2)}"/>`) },
  }
  const view = spiralRest()
  renderSpiral(model, view, stage, sink, SPIRAL_DETAIL.still)
  flush()
  renderSpiralPoints(model, view, spiralPositions(model, view, stage), new Map(), null, sink)
  flush()
  const lift = `<radialGradient id="lift" cx="${n1(stage.cx / width)}" cy="${n1(stage.cy / height)}" r=".6"><stop offset="0" stop-color="${hex(palette.lift)}"/><stop offset="1" stop-color="${hex(palette.ground)}"/></radialGradient>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" data-revision="${model.revision}"><defs>${lift}${defs.join('')}</defs><rect width="${width}" height="${height}" fill="url(#lift)"/>${shapes.join('')}</svg>`
}
