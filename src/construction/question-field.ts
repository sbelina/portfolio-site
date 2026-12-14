/**
 * The question field (14 December 2026): a comparative construction specimen, at Sami Belina's direction of 14
 * December, testing whether where a work sits in the living spiral can be informed by the questions it investigates
 * (docs/codex/DEC-13-LIVING-SPIRAL.md). It is built on the spiral, not beside it: the same body, motion, camera and
 * zones, with the investigations' questions and developments placed on the body's surface.
 *
 * Four arrangements of the same subject, compared on the same seed and camera:
 * - reading: the spiral as it is. Each case sits on its reading path's strand of the double helix, at a height set by
 *   its order in the path. The baseline.
 * - question: each investigation sits where its originating question is. A question's height is the domain it asks
 *   about; a question about two domains has a part in each, joined.
 * - thread: one investigation across the domains. Its phenomenon, the explanation people held, its questions, its
 *   discoveries and what it made or changed, in the order the case records, rising and returning between domains. It
 *   turns to the front and its elements spread wider, so the steps can be read; the others go behind.
 * - visitor: a question a visitor might bring. From its perspective the investigations it would bring forward come round
 *   to the front of the body and the others go behind; their heights do not change. Dashed steel lines run from the
 *   question to the elements it rests on. Every one of those links is a proposal.
 *
 * What each mark means here (construction proposals, offered for review; none is a measurement):
 * - altitude: the domain a question or development concerns, in the spiral's three bands. Within a band, height only
 *   separates elements. It is not rank, maturity, achievement or time;
 * - angle: each investigation has its own meridian, assigned in the alphabetical order of its address, so no order is
 *   implied. Its elements fan out along it in the order the case lists them. Angle states nothing, which is why a
 *   perspective may change it;
 * - proximity: nothing. Two elements near each other are not related by being near;
 * - trajectories: an investigation's steps. Solid where the case records the sequence, dashed where Claude
 *   reconstructed it;
 * - intersections: drawn, never stated. Where two threads cross says nothing;
 * - perspective: which investigations face the viewer. A visitor's question moves the meridians, not the heights,
 *   the words or the links: the same field seen from that question. The camera does not move.
 *
 * Kinds stay distinct (Sami Belina, 14 December): the reading paths, the routes, the case identities and the practice
 * areas are not read from this figure, and it writes nothing back to them. The reading paths traverse it: in every
 * arrangement but the baseline, a path runs through its cases wherever their questions put them.
 *
 * Layers as in the spiral: subject → model → view → frame (a `SpiralSink`). Pure TypeScript, no DOM.
 */
import { signal, snapshot, signalOf, type Entity, type Link, type Snapshot } from './system'
import { TONE, ZONE_BANDS, spiralPointAt, spiralProjector, spiralStillSvg, zoneIds, type SpiralModel, type SpiralPalette, type SpiralSink, type SpiralStillId, type SpiralView, type ZoneId } from './living-spiral'
import type { Stage } from './living-field'
import { fieldModes, type FieldMode } from './question-field-modes'

const TAU = 2 * Math.PI

// ── Subject ─────────────────────────────────────────────────────────────────────────────────────────────────────

export { fieldModes, type FieldMode }
export type ElementKind = 'phenomenon' | 'assumption' | 'question' | 'discovery' | 'creation' | 'intervention' | 'condition'
/** Whose words: the case's own, verbatim, or Claude's. Provenance and approval are recorded beside it, independently. */
export type Wording = 'case' | 'claude'
export type QuestionScope = 'intention' | 'condition' | 'measurement' | 'mechanism'
/** Sami Belina's categories (14 December). Contemporaneous admission needs a source-bearing historical record (I35). */
export type QuestionProvenance = 'contemporaneous' | 'retrospective' | 'interpretive' | 'generative'
export type QuestionFieldInput = {
  investigations: readonly {
    slug: string; href: string; name: string
    elements: readonly { id: string; kind: ElementKind; role?: 'originating' | 'subsequent' | 'open'; wording: Wording; provenance?: QuestionProvenance; historicalRecord?: { locator: string; date: string }; scope?: QuestionScope; within?: string; label: string; domains: readonly ZoneId[] }[]
    steps: readonly { from: string; to: string; basis: 'documented' | 'reconstructed' }[]
  }[]
  visitors: readonly { id: string; label: string; relevant: readonly { slug: string; element: string; domain?: ZoneId; why: string }[] }[]
  /** The curated reading paths, in their order (only the cases present here are drawn). */
  paths: readonly { id: string; label: string; cases: readonly { slug: string }[] }[]
}
const placed = (h: number, theta: number) => signal({ h, theta }, null, 'artistic')
const DOMAIN = 'domain proposed by Claude for review, 14 December 2026; not a classification of the work'

