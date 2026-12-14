/**
 * Field studies (13 December 2026): three developments of the homepage's living field, each built from principles
 * observed in two owner-supplied reference images (kept private; the principles are recorded in
 * docs/codex/DEC-13-FIELD-STUDIES.md). They are specimens for the owner's choice, on the noindex /system/field-studies/
 * page; none of them is on the homepage.
 *
 * - F1 · Swept families: the field's three systems built as families of one closed curve swept through space, with
 *   the site's destinations as ringed points on them. Same content as the living field; only the construction changes.
 * - F2 · Paths through the field: the same families, crossed by the owner's two curated reading paths through the
 *   cases (`workPaths`), each case a ringed point on its path, in the path's order.
 * - F3 · Three domains: a conceptual construction study of relationships among what exists, how we understand it and
 *   what else is possible, as overlapping bounded domains with one inquiry path through all three and the point where
 *   all three overlap. Each element is classified by what it communicates (Sami Belina, 14 December 2026): the names
 *   are stated; the overlap and the path's passage through every domain are diagram (schematic, spatial); the exact
 *   circles, fibers and course of the path are art.
 *
 * Layers, as in the living field: an immutable system-language subject per study (geometry signals are artistic;
 * addresses, names and orders are schematic, with their sources; stated orders and memberships are semantic links);
 * `studyModel` reads it once; the view (time, camera, option, focus) is ephemeral; `renderStudy` and
 * `renderStudyPoints` walk one frame into a `StudySink`, which the canvas adapter draws and the build writes as SVG.
 * Pure TypeScript, no DOM.
 */
import { seeded } from './identity'
import { fromOklab, toOklab, type RGB } from './materials'
import { signal, snapshot, signalOf, type Entity, type Json, type Link, type Snapshot } from './system'
import { fieldPalette, projector, restView, type FieldPoint, type FieldRelation, type FieldView, type Stage } from './living-field'

const TAU = 2 * Math.PI
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))
const art = (value: Json, unit: string | null = null) => signal(value, unit, 'artistic')

export const studyIds = ['families', 'paths', 'domains'] as const
export type StudyId = (typeof studyIds)[number]

// ── Geometry parameters (art) ────────────────────────────────────────────────────────────────────────────────────

/**
 * A swept family: one closed profile r(s) = 1 + a2·cos(2s + p2) + a3·cos(3s + p3), scaled, turned gradually about
 * two axes and drifted, drawn as `curves` nested copies. Where the copies turn edge-on they bunch, which gives the
 * reference's moiré depth; the hue walks across the family.
 */
export type Family = { x: number; y: number; z: number; size: number; ellipse: number; a2: number; p2: number; a3: number; p3: number; twist: number; roll: number; taper: number; dx: number; dy: number; dz: number; rate: number; phase: number; hue: number }
export const FAMILIES: readonly Family[] = [
  { x: -.5, y: -.12, z: .05, size: .46, ellipse: .6, a2: .24, p2: .4, a3: .13, p3: 1.3, twist: 3.6, roll: 1.5, taper: .45, dx: .16, dy: .1, dz: -.25, rate: .21, phase: .3, hue: 0 },
  { x: .46, y: -.16, z: -.1, size: .52, ellipse: .56, a2: .27, p2: 2.1, a3: .1, p3: .2, twist: -3.2, roll: -1.3, taper: .42, dx: -.14, dy: .12, dz: .3, rate: .14, phase: 2, hue: 2 },
  { x: -.02, y: .36, z: .12, size: .38, ellipse: .64, a2: .21, p2: 4, a3: .15, p3: 2.6, twist: 3.9, roll: 1.6, taper: .5, dx: .1, dy: -.12, dz: .2, rate: .29, phase: 4.1, hue: 4 },
]
/** How finely a frame draws: nested curves per family, samples per curve, fibers per domain. */
export const STUDY_DETAIL = {
  full: { curves: 44, samples: 84, fibers: 64, ambient: 220 },
  light: { curves: 26, samples: 52, fibers: 32, ambient: 110 },
  still: { curves: 30, samples: 56, fibers: 64, ambient: 140 },
} as const
export type StudyDetail = { curves: number; samples: number; fibers: number; ambient: number }

/** Where each destination sits in F1: its family, its curve (0–1 across the family) and its angle on that curve. */
export const FAMILY_PLACES: Readonly<Record<string, { family: number; k: number; s: number }>> = {
  investigations: { family: 0, k: .12, s: 2.7 }, practice: { family: 0, k: .62, s: 1.1 },
  about: { family: 1, k: .18, s: .9 }, writing: { family: 1, k: .66, s: 5.7 }, collaborate: { family: 1, k: .9, s: 4.1 },
  observatory: { family: 2, k: .2, s: 3.5 }, atlas: { family: 2, k: .74, s: 5.1 }, contact: { family: 2, k: .45, s: 1.6 },
}

