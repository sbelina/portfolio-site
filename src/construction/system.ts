/**
 * The system language: one contract for subjects that persist and change (PC-EX-01, Phase II `language.ts`,
 * reconciled with the construction contract on 13 December 2026). A subject is a snapshot of entities with typed
 * signals and directed links. A snapshot is immutable and carries its own revision; a change makes a new snapshot
 * whose parent is the old revision, so a baseline is never silently edited (A01).
 *
 * Reconciled with `model.ts` and `identity.ts`, not duplicated: evidence kinds are `EvidenceKind`, revisions are
 * `revisionOf`. What Phase II had that production does not take: the `time` field and the `field.step` evolve
 * operator. Animation time is view state, kept by the renderer and never written into a snapshot, so a frame of
 * motion can never pass for a revision or an observation. Operator registration, branching and replay stay in the
 * experiment until a surface needs them.
 *
 * Four kinds of link, never interchangeable:
 * - semantic: a relationship stated by the site's content or structure, which may be read as a fact, with its evidence;
 * - proposed: a relationship offered for the owner's review (added 14 December 2026 for the question field: a question
 *   reconstructed from a case, a step whose order the case does not record, a visitor's question and the work it might
 *   bring forward). It is never read as stated until the owner approves it, and it is never an observation. The
 *   content model's relationships already distinguish a proposal (`reviewState: 'proposed'`); this is the same
 *   distinction in the construction language;
 * - simulated: a rule of the model (a filament belongs to its system), which is art or mathematics, never a claim;
 * - spatial: nearness in a view, which says nothing at all.
 *
 * Pure TypeScript with no dependencies at run time (the `EvidenceKind` import is a type), so page bundles stay small.
 */
import type { EvidenceKind } from './model'
import { revisionOf } from './identity'

export type Json = null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json }
export type Signal = { readonly value: Json; readonly unit: string | null; readonly evidence: EvidenceKind; readonly sources: readonly string[] }
export type Entity = { readonly id: string; readonly kind: string; readonly signals: Readonly<Record<string, Signal>> }
export type LinkSpace = 'semantic' | 'proposed' | 'simulated' | 'spatial'
export type Link = { readonly id: string; readonly from: string; readonly to: string; readonly kind: string; readonly space: LinkSpace; readonly evidence: EvidenceKind; readonly rationale: string }
export type Snapshot = { readonly schema: 2; readonly id: string; readonly revision: string; readonly parent: string | null; readonly branch: string; readonly entities: readonly Entity[]; readonly links: readonly Link[] }
export type SnapshotDraft = Omit<Snapshot, 'schema' | 'revision'>

const evidenceKinds: readonly EvidenceKind[] = ['artistic', 'mathematical', 'schematic', 'observed', 'hypothetical']
const spaces: readonly LinkSpace[] = ['semantic', 'proposed', 'simulated', 'spatial']
const identifier = /^[a-z][a-z0-9-]*$/

export const signal = (value: Json, unit: string | null = null, evidence: EvidenceKind = 'mathematical', sources: readonly string[] = []): Signal => ({ value, unit, evidence, sources })

function isJson(value: unknown): boolean {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true
  if (typeof value === 'number') return Number.isFinite(value)
  if (Array.isArray(value)) return value.every(isJson)
  return !!value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype && Object.values(value).every(isJson)
}

/** The content a revision is computed from: everything except the revision itself. */
const revisionOfDraft = (draft: SnapshotDraft) => revisionOf({ schema: 2, id: draft.id, parent: draft.parent, branch: draft.branch, entities: draft.entities, links: draft.links })

/**
 * Fails closed: returns the problems found, empty when valid. A snapshot is valid only when its revision matches its
 * content, identities are unique and well formed, every link resolves and says why it exists, every signal is JSON
 * with a known evidence kind, every observation names its sources, no artistic link is presented as a stated
 * relationship, and no proposal is presented as an observation.
 */