/**
 * The subject. Investigations carry their link and name (schematic, from the release). An element's words are the
 * case's (schematic, cited); the domain it is placed in is a proposal (hypothetical). An original element belongs to its
 * case by a stated link; a reconstructed question by a proposed one, since its wording is Claude's. A step the case
 * records is stated; a step Claude reconstructed is proposed. A visitor's question and what it would bring forward are
 * proposals. Fails closed: an investigation with no originating question, an element with no domain or an unknown
 * one, a step or a visitor's link naming something absent.
 */
export function questionFieldSubject(input: QuestionFieldInput): Snapshot {
  const entities: Entity[] = [], links: Link[] = [], ids = new Set<string>()
  for (const id of zoneIds) entities.push({ id: `zone-${id}`, kind: 'zone', signals: {} })
  for (const investigation of input.investigations) {
    if (!investigation.elements.some(element => element.role === 'originating')) throw new Error(`${investigation.slug} has no originating question`)
    entities.push({ id: investigation.slug, kind: 'investigation', signals: { href: signal(investigation.href, null, 'schematic', ['release']), name: signal(investigation.name, null, 'schematic', ['primary-evidence.caseNames']) } })
    ids.add(investigation.slug)
    for (const element of investigation.elements) {
      if (!element.domains.length || element.domains.some(domain => !zoneIds.includes(domain))) throw new Error(`${element.id} needs a known domain`)
      if (ids.has(element.id)) throw new Error(`${element.id} is listed twice`)
      // Provenance admission (I35, decision 17): a question states one of the owner's four categories, and its words
      // must agree with it. Only a source-bearing record made at the time admits a contemporaneous question; a later
      // statement, or an approval, cannot. Elements other than questions are quoted from the case.
      if (element.kind === 'question') {
        if (!element.provenance) throw new Error(`${element.id}: a question states its provenance`)
        if (element.provenance === 'contemporaneous' && !(element.historicalRecord?.locator && element.historicalRecord.date)) throw new Error(`${element.id}: a contemporaneous question needs a historical record made at the time`)
        if ((element.provenance === 'retrospective' || element.provenance === 'contemporaneous') !== (element.wording === 'case')) throw new Error(`${element.id}: its wording does not agree with its provenance`)
      } else if (element.wording !== 'case' || element.provenance || element.scope || element.within) throw new Error(`${element.id}: only a question has a provenance, a scope or Claude's wording`)
      ids.add(element.id)
      entities.push({ id: element.id, kind: element.kind, signals: {
        label: signal(element.label, null, element.wording === 'case' ? 'schematic' : 'hypothetical', [`release:${investigation.slug}`]),
        wording: signal(element.wording, null, 'schematic', ['question-field']),
        provenance: signal(element.provenance ?? null, null, 'schematic', element.historicalRecord ? [element.historicalRecord.locator] : ['question-field']),
        scope: signal(element.scope ?? null, null, 'hypothetical', [DOMAIN]),
        role: signal(element.role ?? null, null, 'schematic', ['question-field']),
        domains: signal([...element.domains], null, 'hypothetical', [DOMAIN]),
      } })
      links.push(element.wording === 'case'
        ? { id: `${investigation.slug}-records-${element.id}`, from: investigation.slug, to: element.id, kind: 'records', space: 'semantic', evidence: 'schematic', rationale: `The case records this ${element.kind} in its own words.` }
        : { id: `${investigation.slug}-records-${element.id}`, from: investigation.slug, to: element.id, kind: 'records', space: 'proposed', evidence: 'hypothetical', rationale: `Claude's wording of a question the case documents; the case text it rests on is cited.` })
      for (const domain of element.domains) links.push({ id: `zone-${domain}-places-${element.id}`, from: `zone-${domain}`, to: element.id, kind: 'places', space: 'spatial', evidence: 'hypothetical', rationale: 'A height for the domain the element concerns, proposed for review; it ranks nothing.' })
    }
    // A narrower question sits within a broader one of the same work: Claude's reading, so a proposal.
    for (const element of investigation.elements) if (element.within) {
      const broader = investigation.elements.find(item => item.id === element.within)
      if (!broader || broader.kind !== 'question' || element.kind !== 'question') throw new Error(`${element.id} sits within something that is not a question of the same work`)
      links.push({ id: `${element.id}-within-${broader.id}`, from: element.id, to: broader.id, kind: 'within', space: 'proposed', evidence: 'hypothetical', rationale: 'Claude reads this question as narrower than, and part of, the broader one.' })
    }
    if (investigation.elements.filter(element => element.role === 'originating' && !element.within).length !== 1) throw new Error(`${investigation.slug} needs exactly one broadest originating question`)
    for (const step of investigation.steps) {
      if (!ids.has(step.from) || !ids.has(step.to)) throw new Error(`a step names something absent: ${step.from} → ${step.to}`)
      links.push(step.basis === 'documented'
        ? { id: `${step.from}-then-${step.to}`, from: step.from, to: step.to, kind: 'then', space: 'semantic', evidence: 'schematic', rationale: 'The case records this sequence.' }
        : { id: `${step.from}-then-${step.to}`, from: step.from, to: step.to, kind: 'then', space: 'proposed', evidence: 'hypothetical', rationale: 'Claude reconstructed this order; the case does not record it.' })
    }
  }
  for (const visitor of input.visitors) {
    const id = `visitor-${visitor.id}`
    entities.push({ id, kind: 'visitor-question', signals: {
      label: signal(visitor.label, null, 'hypothetical', ['proposed by Claude for review']),
      parts: signal(Object.fromEntries(visitor.relevant.filter(item => item.domain).map(item => [item.element, item.domain!])), null, 'hypothetical', ['proposed by Claude for review']),
    } })
    for (const item of visitor.relevant) {
      if (!ids.has(item.slug) || !ids.has(item.element)) throw new Error(`a visitor's question names something absent: ${item.slug} ${item.element}`)
      links.push({ id: `${id}-brings-${item.element}`, from: id, to: item.element, kind: 'brings forward', space: 'proposed', evidence: 'hypothetical', rationale: item.why })
    }
  }
  input.paths.forEach(path => {
    const present = path.cases.filter(item => ids.has(item.slug))
    present.forEach((item, i) => { if (i) links.push({ id: `${path.id}-${present[i - 1].slug}-then-${item.slug}`, from: present[i - 1].slug, to: item.slug, kind: 'next in path', space: 'semantic', evidence: 'schematic', rationale: `Next in the curated path “${path.label}” among the cases shown here.` }) })
  })
  return snapshot({ id: 'question-field', parent: null, branch: 'question-field', entities, links })
}

