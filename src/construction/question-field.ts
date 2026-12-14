/**
 * The question field (14 December 2026): a comparative construction specimen, at Sami Belina's direction of 14
 * December, testing whether where a work sits in the living spiral can be informed by the questions it investigates
 * (docs/codex/DEC-13-LIVING-SPIRAL.md). It is built on the spiral, not beside it: the same body, motion, camera and
 * zones, with the investigations' questions and developments placed on the body's surface.
 *
 * Four arrangements of the same subject, compared on the same seed and camera:
 * - reading: the spiral as it is. Each case sits on its reading path's strand of the double helix, at a height set by
 *   its order in the path. The baseline.
 * - question: each investigation sits where its anchoring question is: a present interpretive anchor, chosen as a
 *   construction (ruling of 14 December), never a claim that the question was historically the first. A question's
 *   height is the domain it asks about; a question about two domains has a part in each, joined.
 * - thread: one investigation across the domains. Its phenomenon, the explanation people held, its questions, its
 *   discoveries and what it made or changed, in the order the case records, rising and returning between domains. It
 *   turns to the front and its elements spread wider, so the steps can be read; the others go behind.
 * - visitor: a question brought to the field, from one of four sources: the work itself, an attributed
 *   interpretation, a generative proposal, or the visitor's own question, which the page holds only while it is open.
 *   From its perspective the investigations it concerns come round to the front of the body and the others go behind;
 *   their heights do not change. Dashed lines run from the question to what it rests on. Every one of those links is a
 *   proposal, and none is written anywhere.
 *
 * What each mark means here (construction proposals, offered for review; none is a measurement):
 * - altitude: the domain a question or development concerns, in the spiral's three bands. Within a band, height only
 *   separates elements. It is not rank, maturity, achievement or time;
 * - angle: each investigation has its own meridian. The baseline assigns them in the alphabetical order of the
 *   addresses, so no order is implied; two studies group them by a property of their anchoring question (its
 *   interrogative) or of the inquiry (what it examines, Claude's reading). Its elements fan out along it in the order
 *   the case lists them. Angle states nothing, which is why a perspective may change it;
 * - proximity: nothing but, in an angle study, a shared property of the anchors. Two works near each other are not
 *   related by being near;
 * - scope: drawn from the relationships between questions (a question within others, at any depth), by size,
 *   connection, containment or emphasis, never from a fixed size;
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
 * Spatial projection cannot establish a relationship, a rank, a cause or a provenance (ruling of 14 December). Every
 * projection here (meridians, anchors, screen places, angle studies, scope views, perspectives) reads a frozen model and
 * returns numbers; none can add a link, change a provenance or write to the subject or the model.
 *
 * Layers as in the spiral: subject → model → view → frame (a `SpiralSink`). Pure TypeScript, no DOM.
 */
import { signal, snapshot, signalOf, type Entity, type Link, type Snapshot } from './system'
import { TONE, ZONE_BANDS, spiralPointAt, spiralProjector, spiralStillSvg, zoneIds, type SpiralModel, type SpiralPalette, type SpiralSink, type SpiralStillId, type SpiralView, type ZoneId } from './living-spiral'
import type { Stage } from './living-field'
import { LOCAL_PERSPECTIVE, angleStudies, fieldModes, scopeViews, type AngleStudy, type FieldMode, type ScopeView } from './question-field-modes'

const TAU = 2 * Math.PI

// ── Subject ─────────────────────────────────────────────────────────────────────────────────────────────────────