/** F2's two trajectories, as anchors in model space (art): one long S-curve and one long diagonal, as in the reference. */
export const PATH_ROUTES: readonly (readonly (readonly [number, number, number])[])[] = [
  [[-1.15, -.3, 0], [-.8, -.5, .08], [-.35, -.36, .04], [.08, -.05, 0], [.5, .14, -.08], [.92, .02, 0], [1.18, -.4, 0]],
  [[-.78, .72, 0], [-.4, .42, .06], [0, .12, .02], [.42, -.18, -.04], [.84, -.46, -.02], [1.16, -.66, 0]],
]
/** Cases sit along their path between these fractions of its length, evenly, in the path's order. */
export const PATH_SPAN = [.1, .9] as const

/** F3's domains, as overlapping circles in model space; their names are content (src/content/field-studies.ts). Labels sit inside, away from the overlap. */
export const DOMAINS = [
  { id: 'exists', x: -.37, y: -.21, r: .52, at: [-.5, -.46] },
  { id: 'understand', x: .37, y: -.21, r: .52, at: [.5, -.46] },
  { id: 'possible', x: 0, y: .43, r: .52, at: [0, .7] },
] as const
export type DomainId = (typeof DOMAINS)[number]['id']
/** F3's inquiry path (art): enters through what exists, loops back once at the edge of how we understand it, and leaves through what else is possible. */
export const INQUIRY_ROUTE: readonly (readonly [number, number, number])[] = [
  [-1, 0, 0], [-.72, -.26, 0], [-.3, -.32, 0], [.1, -.2, 0], [.5, -.1, 0], [.82, -.24, 0], [.88, -.48, 0], [.7, -.56, 0], [.58, -.38, 0], [.5, -.06, 0], [.26, .32, 0], [.04, .66, 0], [-.06, .92, 0],
]
const STUDY_SEED = 1313

// ── Subjects ────────────────────────────────────────────────────────────────────────────────────────────────────

export type StudyCase = { slug: string; name: string; href: string }
export type StudyPath = { id: string; label: string; cases: readonly StudyCase[] }
const familyEntities = (): Entity[] => FAMILIES.map((family, k) => ({ id: `family-${k}`, kind: 'family', signals: { form: art(family as unknown as Json) } }))

/** F1: the living field's destinations and stated relationships, placed on swept families. Fails closed on a destination with no place. */
export function familiesSubject(points: readonly FieldPoint[], relations: readonly FieldRelation[]): Snapshot {
  const entities = familyEntities(), links: Link[] = [], ids = new Set<string>()
  for (const point of points) {
    const place = FAMILY_PLACES[point.id]
    if (!place) throw new Error(`no place in the families study for ${point.id}`)
    ids.add(point.id)
    entities.push({ id: point.id, kind: 'destination', signals: { href: signal(point.href, null, 'schematic', ['site-map']), place: art(place) } })
    links.push({ id: `family-${place.family}-places-${point.id}`, from: `family-${place.family}`, to: point.id, kind: 'places', space: 'spatial', evidence: 'artistic', rationale: 'Placed on this family for the picture; it states nothing.' })
  }
  for (const relation of relations) {
    if (!ids.has(relation.from) || !ids.has(relation.to)) throw new Error(`a stated relationship names something outside the study: ${relation.from} → ${relation.to}`)
    links.push({ id: `${relation.from}-${relation.kind}-${relation.to}`, from: relation.from, to: relation.to, kind: relation.kind, space: 'semantic', evidence: 'schematic', rationale: relation.rationale })
  }
  return snapshot({ id: 'field-study-families', parent: null, branch: 'field-studies', entities, links })
}

/**
 * F2: the owner's curated reading paths through the published cases, each a trajectory through the families. A path's
 * cases keep its order (stated: semantic links, from the path list); where the trajectories run is art. Fails closed
 * on more paths than routes, an empty path, or a case in two paths (it would need one place on both).
 */