// ── Model ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** Where the meridians start, and how far an investigation's elements fan out along it, per element (rad; art). */
export const MERIDIAN = .35, SWING = .15
/** Elements sit just outside the body; a work's anchor in the baseline sits on its reading path's strand. */
export const SURFACE = { scale: 1.04, offset: .03 } as const, STRAND = { scale: 1.14, offset: .05 } as const

/** `fan` is the part's bearing relative to its investigation's meridian; `theta` its bearing in the field's own arrangement. */
export type FieldPart = { id: string; element: string; investigation: string; kind: ElementKind; role: string | null; wording: Wording; scope: QuestionScope | null; domain: ZoneId; h: number; fan: number; theta: number }
export type FieldAnchor = { h: number; theta: number; scale: number; offset: number }
export type QuestionFieldModel = {
  id: string; revision: string
  investigations: readonly { slug: string; href: string; name: string; meridian: number; origin: string; reading: FieldAnchor | null }[]
  parts: readonly FieldPart[]
  /** Steps between parts (a step into or out of a two-domain question uses its part nearest the other end). */
  steps: readonly { from: string; to: string; investigation: string; stated: boolean }[]
  /** A question about two domains: its parts, joined. */
  spans: readonly { investigation: string; parts: readonly string[] }[]
  /** A narrower question and the broader one it sits within (a proposal). */
  within: readonly { from: string; to: string; investigation: string }[]
  paths: readonly { id: string; members: readonly string[] }[]
  visitors: readonly { id: string; relevant: readonly { investigation: string; part: string }[] }[]
}
const value = <T>(subject: Snapshot, id: string, key: string) => signalOf(subject, id, key)?.value as T
/** The bearing nearest the viewer for a camera yaw (the spiral's projector puts sin(theta − yaw) = −1 nearest). */
export const frontOf = (yaw: number) => yaw - Math.PI / 2

