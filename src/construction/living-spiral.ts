/**
 * The living spiral (13 December 2026): the synthesis the owner asked for after the three field studies. One
 * continuous environment that rises from the dense, heterogeneous material of what exists, through the structures of
 * how we understand it, and opens into what else is possible (owner decision 4, 13 December). The studies are its
 * parts, not alternatives to it (owner decisions 1 and 3):
 *
 * - F1's swept families are the construction. The whole spiral is one closed profile swept up a vertical axis: scaled
 *   by the form's radius, turned as it rises and deformed most where the material is densest. Three smaller families
 *   lie in the bed as bodies of material. The form itself can change (cone or vortex) and it morphs, never jumps.
 * - F2's registered points and curated trajectories are the navigation. The site's destinations are ringed points
 *   fixed in the environment; the owner's two reading paths are trajectories (a double helix) shown in the
 *   Relationships lens.
 * - F3's domains are the organization: three zones along the height, each with its own material and motion, named in
 *   Sami Belina's words. Height expresses the development of understanding, not rank, chronology or membership
 *   (ruled 14 December 2026). A visitor looks at the whole or at one zone, and every point keeps its identity as the
 *   field of view changes.
 *
 * Construction studies (PC-WD-04 §12; the directive is private): the specimen as first built is the baseline (S1),
 * and each study varies one thing against it on the same subject, seed and camera: the viewpoint (a real change of
 * projection), the substrate (bed currents that feed the strands), the crest (taper and threads that return to the
 * bed), the motion (a local clock per strand, dτ/dt > 0, instead of one shared spin) and the light (more dynamic
 * range). Every strand, destination and path keeps its identity across studies, lenses, forms and time.
 *
 * Art and statement, as in every study: the geometry and its motion are artistic; destinations, names, links and path
 * orders are schematic, from the site's records; the height a destination is placed at is a position for finding it,
 * proposed and pending review (hypothetical, carried as a spatial placement, never as a stated relationship or a
 * classification). Layers: subject → model → view →
 * frame (a `SpiralSink`) → still. Pure TypeScript, no DOM.
 */
import { seeded } from './identity'
import { fromOklab, toOklab, type RGB } from './materials'
import { signal, snapshot, signalOf, type Entity, type Json, type Link, type Snapshot } from './system'
import { neutralConditions, type Bounds, type Conditions, type FieldPoint, type FieldRelation, type Stage } from './living-field'
import { PATH_SPAN, type DomainId, type StudyPath } from './field-studies'
import { SPIRAL_DEFAULTS, type SpiralLens, type SpiralStudies } from './living-spiral-studies'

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
const profileOf = (form: Form, h: number, opening: number) => {
  const p = PROFILES[form], x = Math.max(0, h), open = p.open * opening
  if (x <= p.waistAt) { const u = 1 - x / p.waistAt; return p.waist + p.gather * u * u }
  // Above the crown the opening continues at a gentler, constant rate (fibers and light leave from there).
  if (x > 1) return p.waist + open + open * p.power / (1 - p.waistAt) * .45 * (x - 1)
  return p.waist + open * Math.pow((x - p.waistAt) / (1 - p.waistAt), p.power)
}
/** How much a tapered crest (study S03) draws the crown back in: at full taper the top keeps 58% of its open radius. */
export const CREST_TAPER = .42
/**
 * The radius at height h: the two forms blended by `shape`; `crest` (0 open, 1 tapered) draws the crown back in; and
 * `opening` scales how far the body opens above the waist (1 is the baseline form; the Possibilities lens varies it).
 */
export const spiralRadius = (shape: number, h: number, crest = 0, opening = 1) =>
  (profileOf('cone', h, opening) * (1 - shape) + profileOf('vortex', h, opening) * shape) * (1 - CREST_TAPER * crest * smooth(.8, 1.12, h))
/** How far the surface has turned by height h, in units of TWIST: steady through the bed and the structures, then easing as the crown opens, so the strands straighten and rise as they leave. */
export const turnAt = (h: number): number => h <= .65 ? h : h <= 1 ? h - .6 * (h - .65) ** 2 / .7 : turnAt(1) + .4 * (h - 1)
/** How far the profile departs from a circle at height h: turbulent in the bed, ordered through the structures, airy at the crown. */
export const deformation = (h: number) => .05 + .3 * (1 - smooth(.06, .42, h)) + .1 * smooth(.72, 1.05, h)

/**
 * Where destinations sit (art): spread evenly up the band of their zone, in the order given, on bearings that
 * alternate between the two sides of the axis so their labels have room. Where a destination is placed is content
 * (src/content/living-spiral.ts), a position for navigation that classifies nothing; moving one is a content change
 * and the figure follows.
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
/** The one emphasized trajectory outside the Relationships and Knowledge lenses (art; it states nothing): from the bed to the crown, on the surface. */
export const INQUIRY = { s: 1.7, from: -.02, to: 1.06, lift: 1.08 } as const

