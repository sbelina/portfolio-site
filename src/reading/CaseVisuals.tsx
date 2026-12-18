import { TrustStudy } from './InquiryStudies'
import React, { useEffect, useState } from 'react'

/**
 * Case visuals: visual-first readings that never stand in for data.
 * Each renders its complete meaning without JavaScript; after hydration, native radio controls let a
 * reader switch views. Nothing here encodes a measurement.
 */

const questions = {
  agreement: {
    label: 'Ask about agreement',
    wording: '“How much do you agree that the company delivers good service?”',
    measures: 'Whether people accept a statement about the company.',
    supports: 'Which attributes people already associate with the company.',
    cannot: 'Whether that attribute affects their trust, or would change it.',
  },
  influence: {
    label: 'Ask about trust influence',
    wording: '“How much does reliable service affect your trust in this company?”',
    measures: 'Whether people report that an attribute shapes their trust.',
    supports: 'Which attributes people say matter to trust, worth testing further.',
    cannot: 'What produces trust. Self-report is not a causal measure.',
  },
} as const
type QuestionKey = keyof typeof questions

function QuestionCard({ id }: { id: QuestionKey }) {
  const question = questions[id]
  return <div className="case-visual-card" data-question={id}>
    <p className="case-visual-wording">{question.wording}</p>
    <dl>
      <div><dt>What it measures</dt><dd>{question.measures}</dd></div>
      <div><dt>What it can support</dt><dd>{question.supports}</dd></div>
      <div><dt>What it cannot support</dt><dd>{question.cannot}</dd></div>
    </dl>
  </div>
}

/** Trust research: the same attribute, asked two ways. Example wording is illustrative, not the instrument. */
export function AskItDifferently() {
  const [enhanced, setEnhanced] = useState(false)
  const [current, setCurrent] = useState<QuestionKey>('agreement')
  useEffect(() => setEnhanced(true), [])
  return <section className="case-visual" aria-labelledby="ask-differently-title">
    <p className="case-visual-kicker">Try it</p>
    <h2 id="ask-differently-title">Ask the question differently</h2>
    <p>The same attribute, asked two ways. Each question supports different conclusions.</p>
    {enhanced ? <>
      <fieldset className="case-visual-controls"><legend>Which question?</legend>{(Object.keys(questions) as QuestionKey[]).map(key => <label key={key}><input type="radio" name="ask-differently" checked={current === key} onChange={() => setCurrent(key)}/>{questions[key].label}</label>)}</fieldset>
      <div aria-live="polite"><QuestionCard id={current}/></div>
    </> : <div className="case-visual-pair"><QuestionCard id="agreement"/><QuestionCard id="influence"/></div>}
    <TrustStudy/>
    <p className="case-visual-caption">FIG · Conceptual illustration · example wording, not the survey instrument; shows no results</p>
  </section>
}

// Thirty-eight proposals and eight areas are the figures as recorded. How many proposals each area holds, and the
// areas' names, are not published, so the grouped view draws the eight areas alike and counts nothing inside them: drawing group sizes
// would invent weights the record does not hold (directive v2.1 §7.1 and §8.1).
const proposals = 38
const areas = 8

/** Enterprise AI: 38 proposals reorganized into 8 shared challenge areas. */
export function ProposalsToProblems() {
  const [enhanced, setEnhanced] = useState(false)
  const [grouped, setGrouped] = useState(true)
  const [announced, setAnnounced] = useState(false)
  useEffect(() => setEnhanced(true), [])
  const scattered = <div className="case-dots" role="img" aria-label={`${proposals} separate proposals`}>{Array.from({ length: proposals }, (_, index) => <span key={index} className="case-dot"/>)}</div>
  const clustered = <ul className="case-areas" role="list" aria-label="Eight shared challenge areas">{Array.from({ length: areas }, (_, index) => <li key={index}>Challenge area {index + 1}</li>)}</ul>
  return <section className="case-visual" aria-labelledby="proposals-title">
    <p className="case-visual-kicker">Try it</p>
    <h2 id="proposals-title">From proposals to problems</h2>
    <p className="case-visual-count"><span className="case-visual-number">{areas}</span> challenge areas, from {proposals} proposals</p>
    <p>Thirty-eight proposals read as thirty-eight separate needs. Grouped by the challenge each one addressed, they became eight areas teams could discuss and choose among.</p>
    {enhanced ? <>
      <fieldset className="case-visual-controls"><legend>Show the proposals</legend>{[false, true].map(value => <label key={String(value)}><input type="radio" name="proposals-view" checked={grouped === value} onChange={() => { setGrouped(value); setAnnounced(true) }}/>{value ? 'Grouped into challenge areas' : 'One by one'}</label>)}</fieldset>
      <div className="proposal-field" data-grouped={grouped}>
        <strong>{grouped ? 'Shared challenges' : 'Separate proposals'}</strong>
        <div>{grouped ? clustered : scattered}</div>
      </div>
      <p className="study-lead" role="status">{grouped ? 'Which challenge would you put before a team? What would separate two similar needs?' : 'Set the proposed solutions aside. Which underlying problems might recur?'}</p>
      <p className="sr-only" aria-live="polite">{announced ? grouped ? `Showing ${areas} challenge areas, drawn alike.` : `Showing ${proposals} separate proposals.` : ''}</p>
    </> : <div className="case-visual-pair"><div><h3>One by one</h3>{scattered}</div><div><h3>Grouped into challenge areas</h3>{clustered}</div></div>}
    <details className="audit-choice"><summary>Check a proposed grouping against the request</summary>
      <p>Invented example · “Flag a missing document before I send the file.” A first pass might group that with document search.</p>
      <details><summary>What does the person need to decide?</summary>
        <p>Finding a document and checking a file for completeness call for different tests. I would check the proposed grouping with the person making the handoff.</p>
      </details>
      <p>The example uses no internal wording or actual category names. In the sprint I checked the AI-assisted grouping against the original proposals and tested it with the facilitator. Seven teams worked in the sprint. I led two ideas with one combined team.</p>
    </details>
    <p className="case-visual-caption">FIG · Interpretive synthesis · 38 proposals and 8 areas as recorded; how many proposals each area holds, and the areas’ names, are not published, so the areas are drawn alike</p>
  </section>
}
