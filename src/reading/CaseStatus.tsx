import React from 'react'
import type { Investigation } from '../content/investigation'

export type CaseStatusValue = NonNullable<Investigation['status']>
export type OutcomeKind = CaseStatusValue['kind']

/** The kind, in words, so the tag never relies on colour. Ordered for the key: what still holds, then what happened. */
export const statusKindLabels: Record<OutcomeKind, string> = {
  in_use: 'In use', recurring: 'Recurring', adopted: 'Adopted', follow_on: 'Led to further work', recognized: 'Recognized', proposal: 'Proposal',
}
/** Outcomes that still hold (teal); the others happened and are finished, or were only proposed. */
export const holdingOutcomes: readonly OutcomeKind[] = ['in_use', 'recurring']

/**
 * One shape per outcome kind, shared by the status tags, "Where to go next" and the homepage field (owner
 * direction, 30 November): a dot, a ring, a square, an arrow, a diamond, a dashed ring. Drawn in currentColor
 * on a 14-unit square centred on 0, so each place sets the colour and the size.
 */
export function OutcomeShape({ kind }: { kind: OutcomeKind }) {
  switch (kind) {
    case 'in_use': return <circle r="5" fill="currentColor"/>
    case 'recurring': return <circle r="4.5" fill="none" stroke="currentColor" strokeWidth="2"/>
    case 'adopted': return <rect x="-4.5" y="-4.5" width="9" height="9" fill="currentColor"/>
    case 'follow_on': return <path d="M-4 -5.5 L5.5 0 L-4 5.5 Z" fill="currentColor"/>
    case 'recognized': return <path d="M0 -6 L6 0 L0 6 L-6 0 Z" fill="currentColor"/>
    case 'proposal': return <circle r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
  }
}

const Mark = ({ kind }: { kind: OutcomeKind }) => <svg className="outcome-mark" viewBox="-7 -7 14 14" aria-hidden="true" focusable="false"><OutcomeShape kind={kind}/></svg>

/** One short status tag: what became of the work. */
export function CaseStatus({ status }: { status: CaseStatusValue }) {
  const kind = statusKindLabels[status.kind]
  const repeats = status.label.toLowerCase().startsWith(kind.toLowerCase())
  return <span className="case-status" data-status={status.kind}>
    <Mark kind={status.kind}/>
    {repeats ? null : <span className="case-status-kind">{kind}</span>}
    <span className="case-status-label">{status.label}</span>
  </span>
}

/** A key to the outcome shapes a figure uses, in the order of the labels above. */
export function OutcomeKey({ kinds }: { kinds: readonly OutcomeKind[] }) {
  const shown = (Object.keys(statusKindLabels) as OutcomeKind[]).filter(kind => kinds.includes(kind))
  if (!shown.length) return null
  return <ul className="outcome-key" aria-label="What became of the work">{shown.map(kind => <li key={kind} data-status={kind}><Mark kind={kind}/>{statusKindLabels[kind]}</li>)}</ul>
}

export type StatusEvidence = NonNullable<CaseStatusValue['evidence']>
/** How a status is known, in plain words (directive PC-2026-12-08 §4): noticed and interpretable where the card is read. */
export const statusEvidenceLabels: Record<StatusEvidence, string> = {
  documented: 'documented', practitioner_reported: 'my account', projected: 'projected, not yet observed',
}

/** The compact evidence marker beside a status tag: words, never colour alone. */
export function EvidenceMarker({ evidence }: { evidence: StatusEvidence }) {
  return <span className="case-evidence" data-evidence={evidence}><span className="case-evidence-term">Evidence:</span> {statusEvidenceLabels[evidence]}</span>
}
