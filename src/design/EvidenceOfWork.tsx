import React from 'react'
import { publicPath } from '../public-path'
import { evidenceOfWork } from '../content/primary-evidence'

/**
 * Evidence of my work (owner directive, 4 December): six approved figures, each labelled with what it counts
 * (research scale, output, facilitation, reach, sustained use, recognition) and linked to where it is shown.
 * Deliberately not called "impact": none of these is a measure of revenue or return.
 */
export function EvidenceOfWork() {
  return <section className="pc-section pc-evidence-work" aria-labelledby="pc-evidence-work-title">
    <h2 id="pc-evidence-work-title">Evidence of my <em className="pc-accent">work</em>.</h2>
    <ul className="pc-evidence-list">{evidenceOfWork.map(item => <li key={`${item.value}-${item.kind}`}>
      <a href={publicPath('slug' in item ? `/investigations/${item.slug}/` : item.href)}>
        <span className="pc-evidence-kind">{item.kind}</span>
        <strong className="pc-evidence-value">{item.value}</strong>
        <span className="pc-evidence-label">{item.label}</span>
      </a>
    </li>)}</ul>
    <p className="pc-evidence-note">Each figure says what it counts: scale, output, reach, sustained use, or recognition. None is a measure of revenue or return.</p>
  </section>
}