export function pathsSubject(paths: readonly StudyPath[]): Snapshot {
  if (paths.length > PATH_ROUTES.length) throw new Error(`the paths study has routes for ${PATH_ROUTES.length} paths, not ${paths.length}`)
  const entities = familyEntities(), links: Link[] = [], seen = new Set<string>()
  paths.forEach((path, p) => {
    if (!path.cases.length) throw new Error(`path ${path.id} has no published case`)
    entities.push({ id: path.id, kind: 'path', signals: { label: signal(path.label, null, 'schematic', ['capabilities.workPaths']), route: art(PATH_ROUTES[p] as unknown as Json) } })
    path.cases.forEach((item, i) => {
      if (seen.has(item.slug)) throw new Error(`case ${item.slug} is in two paths`)
      seen.add(item.slug)
      entities.push({ id: item.slug, kind: 'case', signals: { href: signal(item.href, null, 'schematic', ['release']), name: signal(item.name, null, 'schematic', ['primary-evidence.caseNames']), path: signal(path.id, null, 'schematic', ['capabilities.workPaths']), order: signal(i, null, 'schematic', ['capabilities.workPaths']) } })
      links.push({ id: `${path.id}-includes-${item.slug}`, from: path.id, to: item.slug, kind: 'includes', space: 'semantic', evidence: 'schematic', rationale: `${item.name} is case ${i + 1} of ${path.cases.length} in the path “${path.label}”.` })
      if (i) links.push({ id: `${path.cases[i - 1].slug}-then-${item.slug}`, from: path.cases[i - 1].slug, to: item.slug, kind: 'then', space: 'semantic', evidence: 'schematic', rationale: `Next in the path “${path.label}”.` })
    })
  })
  return snapshot({ id: 'field-study-paths', parent: null, branch: 'field-studies', entities, links })
}

/** F3: three domains named in Sami Belina's words (from the second reference image), with art fibers, a path whose passage through every domain is diagram and whose course is art, and the overlap point. Fails closed on a missing name. */
export function domainsSubject(names: Readonly<Record<DomainId, string>>): Snapshot {
  const entities: Entity[] = DOMAINS.map(domain => {
    if (!names[domain.id]) throw new Error(`no name for the domain ${domain.id}`)
    return { id: `domain-${domain.id}`, kind: 'domain', signals: { label: signal(names[domain.id], null, 'schematic', ['Sami Belina’s reference, 13 December 2026']), circle: art([domain.x, domain.y, domain.r]), at: art([...domain.at]) } }
  })
  entities.push({ id: 'inquiry', kind: 'inquiry', signals: { route: art(INQUIRY_ROUTE as unknown as Json) } })
  entities.push({ id: 'overlap', kind: 'point', signals: { seed: art(STUDY_SEED) } })
  const links: Link[] = DOMAINS.map(domain => ({ id: `inquiry-crosses-${domain.id}`, from: 'inquiry', to: `domain-${domain.id}`, kind: 'crosses', space: 'spatial', evidence: 'schematic', rationale: 'Diagram: the path passes through every domain to show that one inquiry can traverse all three, not a sequence every inquiry follows. Its exact course is art; it states nothing about a case.' }))
  return snapshot({ id: 'field-study-domains', parent: null, branch: 'field-studies', entities, links })
}

/** What a study is built from, so a page can hand its inputs to the lazily loaded renderer. */
export type StudyInput =
  | { study: 'families'; points: readonly FieldPoint[]; relations: readonly FieldRelation[] }
  | { study: 'paths'; paths: readonly StudyPath[] }
  | { study: 'domains'; names: Readonly<Record<DomainId, string>> }
export const studySubject = (input: StudyInput) => input.study === 'families' ? familiesSubject(input.points, input.relations) : input.study === 'paths' ? pathsSubject(input.paths) : domainsSubject(input.names)

// ── Model ───────────────────────────────────────────────────────────────────────────────────────────────────────

export type StudyPointModel = { id: string; href: string; name: string | null; family: number | null; k: number; s: number; path: string | null; at: number }
export type StudyPathModel = { id: string; label: string; samples: Float64Array; lengths: Float64Array; cases: readonly string[] }
export type StudyDomainModel = { id: DomainId; label: string; x: number; y: number; r: number; tone: number; at: readonly [number, number] }
export type StudyModel = {
  id: string; revision: string
  families: readonly Family[]
  points: readonly StudyPointModel[]
  paths: readonly StudyPathModel[]
  domains: readonly StudyDomainModel[]
  /** Per fiber: domain, x, y, angle, length, bend, phase (FIBER_STRIDE numbers). */
  fibers: Float64Array
  inquiry: StudyPathModel | null
  /** The point where every domain overlaps (the centroid of their centres), or null. */
  overlap: readonly [number, number] | null
  /** Seeded ambient points: x, y, z, size. */
  ambient: Float64Array
  stated: readonly { from: string; to: string }[]
}
export const FIBER_STRIDE = 7
const SPLINE_SAMPLES = 160
const value = <T>(subject: Snapshot, id: string, key: string) => signalOf(subject, id, key)?.value as T