/**
 * Reads the subject into places. `spiral` supplies the baseline: where each case sits on its reading path's strand.
 * Meridians follow the alphabetical order of the addresses. Within an investigation, elements fan along its meridian
 * in the order the case lists them; in each domain, an investigation's elements are spread up that domain's band.
 */
export function questionFieldModel(subject: Snapshot, spiral: SpiralModel | null): QuestionFieldModel {
  const investigationEntities = subject.entities.filter(entity => entity.kind === 'investigation').sort((a, b) => a.id.localeCompare(b.id))
  const membership = (slug: string) => subject.links.filter(link => link.kind === 'records' && link.from === slug).map(link => link.to)
  const parts: FieldPart[] = [], investigations: QuestionFieldModel['investigations'][number][] = [], spans: { investigation: string; parts: string[] }[] = []
  investigationEntities.forEach((entity, i) => {
    const slug = entity.id, meridian = MERIDIAN + i * TAU / investigationEntities.length, members = membership(slug)
    const byDomain = new Map<ZoneId, string[]>()
    for (const id of members) for (const domain of value<ZoneId[]>(subject, id, 'domains')) byDomain.set(domain, [...(byDomain.get(domain) ?? []), id])
    let origin = ''
    members.forEach((id, e) => {
      const element = subject.entities.find(item => item.id === id)!, domains = value<ZoneId[]>(subject, id, 'domains'), role = value<string | null>(subject, id, 'role')
      const ids = domains.map(domain => {
        const band = ZONE_BANDS[domain], list = byDomain.get(domain)!, k = list.indexOf(id), h = band[0] + (band[1] - band[0]) * (k + .5) / list.length
        const fan = (e - (members.length - 1) / 2) * SWING
        const part: FieldPart = { id: domains.length > 1 ? `${id}@${domain}` : id, element: id, investigation: slug, kind: element.kind as ElementKind, role, wording: value<Wording>(subject, id, 'wording'), scope: value<QuestionScope | null>(subject, id, 'scope'), domain, h, fan, theta: meridian + fan }
        parts.push(part)
        return part.id
      })
      if (ids.length > 1) spans.push({ investigation: slug, parts: ids })
      if (role === 'originating' && !subject.links.some(link => link.kind === 'within' && link.from === id) && !origin) origin = ids[0]
    })
    const point = spiral?.points.find(item => item.kind === 'case' && item.id === slug)
    investigations.push({ slug, href: value<string>(subject, slug, 'href'), name: value<string>(subject, slug, 'name'), meridian, origin, reading: point ? { h: point.h, theta: point.theta, ...STRAND } : null })
  })
  const partsOf = (element: string) => parts.filter(part => part.element === element)
  const nearest = (element: string, h: number) => partsOf(element).reduce((best, part) => Math.abs(part.h - h) < Math.abs(best.h - h) ? part : best)
  const steps = subject.links.filter(link => link.kind === 'then').map(link => {
    const a = partsOf(link.from), b = partsOf(link.to)
    const from = a.length > 1 ? nearest(link.from, b[0].h) : a[0], to = b.length > 1 ? nearest(link.to, from.h) : b[0]
    return { from: from.id, to: to.id, investigation: from.investigation, stated: link.space === 'semantic' }
  })
  const paths: { id: string; members: string[] }[] = []
  for (const link of subject.links.filter(item => item.kind === 'next in path')) {
    const id = link.id.slice(0, link.id.indexOf(`-${link.from}-then-`)), path = paths.find(item => item.id === id)
    if (path) path.members.push(link.to); else paths.push({ id, members: [link.from, link.to] })
  }
  const visitors = subject.entities.filter(entity => entity.kind === 'visitor-question').map(entity => {
    const preferred = value<Record<string, ZoneId>>(subject, entity.id, 'parts')
    const relevant = subject.links.filter(link => link.from === entity.id && link.kind === 'brings forward').map(link => {
      const part = partsOf(link.to).find(item => item.domain === preferred[link.to]) ?? partsOf(link.to)[0]
      return { investigation: part.investigation, part: part.id }
    })
    return { id: entity.id.replace(/^visitor-/, ''), relevant }
  })
  const within = subject.links.filter(link => link.kind === 'within').map(link => ({ from: partsOf(link.from)[0].id, to: nearest(link.to, partsOf(link.from)[0].h).id, investigation: partsOf(link.from)[0].investigation }))
  // Frozen all the way down: a perspective, a frame or a renderer reads the model and can write nothing back into it.
  return deepFreeze({ id: subject.id, revision: subject.revision, investigations, parts, steps, spans, within, paths, visitors })
}
function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { for (const inner of Object.values(value)) deepFreeze(inner); Object.freeze(value) }
  return value
}

