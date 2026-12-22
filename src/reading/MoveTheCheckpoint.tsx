import { handoffScope, releaseRule } from '../content/handoff'
import { CheckpointField } from '../design/CheckpointField'
import React, { useEffect, useState } from 'react'
import type { InstrumentContract } from '../content/instruments'

type Lens = 'claims' | 'everyday'
type Problem = 'sufficient' | 'missing' | 'altered' | 'partial'
type Step = { title: string; detail?: string; go?: boolean; check?: boolean }

const lenses: Record<Lens, { label: string; question: string; early: string; late: string; steps: [Step, Step, Step, Step]; go: Step; who: string }> = {
  claims: {
    label: 'The claims case', question: 'Release payment when', early: 'Delivery is recorded', late: 'The paperwork is verified',
    steps: [{ title: 'Paperwork arrives', detail: 'From the customer' }, { title: 'Delivery recorded', detail: 'The status says sent' }, { title: 'Salvage partner review', detail: 'Decides whether the documents are sufficient', check: true }, { title: 'Claim closed' }],
    go: { title: 'Payment released', go: true }, who: 'the customer',
  },
  everyday: {
    label: 'Everyday terms', question: 'The next step goes ahead when', early: 'It is marked sent', late: 'The receiver confirms it works',
    steps: [{ title: 'Work is handed off', detail: 'A form, a file, a request' }, { title: 'Marked as sent', detail: 'The status says done' }, { title: 'Receiver checks it', detail: 'Can they use it?', check: true }, { title: 'Case closed' }],
    go: { title: 'Next step goes ahead', detail: 'Approval, payment, launch', go: true }, who: 'the person who sent it',
  },
}
const problems: Record<Problem, { label: string; phrase: string }> = {
  sufficient: { label: 'Complete file', phrase: '' },
  missing: { label: 'Something’s missing', phrase: 'a missing detail' },
  altered: { label: 'Unreadable or changed by hand', phrase: 'a detail that was unreadable or changed by hand' },
  partial: { label: 'Completed by only one of the people required', phrase: 'a document completed by only one of the people required' },
}

const order = (lens: Lens, late: boolean): Step[] => {
  const { steps: [a, b, c, d], go } = lenses[lens]
  if (!late) return [a, b, go, c, d]
  if (lens === 'everyday') return [a, b, c, go, d]
  return [{ title: 'Photo received', detail: 'From the customer' }, { title: 'Receipt recorded' },
    { title: 'Adjuster checks photo', detail: 'Consults the salvage partner if uncertain', check: true }, go, d]
}
const outcome = (lens: Lens, late: boolean, problem: Problem) => problem === 'sufficient'
  ? { good: true, text: late ? 'Complete on review. The next step can proceed without correction.' : 'The work went ahead before review. No correction was needed.' }
  : late
  ? { good: true, text: `Found before anything goes ahead. The work is still open, so ${problems[problem].phrase} is fixed in the normal flow. Who decides has not changed.` }
  : { good: false, text: `Found after the next step already went ahead. It looked finished, so ${lenses[lens].who} is contacted again about ${problems[problem].phrase}, and the work comes back as rework.` }

function Steps({ steps, missing = true, held = false }: { steps: Step[]; missing?: boolean; held?: boolean }) {
  return <ol className="checkpoint-steps">{steps.map(step => <li key={step.title} data-go={step.go || undefined} data-check={step.check || undefined}>
    <span className="checkpoint-dot" aria-hidden="true"/>
    <span><strong>{held && step.go ? "Awaiting correction" : missing && step === steps.at(-1) ? held ? 'Still open' : 'Correction requested' : step.title}</strong>{step.go ? <em className="checkpoint-tag">{held ? 'On hold' : 'Goes ahead'}</em> : null}{step.check ? <em className="checkpoint-tag checkpoint-tag--check">{missing ? 'Problem found here' : 'Sufficient'}</em> : null}{step.detail ? <small>{step.detail}</small> : null}</span>
  </li>)}</ol>
}

/**
 * "Move the checkpoint": a conceptual, explorable version of the finding that delivered is not complete.
 * Without JavaScript both orders are shown side by side; after hydration, native radio groups switch
 * the order, the kind of problem and the vocabulary. It encodes no measurements.
 */