/** A uniform Catmull-Rom curve through the anchors, sampled; with cumulative lengths for placing along it. */
export function spline(anchors: readonly (readonly number[])[], samples = SPLINE_SAMPLES) {
  const out = new Float64Array((samples + 1) * 3), lengths = new Float64Array(samples + 1), n = anchors.length - 1
  for (let i = 0; i <= samples; i++) {
    const x = i / samples * n, seg = Math.min(n - 1, Math.floor(x)), u = x - seg
    const p0 = anchors[Math.max(0, seg - 1)], p1 = anchors[seg], p2 = anchors[seg + 1], p3 = anchors[Math.min(n, seg + 2)]
    for (let c = 0; c < 3; c++) {
      const a = p1[c], b = p2[c], m1 = (b - p0[c]) / 2, m2 = (p3[c] - a) / 2
      const u2 = u * u, u3 = u2 * u
      out[i * 3 + c] = (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * b + (u3 - u2) * m2
    }
    if (i) lengths[i] = lengths[i - 1] + Math.hypot(out[i * 3] - out[i * 3 - 3], out[i * 3 + 1] - out[i * 3 - 2], out[i * 3 + 2] - out[i * 3 - 1])
  }
  return { samples: out, lengths }
}
/** The point at fraction f of a sampled curve's length, written into out (x, y, z). */
export function along(curve: { samples: Float64Array; lengths: Float64Array }, f: number, out: Float64Array) {
  const total = curve.lengths[curve.lengths.length - 1], target = clamp(f, 0, 1) * total
  let lo = 0, hi = curve.lengths.length - 1
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (curve.lengths[mid] < target) lo = mid; else hi = mid }
  const span = curve.lengths[hi] - curve.lengths[lo] || 1, u = (target - curve.lengths[lo]) / span
  for (let c = 0; c < 3; c++) out[c] = curve.samples[lo * 3 + c] + (curve.samples[hi * 3 + c] - curve.samples[lo * 3 + c]) * u
  return out
}

/** Reads a study's subject once into the numbers a frame needs. */
export function studyModel(subject: Snapshot): StudyModel {
  const random = seeded(STUDY_SEED)
  const of = (kind: string) => subject.entities.filter(entity => entity.kind === kind)
  const families = of('family').map(entity => value<Family>(subject, entity.id, 'form'))
  const paths = of('path').map(entity => {
    const curve = spline(value<number[][]>(subject, entity.id, 'route'))
    const cases = subject.links.filter(link => link.kind === 'includes' && link.from === entity.id).map(link => link.to)
    return { id: entity.id, label: value<string>(subject, entity.id, 'label'), ...curve, cases }
  })
  const points: StudyPointModel[] = [
    ...of('destination').map(entity => { const place = value<{ family: number; k: number; s: number }>(subject, entity.id, 'place'); return { id: entity.id, href: value<string>(subject, entity.id, 'href'), name: null, family: place.family, k: place.k, s: place.s, path: null, at: 0 } }),
    ...of('case').map(entity => {
      const path = value<string>(subject, entity.id, 'path'), order = value<number>(subject, entity.id, 'order'), count = paths.find(item => item.id === path)!.cases.length
      const at = count === 1 ? .5 : PATH_SPAN[0] + (PATH_SPAN[1] - PATH_SPAN[0]) * order / (count - 1)
      return { id: entity.id, href: value<string>(subject, entity.id, 'href'), name: value<string>(subject, entity.id, 'name'), family: null, k: 0, s: 0, path, at }
    }),
  ]
  const toneOf = { exists: STUDY_TONE.exists, understand: STUDY_TONE.understand, possible: STUDY_TONE.possible } as const
  const domains = of('domain').map(entity => {
    const id = entity.id.replace(/^domain-/, '') as DomainId, [x, y, r] = value<number[]>(subject, entity.id, 'circle'), at = value<number[]>(subject, entity.id, 'at')
    return { id, label: value<string>(subject, entity.id, 'label'), x, y, r, tone: toneOf[id], at: [at[0], at[1]] as const }
  })
  const perDomain = STUDY_DETAIL.full.fibers, fibers = new Float64Array(domains.length * perDomain * FIBER_STRIDE)
  domains.forEach((domain, d) => {
    for (let i = 0; i < perDomain; i++) {
      const a = random() * TAU, rr = Math.sqrt(random()) * domain.r * .82, o = (d * perDomain + i) * FIBER_STRIDE
      fibers.set([d, domain.x + Math.cos(a) * rr, domain.y + Math.sin(a) * rr, random() * TAU, domain.r * (.3 + random() * .45), (random() - .5) * 3.2, random() * TAU], o)
    }
  })
  const inquiryRoute = of('inquiry')[0] ? value<number[][]>(subject, 'inquiry', 'route') : null
  const ambient = new Float64Array(STUDY_DETAIL.full.ambient * 4)
  for (let i = 0; i < STUDY_DETAIL.full.ambient; i++) ambient.set([(random() - .5) * 3.2, (random() - .5) * 1.9, (random() - .5) * .8, random() < .08 ? 1.1 : .45], i * 4)
  return {
    id: subject.id, revision: subject.revision, families, points, paths, domains, fibers,
    inquiry: inquiryRoute ? { id: 'inquiry', label: 'Inquiry path', ...spline(inquiryRoute, 220), cases: [] } : null,
    overlap: domains.length ? [domains.reduce((sum, d) => sum + d.x, 0) / domains.length, domains.reduce((sum, d) => sum + d.y, 0) / domains.length] : null,
    ambient,
    stated: subject.links.filter(link => link.space === 'semantic' && link.kind === 'contains').map(link => ({ from: link.from, to: link.to })),
  }
}

