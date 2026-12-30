import { publicPath } from '../public-path'
import { examples, ExampleLinks, ReadingStop, SharedNeed, TwoAnswers } from '../components/DecisionExamples'
import { InquiryPlate } from '../design/InquiryPlate'
import { changeInPlace } from '../components/localSelection'
import { useSelection } from './discovery/selection'
import { contrasts, families, requests, records } from './discovery/examples'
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

function QuestionCard({ id, print }: { id: QuestionKey; print?: boolean }) {
  const question = questions[id]
  return <div className={print ? 'print-question' : 'case-visual-card'} data-question={print ? undefined : id}>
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
  return <section className="case-visual decision-study" aria-labelledby="ask-differently-title">
    <h2 id="ask-differently-title">Ask the question <em>differently</em></h2>
    <p className="study-scope"><strong>Sami Belina</strong> · I proposed the survey and co-designed questions that let people report agreement and influence on trust separately. Our research partner fielded the survey. Illustration · example wording, not the survey instrument. The answers are invented.</p>
    <ReadingStop name="trust-links"><ExampleLinks item="trust"/></ReadingStop>
    <div className="trust-comparison">
      <TrustStudy onMeasure={setCurrent}/>
      <div className="trust-questions">
        {enhanced ? <>
          <fieldset className="case-visual-controls">
            <legend>Which question?</legend>
            {(Object.keys(questions) as QuestionKey[]).map(key => <label key={key}>
              <input type="radio" name="ask-differently" checked={current === key}
                onChange={event => changeInPlace(event.currentTarget, () => setCurrent(key))}/>
              {questions[key].label}
            </label>)}
          </fieldset>
          <div aria-live="polite"><QuestionCard id={current}/></div>
          <QuestionCard print id={current === 'agreement' ? 'influence' : 'agreement'}/>
        </> : <div className="case-visual-pair"><QuestionCard id="agreement"/><QuestionCard id="influence"/></div>}
      </div>
    </div>
    <p className="thread-test"><strong>What could you defend from agreement alone?</strong> Hold agreement constant and change the reported influence. Which recommendation survives both answers?</p>
    <TwoAnswers/>
    <p className="decision-path"><a href="#reading-title">Return to the two answers</a> <a href="#how-i-know">Survey evidence and limits</a></p>
  </section>
}

// The interactive loom and this text reading use one set of invented requests.
export function ProposalsToProblems() {
  const shared = useSelection()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const selected = shared?.choice && 'request' in shared.choice ? shared.choice.request : undefined
  const current = records.find(item => item.id === selected) ?? records.find(item => item.word === 'Directory')!
  const [,purpose,why] = families[current.g]
  return <section className="case-visual decision-study" aria-labelledby="proposals-title">
    <h2 id="proposals-title">What makes two requests <em>belong together?</em></h2>
    <p className="study-scope"><strong>Sami Belina</strong> · Which teams could work together? I grouped 38 proposals into eight shared challenges and tested the groupings with the sprint facilitator. The names, wording, membership and sizes below are invented.</p>
    <ReadingStop name="proposal-links"><p>I led the synthesis and coached a combined team. The innovation team owned the program. <a href={publicPath(examples.experience)}>Explore my facilitation and teaching</a></p><ExampleLinks item="proposals"/></ReadingStop>
    <div className="thread-reading">
      <InquiryPlate slug="enterprise-ai" request={current.id} caption={false}/>
      <div aria-live="polite" aria-atomic="true">
        <p className="thread-name">{String(current.id+1).padStart(2,'0')} · {current.word}</p>
        <p className="thread-quote">“{requests[current.g][current.j]}”</p>
        <p className="thread-purpose">{purpose}</p>
        <p>{why}</p>
      </div>
    </div>
    <p className="thread-test"><strong>Would {contrasts[current.g][0]} belong?</strong> {contrasts[current.g][1]}</p>
    <p className="decision-path"><a href="#reading-title">Return to the requests</a> <a href="#decision">How the sprint decisions were made</a> <a href="#how-i-know">Evidence and limits</a></p>
    <SharedNeed/>
    <ol className="case-interpretations">
      {families.map(([key,task,reason],i) => <li key={key}>
        <details><summary>{task}{i === current.g && <span className="thread-index"> · {current.word}</span>}</summary>
          <ul>{records.filter(r => r.g === i).map(({word,id,j}) => {
            const name = <><span className="thread-number">{String(id+1).padStart(2,'0')}</span> <strong>{word}</strong></>
            return <li key={id}>{ready && shared
              ? <button type="button" aria-pressed={id === current.id} onClick={e => changeInPlace(e.currentTarget, () => shared.link.choose({request:id}))}>{name}</button>
              : name} · {requests[i][j]}</li>
          })}</ul>
          {ready && i === current.g && <a className="trace-return" href="#proposals-title">Follow {current.word} to “{key}” ↑</a>}
          <p>{reason}</p>
          <p><strong>Would {contrasts[i][0]} belong?</strong> {contrasts[i][1]}</p>
        </details>
      </li>)}
    </ol>
    <details className="audit-choice"><summary>Check a proposed grouping against the request</summary>
      <p>Invented example · “Flag a missing document before I send the file.” A first pass might group that with document search.</p>
      <details><summary>What does the person need to decide?</summary>
        <p>Finding a document and checking a file for completeness call for different tests. I would check the proposed grouping with the person making the handoff.</p>
      </details>
      <p>The example uses no internal wording or actual category names. In the sprint I checked the AI-assisted grouping against the original proposals and tested it with the facilitator. Seven teams worked in the sprint. I led two ideas with one combined team.</p>
    </details>
  </section>
}