export { LOCAL_PERSPECTIVE, angleStudies, fieldModes, scopeViews, type AngleStudy, type FieldMode, type ScopeView }
export type ElementKind = 'phenomenon' | 'assumption' | 'question' | 'discovery' | 'creation' | 'intervention' | 'condition'
/** Whose words: the case's own, verbatim; Claude's; or Sami Belina's own. Provenance and approval are recorded beside it, independently. */
export type Wording = 'case' | 'claude' | 'owner'
/** What a question asks about, in this reading. Its breadth is not here: it comes from the questions it sits within. */
export type QuestionFocus = 'intention' | 'condition' | 'measurement' | 'mechanism'
/** Sami Belina's categories (14 December). Contemporaneous admission needs a source-bearing historical record (I35). */
export type QuestionProvenance = 'contemporaneous' | 'retrospective' | 'interpretive' | 'generative'
export type PerspectiveSource = 'work' | 'interpretation' | 'generative'
export type QuestionFieldInput = {
  investigations: readonly {
    slug: string; href: string; name: string
    /** What the inquiry examines, in Claude's reading (one angle study). */
    examines?: string
    elements: readonly {
      id: string; kind: ElementKind; role?: 'anchor' | 'later' | 'open'; places?: boolean
      wording: Wording; provenance?: QuestionProvenance
      /** A record made at the time; required for a contemporaneous question. */
      historicalRecord?: { locator: string; date: string }
      /** Where Sami Belina wrote her own formulation; required for her wording. */
      ownerRecord?: string
      /** A historical originating question: admitted only for a contemporaneous one, with its record. */
      historicalOrigin?: boolean
      focus?: QuestionFocus; within?: readonly string[]; label: string; domains: readonly ZoneId[]
    }[]
    steps: readonly { from: string; to: string; basis: 'documented' | 'reconstructed' }[]
  }[]
  visitors: readonly { id: string; label: string; source?: PerspectiveSource; from?: { slug: string; element: string }; relevant: readonly { slug: string; element: string; domain?: ZoneId; why: string }[] }[]
  /** The curated reading paths, in their order (only the cases present here are drawn). */
  paths: readonly { id: string; label: string; cases: readonly { slug: string }[] }[]
}
const placed = (h: number, theta: number) => signal({ h, theta }, null, 'artistic')
const DOMAIN = 'domain proposed by Claude for review, 14 December 2026; not a classification of the work'

/**
 * The subject. Investigations carry their link and name (schematic, from the release). An element's words are the
 * case's (schematic, cited), Claude's or Sami Belina's (an interpretation: proposed); the domain it is placed in is a
 * proposal (hypothetical). A step the case records is stated; a step Claude reconstructed is proposed. That a question
 * sits within another is Claude's reading: proposed. A perspective and what it would bring forward are proposals.
 *
 * Admission (I35, decision 17 and the rulings of 14 December) fails closed:
 * - a question states one of the owner's four provenances, and its words agree with it: the case's words for a
 *   retrospective or contemporaneous question, Claude's for an interpretive or generative one, Sami Belina's only with
 *   the record of where she wrote them;
 * - only a record made at the time admits a contemporaneous question, and only a contemporaneous question can be a
 *   historical originating question. A later statement, an approval or a placement cannot stand in;
 * - a question sits within any number of other questions of the same work, never within itself or in a circle;
 * - each work is placed by exactly one anchor, a question;
 * - an element needs a known domain; a step or a perspective's link must name what is present.
 */