// ── View, stage and frame ───────────────────────────────────────────────────────────────────────────────────────

/** The ephemeral view. `option` is the study's one choice (F1: structure or relationships; F2: all or a path; F3: all or a domain). */
export type StudyView = { t: number; yaw: number; pitch: number; zoom: number; option: string; focus: string | null; moving: boolean }
export const studyRest = (option = 'all'): StudyView => ({ t: 0, yaw: -.06, pitch: .1, zoom: 1, option, focus: null, moving: false })
/** Where a study sits in its canvas: centred, at a scale both the width and the height allow (F3 is narrower and taller). */
export function studyStage(width: number, height: number, study: StudyId): Stage {
  const [sx, sy, rise] = study === 'domains' ? [.45, .52, .14] : width < 640 ? [.37, .5, 0] : [.355, .56, 0]
  const scale = Math.max(1, Math.min(width * sx, height * sy))
  return { width, height, cx: width / 2, cy: height / 2 - rise * scale, scale }
}

/** Tones 0–8 are the developed hues (as in the living field); the rest are roles. A sink maps a tone to a colour. */
export const STUDY_TONE = { grey: 9, dust: 10, core: 11, turn: 12, ambient: 13, exists: 14, understand: 15, possible: 16 } as const
export const STUDY_TONES = 17
export type StudySink = {
  line(xy: Float64Array, count: number, tone: number, width: number, alpha: number): void
  dot(x: number, y: number, r: number, tone: number, alpha: number): void
  ring(x: number, y: number, r: number, tone: number, width: number, alpha: number): void
  disc(x: number, y: number, r: number, tone: number, fill: number, stroke: number, width: number): void
}

const camera = (view: StudyView, flat: boolean): FieldView => ({ ...restView, yaw: flat ? 0 : view.yaw, pitch: flat ? 0 : view.pitch, zoom: view.zoom })
const scratch = { p: new Float64Array(4), q: new Float64Array(3), xy: new Float64Array(4096) }

/** One curve of a family at time t, projected into xy; returns its point count. Also used for a single point (samples = 0 at angle s0). */
function familyCurve(f: Family, u: number, samples: number, t: number, project: ReturnType<typeof projector>, xy: Float64Array, s0 = 0) {
  const q = f.phase + t * f.rate
  const A = f.twist * u + .22 * Math.sin(q * .7 + u * 2), B = f.roll * u + .14 * Math.sin(q * .5)
  const cosA = Math.cos(A), sinA = Math.sin(A), cosB = Math.cos(B), sinB = Math.sin(B)
  const sigma = f.size * (1 - f.taper * u) * (1 + .05 * Math.sin(q + u * 4)), wobble = .5 * Math.sin(q * .6)
  const ox = f.x + f.dx * u, oy = f.y + f.dy * u, oz = f.z + f.dz * u
  for (let i = 0; i <= samples; i++) {
    const s = samples ? i / samples * TAU : s0
    const r = 1 + f.a2 * Math.cos(2 * s + f.p2 + wobble) + f.a3 * Math.cos(3 * s + f.p3)
    const x1 = r * Math.cos(s) * sigma, y1 = r * Math.sin(s) * f.ellipse * sigma
    const y2 = y1 * cosA, z2 = y1 * sinA
    project(ox + x1 * cosB + z2 * sinB, oy + y2, oz - x1 * sinB + z2 * cosB, scratch.p)
    xy[2 * i] = scratch.p[0]; xy[2 * i + 1] = scratch.p[1]
  }
  return samples + 1
}
function pathLine(curve: StudyPathModel, project: ReturnType<typeof projector>, xy: Float64Array) {
  const n = curve.samples.length / 3
  for (let i = 0; i < n; i++) { project(curve.samples[i * 3], curve.samples[i * 3 + 1], curve.samples[i * 3 + 2], scratch.p); xy[2 * i] = scratch.p[0]; xy[2 * i + 1] = scratch.p[1] }
  return n
}
/** An arrowhead at (x1, y1), pointing away from (x0, y0). */
function arrowhead(sink: StudySink, x0: number, y0: number, x1: number, y1: number, tone: number, width: number, alpha: number) {
  const angle = Math.atan2(y1 - y0, x1 - x0), xy = scratch.xy
  for (const side of [-1, 1]) { xy[0] = x1; xy[1] = y1; xy[2] = x1 - Math.cos(angle + side * .45) * 10; xy[3] = y1 - Math.sin(angle + side * .45) * 10; sink.line(xy, 2, tone, width, alpha) }
}
const flat = (model: StudyModel) => model.families.length === 0