/**
 * Each investigation's meridian in an arrangement: its own, except when some investigations are brought forward. A
 * visitor's question brings forward those it concerns, in the order it lists them; following one investigation brings
 * that one. They are spread round the front (`front`, the bearing nearest the viewer when the choice was made), and the
 * others round the back.
 */
export function meridiansFor(model: QuestionFieldModel, state: FieldState, front: number): Map<string, number> {
  const meridians = new Map(model.investigations.map(item => [item.slug, item.meridian]))
  const visitor = state.mode === 'visitor' ? model.visitors.find(item => item.id === state.visitor) : undefined
  const followed = state.mode === 'thread' ? model.investigations.find(item => item.slug === state.investigation) ?? model.investigations[0] : undefined
  if (!visitor && !followed) return meridians
  const forward = visitor ? [...new Set(visitor.relevant.map(item => item.investigation))] : [followed!.slug], behind = model.investigations.map(item => item.slug).filter(slug => !forward.includes(slug))
  forward.forEach((slug, i) => meridians.set(slug, front + (i - (forward.length - 1) / 2) * 1.15))
  behind.forEach((slug, i) => meridians.set(slug, front + Math.PI + (i - (behind.length - 1) / 2) * 1.0))
  return meridians
}
/** Where an investigation sits: its reading-path place in the baseline, else its originating question, on the given meridian. */
export function anchorFor(model: QuestionFieldModel, slug: string, mode: FieldMode, meridian?: number, spread = 1): FieldAnchor {
  const investigation = model.investigations.find(item => item.slug === slug)!
  if (mode === 'reading' && investigation.reading) return investigation.reading
  const origin = model.parts.find(part => part.id === investigation.origin)!
  return { h: origin.h, theta: (meridian ?? investigation.meridian) + origin.fan * spread, ...SURFACE }
}
/** How far each investigation's elements spread along it: wider for the one being followed, so its steps can be read. */
export const FOLLOWED_SPREAD = 2.6
export function spreadsFor(model: QuestionFieldModel, state: FieldState): Map<string, number> {
  const followed = state.mode === 'thread' ? (model.investigations.find(item => item.slug === state.investigation) ?? model.investigations[0])?.slug : undefined
  return new Map(model.investigations.map(item => [item.slug, item.slug === followed ? FOLLOWED_SPREAD : 1]))
}
/** Moves a bearing toward another along the shortest turn (k = 1 arrives). */
export const glideAngle = (from: number, to: number, k: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k
/** Moves an anchor toward its target along the shortest turn (k = 1 arrives). */
export function glideAnchor(from: FieldAnchor, to: FieldAnchor, k: number): FieldAnchor {
  const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta))
  return { h: from.h + (to.h - from.h) * k, theta: from.theta + turn * k, scale: from.scale + (to.scale - from.scale) * k, offset: from.offset + (to.offset - from.offset) * k }
}

// ── Frame ───────────────────────────────────────────────────────────────────────────────────────────────────────