export function checkSnapshot(snapshot: Snapshot): string[] {
  const problems: string[] = []
  if (snapshot.schema !== 2) problems.push('unknown schema')
  if (!identifier.test(snapshot.id) || !snapshot.branch) problems.push('a snapshot needs an id and a branch')
  if (snapshot.revision !== revisionOfDraft(snapshot)) problems.push('the revision does not match the content')
  const ids = new Set<string>()
  for (const entity of snapshot.entities) {
    if (!identifier.test(entity.id) || !entity.kind) problems.push(`${entity.id}: an entity needs a lowercase id and a kind`)
    if (ids.has(entity.id)) problems.push(`${entity.id}: duplicate entity`)
    ids.add(entity.id)
    for (const [key, value] of Object.entries(entity.signals)) {
      if (!isJson(value.value) || !(value.unit === null || typeof value.unit === 'string') || !evidenceKinds.includes(value.evidence) || !value.sources.every(source => typeof source === 'string' && source.length > 0)) problems.push(`${entity.id}.${key}: invalid signal`)
      if (value.evidence === 'observed' && !value.sources.length) problems.push(`${entity.id}.${key}: an observation names its sources`)
    }
  }
  const linkIds = new Set<string>()
  for (const link of snapshot.links) {
    if (linkIds.has(link.id)) problems.push(`${link.id}: duplicate link`)
    linkIds.add(link.id)
    if (!ids.has(link.from) || !ids.has(link.to)) problems.push(`${link.id}: does not resolve`)
    if (!link.kind || !link.rationale.trim()) problems.push(`${link.id}: a link says what it is and why it exists`)
    if (!spaces.includes(link.space) || !evidenceKinds.includes(link.evidence)) problems.push(`${link.id}: unknown space or evidence`)
    if (link.space === 'semantic' && (link.evidence === 'artistic' || link.evidence === 'hypothetical')) problems.push(`${link.id}: a stated relationship cannot be artistic or hypothetical`)
    if (link.space === 'proposed' && link.evidence === 'observed') problems.push(`${link.id}: a proposal is not an observation`)
  }
  return problems
}

function freeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) { for (const inner of Object.values(value)) freeze(inner); Object.freeze(value) }
  return value
}

/** Builds a snapshot: computes its revision, checks it (throws on any problem) and freezes it deeply. */
export function snapshot(draft: SnapshotDraft): Snapshot {
  const built: Snapshot = { schema: 2, id: draft.id, revision: revisionOfDraft(draft), parent: draft.parent, branch: draft.branch, entities: draft.entities, links: draft.links }
  const problems = checkSnapshot(built)
  if (problems.length) throw new Error(`invalid snapshot ${draft.id}: ${problems.join('; ')}`)
  return freeze(structuredClone(built))
}

export const signalOf = (subject: Snapshot, entityId: string, key: string): Signal | undefined => subject.entities.find(entity => entity.id === entityId)?.signals[key]

/**
 * Records an observation: the only way an `observed` signal enters a subject. It returns a new snapshot on the same
 * branch whose parent is the given revision; the given snapshot is untouched. An observation must name its sources.
 */
export function observe(subject: Snapshot, entityId: string, key: string, value: Signal): Snapshot {
  if (value.evidence !== 'observed' || !value.sources.length) throw new Error('an observation is observed and names its sources')
  if (!subject.entities.some(entity => entity.id === entityId)) throw new Error(`unknown entity ${entityId}`)
  return snapshot({ id: subject.id, parent: subject.revision, branch: subject.branch, links: subject.links,
    entities: subject.entities.map(entity => entity.id === entityId ? { ...entity, signals: { ...entity.signals, [key]: value } } : entity) })
}

/** The relationships a reader may be told about: semantic links only, each with its direction, evidence and rationale. */
export const statedLinks = (subject: Snapshot) => subject.links.filter(link => link.space === 'semantic')
/** The relationships offered for review: never to be told as stated. */
export const proposedLinks = (subject: Snapshot) => subject.links.filter(link => link.space === 'proposed')
