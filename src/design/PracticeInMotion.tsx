import { handoffScope, releaseRule } from '../content/handoff'
import { changeInPlace } from '../components/localSelection'
import React, { useEffect, useRef, useState } from 'react'
import { practiceMoves } from './PracticeMoves'
import { Spoken, Stressed } from '../content/emphasis'
import { CheckpointField } from './CheckpointField'
import { count } from '../analytics'

export type PracticeExample = { label: string; href: string; left: string; right: string; test: string; show: string; enable: string }
type Step = 0 | 1 | 2

// The hypothetical exercise is independent of the approved example below.
function reading(step: Step, missing: boolean, inspect: boolean, wait: boolean) {
  if (step === 0) return missing
    ? 'A detail is missing. Delivery still registers. Can the status tell you whether the paperwork is sufficient?'
    : 'The paperwork is complete. Delivery registers. Would that status change if a detail were missing?'
  if (step === 1) return !inspect ? 'The delivery record confirms arrival. Sufficiency is still an open question.'
    : missing ? 'Review reveals the gap. The same delivery record now sits beside a request for correction.'
      : 'The reviewer accepts the paperwork. Only the review establishes sufficiency.'
  return releaseRule(wait, missing).explanation
}

function question(wait: boolean, missing: boolean) {
  if (wait) return missing ? 'How will the customer know what to correct while payment waits?' : 'How long does a complete file wait for review?'
  return missing ? 'Could a different release rule catch the gap before payment?' : 'Would the same rule work with an incomplete file?'
}

function followUp(wait: boolean, missing: boolean) {
  if (wait) return missing ? 'Ask a customer to explain the next step from the correction notice. Where do they hesitate?' : 'Compare arrival and acceptance times for complete files. The drawing cannot tell us how long review takes.'
  return missing ? 'Keep the gap. In Enable, wait for acceptance and compare what happens to payment.' : 'Remove a detail in Test, then inspect the file in Show. When does the gap become visible?'
}