export type FieldState = { mode: FieldMode; investigation: string | null; visitor: string | null }
export type FieldScreen = { parts: Map<string, readonly [number, number, number]>; anchors: Map<string, readonly [number, number, number]>; theta: (part: FieldPart) => number }
const scratch = { q: new Float64Array(3), p: new Float64Array(4), xy: new Float64Array(512), marks: new Float64Array(400) }

/** Every part's and anchor's place on screen in this frame, as [x, y, depth], with the meridians as they are now. */
export function fieldScreen(model: QuestionFieldModel, view: SpiralView, stage: Stage, anchors: ReadonlyMap<string, FieldAnchor>, meridians: ReadonlyMap<string, number> = new Map(), spreads: ReadonlyMap<string, number> = new Map()): FieldScreen {
  const project = spiralProjector(view, stage), { q, p } = scratch
  const theta = (part: FieldPart) => (meridians.get(part.investigation) ?? part.theta - part.fan) + part.fan * (spreads.get(part.investigation) ?? 1)
  const screen: FieldScreen = { parts: new Map(), anchors: new Map(), theta }
  for (const part of model.parts) { spiralPointAt(view, part.h, theta(part), SURFACE.scale, SURFACE.offset, q); project(q[0], q[1], q[2], p); screen.parts.set(part.id, [p[0], p[1], p[2]]) }
  for (const [slug, anchor] of anchors) { spiralPointAt(view, anchor.h, anchor.theta, anchor.scale, anchor.offset, q); project(q[0], q[1], q[2], p); screen.anchors.set(slug, [p[0], p[1], p[2]]) }
  return screen
}

/** A curve across the body from one place to another (height and bearing interpolated, shortest turn), into xy. */
function across(view: SpiralView, stage: Stage, a: FieldAnchor, b: FieldAnchor, n: number, xy: Float64Array) {
  const project = spiralProjector(view, stage), { q, p } = scratch, turn = Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta))
  for (let i = 0; i <= n; i++) {
    const u = i / n, lift = Math.sin(Math.PI * u) * .05
    spiralPointAt(view, a.h + (b.h - a.h) * u, a.theta + turn * u, a.scale + (b.scale - a.scale) * u + lift, a.offset + (b.offset - a.offset) * u, q)
    project(q[0], q[1], q[2], p); xy[2 * i] = p[0]; xy[2 * i + 1] = p[1]
  }
  return n + 1
}
/** A polyline drawn as dashes: what a reconstruction or a proposal looks like here, as against a recorded step's solid line. */
function dashedLine(sink: SpiralSink, xy: Float64Array, count: number, tone: number, width: number, alpha: number) {
  const m = scratch.marks
  let k = 0
  for (let i = 0; i + 1 < count && k < 100; i += 2, k++) { m[4 * k] = xy[2 * i]; m[4 * k + 1] = xy[2 * i + 1]; m[4 * k + 2] = xy[2 * i + 2]; m[4 * k + 3] = xy[2 * i + 3] }
  sink.marks(m, k, tone, width, alpha)
}
function dashedRing(sink: SpiralSink, x: number, y: number, r: number, tone: number, width: number, alpha: number) {
  const m = scratch.marks, n = 10
  for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + .55) / n * TAU; m[4 * i] = x + r * Math.cos(a); m[4 * i + 1] = y + r * Math.sin(a); m[4 * i + 2] = x + r * Math.cos(b); m[4 * i + 3] = y + r * Math.sin(b) }
  sink.marks(m, n, tone, width, alpha)
}
function straightDashes(sink: SpiralSink, x0: number, y0: number, x1: number, y1: number, tone: number, width: number, alpha: number) {
  const length = Math.hypot(x1 - x0, y1 - y0), count = Math.min(60, Math.floor(length / 9)), m = scratch.marks
  for (let i = 0; i < count; i++) { const a = i / count, b = (i + .55) / count; m[4 * i] = x0 + (x1 - x0) * a; m[4 * i + 1] = y0 + (y1 - y0) * a; m[4 * i + 2] = x0 + (x1 - x0) * b; m[4 * i + 3] = y0 + (y1 - y0) * b }
  if (count) sink.marks(m, count, tone, width, alpha)
}