/** How finely a frame draws. Every strand is always drawn (they are the form); everything else thins. */
export const SPIRAL_DETAIL = {
  full: { samples: 120, lattice: 14, sediment: 16, ringSamples: 110, fibers: 3, filaments: 40, familyCurves: 18, familySamples: 64, bed: 1800, risers: 300, emission: 240, ambient: 420, currents: 28 },
  light: { samples: 64, lattice: 7, sediment: 9, ringSamples: 64, fibers: 2, filaments: 20, familyCurves: 10, familySamples: 40, bed: 700, risers: 140, emission: 110, ambient: 180, currents: 14 },
  still: { samples: 80, lattice: 10, sediment: 12, ringSamples: 84, fibers: 3, filaments: 32, familyCurves: 13, familySamples: 44, bed: 1000, risers: 150, emission: 120, ambient: 200, currents: 20 },
} as const
export type SpiralDetail = { [K in keyof typeof SPIRAL_DETAIL.full]: number }
const COUNTS = { strands: 14, bed: 1800, risers: 300, emission: 240, filaments: 40, lattice: 14, ambient: 420, currents: 28 } as const
/** Points per substrate current (study S02), and the return threads that carry the crown's material back to the bed (S03). */
export const CURRENT_POINTS = 36, RETURNS = 6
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

/** What the spiral is built from: the destinations and where each is placed, the stated relationships, the reading paths and the zones' names. */
export type SpiralInput = { points: readonly FieldPoint[]; placements: Readonly<Record<string, ZoneId>>; relations: readonly FieldRelation[]; paths: readonly StudyPath[]; zones: Readonly<Record<ZoneId, string>> }
const PLACEMENT = 'navigational placement, proposed 13 December 2026, pending review; it classifies nothing'

/**
 * The subject. Zones carry Sami Belina's approved names; destinations carry their link, their place (art) and the zone
 * they are placed in for navigation (hypothetical); paths and cases carry the curated order (semantic links). Fails closed on a missing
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
    entities.push({ id: point.id, kind: 'destination', signals: { href: signal(point.href, null, 'schematic', ['site-map']), place: art({ h: place.h, theta: place.theta }), zone: signal(place.zone, null, 'hypothetical', [PLACEMENT]) } })
    links.push({ id: `zone-${place.zone}-places-${point.id}`, from: `zone-${place.zone}`, to: point.id, kind: 'places', space: 'spatial', evidence: 'hypothetical', rationale: 'A position in the figure for finding this destination, pending review. It classifies nothing and states no relationship.' })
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
  /**
   * Per strand (STRAND_STRIDE): bearing, start height, end height, hue, width, alpha; then its local clock (rate, wobble
   * amplitude, wobble frequency, phase) and its radial ripple (amplitude, wavenumber). See `strandClock`.
   */
  strands: Float64Array
  /** Substrate currents (S02): per current, CURRENT_POINTS static (radius, bearing) pairs along a streamline of the bed's field, then its strand, hue and phase. */
  currents: Float64Array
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
export const STRAND_STRIDE = 12, BED_STRIDE = 6, CURRENT_STRIDE = CURRENT_POINTS * 2 + 3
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
    // Its own clock: a rate between about half and twice the shared spin, and a wobble bounded so it never runs backward.
    const rate = .028 + random() * .09, frequency = .12 + random() * .38, wobble = .6 * rate / frequency * random()
    strands.set([rate, wobble, frequency, random() * TAU, .025 + random() * .055, 5 + random() * 6], j * STRAND_STRIDE + 6)
  }
  // The substrate's currents: streamlines of a steady field in the bed (a swirl round each body of material, and a
  // slow drift round the axis), each ending at the root of a strand. A frame turns them with the bed and draws the last
  // part of each into its strand's moving root, so the bed's material visibly feeds the rising body.
  const currents = new Float64Array(COUNTS.currents * CURRENT_STRIDE), vortices = BED_FAMILIES.map(f => [f.rho * Math.cos(f.theta), f.rho * Math.sin(f.theta), f.twist > 0 ? .9 : -.9])
  for (let c = 0; c < COUNTS.currents; c++) {
    let rho = .3 + 1.05 * random() ** .8, a = random() * TAU
    for (let k = 0; k < CURRENT_POINTS; k++) {
      currents[c * CURRENT_STRIDE + 2 * k] = rho; currents[c * CURRENT_STRIDE + 2 * k + 1] = a
      // The bed's swirl, a gentle inflow toward the root (material is drawn in and up), and each body's own vortex.
      let x = rho * Math.cos(a), z = rho * Math.sin(a), vx = -z * .35 - x * .1, vz = x * .35 - z * .1
      for (const [cx, cz, g] of vortices) { const dx = x - cx, dz = z - cz, d = dx * dx + dz * dz + .05; vx += -g * dz / d * .12; vz += g * dx / d * .12 }
      const speed = Math.hypot(vx, vz) || 1
      x += vx / speed * .045; z += vz / speed * .045; rho = clamp(Math.hypot(x, z), .12, 1.4); a = Math.atan2(z, x)
    }
    currents.set([c % COUNTS.strands, Math.floor(random() * 12), random()], c * CURRENT_STRIDE + CURRENT_POINTS * 2)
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
    id: subject.id, revision: subject.revision, zones, points, paths, strands, currents, lattice, bed, risers, emission, filaments, ambient,
    families: value<BedFamily[]>(subject, 'environment', 'families'),
    stated: subject.links.filter(link => link.space === 'semantic' && link.kind === 'contains').map(link => ({ from: link.from, to: link.to })),
  }
}

// ── View and stage ──────────────────────────────────────────────────────────────────────────────────────────────

