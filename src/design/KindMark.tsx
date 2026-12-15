import React from 'react'
import type { FieldElement } from '../content/question-field'

/** One mark per kind of element: shape first, so the figure reads without colour. */
export function KindMark({ kind, x, y }: { kind: FieldElement['kind']; x: number; y: number }) {
  const r = 7
  if (kind === 'question') return <circle className="pc-rv-mark pc-rv-mark--ring" cx={x} cy={y} r={r}/>
  if (kind === 'discovery') return <path className="pc-rv-mark" d={`M${x} ${y - r * 1.2}L${x + r * 1.2} ${y}L${x} ${y + r * 1.2}L${x - r * 1.2} ${y}Z`}/>
  if (kind === 'intervention' || kind === 'creation') return <path className="pc-rv-mark" d={`M${x} ${y - r}L${x + r} ${y + r * .8}L${x - r} ${y + r * .8}Z`}/>
  if (kind === 'condition') return <rect className="pc-rv-mark" x={x - r * .85} y={y - r * .85} width={r * 1.7} height={r * 1.7}/>
  if (kind === 'assumption') return <circle className="pc-rv-mark pc-rv-mark--held" cx={x} cy={y} r={r * .8}/>
  return <circle className="pc-rv-mark" cx={x} cy={y} r={r * .8}/>
}
