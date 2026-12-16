/**
 * I44 · Editorial origination presentation, admitted independently (PC-WD-04 Structural Revision v3 §3.3.2, adopted by
 * Sami Belina on 14 December 2026; docs/codex/DEC-14-ORIGINATION.md). Orange introduces the origin of a line of
 * thinking, the why and how, as the owner directed ("I like the orange text in the site being the idea origination -
 * the introduction to my why/how").
 *
 * This module decides only whether a passage may be shown in the editorial-origination role, on which surface, and
 * how. It is a presentation association, never a fact. A selection refers to an exact span of approved text (a case
 * field at a pinned revision, or a recorded site statement) or to an attributed candidate. Admitting it cannot create,
 * edit, approve or certify that text, its source, a question, a provenance, a relationship or a release decision; it
 * returns a read-only display input and writes nothing.
 *
 * Admission (I44's named boundaries 1–3), which fails closed to the unchanged ordinary text:
 * - no selection, an unknown role or an unknown view context: ordinary;
 * - a case source must name an entry and revision the registry holds, and its excerpt must occur in that field now;
 *   otherwise ordinary (an unknown entry, a stale revision or an invented sentence);
 * - a recorded statement likewise, by its id;
 * - a candidate (words no approved record holds) shows only on a review surface, attributed, never in public;
 * - public origination needs a recorded owner decision adopting the selection (the authority boundary, I30). Without
 *   one, a review surface shows an attributed proposal and a public surface shows ordinary text. Nothing generated can
 *   stand in for the decision: an authority this registry does not hold admits nothing.
 * Nothing here looks at the words to decide: a `≠`, a question mark, a first sentence, bold or position promotes
 * nothing to origination. A display never says that a passage was the historical origin of the work.
 *
 * Pure TypeScript, no DOM. It runs at the public projection (scripts/prerender.tsx) and in tests.
 */

/** The closed set of display roles a passage can take. Only the first is decided here; the others keep their own contracts. */
export const displayRoles = ['editorial-origination', 'ordinary', 'action', 'status', 'measurement', 'artistic'] as const
export type DisplayRole = (typeof displayRoles)[number]
/** The view contexts an introduction can be shown in. */
export const originContexts = ['hero', 'work-card', 'case-header', 'practice', 'about', 'essay', 'experiment', 'inspector', 'functional'] as const
export type OriginContext = (typeof originContexts)[number]

export type OriginSource =
  /** An exact span of an approved case, at the revision it was taken from. */
  | { kind: 'case'; entryId: string; revision: number; field: string; excerpt: string }
  /** An exact span of a recorded site statement (owner-authored or owner-approved), by its id. */
  | { kind: 'statement'; statementId: string; excerpt: string }
  /** Words no approved record holds: a candidate, attributed to whoever wrote it. Review surfaces only. */
  | { kind: 'candidate'; text: string; attribution: string }
export type OriginSelection = {
  id: string
  /** The canonical subject: a case's address, or a page. */
  subject: string
  context: string
  role: string
  source: OriginSource
  /** The recorded owner decision adopting this selection, or null while it is a proposal. */
  authority: string | null
  /** Who proposed the selection. A proposal is not an approval, whoever made it. */
  proposedBy: 'claude' | 'owner'
}
export type OriginRegistry = {
  /** The current approved text of a case field at that revision, or null if no such entry and revision is current. */
  caseText(entryId: string, revision: number, field: string): string | null
  /** The current text of a recorded site statement, or null. */
  statement(id: string): string | null
  /** Owner decisions adopting selections, admitted only through the authority boundary. Empty until the owner adopts one. */
  decisions: ReadonlySet<string>
}
export type OriginRefusal = 'absent' | 'unknown-role' | 'unknown-context' | 'unknown-source' | 'stale-span' | 'unauthorized-candidate' | 'no-authority'
export type OriginDisplay =
  | { readonly kind: 'ordinary'; readonly reason: OriginRefusal }
  | { readonly kind: 'origination'; readonly text: string; readonly sourceRef: string }
  | { readonly kind: 'review-proposal'; readonly text: string; readonly sourceRef: string | null; readonly attribution: string; readonly reason: OriginRefusal }
export type OriginSurface = 'public' | 'review'

/** The site's verbal stress (==turn==, **finding**, *label*) removed, so a display carries the words, not the old accent. */
export const plainText = (text: string) => text.replace(/==(.+?)==/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1')
const ordinary = (reason: OriginRefusal): OriginDisplay => Object.freeze({ kind: 'ordinary', reason })

export function admitOriginSelection(selection: OriginSelection | null | undefined, registry: OriginRegistry, surface: OriginSurface): OriginDisplay {
  if (!selection) return ordinary('absent')
  if (selection.role !== 'editorial-origination') return ordinary('unknown-role')
  if (!(originContexts as readonly string[]).includes(selection.context)) return ordinary('unknown-context')
  const source = selection.source
  let text: string, sourceRef: string
  if (source.kind === 'case') {
    const current = registry.caseText(source.entryId, source.revision, source.field)
    if (current === null) return ordinary('unknown-source')
    if (!source.excerpt || !current.includes(source.excerpt)) return ordinary('stale-span')
    text = plainText(source.excerpt); sourceRef = `${source.entryId}@${source.revision}#${source.field}`
  } else if (source.kind === 'statement') {
    const current = registry.statement(source.statementId)
    if (current === null) return ordinary('unknown-source')
    if (!source.excerpt || !current.includes(source.excerpt)) return ordinary('stale-span')
    text = plainText(source.excerpt); sourceRef = `statement:${source.statementId}`
  } else if (source.kind === 'candidate') {
    // A candidate's words belong to no approved record: shown only where a reviewer can see who wrote them.
    if (surface !== 'review' || !source.attribution || !source.text) return ordinary('unauthorized-candidate')
    return Object.freeze({ kind: 'review-proposal', text: source.text, sourceRef: null, attribution: source.attribution, reason: 'unauthorized-candidate' })
  } else return ordinary('unknown-source')
  // Adoption: only a decision the registry holds admits public origination; a proposal stays a proposal.
  if (selection.authority && registry.decisions.has(selection.authority)) return Object.freeze({ kind: 'origination', text, sourceRef })
  if (surface !== 'review') return ordinary('no-authority')
  return Object.freeze({ kind: 'review-proposal', text, sourceRef, attribution: selection.proposedBy === 'owner' ? 'Selected by Sami Belina; not yet adopted' : 'Selection proposed by Claude; not adopted', reason: 'no-authority' })
}

/** Where an admitted passage sits inside a text it was taken from: the words before, the passage, the words after. Null if absent. */
export function originSpan(text: string, passage: string): readonly [string, string, string] | null {
  const plain = plainText(text), at = plain.indexOf(passage)
  return at < 0 ? null : Object.freeze([plain.slice(0, at), passage, plain.slice(at + passage.length)] as const)
}