export { OPENING_RANGE, SPIRAL_BASELINE, SPIRAL_DEFAULTS, SPIRAL_STUDIES, spiralLenses, spiralStudyIds, type SpiralLens, type SpiralStudies, type SpiralStudyId } from './living-spiral-studies'
/** The tilt of each viewpoint (S01). Oblique follows the zone being looked at; axial looks down the axis; lateral is level. */
export const VIEWPOINT_PITCH: Readonly<Record<SpiralStudies['viewpoint'], number | null>> = { oblique: null, axial: 1.22, lateral: .02 }
export const SPIRAL_PITCH_LIMIT = 1.3
/** The studies as the numbers a frame blends (each glides from 0 to 1, so a change deforms rather than cuts). */
export const studyBlend = (studies: SpiralStudies) => ({
  crest: studies.crest === 'tapered' ? 1 : 0, returns: studies.crest === 'open' ? 0 : 1,
  currents: studies.substrate === 'currents' ? 1 : 0, local: studies.motion === 'local' ? 1 : 0, light: studies.light === 'bold' ? 1 : 0,
})
export const viewpointPitch = (viewpoint: SpiralStudies['viewpoint'], zone: ZoneId | null) => VIEWPOINT_PITCH[viewpoint] ?? zoneCamera(zone).pitch

/**
 * The ephemeral view. `focus` is the height the camera centres on; `shape` blends the forms; `zone` is the zone being
 * looked at (null: the whole); `path` is the chosen reading path in the Relationships lens. `crest`, `returns`,
 * `currents`, `local` and `light` are the studies' blends; `opening` is the Possibilities lens's experiment in form (1: none).
 */
export type SpiralView = {
  inquiry?: boolean
  /** Extra twist of the Home optical threads at the narrow end, in radians. */
  winding?: number
  /** Camera rotation around the viewing axis during the Home approach. */
  roll?: number
  t: number; yaw: number; pitch: number; zoom: number; focus: number; shape: number; lens: SpiralLens; path: string | null; zone: ZoneId | null; conditions: Conditions; moving: boolean
  crest: number; returns: number; currents: number; local: number; light: number; opening: number
}
export const spiralRest = (form: Form = 'cone', studies: SpiralStudies = SPIRAL_DEFAULTS): SpiralView => ({ t: 0, yaw: -.1, pitch: viewpointPitch(studies.viewpoint, null), zoom: WHOLE.zoom, focus: WHOLE.focus, shape: form === 'vortex' ? 1 : 0, lens: 'structure', path: null, zone: null, conditions: neutralConditions, moving: false, ...studyBlend(studies), opening: 1 })
export function zoneCamera(zone: ZoneId | null): ZoneCamera { return zone ? ZONES[zone] : WHOLE }
// The Home exposure reads the cone from its wide rim toward its open waist.
// Sample the same profile for marks, the optical surface and hit positions. Height
// still means inquiry zone. Bearings and the site records never change.
const radiusOf = (view: SpiralView, h: number) => view.inquiry
  ? 1.34 * spiralRadius(view.shape, 1 - (1 - PROFILES.cone.waistAt) * h, view.crest, view.opening) - .12
  : spiralRadius(view.shape, h, view.crest, view.opening)

/**
 * A strand's local clock τ(t) (PC-WD-04 §6.4): its own rate plus a bounded wobble whose amplitude times frequency is
 * below the rate, so dτ/dt stays positive and the strand never runs backward. `local` blends it with the shared spin of
 * the first specimen (S04), so switching between them is a continuous change, not a jump.
 */
