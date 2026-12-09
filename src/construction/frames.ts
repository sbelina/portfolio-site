/**
 * The structural rules of a frame sequence, with no dependencies, so a page can check its frames at run time
 * without loading a schema library (the full field-level schema, `frameSchema` in model.ts, runs in tests and at
 * build time). Fails closed: returns the problems found, empty when valid.
 */
import type { Frame } from './model'

export function checkSequence(frames: readonly Frame[], entityIds: ReadonlySet<string>): string[] {
  const problems: string[] = []
  const seen = new Set<string>()
  for (const frame of frames) {
    if (seen.has(frame.id)) problems.push(`${frame.id}: duplicate frame id`)
    seen.add(frame.id)
    if (frame.subject.id !== frames[0].subject.id || frame.subject.revision !== frames[0].subject.revision) problems.push(`${frame.id}: shows a different subject or revision`)
    for (const invariant of frame.invariantIds) if (!entityIds.has(invariant)) problems.push(`${frame.id}: invariant ${invariant} is not in the subject`)
    if (frame.operation === 'intervention' && !/hypothe|interven|change|if /i.test(frame.caveat)) problems.push(`${frame.id}: an intervention must say it changes the modelled conditions`)
    if (!frame.textEquivalent.trim() || !frame.caveat.trim()) problems.push(`${frame.id}: a frame needs a text equivalent and a caveat`)
  }
  return problems
}