export function questionFieldSubject(input: QuestionFieldInput): Snapshot {
  const entities: Entity[] = [], links: Link[] = [], ids = new Set<string>(), questions = new Map<string, { slug: string; label: string }>()
  for (const id of zoneIds) entities.push({ id: `zone-${id}`, kind: 'zone', signals: {} })
  for (const investigation of input.investigations) {
    const placing = investigation.elements.filter(element => element.places)
    if (placing.length !== 1 || placing[0].kind !== 'question' || placing[0].role !== 'anchor') throw new Error(`${investigation.slug} needs exactly one anchoring question to be placed by`)
    entities.push({ id: investigation.slug, kind: 'investigation', signals: {
      href: signal(investigation.href, null, 'schematic', ['release']), name: signal(investigation.name, null, 'schematic', ['primary-evidence.caseNames']),
      examines: signal(investigation.examines ?? null, null, 'hypothetical', ['Claude’s reading, for review; not a classification of the work']),
    } })
    ids.add(investigation.slug)
    for (const element of investigation.elements) {
      if (!element.domains.length || element.domains.some(domain => !zoneIds.includes(domain))) throw new Error(`${element.id} needs a known domain`)
      if (ids.has(element.id)) throw new Error(`${element.id} is listed twice`)
      if (element.kind === 'question') {
        if (!element.provenance) throw new Error(`${element.id}: a question states its provenance`)
        if (element.provenance === 'contemporaneous' && !(element.historicalRecord?.locator && element.historicalRecord.date)) throw new Error(`${element.id}: a contemporaneous question needs a historical record made at the time`)
        const agrees = element.wording === 'case' ? element.provenance === 'retrospective' || element.provenance === 'contemporaneous'
          : element.wording === 'claude' ? element.provenance === 'interpretive' || element.provenance === 'generative'
          : !!element.ownerRecord
        if (!agrees) throw new Error(`${element.id}: its wording does not agree with its provenance`)
        if (element.historicalOrigin && element.provenance !== 'contemporaneous') throw new Error(`${element.id}: only a contemporaneous question, with its record, can be a historical originating question`)
      } else if (element.wording !== 'case' || element.provenance || element.focus || element.within?.length || element.role || element.places || element.historicalOrigin) throw new Error(`${element.id}: only a question has a provenance, a role, a focus or words other than the case's`)
      ids.add(element.id)
      if (element.kind === 'question') questions.set(element.id, { slug: investigation.slug, label: element.label })
      entities.push({ id: element.id, kind: element.kind, signals: {
        label: signal(element.label, null, element.wording === 'claude' ? 'hypothetical' : 'schematic', element.wording === 'owner' ? [element.ownerRecord!] : [`release:${investigation.slug}`]),
        wording: signal(element.wording, null, 'schematic', ['question-field']),
        provenance: signal(element.provenance ?? null, null, 'schematic', element.historicalRecord ? [element.historicalRecord.locator] : ['question-field']),
        historicalOrigin: signal(!!element.historicalOrigin, null, 'schematic', element.historicalRecord ? [element.historicalRecord.locator] : ['question-field']),
        focus: signal(element.focus ?? null, null, 'hypothetical', [DOMAIN]),
        role: signal(element.role ?? null, null, 'schematic', ['question-field']),
        places: signal(!!element.places, null, 'hypothetical', ['a construction choice, for review']),
        domains: signal([...element.domains], null, 'hypothetical', [DOMAIN]),
      } })
      links.push(element.wording === 'case'
        ? { id: `${investigation.slug}-records-${element.id}`, from: investigation.slug, to: element.id, kind: 'records', space: 'semantic', evidence: 'schematic', rationale: `The case records this ${element.kind} in its own words.` }
        : { id: `${investigation.slug}-records-${element.id}`, from: investigation.slug, to: element.id, kind: 'records', space: 'proposed', evidence: 'hypothetical', rationale: element.wording === 'owner' ? `Sami Belina’s own formulation, beside the case (${element.ownerRecord}).` : `Claude's wording of a question the case documents; the case text it rests on is cited.` })
      for (const domain of element.domains) links.push({ id: `zone-${domain}-places-${element.id}`, from: `zone-${domain}`, to: element.id, kind: 'places', space: 'spatial', evidence: 'hypothetical', rationale: 'A height for the domain the element concerns, proposed for review; it ranks nothing.' })
    }
    // A question sits within any number of broader questions of the same work: Claude's reading, so a proposal. No circles.
    const broader = new Map<string, readonly string[]>()
    for (const element of investigation.elements) if (element.within?.length) {
      for (const id of element.within) {
        const other = investigation.elements.find(item => item.id === id)
        if (!other || other.kind !== 'question' || element.kind !== 'question' || id === element.id) throw new Error(`${element.id} sits within something that is not another question of the same work`)
        links.push({ id: `${element.id}-within-${id}`, from: element.id, to: id, kind: 'within', space: 'proposed', evidence: 'hypothetical', rationale: 'Claude reads this question as narrower than, and part of, the broader one.' })
      }
      broader.set(element.id, element.within)
    }
    const visiting = new Set<string>(), done = new Set<string>()
    const visit = (id: string) => {
      if (done.has(id)) return
      if (visiting.has(id)) throw new Error(`${id} sits within itself through other questions`)
      visiting.add(id); for (const next of broader.get(id) ?? []) visit(next); visiting.delete(id); done.add(id)
    }
    for (const id of broader.keys()) visit(id)
    for (const step of investigation.steps) {
      if (!ids.has(step.from) || !ids.has(step.to)) throw new Error(`a step names something absent: ${step.from} → ${step.to}`)
      links.push(step.basis === 'documented'
        ? { id: `${step.from}-then-${step.to}`, from: step.from, to: step.to, kind: 'then', space: 'semantic', evidence: 'schematic', rationale: 'The case records this sequence.' }
        : { id: `${step.from}-then-${step.to}`, from: step.from, to: step.to, kind: 'then', space: 'proposed', evidence: 'hypothetical', rationale: 'Claude reconstructed this order; the case does not record it.' })
    }
  }
  for (const visitor of input.visitors) {
    const id = `visitor-${visitor.id}`, source = visitor.source ?? 'generative'
    if (id === `visitor-${LOCAL_PERSPECTIVE}`) throw new Error('a visitor’s own question is never part of the subject')
    // A question from the work, or an attributed interpretation, is that element itself, in its own words.
    if (source !== 'generative') {
      const home = visitor.from && questions.get(visitor.from.element)
      if (!home || home.slug !== visitor.from!.slug || home.label !== visitor.label) throw new Error(`${visitor.id}: a perspective from the work must be one of its questions, in the same words`)
    }
    entities.push({ id, kind: 'visitor-question', signals: {
      label: signal(visitor.label, null, source === 'work' ? 'schematic' : 'hypothetical', [source === 'generative' ? 'proposed by Claude for review' : `question-field:${visitor.from!.element}`]),
      source: signal(source, null, 'schematic', ['question-field']),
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
export type FieldPart = {
  id: string; element: string; investigation: string; kind: ElementKind; role: string | null; wording: Wording; focus: QuestionFocus | null
  /** For a question: how many questions it sits within, through the longest chain (0 for one within none). Derived, contextual. */
  depth: number | null
  domain: ZoneId; h: number; fan: number; theta: number
}
export type FieldAnchor = { h: number; theta: number; scale: number; offset: number }
export type QuestionFieldModel = {
  id: string; revision: string
  investigations: readonly {
    slug: string; href: string; name: string
    /** The baseline meridian (alphabetical), and the meridian under each angle study. */
    meridian: number; angles: Readonly<Record<AngleStudy, number>>
    /** The anchoring question's opening interrogative, read from its words; and what the inquiry examines (Claude's reading). */
    interrogative: string; examines: string | null
    /** The part the work is placed by: a present interpretive anchor. */
    anchor: string
    /** A historical originating question, where a record made at the time admits one. None is available here. */
    historicalOrigin: string | null
    reading: FieldAnchor | null
  }[]
  parts: readonly FieldPart[]
  /** Steps between parts (a step into or out of a two-domain question uses its part nearest the other end). */
  steps: readonly { from: string; to: string; investigation: string; stated: boolean }[]
  /** A question about two domains: its parts, joined. */
  spans: readonly { investigation: string; parts: readonly string[] }[]
  /** A narrower question and each broader one it sits within (a proposal). */
  within: readonly { from: string; to: string; investigation: string }[]
  paths: readonly { id: string; members: readonly string[] }[]
  visitors: readonly { id: string; source: PerspectiveSource; relevant: readonly { investigation: string; part: string }[] }[]
}
const value = <T>(subject: Snapshot, id: string, key: string) => signalOf(subject, id, key)?.value as T
/** The bearing nearest the viewer for a camera yaw (the spiral's projector puts sin(theta − yaw) = −1 nearest). */
export const frontOf = (yaw: number) => yaw - Math.PI / 2

/** The interrogative a question opens with, read mechanically from its words: the earliest of these to occur. */
const INTERROGATIVES: readonly (readonly [RegExp, string])[] = [
  [/\bwhere\b/i, 'where'], [/\bwhen\b/i, 'when'], [/\bwhy\b/i, 'why'], [/\bhow\b/i, 'how'], [/\bwhich\b/i, 'which'], [/\bwho\b/i, 'who'], [/\bwhat\b/i, 'what'],
  [/\b(whether|could|does|do|did|is|are|would|can|will|should)\b/i, 'whether'],
]
export function interrogativeOf(label: string): string {
  let best: { at: number; word: string } | null = null
  for (const [pattern, word] of INTERROGATIVES) { const match = pattern.exec(label); if (match && (!best || match.index < best.at)) best = { at: match.index, word } }
  return best?.word ?? 'unstated'
}
/**
 * Meridians grouped by a key: works with the same key side by side, groups in the alphabetical order of their keys,
 * one empty place between groups. Within a group, the alphabetical order of the addresses. Orders nothing else.
 */
function groupedMeridians(slugs: readonly string[], key: (slug: string) => string): Map<string, number> {
  const ordered = [...slugs].sort((a, b) => key(a).localeCompare(key(b)) || a.localeCompare(b)), places = ordered.length + new Set(ordered.map(key)).size
  const meridians = new Map<string, number>()
  let slot = 0, last: string | null = null
  for (const slug of ordered) { if (last !== null && key(slug) !== last) slot++; meridians.set(slug, MERIDIAN + slot * TAU / places); slot++; last = key(slug) }
  return meridians
}

/**
 * Reads the subject into places. `spiral` supplies the baseline: where each case sits on its reading path's strand.
 * Meridians follow the alphabetical order of the addresses, or an angle study. Within an investigation, elements fan
 * along its meridian in the order the case lists them; in each domain, an investigation's elements are spread up that
 * domain's band. A question's depth is read from the questions it sits within, through the longest chain.
 */
export function questionFieldModel(subject: Snapshot, spiral: SpiralModel | null): QuestionFieldModel {
  const investigationEntities = subject.entities.filter(entity => entity.kind === 'investigation').sort((a, b) => a.id.localeCompare(b.id))
  const membership = (slug: string) => subject.links.filter(link => link.kind === 'records' && link.from === slug).map(link => link.to)
  const broader = (id: string) => subject.links.filter(link => link.kind === 'within' && link.from === id).map(link => link.to)
  const depths = new Map<string, number>()
  const depthOf = (id: string): number => { if (!depths.has(id)) { const above = broader(id); depths.set(id, above.length ? 1 + Math.max(...above.map(depthOf)) : 0) } return depths.get(id)! }
  const parts: FieldPart[] = [], spans: { investigation: string; parts: string[] }[] = []
  const placed = new Map<string, { anchor: string; historicalOrigin: string | null }>()
  investigationEntities.forEach((entity, i) => {
    const slug = entity.id, meridian = MERIDIAN + i * TAU / investigationEntities.length, members = membership(slug)
    const byDomain = new Map<ZoneId, string[]>()
    for (const id of members) for (const domain of value<ZoneId[]>(subject, id, 'domains')) byDomain.set(domain, [...(byDomain.get(domain) ?? []), id])
    let anchor = '', historicalOrigin: string | null = null
    members.forEach((id, e) => {
      const element = subject.entities.find(item => item.id === id)!, domains = value<ZoneId[]>(subject, id, 'domains'), role = value<string | null>(subject, id, 'role')
      const ids = domains.map(domain => {
        const band = ZONE_BANDS[domain], list = byDomain.get(domain)!, k = list.indexOf(id), h = band[0] + (band[1] - band[0]) * (k + .5) / list.length
        const fan = (e - (members.length - 1) / 2) * SWING
        const part: FieldPart = { id: domains.length > 1 ? `${id}@${domain}` : id, element: id, investigation: slug, kind: element.kind as ElementKind, role, wording: value<Wording>(subject, id, 'wording'), focus: value<QuestionFocus | null>(subject, id, 'focus'), depth: element.kind === 'question' ? depthOf(id) : null, domain, h, fan, theta: meridian + fan }
        parts.push(part)
        return part.id
      })
      if (ids.length > 1) spans.push({ investigation: slug, parts: ids })
      if (value<boolean>(subject, id, 'places')) anchor = ids[0]
      if (value<boolean>(subject, id, 'historicalOrigin')) historicalOrigin = ids[0]
    })
    placed.set(slug, { anchor, historicalOrigin })
  })
  const slugs = investigationEntities.map(entity => entity.id)
  const labelOf = (part: string) => value<string>(subject, parts.find(item => item.id === part)!.element, 'label')
  const interrogatives = new Map(slugs.map(slug => [slug, interrogativeOf(labelOf(placed.get(slug)!.anchor))]))
  const examines = new Map(slugs.map(slug => [slug, value<string | null>(subject, slug, 'examines')]))
  const byInterrogative = groupedMeridians(slugs, slug => interrogatives.get(slug)!), byExamines = groupedMeridians(slugs, slug => examines.get(slug) ?? '~')
  const investigations = investigationEntities.map((entity, i) => {
    const slug = entity.id, meridian = MERIDIAN + i * TAU / investigationEntities.length, point = spiral?.points.find(item => item.kind === 'case' && item.id === slug)
    return {
      slug, href: value<string>(subject, slug, 'href'), name: value<string>(subject, slug, 'name'), meridian,
      angles: { alphabetical: meridian, interrogative: byInterrogative.get(slug)!, examines: byExamines.get(slug)! },
      interrogative: interrogatives.get(slug)!, examines: examines.get(slug) ?? null,
      anchor: placed.get(slug)!.anchor, historicalOrigin: placed.get(slug)!.historicalOrigin,
      reading: point ? { h: point.h, theta: point.theta, ...STRAND } : null,
    }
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
    return { id: entity.id.replace(/^visitor-/, ''), source: value<PerspectiveSource>(subject, entity.id, 'source'), relevant }
  })
  const within = subject.links.filter(link => link.kind === 'within').map(link => ({ from: partsOf(link.from)[0].id, to: nearest(link.to, partsOf(link.from)[0].h).id, investigation: partsOf(link.from)[0].investigation }))
  // Frozen all the way down: a perspective, a projection, a frame or a renderer reads the model and can write nothing back into it.
  return deepFreeze({ id: subject.id, revision: subject.revision, investigations, parts, steps, spans, within, paths, visitors })
}
function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { for (const inner of Object.values(value)) deepFreeze(inner); Object.freeze(value) }
  return value
}

/** The works a perspective brings forward, in its order: a visitor's own question's chosen works, or a perspective's. */
export function broughtForward(model: QuestionFieldModel, state: FieldState): string[] {
  if (state.mode !== 'visitor') return []
  if (state.visitor === LOCAL_PERSPECTIVE) return (state.local?.works ?? []).filter(slug => model.investigations.some(item => item.slug === slug))
  return [...new Set(model.visitors.find(item => item.id === state.visitor)?.relevant.map(item => item.investigation) ?? [])]
}

/**
 * Each investigation's meridian in an arrangement: its own, under the chosen angle study, except when some
 * investigations are brought forward. A perspective brings forward those it concerns, in the order it lists them (a
 * visitor's own question, those the visitor chose); following one investigation brings that one. They are spread round
 * the front (`front`, the bearing nearest the viewer when the choice was made), and the others round the back.
 */
export function meridiansFor(model: QuestionFieldModel, state: FieldState, front: number): Map<string, number> {
  const angle = state.angle ?? 'alphabetical'
  const meridians = new Map(model.investigations.map(item => [item.slug, item.angles[angle]]))
  const followed = state.mode === 'thread' ? model.investigations.find(item => item.slug === state.investigation) ?? model.investigations[0] : undefined
  const forward = state.mode === 'visitor' ? broughtForward(model, state) : followed ? [followed.slug] : []
  if (!forward.length) return meridians
  const behind = model.investigations.map(item => item.slug).filter(slug => !forward.includes(slug))
  forward.forEach((slug, i) => meridians.set(slug, front + (i - (forward.length - 1) / 2) * (forward.length > 3 ? .85 : 1.15)))
  // Behind: spread round the back, never closer to the front than a little over a quarter turn, however many there are.
  behind.forEach((slug, i) => meridians.set(slug, front + Math.PI + (i - (behind.length - 1) / 2) * Math.min(1, 3.1 / Math.max(1, behind.length - 1))))
  return meridians
}
/** Where an investigation sits: its reading-path place in the baseline, else its anchoring question, on the given meridian. */
export function anchorFor(model: QuestionFieldModel, slug: string, mode: FieldMode, meridian?: number, spread = 1): FieldAnchor {
  const investigation = model.investigations.find(item => item.slug === slug)!
  if (mode === 'reading' && investigation.reading) return investigation.reading
  const anchor = model.parts.find(part => part.id === investigation.anchor)!
  return { h: anchor.h, theta: (meridian ?? investigation.meridian) + anchor.fan * spread, ...SURFACE }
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

/**
 * What the page asks the overlay to draw. `angle`, `scope` and `emphasis` choose among the studies; `local` is a
 * visitor's own question and the works they chose, held by the page while it is open and never written anywhere.
 */
export type FieldState = {
  mode: FieldMode; investigation: string | null; visitor: string | null
  angle?: AngleStudy; scope?: ScopeView; emphasis?: string | null
  local?: { label: string; works: readonly string[] } | null
}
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

/** A question's ring by depth, where scope is shown by size: within no other question, within one, within two or more. */
export const DEPTH_RADII = [9.5, 6.5, 4.5] as const
const sized = (scope: ScopeView) => scope === 'size' || scope === 'size-connection'
export const questionRadius = (part: FieldPart, scope: ScopeView = 'size-connection') => sized(scope) ? DEPTH_RADII[Math.min(part.depth ?? 0, DEPTH_RADII.length - 1)] : 7
/** A question and every question within it, through any chain: what emphasis brings forward. */
export function withinClosure(model: QuestionFieldModel, part: string): Set<string> {
  const found = new Set([part])
  for (let grew = true; grew;) { grew = false; for (const link of model.within) if (found.has(link.to) && !found.has(link.from)) { found.add(link.from); grew = true } }
  return found
}

/**
 * Each kind of element has its own mark, so kind never depends on colour alone: a question is an open ring, its size
 * set by the chosen scope view, dashed where the wording is not the case's (an interpretation or a proposal); the
 * explanation people held, a steel ring; a phenomenon, a small silver point; a discovery, a luminous point; something
 * made or changed, a point inside a ring, in the hue of the domain it reached.
 */
function mark(sink: SpiralSink, part: FieldPart, x: number, y: number, alpha: number, scope: ScopeView) {
  switch (part.kind) {
    case 'question': {
      // Scope is contextual: the size, where size shows it, comes from how many questions this one sits within.
      const r = questionRadius(part, scope)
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
  const scope = state.scope ?? 'size-connection', local = state.mode === 'visitor' && state.visitor === LOCAL_PERSPECTIVE
  const visitor = state.mode === 'visitor' && !local ? model.visitors.find(item => item.id === state.visitor) ?? null : null
  const cited = new Set(visitor?.relevant.map(item => item.part) ?? []), citedWork = new Set(broughtForward(model, state))
  const followed = state.mode === 'thread' ? (model.investigations.find(item => item.slug === state.investigation) ?? model.investigations[0]) : undefined
  const shownThread = (slug: string) => followed?.slug === slug
  const weight = (slug: string) => state.mode === 'thread' ? (shownThread(slug) ? 1 : .3) : state.mode === 'visitor' ? (citedWork.has(slug) ? 1 : .3) : 1
  // Selective emphasis: one question of the followed work and every question within it stay bright; the rest recede.
  const emphasis = state.mode === 'thread' && scope === 'emphasis' && followed ? withinClosure(model, model.parts.find(part => part.element === state.emphasis && part.investigation === followed.slug)?.id ?? followed.anchor) : null
  const lit = (part: string) => !emphasis || emphasis.has(part) ? 1 : .22
  const placing = new Set(model.investigations.map(item => item.anchor))

  // The reading paths traverse the field: from case to case in their order, wherever each case sits.
  if (state.mode !== 'reading') for (const path of model.paths) for (let i = 1; i < path.members.length; i++) {
    const a = anchors.get(path.members[i - 1]), b = anchors.get(path.members[i])
    if (!a || !b) continue
    const n = across(view, stage, { ...a, ...{ scale: a.scale + .1, offset: a.offset + .02 } }, { ...b, ...{ scale: b.scale + .1, offset: b.offset + .02 } }, 48, xy)
    sink.line(xy, n, TONE.turn, 1.4, state.mode === 'question' ? .75 : .35)
  }

  // Threads: one investigation's steps (thread), or the step from each phenomenon to its anchoring question (question).
  if (state.mode === 'thread' || state.mode === 'question') for (const step of model.steps) {
    const a = model.parts.find(part => part.id === step.from)!, b = model.parts.find(part => part.id === step.to)!
    if (state.mode === 'thread' ? !shownThread(step.investigation) : !(a.kind === 'phenomenon' && placing.has(b.id))) continue
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 36, xy), dim = Math.min(lit(a.id), lit(b.id))
    if (step.stated) sink.line(xy, n, TONE.core, 1.3, .85 * dim); else dashedLine(sink, xy, n, TONE.core, 1.3, .75 * dim)
  }
  // Connection: a narrower question and each broader one it sits within, a fine dotted silver line along the body (Claude's reading).
  if (state.mode === 'thread' && (scope === 'connection' || scope === 'size-connection')) for (const link of model.within) {
    if (!shownThread(link.investigation)) continue
    const a = model.parts.find(part => part.id === link.from)!, b = model.parts.find(part => part.id === link.to)!
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 24, xy)
    const m2 = scratch.marks
    let k = 0
    for (let i = 0; i + 1 < n && k < 100; i += 3, k++) { m2[4 * k] = xy[2 * i]; m2[4 * k + 1] = xy[2 * i + 1]; m2[4 * k + 2] = xy[2 * i] + (xy[2 * i + 2] - xy[2 * i]) * .4; m2[4 * k + 3] = xy[2 * i + 1] + (xy[2 * i + 3] - xy[2 * i + 1]) * .4 }
    sink.marks(m2, k, TONE.silver, 1.1, .7)
  }
  // Containment: a faint silver circle round each broader question, wide enough to hold every question within it.
  // A question within two broader ones sits inside both circles, so overlapping inquiries overlap on screen.
  if (state.mode === 'thread' && scope === 'containment' && followed) for (const part of model.parts) {
    if (part.investigation !== followed.slug || part.kind !== 'question') continue
    const inner = [...withinClosure(model, part.id)].filter(id => id !== part.id), at = screen.parts.get(part.id)
    if (!inner.length || !at) continue
    const reach = Math.max(...inner.map(id => { const other = screen.parts.get(id); return other ? Math.hypot(other[0] - at[0], other[1] - at[1]) : 0 }))
    sink.ring(at[0], at[1], Math.max(18, reach + 14), TONE.silver, 1, .42)
  }
  for (const span of model.spans) {
    if (state.mode === 'reading' || (state.mode === 'thread' && !shownThread(span.investigation))) continue
    const [a, b] = span.parts.map(id => model.parts.find(part => part.id === id)!)
    const n = across(view, stage, { h: a.h, theta: screen.theta(a), ...SURFACE }, { h: b.h, theta: screen.theta(b), ...SURFACE }, 30, xy)
    sink.line(xy, n, TONE.core, 2.4, .5 * weight(span.investigation))
  }

  // Elements: all of the chosen thread's; each investigation's phenomenon and anchoring question in the question view;
  // the elements a perspective rests on.
  for (const part of model.parts) {
    const at = screen.parts.get(part.id)
    if (!at) continue
    const shown = state.mode === 'thread' ? shownThread(part.investigation) : state.mode === 'question' ? part.kind === 'phenomenon' || placing.has(part.id) : state.mode === 'visitor' ? cited.has(part.id) || placing.has(part.id) : false
    if (!shown) continue
    const label = labels.get(part.id)
    if (label) { m[0] = at[0]; m[1] = at[1]; m[2] = label[0]; m[3] = label[1]; sink.marks(m, 1, TONE.silver, .7, .6) }
    mark(sink, part, at[0], at[1], (state.mode === 'visitor' && !cited.has(part.id) ? .35 : 1) * (active === part.id ? 1 : .92) * lit(part.id), scope)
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

  // A perspective, brought from outside the figure: dashed steel lines from it to each element it rests on.
  if (visitor && visitorAt) for (const item of visitor.relevant) {
    const at = screen.parts.get(item.part)
    if (!at) continue
    straightDashes(sink, visitorAt[0], visitorAt[1], at[0], at[1], TONE.measure, 1.2, .9)
    sink.ring(at[0], at[1], 12, TONE.measure, 1.3, .9)
  }
  // A visitor's own question: dashed silver lines to the works they chose, and to nothing inside them, since the
  // visitor chose works, not what in them the question concerns.
  if (local && visitorAt) for (const slug of citedWork) {
    const at = screen.anchors.get(slug)
    if (!at) continue
    straightDashes(sink, visitorAt[0], visitorAt[1], at[0], at[1], TONE.silver, 1.2, .9)
    sink.ring(at[0], at[1], 17, TONE.silver, 1.3, .9)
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