export function PracticeInMotion({ example, showStages = false }: { example?: PracticeExample; showStages?: boolean }) {
  const [enhanced, setEnhanced] = useState(false)
  const [step, setStep] = useState<Step>(0)
  const [missing, setMissing] = useState(true)
  const [inspect, setInspect] = useState(false)
  const [wait, setWait] = useState(false)
  const [trial, setTrial] = useState<{ missing: boolean; wait: boolean; own: string }>()
  // As in the question field, visitor words live only in this page. No form, analytics or storage.
  const draft = useRef<HTMLInputElement>(null)
  const controls = useRef<HTMLFieldSetElement>(null)
  const stepId = (n: number) => showStages ? 'practice-' + practiceMoves[n].title.toLowerCase() : undefined
  const careerLink = (n: number) => showStages ? <a className="pc-follow-move"
    href={'#stages-' + practiceMoves[n].title.toLowerCase()}>
    See {practiceMoves[n].title} in the work
  </a> : null
  const [playing, setPlaying] = useState(false)
  const [canPlay, setCanPlay] = useState(false)
  useEffect(() => {
    // The text steps and interactive controls share IDs but are different
    // nodes. A frame scheduled before the controls mount can run too soon.
    if (!showStages || !enhanced) return
    const follow = (event?: HashChangeEvent) => {
      const at = practiceMoves.findIndex(item => location.hash === '#practice-' + item.title.toLowerCase())
      if (at < 0) return
      setPlaying(false)
      setStep(at as Step)
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      if (event || navigation?.type !== 'back_forward') {
        controls.current?.closest('.pc-tse')?.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [showStages, enhanced])
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    setEnhanced(true)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { setCanPlay(!motion.matches); if (motion.matches) setPlaying(false) }
    sync()
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    if (!playing) return
    timer.current = window.setTimeout(() => { if (step < 2) setStep((step + 1) as Step); else setPlaying(false) }, 3800)
    return () => window.clearTimeout(timer.current)
  }, [playing, step])
  const choose = (value: Step) => { setPlaying(false); setStep(value); count('practice-move', practiceMoves[value].title) }
  const exampleText = (index: Step) => example ? [example.test, example.show, example.enable][index] : undefined

  if (!enhanced) return <ol className="pc-tse-static">{practiceMoves.map((move, index) => <li key={move.title} id={stepId(index)}>
    <h3>{move.title}<span aria-hidden="true">.</span></h3><p>{move.text}</p>
    <CheckpointField wait={index === 2} missing view={index === 0 ? 'test' : index === 1 ? 'review' : 'act'}/>
    <p>Illustrative handoff · {reading(index as Step, true, true, false)} {reading(index as Step, index === 2, false, true)}</p>
    {index === 2 && <p>Back to Test · {question(true, true)} {followUp(true, true)}</p>}
    {exampleText(index as Step) ? <p className="pc-tse-example"><span className="pc-tse-label">In the {example!.label.toLowerCase()} case study:</span> <Stressed text={exampleText(index as Step)!}/></p> : null}
    <details className="pc-layer"><summary>Questions behind {move.title}</summary><ul>{move.questions.map(question => <li key={question}>{question}</li>)}</ul></details>
    {careerLink(index)}
  </li>)}</ol>

  const move = practiceMoves[step]
  const operations = [
    ['Test the same delivery status', ['Complete file', 'Missing detail'], missing, setMissing],
    ['What can you establish?', ['Read delivery status', 'Inspect the file'], inspect, setInspect],
    ['Choose the adjuster’s release rule', ['On delivery', 'On verification'], wait, setWait],
  ] as const
  const [prompt, options, value, update] = operations[step]
  return <div className="pc-tse" data-step={step}>
    <fieldset ref={controls} className="pc-tse-controls"><legend className="pc-sr-only">Choose a move</legend>
      {practiceMoves.map((item, index) => <label key={item.title} id={stepId(index)}><input type="radio" name="pc-tse-move" checked={step === index} onChange={event => changeInPlace(event.currentTarget, () => choose(index as Step))}/><span className="pc-tse-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {item.title}</label>)}
      {canPlay ? <button type="button" className="pc-tse-play" aria-pressed={playing} onClick={() => { if (playing) setPlaying(false); else { setStep(0); setPlaying(true); count('practice-play') } }}>{playing ? 'Stop' : 'Play all three'}</button> : null}
    </fieldset>
    <p>{handoffScope}</p>
    <div className="pc-tse-stage">
      <div className="pc-tse-figure pc-night" data-surface="observatory">
        <CheckpointField wait={wait} missing={missing} view={step === 0 ? 'test' : step === 1 ? inspect ? 'review' : 'record' : 'act'}/>
        <div className="pc-operation">
          {step === 1 && example && <p><strong>{example.left} <Spoken text="≠"/> {example.right}</strong></p>}
          <fieldset className="pc-tse-controls"><legend>Illustration · {prompt}</legend>
            {options.map((label, i) => <label key={i}><input type="radio" name="handoff" checked={value === !!i}
              onChange={event => changeInPlace(event.currentTarget, () => { setPlaying(false); update(!!i) })}/>{label}</label>)}
          </fieldset>
          <div role="status">
            {trial && <div className="pc-trial">
              <p><strong>Earlier trial · {trial.missing ? 'Missing detail' : 'Complete file'}</strong> {reading(2, trial.missing, true, trial.wait)}</p>
              {trial.own ? <p>Your question · {trial.own}</p> : step === 0 && <p>{question(trial.wait, trial.missing)} {followUp(trial.wait, trial.missing)}</p>}
              {trial.own && step === 0 && <p>Which condition could you change? What would you need to observe outside this model?</p>}
            </div>}
            <p>{reading(step, missing, inspect, wait)}</p>
            {step === 2 && <p>{question(wait, missing)}</p>}
          </div>
          {step === 2 && <details className="pc-write-question" onToggle={() => setPlaying(false)}>
            <summary>Ask your own question instead</summary>
            <label>What would you investigate next? This stays on the page.
              <input type="text" ref={draft} maxLength={160} autoComplete="off" spellCheck={false}/>
            </label>
          </details>}
          {step === 2 && <button type="button" className="pc-tse-play" onClick={event => changeInPlace(event.currentTarget, () => {
            const own = draft.current?.closest('details')?.open ? draft.current.value.trim() : ''
            setTrial({ wait, missing, own })
            choose(0)
          }, () => controls.current?.querySelector('input') ?? null)}>Take this question into Test</button>}
          {trial && <button type="button" className="pc-tse-play" onClick={event => changeInPlace(event.currentTarget, () => {
            setPlaying(false)
            setTrial(undefined)
          }, () => controls.current?.querySelector<HTMLInputElement>('input:checked') ?? null)}>Clear earlier trial</button>}
        </div>
      </div>
      <div className="pc-tse-text" aria-live="polite">
        <h3>{move.title}<span aria-hidden="true">.</span></h3>
        <p className="pc-tse-move">{move.text}</p>
        {exampleText(step) ? <p className="pc-tse-example"><span className="pc-tse-label">In the {example!.label.toLowerCase()} case study:</span> <Stressed text={exampleText(step)!}/> <a href={example!.href}>Read it</a></p> : null}
        <p className="pc-tse-questions"><span className="pc-tse-label">Questions behind it:</span> {move.questions.join(' ')}</p>
        {careerLink(step)}
      </div>
    </div>
  </div>
}
