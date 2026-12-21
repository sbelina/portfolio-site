import { ReviewStudy } from './InquiryStudies'
import React from 'react'

const steps = [
  ['Build', 'The team used a coding agent to make a timer with Focus and Break states. Matching a sketch could establish fidelity to instructions.'],
  ['Remove', 'The team deliberately removed accessibility code. The test gave the reviewer agent a known omission to find.'],
  ['Review and revise', 'The accessibility agent restored the code. Its own checks could confirm the change without telling us how people perceived it.'],
  ['Ask a person', 'A developer used a color-vision simulation in a separately planned review. A simulation can suggest what to test. Only people using the timer can describe their experience.'],
]

export function EvaluationMap() {
  return <section className="evaluation-map" id="review-map" aria-labelledby="review-where">
    <p className="study-kind">Technology evaluation · two different questions</p>
    <h3 id="review-where">When could a specialist help?</h3>
    <div className="review-lines">
      <div><strong>After a finding</strong><span>Audit identifies an issue</span><span>Developer revises</span><span>Reviewer verifies</span></div>
      <div><strong>Earlier input</strong><span>Specialist advises on design</span><span>Developer iterates with AI and checks</span><span>People evaluate open questions</span></div>
    </div>
    <p>These are illustrative workflows. The earlier input is a proposal. Independent audit remains in both. The experiment below tested one mechanism on one prototype.</p>
    <h3>What the team tested</h3>
    <ol>{steps.map(([title, description]) => <li key={title}><details>
      <summary>{title}</summary><p>{description}</p>
    </details></li>)}</ol>
    <p>I originated the idea and co-facilitated. My co-lead sponsored the pitch. The experiment lasted a day and a half. The later share-out had 21 attendees, including three IT managers.</p>
    <ReviewStudy/>
  </section>
}

export function CapacityQuestion() {
  return <details className="capacity-question"><summary>Would earlier checks free time for specialist advice?</summary>
    <p>Proposed pilot · Compare similar work before and after adding checks during development. Keep independent audit coverage comparable. Record severity, detection stage, missed and repeated findings, review time and remediation effort.</p>
    <p>Compare the share of specialist hours spent on early consultation. Check how much work shifted to developers. The timer exercise measured none of these outcomes.</p>
  </details>
}