/** Everything but the points: ambient, then the domains (F3) or the families far to near (F1, F2), then the trajectories. */
export function renderStudy(model: StudyModel, view: StudyView, stage: Stage, sink: StudySink, detail: StudyDetail = STUDY_DETAIL.full) {
  const project = projector(camera(view, flat(model)), stage), xy = scratch.xy, p = scratch.p
  for (let i = 0; i < detail.ambient; i++) { project(model.ambient[i * 4], model.ambient[i * 4 + 1], model.ambient[i * 4 + 2], p); sink.dot(p[0], p[1], model.ambient[i * 4 + 3], STUDY_TONE.ambient, .3) }
  // F3: each domain's ground and edge, then its fibers, clipped to its circle; the chosen domain stays bright.
  const k = stage.scale * view.zoom
  for (const domain of model.domains) {
    const chosen = view.option === 'all' || view.option === domain.id
    sink.disc(stage.cx + domain.x * k, stage.cy + domain.y * k, domain.r * k, domain.tone, chosen ? .07 : .025, chosen ? .72 : .3, chosen ? 1.3 : .8)
  }
  const perDomain = STUDY_DETAIL.full.fibers, step = Math.max(1, Math.round(perDomain / detail.fibers))
  for (let f = 0; f < model.fibers.length / FIBER_STRIDE; f += step) {
    const o = f * FIBER_STRIDE, domain = model.domains[model.fibers[o]], chosen = view.option === 'all' || view.option === domain.id
    const sway = .07 * Math.sin(view.t * .35 + model.fibers[o + 6])
    const length = model.fibers[o + 4], bend = model.fibers[o + 5]
    const stroke = (x0: number, y0: number, a0: number, len: number, curl: number, n: number) => {
      let cx = x0, cy = y0, a = a0, count = 0
      for (let i = 0; i <= n; i++) {
        if (Math.hypot(cx - domain.x, cy - domain.y) > domain.r * .97) break
        xy[2 * count] = stage.cx + cx * k; xy[2 * count + 1] = stage.cy + cy * k; count++
        a += curl / n; cx += Math.cos(a) * len / n; cy += Math.sin(a) * len / n
      }
      if (count > 1) sink.line(xy, count, domain.tone, .6, chosen ? .34 : .08)
      return [cx, cy, a] as const
    }
    const end = stroke(model.fibers[o + 1], model.fibers[o + 2], model.fibers[o + 3] + sway, length, bend, 14)
    // Two short branches from the end: the reference's frayed, root-like strokes.
    if (Math.hypot(end[0] - domain.x, end[1] - domain.y) < domain.r * .95) for (const side of [-1, 1]) stroke(end[0], end[1], end[2] + side * .55, length * .3, bend * .5, 6)
  }
  // F1, F2: the families, far to near.
  const order = model.families.map((family, index) => [family, index] as const).sort((a, b) => b[0].z - a[0].z)
  for (const [family] of order) {
    for (let c = 0; c < detail.curves; c++) {
      const u = detail.curves > 1 ? c / (detail.curves - 1) : 0, count = familyCurve(family, u, detail.samples, view.t, project, xy)
      sink.line(xy, count, (family.hue + Math.floor(u * 5)) % 9, .55, .5)
      // The stipple: dots along every fifth curve, as in the reference.
      if (c % 5 === 2) for (let i = 1; i < count; i += 6) sink.dot(xy[2 * i], xy[2 * i + 1], .7, STUDY_TONE.dust, .55)
    }
    // Unregistered points of interest: grey, no ring, no link (art).
    for (const [u, s] of [[.3, 1.9], [.55, 4.4], [.8, .4]] as const) { familyCurve(family, u, 0, view.t, project, xy, s); sink.dot(xy[0], xy[1], 2.6, STUDY_TONE.grey, .85) }
  }
  // F2: each path as a thick ember trajectory with an arrowhead at its end (its order is stated); the others dim.
  for (const path of model.paths) {
    const chosen = view.option === 'all' || view.option === path.id, count = pathLine(path, project, xy)
    sink.line(xy, count, STUDY_TONE.turn, chosen ? 2.4 : 1.2, chosen ? .95 : .3)
    arrowhead(sink, xy[2 * count - 8], xy[2 * count - 7], xy[2 * count - 2], xy[2 * count - 1], STUDY_TONE.turn, chosen ? 2.4 : 1.2, chosen ? .95 : .3)
    if (view.moving && chosen) { along(path, (view.t * .045 + model.paths.indexOf(path) * .5) % 1, scratch.q); project(scratch.q[0], scratch.q[1], scratch.q[2], p); sink.dot(p[0], p[1], 2.8, STUDY_TONE.core, .95) }
  }
  // F3: the inquiry path, then the overlap point.
  if (model.inquiry) {
    const count = pathLine(model.inquiry, project, xy)
    sink.line(xy, count, STUDY_TONE.turn, 2, .9)
    if (view.moving) { along(model.inquiry, (view.t * .05) % 1, scratch.q); project(scratch.q[0], scratch.q[1], 0, p); sink.dot(p[0], p[1], 3, STUDY_TONE.core, .95) }
  }
  if (model.overlap) {
    project(model.overlap[0], model.overlap[1], 0, p)
    const r = .17 * model.domains[0].r * k
    sink.disc(p[0], p[1], r, STUDY_TONE.turn, .12, .8, 1.3)
    sink.dot(p[0], p[1], Math.max(3, r * .26), STUDY_TONE.turn, 1)
  }
}

