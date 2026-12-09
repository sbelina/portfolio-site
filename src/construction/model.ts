/**
 * The construction contract (handoff PC-BA-01 §2): one persistent subject, many frames. Every figure built from
 * these modules names what it is (its evidence kind), the operation a frame performs on it, what stays invariant,
 * what changes and what is left out. A projection cannot create a relationship, a colour ramp cannot create an
 * observation, and a hypothetical intervention cannot overwrite the baseline: those rules are enforced by keeping
 * subject, frame and material as separate values, and by `checkFrame` below.
 *
 * Pure TypeScript: no DOM, no React. The renderers (SVG components, the Canvas adapter) only read these values.
 */
import { z } from 'zod'

export type EvidenceKind = 'artistic' | 'mathematical' | 'schematic' | 'observed' | 'hypothetical'
/** projection: the observer changes; analysis: a derived value is shown; development: only the material changes;
 *  decomposition: layers separate; intervention: the modelled conditions change (never an observation). */
export type Operation = 'projection' | 'analysis' | 'development' | 'decomposition' | 'intervention'

export type SubjectRef = { id: string; revision: string; evidenceKind: EvidenceKind; sourceIds: readonly string[] }

export type Frame = {
  id: string
  /** The reader's question this frame answers. */
  question: string
  /** The one idea the frame adds (CD-04: one idea per step). */
  proposition: string
  operation: Operation
  subject: SubjectRef
  invariantIds: readonly string[]
  changed: readonly string[]
  omitted: readonly string[]
  textEquivalent: string
  caveat: string
}

const id = z.string().regex(/^[a-z][a-z0-9-]*$/)
const sentence = z.string().trim().min(8).max(400)
export const frameSchema = z.strictObject({
  id,
  question: sentence,
  proposition: sentence,
  operation: z.enum(['projection', 'analysis', 'development', 'decomposition', 'intervention']),
  subject: z.strictObject({ id, revision: z.string().min(4), evidenceKind: z.enum(['artistic', 'mathematical', 'schematic', 'observed', 'hypothetical']), sourceIds: z.array(z.string()).readonly() }),
  invariantIds: z.array(z.string()).readonly(),
  changed: z.array(z.string().min(1)).readonly(),
  omitted: z.array(z.string().min(1)).readonly(),
  textEquivalent: sentence,
  caveat: sentence,
})

/**
 * Fails closed: a frame sequence is valid only when every frame shows the same subject revision, every invariant
 * names an entity the subject has, frame ids are unique, and an intervention is never presented as an observation
 * of an observed or schematic subject without saying so. Returns the problems found (empty when valid).
 */
export function checkFrames(frames: readonly Frame[], entityIds: ReadonlySet<string>): string[] {
  const problems: string[] = []
  const seen = new Set<string>()
  for (const frame of frames) {
    const parsed = frameSchema.safeParse(frame)
    if (!parsed.success) problems.push(`${frame.id}: ${parsed.error.issues.map(issue => issue.path.join('.') + ' ' + issue.message).join('; ')}`)
    if (seen.has(frame.id)) problems.push(`${frame.id}: duplicate frame id`)
    seen.add(frame.id)
    if (frame.subject.id !== frames[0].subject.id || frame.subject.revision !== frames[0].subject.revision) problems.push(`${frame.id}: shows a different subject or revision`)
    for (const invariant of frame.invariantIds) if (!entityIds.has(invariant)) problems.push(`${frame.id}: invariant ${invariant} is not in the subject`)
    if (frame.operation === 'intervention' && !/hypothe|interven|change|if /i.test(frame.caveat)) problems.push(`${frame.id}: an intervention must say it changes the modelled conditions`)
  }
  return problems
}

export { revisionOf, seeded } from './identity'
