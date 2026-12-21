import { contrasts, families, requests } from './discovery/examples'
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
    wording: '“How much do you agree that the company keeps its promises?”',
    measures: 'Whether people accept a statement about the company.',
    supports: 'Which attributes people already associate with the company.',
    cannot: 'Whether that attribute affects their trust, or would change it.',
  },
  influence: {
    label: 'Ask about trust influence',
    wording: '“How much does keeping its promises matter to your trust in this company?”',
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

// The interactive loom and this text reading use one set of invented requests.
export function ProposalsToProblems() {
  return <section className="case-visual" aria-labelledby="proposals-title">
    <h2 id="proposals-title">What makes two requests belong together?</h2>
    <p>I grouped 38 proposals into eight shared challenges. The names, wording, membership and sizes below are invented. Open a task to test its boundary.</p>
    <ol className="case-interpretations">
      {families.map(([key,task,reason,words],i) => <li key={key}>
        <details><summary>{task}</summary>
          <ul>{words.split('|').map((word,j)=><li key={word}><strong>{word}</strong> · {requests[i][j]}</li>)}</ul>
          <p>{reason}</p>
          <p><strong>Would {contrasts[i][0]} belong?</strong> {contrasts[i][1]}</p>
        </details>
      </li>)}
    </ol>
    <p><a href="#reading-title">Return to the requests</a> · <a href="#decision">How the sprint decisions were made</a></p>
    <details className="audit-choice"><summary>Check a proposed grouping against the request</summary>
      <p>Invented example · “Flag a missing document before I send the file.” A first pass might group that with document search.</p>
      <details><summary>What does the person need to decide?</summary>
        <p>Finding a document and checking a file for completeness call for different tests. I would check the proposed grouping with the person making the handoff.</p>
      </details>
      <p>The example uses no internal wording or actual category names. In the sprint I checked the AI-assisted grouping against the original proposals and tested it with the facilitator. Seven teams worked in the sprint. I led two ideas with one combined team.</p>
    </details>
  </section>
}