/** Where each registered point is in this frame (F1: on its family; F2: on its path). */
export function studyPositions(model: StudyModel, view: StudyView, stage: Stage) {
  const project = projector(camera(view, flat(model)), stage), xy = scratch.xy
  return model.points.map(point => {
    if (point.family !== null) { familyCurve(model.families[point.family], point.k, 0, view.t, project, xy, point.s); return { id: point.id, x: xy[0], y: xy[1] } }
    const path = model.paths.find(item => item.id === point.path)!
    along(path, point.at, scratch.q); project(scratch.q[0], scratch.q[1], scratch.q[2], scratch.p)
    return { id: point.id, x: scratch.p[0], y: scratch.p[1] }
  })
}

/**
 * The registered points: F1's stated relationship (Relationships only) as a straight arrow, section → member; then
 * each point as a cream core in an ember ring (the reference's registered mark), a leader to its label, and the
 * focused point's ring enlarged. Points off the chosen path dim.
 */
export function renderStudyPoints(model: StudyModel, view: StudyView, positions: readonly { id: string; x: number; y: number }[], labels: ReadonlyMap<string, readonly [number, number]>, sink: StudySink) {
  const at = new Map(positions.map(position => [position.id, position])), xy = scratch.xy
  if (view.option === 'relationships') for (const link of model.stated) {
    const a = at.get(link.from), b = at.get(link.to)
    if (!a || !b) continue
    const angle = Math.atan2(b.y - a.y, b.x - a.x), tipX = b.x - Math.cos(angle) * 12, tipY = b.y - Math.sin(angle) * 12
    xy[0] = a.x; xy[1] = a.y; xy[2] = tipX; xy[3] = tipY; sink.line(xy, 2, STUDY_TONE.turn, 1.8, .95)
    arrowhead(sink, a.x, a.y, tipX, tipY, STUDY_TONE.turn, 1.8, .95)
  }
  for (const point of model.points) {
    const position = at.get(point.id)
    if (!position) continue
    const chosen = view.option === 'all' || view.option === 'structure' || view.option === 'relationships' || view.option === point.path, focused = view.focus === point.id
    const label = labels.get(point.id)
    if (label) { xy[0] = position.x; xy[1] = position.y; xy[2] = label[0]; xy[3] = label[1]; sink.line(xy, 2, STUDY_TONE.grey, .7, chosen ? .45 : .15) }
    sink.ring(position.x, position.y, focused ? 12 : 8.5, STUDY_TONE.turn, focused ? 2 : 1.4, chosen ? (focused ? 1 : .8) : .25)
    sink.dot(position.x, position.y, 3.6, STUDY_TONE.core, chosen ? 1 : .35)
  }
}