export function strandClock(model: SpiralModel, j: number, t: number, local: number) {
  const o = j * STRAND_STRIDE + 6, rate = model.strands[o], wobble = model.strands[o + 1], frequency = model.strands[o + 2], phase = model.strands[o + 3]
  return t * SPIN * (1 - local) + (rate * t + wobble * (Math.sin(frequency * t + phase) - Math.sin(phase))) * local
}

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
/** The nearest a point may come to the camera: depth never reaches zero, so no division blows up (PC-WD-04 §6.4). */
export const NEAR = .4
/** The camera, as the living field's (yaw, then pitch, then a gentle perspective), centred on the view's focus height; writes [x, y, depth, scale]. */
export function spiralProjector(view: SpiralView, stage: Stage) {
  const home = view.inquiry, pitch = home ? view.pitch - .115 : view.pitch
  const cosR = Math.cos(view.roll ?? 0), sinR = Math.sin(view.roll ?? 0)
  const cosY = Math.cos(view.yaw), sinY = Math.sin(view.yaw), cosP = Math.cos(pitch), sinP = Math.sin(pitch), k = stage.scale * view.zoom * (home ? .958 : 1), fy = BASE_Y - view.focus * HEIGHT
  return (x: number, y: number, z: number, out: Float64Array) => {
    const yy0 = y - fy - (home ? .225 : 0), xx = x * cosY + z * sinY, z0 = -x * sinY + z * cosY
    const yy = yy0 * cosP - z0 * sinP, zz = yy0 * sinP + z0 * cosP, p = DISTANCE / Math.max(NEAR, DISTANCE + zz)
    out[0] = stage.cx + (xx * cosR - yy * sinR) * k * p
    out[1] = stage.cy + (yy * cosR + xx * sinR) * k * p
    out[2] = zz; out[3] = p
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
function surfaceAt(view: SpiralView, t: number, h: number, s: number, lift: number, out: Float64Array, twist = TWIST, clock = t * SPIN, ripple = 0, k = 0) {
  const r = radiusOf(view, h) * lift * (1 + ripple * Math.sin(k * h + clock * 3)), A = deformation(h)
  const rho = 1 + A * (.55 * Math.cos(2 * s + 2.2 * h + t * .23) + .32 * Math.cos(3 * s - 6.1 * h + t * .37 + 1.1) + .18 * Math.cos(5 * s + 9.3 * h - t * .51 + 2.3))
  const phi = s + twist * turnAt(h) + clock + .45 * Math.sin(t * .09 + h * 2.6)
  axisAt(h, t, view.conditions.wind, out)
  out[0] += r * rho * Math.cos(phi); out[2] += r * rho * Math.sin(phi)
  out[1] += A * .07 * Math.sin(2 * s + t * .4 + h * 5)
}
/** One curve on the surface from height h0 to h1 at bearing s (a strand), projected into xy; returns its point count. */
function strandLine(view: SpiralView, t: number, s: number, h0: number, h1: number, n: number, lift: number, project: Project, xy: Float64Array, twist = TWIST, clock = t * SPIN, ripple = 0, k = 0) {
  const q = scratch.q, p = scratch.p
  for (let i = 0; i <= n; i++) { surfaceAt(view, t, h0 + (h1 - h0) * i / n, s, lift, q, twist, clock, ripple, k); project(q[0], q[1], q[2], p); xy[2 * i] = p[0]; xy[2 * i + 1] = p[1] }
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
  const theta = pathBearing(path.bearing, h), r = radiusOf(view, h) * 1.14 + .05
  axisAt(h, view.t, view.conditions.wind, out)
  out[0] += r * Math.cos(theta); out[2] += r * Math.sin(theta)
}
/** A destination's point: on the surface's radius at its height and bearing, fixed in the environment, bobbing a little. */
function destinationAt(view: SpiralView, point: SpiralPointModel, out: Float64Array) {
  const r = radiusOf(view, point.h) * 1.02 + .03
  axisAt(point.h, view.t, view.conditions.wind, out)
  out[0] += r * Math.cos(point.theta); out[2] += r * Math.sin(point.theta); out[1] += .012 * Math.sin(view.t * .5 + point.theta * 3)
}
/**
 * A place fixed in the environment at height h and bearing theta, `scale` times the body's radius there plus `offset`
 * from the swaying axis (destinations sit at 1.02 and .03, the reading paths at 1.14 and .05). Other figures built on
 * the spiral, such as the question field, place their elements with it, so they move with the body's sway and form.
 */
export function spiralPointAt(view: SpiralView, h: number, theta: number, scale: number, offset: number, out: Float64Array) {
  const r = radiusOf(view, h) * scale + offset
  axisAt(h, view.t, view.conditions.wind, out)
  out[0] += r * Math.cos(theta); out[2] += r * Math.sin(theta)
}
function arrowhead(sink: SpiralSink, x0: number, y0: number, x1: number, y1: number, tone: number, width: number, alpha: number) {
  const angle = Math.atan2(y1 - y0, x1 - x0), xy = scratch.marks
  for (let side = 0; side < 2; side++) { const a = angle + (side ? .45 : -.45); xy[side * 4] = x1; xy[side * 4 + 1] = y1; xy[side * 4 + 2] = x1 - Math.cos(a) * 10; xy[side * 4 + 3] = y1 - Math.sin(a) * 10 }
  sink.marks(xy, 2, tone, width, alpha)
}
const ZONE_SPANS = zoneIds.map(id => [ZONES[id].from, ZONES[id].to] as const)

/** Both compositions use the same two authored trajectories and the same sampling as their case markers. */
function readingPaths(model: SpiralModel, view: SpiralView, project: Project, sink: SpiralSink) {
  const { xy, p, q } = scratch
  for (const path of model.paths) {
    const chosen = !view.path || view.path === path.id
    for (let i = 0; i <= 140; i++) {
      pathAt(view, path, PATH_FROM + (PATH_TO - PATH_FROM) * i / 140, q)
      project(q[0], q[1], q[2], p)
      xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
    }
    sink.line(xy, 141, TONE.turn, chosen ? 2.2 : 1, chosen ? .95 : .28)
    arrowhead(sink, xy[272], xy[273], xy[280], xy[281], TONE.turn, chosen ? 2.2 : 1, chosen ? .95 : .28)
    if (view.moving && chosen) {
      pathAt(view, path, PATH_FROM + (PATH_TO - PATH_FROM) * ((view.t * .05 + model.paths.indexOf(path) * .5) % 1), q)
      project(q[0], q[1], q[2], p)
      sink.dot(p[0], p[1], 2.8, TONE.core, .95)
    }
  }
}

/** Shared by the warm ruling and the grains travelling along it. The rim stays
 * registered with the existing camera while the turn builds toward the core. */
export const LEAD_PHASE = 3.64, LEAD_TURNS = TWIST * .78
export const windingAt = (view: SpiralView, h: number) => (view.winding ?? 0) * h * h

/** On Home each lens works on the same ruled surface, with the same camera, point radius and axis. */
function inquiryLight(model: SpiralModel, view: SpiralView, stage: Stage, sink: SpiralSink, detail: SpiralDetail) {
  const project = spiralProjector(view, stage)
  const { xy, p, q } = scratch
  const { lens, conditions } = view
  const fine = detail.filaments
  const light = Math.max(.66, Math.min(1.22, stage.scale / 195))
  // Two rulings of a single surface. Phase changes optical density, never the
  // number, placement or strength of the relationships in the other lenses.
  function trace(phase: number, turns: number, spread: number, n: number, sample = view, clock = sample.t * SPIN) {
    for (let j = 0; j <= n; j++) {
      const h = j / n, theta = phase + turns * h + (spread < 1 ? .72 * Math.sin(h * TAU + phase * .36) : 0) + clock + windingAt(sample, h)
      spiralPointAt(sample, h, theta, spread, 0, q)
      project(q[0], q[1], q[2], p)
      xy[2*j] = p[0]; xy[2*j+1] = p[1]
    }
    return n + 1
  }
  // With a reading path or stated link in front, the optical threads recede.
  // On Conditions, wind already bends the shared axis. Humidity changes optical density, temperature the hue.
  const depth = lens === 'relationships' || lens === 'knowledge' ? .48
    : lens === 'conditions' ? .55 + .85 * conditions.humidity : 1
  const shift = lens === 'conditions' ? Math.round(conditions.temp * 5) : 0
  const earlier = lens === 'time' ? { ...view, t: view.t - 1.4 } : null
  for (let i = 0; i < fine * 2; i++) {
    const u = (i % fine) / (fine - 1), outward = i < fine
    const phase = (outward ? 2.8 : .2) + u * 5.55, turns = outward ? 5.55 - 4*u : -3.95 - 1.8*u
    const tone = (outward ? (u < .68 ? 0 : 1) : (u < .58 ? 2 : 0)) + shift
    // The Time lens shows pairs from the same strand clock, including when paused.
    const strand = i % COUNTS.strands
    if (earlier && i % 4 === 0) {
      const prior = trace(phase, turns, .98, detail.samples, earlier, strandClock(model, strand, earlier.t, view.local))
      sink.line(xy, prior, TONE.silver, .75 * light, .38)
    }
    const n = trace(phase, turns, .98, detail.samples, view, earlier ? strandClock(model, strand, view.t, view.local) : undefined)
    sink.line(xy, n, tone, .76 * light, depth * (.20 + .24 * Math.sin(Math.PI*u)))
  }
  if (lens === 'relationships') return readingPaths(model, view, project, sink)
  if (lens === 'knowledge') return // The map adds the registered links and placement guides over the exposed surface.
  if (lens === 'possibilities' && view.opening !== 1) {
    // Compare the very same return and lead with their original opening, keeping time, form and perspective.
    const baseline = { ...view, opening: 1 }
    const back = trace(2.85, -TWIST * .68, .91, detail.samples, baseline)
    sink.line(xy, back, TONE.measure, 1.15 * light, .64)
    const lead = trace(LEAD_PHASE, LEAD_TURNS, 1, detail.samples * 2, baseline)
    sink.line(xy, lead, TONE.measure, 1.6 * light, .84)
  }
  // A quiet return and one uninterrupted inquiry. Same samples in the print,
  // paused and moving renderings. The Home turn winds both around the same axis.
  const back = trace(2.85, -TWIST * .68, .91, detail.samples)
  sink.line(xy, back, TONE.measure, 1.45 * light, .89)
  const n = trace(LEAD_PHASE, LEAD_TURNS, 1, detail.samples * 2)
  sink.line(xy, n, TONE.turn, 3.5 * light, .55)
  sink.line(xy, n, TONE.turn, 2.1 * light, 1)
  sink.line(xy, n, TONE.core, .7 * light, .84)
  for (const i of [0, n - 1]) {
    sink.haze(xy[2*i], xy[2*i+1], 24 * light, TONE.turn, 2)
    sink.dot(xy[2*i], xy[2*i+1], 3 * light, TONE.turn, 1)
    sink.dot(xy[2*i], xy[2*i+1], 1.5 * light, TONE.core, 1)
  }
}

export function renderSpiral(model: SpiralModel, view: SpiralView, stage: Stage, sink: SpiralSink, detail: SpiralDetail = SPIRAL_DETAIL.full) {
  if (view.inquiry) return inquiryLight(model, view, stage, sink, detail)
  const project = spiralProjector(view, stage), p = scratch.p, q = scratch.q, xy = scratch.xy
  const { lens, t, conditions: c } = view
  const shift = Math.floor(clamp(c.temp, 0, 1) * 3), hue = (n: number) => (n + shift) % 12
  const loud = lens === 'relationships' ? .5 : lens === 'knowledge' ? .42 : 1
  const bold = view.light
  const weather = lens === 'conditions' ? 1.5 : 1
  const focus = (h: number) => !view.zone || zoneOf(h) === view.zone ? 1 : .3

  for (let i = 0; i < detail.ambient; i++) { const o = i * 4; project(model.ambient[o], model.ambient[o + 1], model.ambient[o + 2], p); sink.dot(p[0], p[1], model.ambient[o + 3] * p[3], TONE.ambient, clamp((.18 + .22 * c.humidity) * weather, 0, 1)) }
  for (const zone of model.zones) {
    const h = (zone.from + zone.to) / 2
    axisAt(h, t, c.wind, q); project(q[0], q[1], q[2], p)
    sink.haze(p[0], p[1], Math.max(1, stage.scale * view.zoom * (radiusOf(view, h) + .5) * 1.3), zone.tone, (lens === 'conditions' ? 1 : .55) * (.7 + .5 * c.humidity) * focus(h))
  }
  // Bold light (S05): a faint luminous core up the axis, strongest at the waist, so the brightest marks have a source.
  if (bold > 0) for (const h of [.1, .2, .32, .46]) {
    axisAt(h, t, c.wind, q); project(q[0], q[1], q[2], p)
    sink.haze(p[0], p[1], Math.max(1, stage.scale * view.zoom * (radiusOf(view, h) * .5 + .12)), TONE.core, .55 * bold * loud * focus(h))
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

  // The substrate's currents (S02): streamlines of the bed's field, turning with the bed, drawn up at their ends into
  // their strands' moving roots; a grain travels each, so the material is seen to feed the body.
  if (view.currents > 0) {
    const count = Math.min(detail.currents, model.currents.length / CURRENT_STRIDE)
    for (let c0 = 0; c0 < count; c0++) {
      const o = c0 * CURRENT_STRIDE, meta = o + CURRENT_POINTS * 2, j = model.currents[meta], so = j * STRAND_STRIDE
      const clock = strandClock(model, j, t, view.local)
      surfaceAt(view, t, model.strands[so + 1], model.strands[so], 1, q, TWIST, clock)
      const rootRho = Math.hypot(q[0], q[2]), rootAngle = Math.atan2(q[2], q[0]), rootY = q[1]
      for (let k = 0; k < CURRENT_POINTS; k++) {
        // Blended in polar terms, so a current winds into its strand's root rather than cutting across the bed to it.
        const rho = model.currents[o + 2 * k], a = model.currents[o + 2 * k + 1] + t * BED_SPIN / (rho + .3), u = k / (CURRENT_POINTS - 1), w = smooth(.55, 1, u)
        const turn = Math.atan2(Math.sin(rootAngle - a), Math.cos(rootAngle - a)), r = rho + (rootRho - rho) * w, angle = a + turn * w
        const y = moundY(rho, t, model.currents[o + 2 * k + 1]) - .015
        project(r * Math.cos(angle), y + (rootY - y) * w * w, r * Math.sin(angle), p); xy[2 * k] = p[0]; xy[2 * k + 1] = p[1]
      }
      const alpha = view.currents * loud * focus(0)
      sink.line(xy, CURRENT_POINTS, c0 % 3 ? hue(model.currents[meta + 1]) : TONE.dust, .55, .5 * alpha)
      const at = Math.floor(((model.currents[meta + 2] + t * .06) % 1) * (CURRENT_POINTS - 1))
      sink.dot(xy[2 * at], xy[2 * at + 1], 1.3 + bold * .5, c0 % 4 ? hue(model.currents[meta + 1]) : TONE.core, .9 * alpha)
    }
  }

  // How we understand it: a counter-wound lattice and graduated rings, in silver and steel.
  for (let j = 0; j < detail.lattice; j++) {
    const o = Math.floor(j * COUNTS.lattice / detail.lattice) * 2
    for (const [h0, h1, weight] of [[.3, .42, .35], [.42, .64, 1], [.64, .76, .35]] as const)
      sink.line(xy, strandLine(view, t, model.lattice[o], h0, h1, Math.max(4, Math.round(detail.samples * (h1 - h0))), 1, project, xy, -TWIST * .85, t * SPIN * (1 - 1.7 * view.local)), TONE.silver, .45, .24 * weight * loud * focus((h0 + h1) / 2))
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
    const o = j * STRAND_STRIDE, s = model.strands[o], h0 = model.strands[o + 1], h1 = model.strands[o + 2], thick = model.strands[o + 4] > 1
    // Bold light brightens the bold strands (widening them a little) and quiets the fine ones: more range between them, not more of everything.
    const width = model.strands[o + 4] * (thick ? 1 + .3 * bold : 1), alpha = model.strands[o + 5] * (thick ? 1 + .45 * bold : 1 - .3 * bold)
    const clock = strandClock(model, j, t, view.local), ripple = model.strands[o + 10] * view.local, k = model.strands[o + 11]
    ZONE_SPANS.forEach(([from, to], z) => {
      const a = Math.max(h0, z ? from - .004 : h0), b = Math.min(h1, z === 2 ? h1 : to + .004)
      if (b <= a) return
      const n = Math.max(3, Math.round(detail.samples * (b - a))), tone = z === 1 && j % 2 === 0 ? TONE.silver : hue(model.strands[o + 3])
      sink.line(xy, strandLine(view, t, s, a, b, n, 1, project, xy, TWIST, clock, ripple, k), tone, width, alpha * (z === 2 ? 1.1 : 1) * loud * focus((a + b) / 2))
      // Time: where each strand was 1.4 s ago, by its own clock, so different rates show as different gaps.
      if (lens === 'time' && j % 2 === 0) sink.line(xy, strandLine(view, t - 1.4, s, a, b, n, 1, project, xy, TWIST, strandClock(model, j, t - 1.4, view.local), ripple, k), tone, .5, .24 * focus((a + b) / 2))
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
    const o = j * STRAND_STRIDE, s = model.strands[o], h1 = model.strands[o + 2], clock = strandClock(model, j, t, view.local)
    for (let k = 0; k < detail.fibers; k++) {
      const length = .1 + .05 * k + .03 * Math.sin(j * 2.3 + k), spread = spreads[k] * (j % 2 ? 1 : -1)
      for (let i = 0; i <= 16; i++) {
        const h = h1 + length * i / 16, d = h - h1
        surfaceAt(view, t, h, s + spread * d + c.wind * .5 * Math.sin(t * .6 + j + k) * d * 3, 1 + d * 1.5, q, TWIST, clock); project(q[0], q[1], q[2], p)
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
  // Returns (S03): a few threads leave the crown, arc outside the body and settle into the bed: a possibility can
  // become a condition again. They change material as they fall (spectral, then dust), and a grain travels each.
  if (view.returns > 0) for (let r = 0; r < RETURNS; r++) {
    const j = (r * 5 + 2) % (model.strands.length / STRAND_STRIDE), bearing = model.strands[j * STRAND_STRIDE] + .35, clock = strandClock(model, j, t, view.local)
    const top = radiusOf(view, 1) * 1.04, sway = .25 * Math.sin(t * .21 + r * 1.7)
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, h = 1 - 1.02 * u, radius = top + (1.3 - top) * u + (.32 + .08 * Math.sin(r)) * Math.sin(Math.PI * u), theta = bearing + clock + (1.6 + sway) * u
      axisAt(h, t, c.wind, q); project(q[0] + radius * Math.cos(theta), q[1] - .05 * Math.sin(Math.PI * u), q[2] + radius * Math.sin(theta), p)
      xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
    }
    const alpha = view.returns * loud
    sink.line(xy, 21, hue(model.strands[j * STRAND_STRIDE + 3] + 1), .6, .5 * alpha * focus(1))
    sink.line(xy.subarray(40), 21, TONE.dust, .5, .34 * alpha * focus(0))
    const at = Math.floor(((t * .045 + r / RETURNS) % 1) * 40)
    sink.dot(xy[2 * at], xy[2 * at + 1], 1.4 + bold * .4, TONE.core, .8 * alpha * Math.sin(Math.PI * at / 40))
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
    sink.dot(p[0], p[1], model.risers[o + 4] * p[3] * (tone === TONE.core ? 1 + .45 * bold : 1), tone, .82 * ease * Math.sqrt(loud) * focus(h))
  }
  const emissionStep = Math.max(1, Math.round(COUNTS.emission / detail.emission))
  for (let i = 0; i < COUNTS.emission; i += emissionStep) {
    const o = i * 5, u = ((model.emission[o + 1] + t * model.emission[o + 2]) % 1 + 1) % 1, bright = model.emission[o + 4]
    surfaceAt(view, t, .9 + u * .24, model.emission[o] + model.emission[o + 3] * u, 1 + u * .7, q)
    project(q[0] + c.wind * u * .28, q[1] - c.wind * u * .04, q[2], p)
    sink.dot(p[0], p[1], (bright > .8 ? 2.1 * (1 + .4 * bold) : .6 + bright * .9) * p[3], bright > .8 ? TONE.core : hue(i), .9 * Math.sin(Math.PI * u) * Math.sqrt(loud) * focus(1))
  }

  // The emphasized trajectory: one ember line from the bed to the crown, or, in the Relationships lens, the reading paths.
  if (lens === 'relationships') readingPaths(model, view, project, sink)
  else if (lens !== 'knowledge') {
    sink.line(xy, strandLine(view, t, INQUIRY.s, INQUIRY.from, INQUIRY.to, 150, INQUIRY.lift, project, xy), TONE.turn, 1.5 * (1 + .25 * bold), .82)
    if (view.moving) { const h = (t * .04) % 1 * (INQUIRY.to - INQUIRY.from) + INQUIRY.from; surfaceAt(view, t, h, INQUIRY.s, INQUIRY.lift, q); project(q[0], q[1], q[2], p); sink.dot(p[0], p[1], 2.6, TONE.core, .95) }
  }

  // Possibilities (S06): while an experiment in form is shown, the baseline form's outline stays in place as steel rings, so
  // the change is read against the baseline it came from. The baseline itself is never altered.
  if (lens === 'possibilities' && view.opening !== 1) {
    const baseline: SpiralView = { ...view, opening: 1 }
    for (const h of [.3, .5, .7, .85, 1]) {
      const n = ringLine(baseline, h, 1, 72, 0, project, xy)
      // Dashed: every third segment, so the baseline reads as a measured outline, not a second body.
      const m = scratch.marks
      let count = 0
      for (let i = 0; i + 1 < n && count < 40; i += 3, count++) { m[4 * count] = xy[2 * i]; m[4 * count + 1] = xy[2 * i + 1]; m[4 * count + 2] = xy[2 * i + 2]; m[4 * count + 3] = xy[2 * i + 3] }
      sink.marks(m, count, TONE.measure, 1.1, .8 * focus(h))
    }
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
    const x = p[0], y = p[1], reach = Math.max(radiusOf(view, zone.from), radiusOf(view, h), radiusOf(view, zone.to)) * 1.15 + .08
    project(q[0] - reach, q[1], q[2], p)
    return { id: zone.id, x: Math.min(p[0], x - 24), y, axis: x }
  })
}

/** A dashed straight mark: what a proposal looks like here, as opposed to a stated relationship's solid arrow. */
function dashed(sink: SpiralSink, x0: number, y0: number, x1: number, y1: number, tone: number, width: number, alpha: number) {
  const length = Math.hypot(x1 - x0, y1 - y0), count = Math.min(40, Math.floor(length / 9)), xy = scratch.marks
  if (!count) return
  for (let i = 0; i < count; i++) {
    const a = i / count, b = (i + .55) / count
    xy[4 * i] = x0 + (x1 - x0) * a; xy[4 * i + 1] = y0 + (y1 - y0) * a; xy[4 * i + 2] = x0 + (x1 - x0) * b; xy[4 * i + 3] = y0 + (y1 - y0) * b
  }
  sink.marks(xy, count, tone, width, alpha)
}

/**
 * The registered points. Destinations are ringed points (a cream core in an ember ring). In the Relationships lens the
 * stated relationships are straight ember arrows, section → member; the chosen reading path's cases take rings, and
 * destinations that are no relationship's endpoint become small silver marks. In the Knowledge lens each destination's
 * navigational placement is a dashed steel leader to that zone's axis, beside the stated arrows: placed and stated
 * look different. Points outside the zone being looked at dim; the active point's ring grows. A leader runs to each label
 * the adapter placed on the figure.
 */
export function renderSpiralPoints(model: SpiralModel, view: SpiralView, positions: readonly { id: string; x: number; y: number }[], labels: ReadonlyMap<string, readonly [number, number]>, active: string | null, sink: SpiralSink, anchors: readonly { id: ZoneId; y: number; axis: number }[] = []) {
  const at = new Map(positions.map(position => [position.id, position])), xy = scratch.marks
  const relating = view.lens === 'relationships', knowing = view.lens === 'knowledge'
  if (knowing) for (const point of model.points) {
    const a = at.get(point.id), zone = anchors.find(anchor => anchor.id === point.zone)
    if (point.kind === 'destination' && a && zone) dashed(sink, a.x, a.y, zone.axis, zone.y, TONE.measure, 1.1, .75)
  }
  if (relating || knowing) for (const link of model.stated) {
    const a = at.get(link.from), b = at.get(link.to)
    if (!a || !b) continue
    const angle = Math.atan2(b.y - a.y, b.x - a.x), tipX = b.x - Math.cos(angle) * 12, tipY = b.y - Math.sin(angle) * 12
    xy[0] = a.x; xy[1] = a.y; xy[2] = tipX; xy[3] = tipY; sink.marks(xy, 1, TONE.turn, 1.8, .95)
    arrowhead(sink, a.x, a.y, tipX, tipY, TONE.turn, 1.8, .95)
  }
  const endpoints = new Set(model.stated.flatMap(link => [link.from, link.to]))
  for (const point of model.points) {
    const position = at.get(point.id)
    if (!position) continue
    const isCase = point.kind === 'case', dim = view.zone && zoneOf(point.h) !== view.zone ? .5 : 1
    if (isCase && !relating) continue
    if (!isCase && relating && !endpoints.has(point.id)) { sink.dot(position.x, position.y, 2.2, TONE.silver, .55 * dim); continue }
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
/**
 * Materials (PC-WD-04 Creative and Experiential Amendment §4 and §20, proposed 15 December 2026, for owner review):
 * how the same strands are developed. `instrument` is the material as built. `optical` takes the same twelve hues
 * further apart. Its darks are deeper, its midtones more saturated, and every fourth hue is a near-white highlight.
 * The canvas adds the strands' light together on a deeper ground, which is read from a registered ramp anchor (see
 * living-spiral.css). A material never changes the subject, the samples, a mark's position or what any mark means.
 * Hue still follows the strand's index only, so it encodes no value, rank or confidence (CH-07).
 */
export const spiralMaterials = ['instrument', 'optical'] as const
export type SpiralMaterial = (typeof spiralMaterials)[number]
const SPECTRA: Readonly<Record<SpiralMaterial, readonly (readonly [number, number, number])[]>> = {
  instrument: SPECTRUM,
  optical: Array.from({ length: 12 }, (_, i) => [.13 + .07 * i, [.56, .8, .64, .93][i % 4], [.23, .16, .2, .085][i % 4]] as const),
}
const ZONE_HUES: Readonly<Record<ZoneId, readonly [number, number, number]>> = { exists: [.3, .62, .07], understand: [.79, .64, .07], possible: [.5, .64, .065] }
export type SpiralAnchors = { spectral: readonly RGB[]; silver: readonly RGB[]; cyanotype: readonly RGB[]; ground: RGB; turn: RGB }
export function spiralPalette(anchors: SpiralAnchors, material: SpiralMaterial = 'instrument') {
  const sample = (t: number) => {
    const n = anchors.spectral.length - 1, x = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), u = x - i
    const a = toOklab(anchors.spectral[i]), b = toOklab(anchors.spectral[i + 1])
    return [0, 1, 2].map(c => a[c] + (b[c] - a[c]) * u)
  }
  const develop = ([t, lightness, chroma]: readonly [number, number, number]) => { const [, a, b] = sample(t), c = Math.hypot(a, b) || 1; return fromOklab([lightness, a * chroma / c, b * chroma / c]) }
  const tones: RGB[] = SPECTRA[material].map(develop)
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

/**
 * The rest frame as a standalone SVG, coloured with the build's token values (an image cannot read CSS variables).
 * `over` lets another figure built on the spiral (the question field) draw its own marks in place of the registered
 * points, in the lens it chooses. Home supplies the same camera as its first live frame.
 */
export function spiralStillSvg(model: SpiralModel, palette: SpiralPalette, still: SpiralStillId,
  over?: { lens: SpiralLens; draw: (view: SpiralView, stage: Stage, sink: SpiralSink) => void },
  inquiry?: (view: SpiralView, stage: Stage) => SpiralView): string {
  const frame = inquiry ? {width: 600, height: 520, composition: 'narrow' as const, region: undefined} : SPIRAL_STILLS[still], { width, height } = frame, stage = spiralStage(width, height, frame.composition, frame.region)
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
  const view = inquiry ? inquiry({ ...spiralRest(), inquiry: true }, stage)
    : over ? { ...spiralRest(), lens: over.lens } : spiralRest()
  renderSpiral(model, view, stage, sink, SPIRAL_DETAIL.still)
  flush()
  if (over) over.draw(view, stage, sink); else if (!inquiry) renderSpiralPoints(model, view, spiralPositions(model, view, stage), new Map(), null, sink)
  flush()
  const lift = `<radialGradient id="lift" cx="${n1(stage.cx / width)}" cy="${n1(stage.cy / height)}" r=".6"><stop offset="0" stop-color="${hex(palette.lift)}"/><stop offset="1" stop-color="${hex(palette.ground)}"/></radialGradient>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" data-revision="${model.revision}"><defs>${lift}${defs.join('')}</defs><rect width="${width}" height="${height}" fill="url(#lift)"/>${shapes.join('')}</svg>`
}