/**
 * Each kind of element has its own mark, so kind never depends on colour alone: a question is an open ring, larger for
 * a broader intention, smaller for a narrower question, and dashed where the wording is Claude's (interpretive or
 * generative); the explanation people held, a steel ring; a phenomenon, a small silver point; a
 * discovery, a luminous point; something made or changed, a point inside a ring, in the hue of the domain it reached.
 */
function mark(sink: SpiralSink, part: FieldPart, x: number, y: number, alpha: number) {
  switch (part.kind) {
    case 'question': {
      // A broader intention is a larger ring; a narrower question about a condition, measurement or mechanism, a smaller one.
      const r = part.scope === 'intention' ? 9.5 : 6
      if (part.wording === 'case') sink.ring(x, y, r, TONE.core, 2, alpha); else dashedRing(sink, x, y, r, TONE.core, 2, alpha)
      sink.dot(x, y, 2, TONE.core, alpha); return
    }
    case 'assumption': sink.ring(x, y, 6, TONE.measure, 2, alpha); return
    case 'phenomenon': sink.dot(x, y, 3.4, TONE.silver, alpha); return
    case 'discovery': sink.dot(x, y, 4.6, TONE.core, alpha); return
    default:
      sink.ring(x, y, 8, TONE.core, 1.4, alpha * .85)
      sink.dot(x, y, 4.2, part.kind === 'condition' ? TONE.exists : TONE.possible, alpha); sink.dot(x, y, 1.8, TONE.core, alpha)
  }
}

/**
 * The question field's marks over the spiral's body (drawn first, by `renderSpiral`, in the Knowledge lens's quieter
 * light; the baseline uses the Relationships lens, whose double helix carries the reading paths). Back to front: the
 * reading paths traversing the anchors; the threads; the elements; the anchors (an ember ring, as the spiral marks a
 * case); the visitor's proposals; and a leader to each label the adapter placed.
 */