/** Where each F2 path's name sits: just before its start, so the name reads as the path's title. */
export function pathStarts(model: StudyModel, view: StudyView, stage: Stage) {
  const project = projector(camera(view, flat(model)), stage)
  return model.paths.map(path => { along(path, .02, scratch.q); project(scratch.q[0], scratch.q[1], scratch.q[2], scratch.p); return { id: path.id, x: scratch.p[0], y: scratch.p[1] } })
}

/** F3's domain labels, in frame coordinates. */
export function domainLabelPositions(model: StudyModel, view: StudyView, stage: Stage) {
  const k = stage.scale * view.zoom
  return model.domains.map(domain => ({ id: domain.id, x: stage.cx + domain.at[0] * k, y: stage.cy + domain.at[1] * k }))
}

// ── Material ────────────────────────────────────────────────────────────────────────────────────────────────────

/** Domain hues: one cool, one warm, one green, each held to a low chroma so the ember path stays the only saturated mark. */
const DOMAIN_HUES = { exists: [.3, .74, .045], understand: [.79, .76, .05], possible: [.5, .76, .04] } as const
export type StudyAnchors = { spectral: readonly RGB[]; silver: readonly RGB[]; ground: RGB; turn: RGB }
/** Every tone's colour, developed from the token ramps (the living field's hues, plus the studies' roles). */
export function studyPalette(anchors: StudyAnchors): RGB[] {
  const field = fieldPalette(anchors), tones: RGB[] = field.tones.slice(0, 9)
  const sample = (t: number) => {
    const n = anchors.spectral.length - 1, x = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), u = x - i
    const a = toOklab(anchors.spectral[i]), b = toOklab(anchors.spectral[i + 1])
    return [0, 1, 2].map(c => a[c] + (b[c] - a[c]) * u)
  }
  const develop = ([t, lightness, chroma]: readonly [number, number, number]) => {
    const [, a, b] = sample(t), c = Math.hypot(a, b) || 1
    return fromOklab([lightness, a * chroma / c, b * chroma / c])
  }
  tones[STUDY_TONE.grey] = anchors.silver[3]; tones[STUDY_TONE.dust] = anchors.silver[4]; tones[STUDY_TONE.core] = anchors.silver[5]
  tones[STUDY_TONE.turn] = anchors.turn; tones[STUDY_TONE.ambient] = anchors.silver[4]
  tones[STUDY_TONE.exists] = develop(DOMAIN_HUES.exists); tones[STUDY_TONE.understand] = develop(DOMAIN_HUES.understand); tones[STUDY_TONE.possible] = develop(DOMAIN_HUES.possible)
  return tones
}

// ── Still ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** The still's frame for each study: wide, as the specimen figure is on a wide screen. */
export const STUDY_STILL = { width: 1200, height: 750 } as const
const hex = (rgb: RGB) => '#' + rgb.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')
const n1 = (x: number) => (Math.round(x * 10) / 10).toString()

/** The rest frame as a standalone SVG, coloured with the build's token values (an image cannot read CSS variables). */
export function studyStillSvg(model: StudyModel, study: StudyId, colours: readonly RGB[], ground: RGB): string {
  const { width, height } = STUDY_STILL, parts: string[] = [], stage = studyStage(width, height, study)
  const fill = colours.map(hex)
  const sink: StudySink = {
    line(xy, count, tone, w, alpha) { if (count < 2) return; let d = `M${n1(xy[0])} ${n1(xy[1])}`; for (let i = 1; i < count; i++) d += `L${n1(xy[2 * i])} ${n1(xy[2 * i + 1])}`; parts.push(`<path d="${d}" fill="none" stroke="${fill[tone]}" stroke-width="${n1(w)}" stroke-opacity="${alpha.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`) },
    dot(x, y, r, tone, alpha) { parts.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill[tone]}" fill-opacity="${alpha.toFixed(2)}"/>`) },
    ring(x, y, r, tone, w, alpha) { parts.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="none" stroke="${fill[tone]}" stroke-width="${n1(w)}" stroke-opacity="${alpha.toFixed(2)}"/>`) },
    disc(x, y, r, tone, f, s, w) { parts.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill[tone]}" fill-opacity="${f.toFixed(3)}" stroke="${fill[tone]}" stroke-opacity="${s.toFixed(2)}" stroke-width="${n1(w)}"/>`) },
  }
  const view = studyRest(study === 'families' ? 'structure' : 'all')
  renderStudy(model, view, stage, sink, STUDY_DETAIL.still)
  renderStudyPoints(model, view, studyPositions(model, view, stage), new Map(), sink)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" data-revision="${model.revision}"><rect width="${width}" height="${height}" fill="${hex(ground)}"/>${parts.join('')}</svg>`
}