export function MoveTheCheckpoint({ contract }: { contract?: InstrumentContract } = {}) {
  const [enhanced, setEnhanced] = useState(false)
  const [lens, setLens] = useState<Lens>('claims')
  const [late, setLate] = useState(false)
  const [problem, setProblem] = useState<Problem>('missing')
  useEffect(() => setEnhanced(true), [])
  const missing = problem !== 'sufficient'
  const rule = releaseRule(late, missing)
  const result = outcome(lens, late, problem)
  // With a contract (Specimen B), the result is labelled as the model's and loses its tick and warning marks, so an
  // illustrative output never reads as a realized one (§12.2).
  const model = contract ? <span className="checkpoint-model">In this conceptual model: </span> : null
  return <section className="checkpoint" aria-labelledby="checkpoint-title" data-contract={contract ? contract.id : undefined}>
    <p className="checkpoint-kicker">Try it</p>
    <h2 id="checkpoint-title">Move the checkpoint</h2>
    <p>The same handoff, two orders. Choose when the next step goes ahead and see where a problem surfaces.</p>
    {!contract && <p>{handoffScope}</p>}
    {enhanced ? <>
      <div className="checkpoint-controls">
        <fieldset><legend>See it in</legend>{(Object.keys(lenses) as Lens[]).map(key => <label key={key}><input type="radio" name="checkpoint-lens" checked={lens === key} onChange={() => setLens(key)}/>{lenses[key].label}</label>)}</fieldset>
        <fieldset><legend>{lenses[lens].question}</legend>{[false, true].map(value => <label key={String(value)}><input type="radio" name="checkpoint-order" checked={late === value} onChange={() => setLate(value)}/>{value ? lenses[lens].late : lenses[lens].early}</label>)}</fieldset>
        <fieldset><legend>Condition of the same file</legend>{(Object.keys(problems) as Problem[]).map(key => <label key={key}><input type="radio" name="checkpoint-problem" checked={problem === key} onChange={() => setProblem(key)}/>{problems[key].label}</label>)}</fieldset>
      </div>
      {!contract && <div className="pc-study pc-night" data-surface="observatory">
        <p className="study-kind">Conceptual order · {problems[problem].label}</p>
        <button type="button" className="checkpoint-restore" onClick={() => setLate(false)}>Restore original order</button>
        <CheckpointField wait={late} missing={missing} everyday={lens === 'everyday'}/>
        <p className="study-lead">{!missing ? 'No correction needed.' : late ? 'Catch it while the work is open.' : 'Reopen what already went ahead.'}</p>
        {missing && <p>{late ? 'How would you let the sender know what to correct?' : 'What if the next step waited for review?'} The loop traces a correction. Distance carries no timing information.</p>}
      </div>}
      <Steps steps={order(lens, late)} missing={missing} held={rule.held}/>
      <p className="checkpoint-result" data-good={contract ? undefined : result.good} aria-live="polite">{model}{lens === 'claims' && !contract ? <>{missing && <>Review reveals {problems[problem].phrase}. </>}{rule.explanation}</> : result.text}</p>
    </> : <div className="checkpoint-static">
      <div><h3>{lenses.claims.early}</h3><Steps steps={order('claims', false)}/><p className="checkpoint-result" data-good={contract ? undefined : 'false'}>{model}{outcome('claims', false, 'missing').text}</p></div>
      <div><h3>{lenses.claims.late}</h3><Steps steps={order('claims', true)} held/><p className="checkpoint-result" data-good={contract ? undefined : 'true'}>{model}{outcome('claims', true, 'missing').text}</p></div>
    </div>}
    {!enhanced && <p>A sufficient file passes either review without a correction. In the earlier order payment could precede that review.</p>}
    <p className="checkpoint-note">Conceptual illustration, not measured data. In this case, missing details were the most common problem, by my account.</p>
    {!contract && <p className="decision-path"><a href="#blueprint">Compare the documented orders</a> <a href="#how-i-know">Evidence and limits</a></p>}
    {contract ? <details className="checkpoint-contract"><summary>{contract.title}</summary><dl>{contract.rows.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl></details> : null}
  </section>
}