export function renderQuestionField(model: QuestionFieldModel, view: SpiralView, stage: Stage, state: FieldState, screen: FieldScreen, anchors: ReadonlyMap<string, FieldAnchor>, labels: ReadonlyMap<string, readonly [number, number]>, active: string | null, sink: SpiralSink, visitorAt: readonly [number, number] | null = null) {
  const { xy } = scratch, m = scratch.marks
  const visitor = state.mode === 'visitor' ? model.visitors.find(item => item.id === state.visitor) ?? null : null
  const cited = new Set(visitor?.relevant.map(item => item.part) ?? []), citedWork = new Set(visitor?.relevant.map(item => item.investigation) ?? [])
  const shownThread = (slug: string) => state.mode === 'thread' && (state.investigation ?? model.investigations[0]?.slug) === slug
  const weight = (slug: string) => state.mode === 'thread' ? (shownThread(slug) ? 1 : .3) : state.mode === 'visitor' ? (citedWork.has(slug) ? 1 : .3) : 1

  // The reading paths traverse the field: from case to case in their order, wherever each case sits.
  if (state.mode !== 'reading') for (const path of model.paths) for (let i = 1; i < path.members.length; i++) {
    const a = anchors.get(path.members[i - 1]), b = anchors.get(path.members[i])
    if (!a || !b) continue
    const n = across(view, stage, { ...a, ...{ scale: a.scale + .1, offset: a.offset + .02 } }, { ...b, ...{ scale: b.scale + .1, offset: b.offset + .02 } }, 48, xy)
    sink.line(xy, n, TONE.turn, 1.4, state.mode === 'question' ? .75 : .35)
  }

  // Threads: one investigation's steps (thread), or the step from each phenomenon to its originating question (question).
  if (state.mode === 'thread' || state.mode === 'question') for (const step of model.steps) {
    const a = model.parts.find(part => part.id === step.from)!, b = model.parts.find(part => part.id === step.to)!
    if (state.mode === 'thread' ? !shownThread(step.investigation) : !(a.kind === 'phenomenon' && b.role === 'originating')) continue
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 36, xy)
    if (step.stated) sink.line(xy, n, TONE.core, 1.3, .85); else dashedLine(sink, xy, n, TONE.core, 1.3, .75)
  }
  // A narrower question and the broader one it sits within: a fine dotted silver line along the body (Claude's reading).
  if (state.mode === 'thread') for (const link of model.within) {
    if (!shownThread(link.investigation)) continue
    const a = model.parts.find(part => part.id === link.from)!, b = model.parts.find(part => part.id === link.to)!
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 24, xy)
    const m2 = scratch.marks
    let k = 0
    for (let i = 0; i + 1 < n && k < 100; i += 3, k++) { m2[4 * k] = xy[2 * i]; m2[4 * k + 1] = xy[2 * i + 1]; m2[4 * k + 2] = xy[2 * i] + (xy[2 * i + 2] - xy[2 * i]) * .4; m2[4 * k + 3] = xy[2 * i + 1] + (xy[2 * i + 3] - xy[2 * i + 1]) * .4 }
    sink.marks(m2, k, TONE.silver, 1.1, .7)
  }
  for (const span of model.spans) {
    if (state.mode === 'reading' || (state.mode === 'thread' && !shownThread(span.investigation))) continue
    const [a, b] = span.parts.map(id => model.parts.find(part => part.id === id)!)
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 30, xy)
    sink.line(xy, n, TONE.core, 2.4, .5 * weight(span.investigation))
  }

  // Elements: all of the chosen thread's; each investigation's phenomenon and originating question in the question view;
  // the elements a visitor's question rests on.
  for (const part of model.parts) {
    const at = screen.parts.get(part.id)
    if (!at) continue
    const shown = state.mode === 'thread' ? shownThread(part.investigation) : state.mode === 'question' ? part.kind === 'phenomenon' || part.role === 'originating' : state.mode === 'visitor' ? cited.has(part.id) || part.role === 'originating' : false
    if (!shown) continue
    const label = labels.get(part.id)
    if (label) { m[0] = at[0]; m[1] = at[1]; m[2] = label[0]; m[3] = label[1]; sink.marks(m, 1, TONE.silver, .7, .6) }
    mark(sink, part, at[0], at[1], (state.mode === 'visitor' && !cited.has(part.id) ? .35 : 1) * (active === part.id ? 1 : .92))
  }

  // Anchors: where each work sits, an ember ring as the spiral marks a case, with a leader to its label.
  for (const investigation of model.investigations) {
    const at = screen.anchors.get(investigation.slug)
    if (!at) continue
    const w = weight(investigation.slug), focused = active === investigation.slug, label = labels.get(investigation.slug)
    if (label) { m[0] = at[0]; m[1] = at[1]; m[2] = label[0]; m[3] = label[1]; sink.marks(m, 1, TONE.silver, .7, .5 * w) }
    sink.ring(at[0], at[1], focused ? 14 : 11.5, TONE.turn, focused ? 2.4 : 1.8, (focused ? 1 : .95) * w)
    if (state.mode === 'reading') sink.dot(at[0], at[1], 3.6, TONE.core, w)
  }

  // A visitor's question, brought from outside the figure: dashed steel lines from it to each element it rests on.
  if (visitor && visitorAt) for (const item of visitor.relevant) {
    const at = screen.parts.get(item.part)
    if (!at) continue
    straightDashes(sink, visitorAt[0], visitorAt[1], at[0], at[1], TONE.measure, 1.2, .9)
    sink.ring(at[0], at[1], 12, TONE.measure, 1.3, .9)
  }
}

/** The lens the spiral's body is drawn in under each arrangement: the baseline shows the double helix; the others the quieter light. */
export const bodyLens = (mode: FieldMode) => mode === 'reading' ? 'relationships' as const : 'knowledge' as const

/** A still of one arrangement, from the live renderer's recipe, for the page without JavaScript and for review. */
export function questionFieldStillSvg(spiral: SpiralModel, model: QuestionFieldModel, palette: SpiralPalette, still: SpiralStillId, state: FieldState = { mode: 'question', investigation: null, visitor: null }): string {
  return spiralStillSvg(spiral, palette, still, { lens: bodyLens(state.mode), draw: (view, stage, sink) => {
    const meridians = meridiansFor(model, state, frontOf(view.yaw)), spreads = spreadsFor(model, state)
    const anchors = new Map(model.investigations.map(item => [item.slug, anchorFor(model, item.slug, state.mode, meridians.get(item.slug), spreads.get(item.slug))]))
    renderQuestionField(model, view, stage, state, fieldScreen(model, view, stage, anchors, meridians, spreads), anchors, new Map(), null, sink)
  } })
}
