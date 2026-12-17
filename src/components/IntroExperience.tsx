import React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { IntroScene } from './IntroScene'
import { Cosmos } from '../design/Cosmos'

/** Legacy wording: the automatic-dive edition kept for fixtures. */
const LEGACY_STEPS = [
  'step 1: question the boundaries',
  'step 2: test the limits',
  'step 3: recognize patterns',
  'dive in',
]
/**
 * Current edition: the three steps are a short investigation, in the
 * site's own terms: notice, test, show. Still three step actions plus a separate Dive (INTRO-STATES.md).
 */
const CURRENT_STEPS = [
  'step 1: notice what doesn’t add up',
  'step 2: test the explanation',
  'step 3: show where they part',
  'dive in',
]
const CURRENT_STATUS = [
  'Noticed: something doesn’t add up. Step 2: test the explanation. Activate to continue.',
  'Tested: the explanation and what happened come apart. Step 3: show where they part. Activate to continue.',
]

type Phase = 'question' | 'steps' | 'ready' | 'dive'
type Effect = 'idle' | 'resist-one' | 'resist-two' | 'breakthrough'

type Props = {
  forceReplayKey: number
  onComplete: () => void
  diveMode?: 'automatic' | 'explicit'
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function IntroExperience({ forceReplayKey, onComplete, diveMode = 'automatic' }: Props) {
  const explicitDive = diveMode === 'explicit'
  const STEPS = explicitDive ? CURRENT_STEPS : LEGACY_STEPS
  const shellRef = useRef<HTMLElement>(null)
  const phraseRef = useRef<HTMLButtonElement>(null)
  const lockRef = useRef(false)
  const completedRef = useRef(0)
  const wheelReadyAtRef = useRef(0)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const suppressClickRef = useRef(false)
  const timersRef = useRef<Set<number>>(new Set())
  const [phase, setPhase] = useState<Phase>('question')
  const [revealed, setRevealed] = useState(false)
  const [step, setStep] = useState(0)
  const [effect, setEffect] = useState<Effect>('idle')
  const [vector, setVector] = useState({ x: 0.12, y: -1 })
  const [status, setStatus] = useState('')
  const [diveProgress, setDiveProgress] = useState(0)
  const [diving, setDiving] = useState(false)
  const [drag, setDrag] = useState({ x: 0, y: 0 })

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current.clear()
  }, [])

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer)
      callback()
    }, delay)
    timersRef.current.add(timer)
  }, [])

  const reset = useCallback(() => {
    clearTimers()
    window.scrollTo({ top: 0, behavior: 'instant' })
    setPhase('question')
    setRevealed(false)
    setStep(0)
    setEffect('idle')
    setStatus('')
    setDiveProgress(0)
    setDiving(false)
    setDrag({ x: 0, y: 0 })
    pointerStartRef.current = null
    suppressClickRef.current = false
    lockRef.current = false
    completedRef.current = 0
    wheelReadyAtRef.current = 0
    schedule(() => setRevealed(true), reducedMotion ? 0 : 680)
  }, [clearTimers, reducedMotion, schedule])

  useEffect(() => {
    reset()
    return clearTimers
  }, [forceReplayKey, reset, clearTimers])

  // One activation per authored step. Current edition waits for a separate Dive action.
  const begin = useCallback((nextVector = { x: 0.12, y: -1 }) => {
    if (lockRef.current || completedRef.current >= 3) return
    const completed = ++completedRef.current
    if (completed === 1) clearTimers()
    setRevealed(true)
    setVector(nextVector)
    setPhase('steps')
    setStep(Math.min(completed, 2))
    setEffect(completed === 1 ? 'resist-one' : completed === 2 ? 'resist-two' : 'breakthrough')
    setStatus(explicitDive && completed < 3 ? CURRENT_STATUS[completed - 1] : completed === 1 ? 'Question the boundaries. Step 2: test the limits. Activate to continue.' : completed === 2 ? 'Test the limits. Step 3: recognize patterns. Activate to continue.' : 'Recognize patterns. The page opens automatically.')
    if (completed === 3) {
      lockRef.current = true
      if (explicitDive) {
        setStep(3)
        setPhase('ready')
        setStatus('Shown: related, not equivalent. Three steps complete. Activate Dive in when you are ready.')
        return
      }
      if (reducedMotion) { onComplete(); return }
      schedule(() => {
        setStep(3)
        setEffect('idle')
        setPhase('dive')
        setStatus('The page opens.')
      }, 650)
    }
  }, [clearTimers, reducedMotion, onComplete, schedule, explicitDive])

  /**
   * Back a step (current edition): undoes the last authored step so a visitor who went too fast can look
   * again. Optional, never required, and gone once the dive starts; going back never counts as a step.
   */
  const back = useCallback(() => {
    if (!explicitDive || completedRef.current < 1) return
    const completed = --completedRef.current
    lockRef.current = false
    if (completed === 0) {
      setPhase('question'); setStep(0); setEffect('idle')
      setStatus('Back to the question. Step 1: notice what doesn’t add up.')
      // The Back button leaves with the steps; keep focus on the phrase.
      requestAnimationFrame(() => phraseRef.current?.focus({ preventScroll: true }))
      return
    }
    setPhase('steps'); setStep(completed); setEffect(completed === 1 ? 'resist-one' : 'resist-two')
    setStatus(`Back one step. ${CURRENT_STATUS[completed - 1]}`)
  }, [explicitDive])

  useEffect(() => {
    if (phase === 'dive') return
    const shell = shellRef.current
    if (!shell) return

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8 && Math.abs(event.deltaX) < 8) return
      if (explicitDive && shell.scrollHeight > window.innerHeight + 1) return
      event.preventDefault()
      if (phase === 'ready') return
      const now = performance.now()
      const ready = now >= wheelReadyAtRef.current
      wheelReadyAtRef.current = now + 250
      if (!ready) return
      const magnitude = Math.max(Math.abs(event.deltaX), Math.abs(event.deltaY), 1)
      begin({
        x: clamp(event.deltaX / magnitude, -1, 1),
        y: clamp(-event.deltaY / magnitude, -1, 1),
      })
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (!['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key)) return
      const target = event.target as HTMLElement | null
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
        target?.closest('a, button, summary, input, textarea, select, [contenteditable="true"]')) return
      if (explicitDive && shell.scrollHeight > window.innerHeight + 1) return
      event.preventDefault()
      if (phase === 'ready') return
      begin({ x: 0.16, y: -1 })
    }

    shell.addEventListener('wheel', onWheel, { passive: false })
    shell.addEventListener('keydown', onKeyDown)

    return () => {
      shell.removeEventListener('wheel', onWheel)
      shell.removeEventListener('keydown', onKeyDown)
    }
  }, [begin, phase, explicitDive])

  useEffect(() => {
    if (phase !== 'dive' || diving) return

    const onScroll = () => {
      const shell = shellRef.current
      if (!shell) return
      const rect = shell.getBoundingClientRect()
      const scrollable = Math.max(shell.offsetHeight, 1)
      const progressed = clamp(-rect.top / scrollable, 0, 1)
      setDiveProgress(progressed)
      if (progressed > 0.985) onComplete()
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onComplete, phase, diving])

  useEffect(() => {
    if (phase !== 'dive' || explicitDive) return
    schedule(() => setDiving(true), reducedMotion ? 0 : 150)
  }, [phase, reducedMotion, schedule, explicitDive])

  useEffect(() => {
    if (!diving) return
    if (reducedMotion) {
      onComplete()
      return
    }
    const shell = shellRef.current
    if (!shell) return
    const start = window.scrollY
    const target = shell.offsetTop + shell.offsetHeight
    const startedAt = performance.now()
    let frame = 0
    const move = (now: number) => {
      const progress = clamp((now - startedAt) / 900, 0, 1)
      // Continuous movement through the short passage; no blank scroll interval.
      const eased = progress * progress * (3 - 2 * progress)
      setDiveProgress(eased)
      window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' })
      if (progress < 1) frame = requestAnimationFrame(move)
      else onComplete()
    }
    frame = requestAnimationFrame(move)
    return () => cancelAnimationFrame(frame)
  }, [diving, reducedMotion, onComplete])

  const skip = () => {
    clearTimers()
    onComplete()
  }

  const dive = () => {
    if (explicitDive) {
      if (phase !== 'ready') return
      clearTimers()
      if (reducedMotion) { onComplete(); return }
      setPhase('dive')
      setEffect('idle')
      setStatus('Diving into the portfolio.')
    }
    setDiving(true)
  }

  const yieldDistance = effect === 'resist-one' ? 14 : effect === 'resist-two' ? 28 : effect === 'breakthrough' ? 44 : 0
  const dx = yieldDistance * vector.x
  const dy = yieldDistance * vector.y
  const crossX = yieldDistance * -vector.y * 0.24
  const crossY = yieldDistance * vector.x * 0.24
  const scale = effect === 'breakthrough' ? 1.038 : effect === 'resist-two' ? 1.012 : effect === 'resist-one' ? 1.006 : 1
  const diveScale = 1 + diveProgress * 0.34

  const promptText = phase === 'question' ? 'how does one produce curiosity?' : STEPS[step]
  const introTone = phase === 'question'
    ? 'unresolved'
    : effect === 'breakthrough' || step === 3
      ? 'holds'
      : effect === 'resist-one' || effect === 'resist-two'
        ? 'pressure'
        : 'unresolved'

  return (
    <section
      ref={shellRef}
      className={`intro-shell ${phase === 'dive' ? 'intro-shell--dive' : 'intro-shell--locked'}`}
      style={{ '--dive-progress': diveProgress } as React.CSSProperties}
      aria-label="Producing Curiosity introduction"
      data-dive-mode={diveMode}
      data-intro-phase={phase}
    >
      <div className="intro-stage">
        {/* The Observatory must keep its overlay until click, or the wordmark underneath receives the tap.
            The legacy swipe sequence can suppress that click, so preserve its touch release behavior. */}
        <button className="skip-link" type="button" onClick={skip} onPointerUp={explicitDive ? undefined : event => {
          if (event.pointerType === 'touch') {
            event.preventDefault()
            skip()
          }
        }}>Skip introduction</button>

        <div
          className={`intro-field effect-${effect} intro-tone--${introTone}${phase !== 'dive' && !lockRef.current ? ' intro-field--draggable' : ''}`}
          onPointerDown={(event) => {
            suppressClickRef.current = false
            if (phase === 'dive' || lockRef.current || event.button !== 0 || !event.isPrimary) return
            pointerStartRef.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerMove={(event) => {
            const start = pointerStartRef.current
            if (!start) return
            const x = event.clientX - start.x
            const y = event.clientY - start.y
            if (Math.hypot(x, y) < 12) return
            event.currentTarget.setPointerCapture(event.pointerId)
            setDrag({ x: clamp(x * .25, -44, 44), y: clamp(y * .25, -44, 44) })
          }}
          onPointerUp={(event) => {
            const start = pointerStartRef.current
            pointerStartRef.current = null
            setDrag({ x: 0, y: 0 })
            if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
            if (!start) return
            const x = event.clientX - start.x
            const y = event.clientY - start.y
            if (Math.hypot(x, y) < 22) {
              if (event.pointerType === 'touch') {
                event.preventDefault()
                suppressClickRef.current = true
                begin()
              }
              return
            }
            suppressClickRef.current = true
            const magnitude = Math.max(Math.abs(x), Math.abs(y), 1)
            begin({ x: clamp(x / magnitude, -1, 1), y: clamp(y / magnitude, -1, 1) })
          }}
          onPointerCancel={() => {
            pointerStartRef.current = null
            setDrag({ x: 0, y: 0 })
          }}
          onClickCapture={(event) => {
            if (!suppressClickRef.current) return
            suppressClickRef.current = false
            event.preventDefault()
            event.stopPropagation()
          }}
          onClick={() => begin()}
          style={{
            '--dx': `${dx}px`,
            '--dy': `${dy}px`,
            '--cross-x': `${crossX}px`,
            '--cross-y': `${crossY}px`,
            '--effect-scale': scale,
            '--dive-scale': diveScale,
            '--dive-progress': diveProgress,
            '--drag-x': `${drag.x}px`,
            '--drag-y': `${drag.y}px`,
          } as React.CSSProperties}
        >
          <div className="intro-source-wrap">
            {explicitDive ? null : <div className="mirror-stack" aria-hidden="true">
              <div className="mirror mirror-a">{promptText}</div>
              <div className="mirror mirror-b">{promptText}</div>
              <div className="mirror mirror-c">{promptText}</div>
            </div>}

            <div className="intro-source">
              <div className={phase === 'question' ? `question ${revealed ? 'is-revealed' : ''}` : 'step-copy'}>
                {phase === 'question' ? <p className="intro-hint">{explicitDive ? 'Step 1: notice what doesn’t add up' : 'Step 1: question the boundaries'}</p> : null}
                <button
                  ref={phraseRef}
                  type="button"
                  className={phase === 'question' ? 'question-trigger' : 'question-trigger step-prompt'}
                  aria-label={phase === 'ready' ? 'Dive in to the portfolio' : phase === 'question' ? explicitDive ? 'Begin exploring the question: how does one produce curiosity?' : 'Begin exploring the question' : STEPS[step]}
                  disabled={(effect === 'breakthrough' && phase !== 'ready') || phase === 'dive'}
                  onKeyDown={event => { if (event.repeat) event.preventDefault() }}
                  onClick={event => { event.stopPropagation(); phase === 'ready' ? dive() : begin() }}
                >
                  {phase === 'question' ? <>how does one produce curiosity<span className="question-mark" aria-hidden="true">?</span></> : phase === 'ready' ? 'Dive in' : STEPS[step]}
                </button>
                {explicitDive
                  ? phase === 'ready' ? <p className="intro-hint">Three steps done. Dive in when you’re ready.</p>
                    : phase === 'question' ? <p className="intro-hint">Three steps, then dive in. Click, tap, swipe or press Enter. Skip any time.</p> : null
                  : phase === 'ready' ? <p className="intro-hint">Three steps complete. One final action to dive in. Waiting will not advance the introduction.</p> : phase !== 'dive' && effect !== 'breakthrough' ? <p className="intro-hint">One action per step. Activate the phrase, drag, or swipe. Keyboard: Enter or Space. Skip at any time.</p> : null}
                {explicitDive && (phase === 'steps' || phase === 'ready') ? <button
                  type="button"
                  className="intro-back"
                  // Its own action only: a tap here must not also reach the field, which would take a step forward.
                  onPointerDown={event => { suppressClickRef.current = false; event.stopPropagation() }}
                  onPointerUp={event => event.stopPropagation()}
                  onClick={event => { event.stopPropagation(); back() }}
                >Back a step</button> : null}
                {phase === 'dive' && !explicitDive ? <button type="button" className="dive-arrow" aria-label="Dive into the portfolio" onClick={event => { event.stopPropagation(); dive() }}><span aria-hidden="true">↓</span></button> : null}
              </div>
            </div>
          </div>

          {explicitDive ? <div className="depth-field depth-field--scene" aria-hidden="true"><Cosmos className="intro-cosmos"/><IntroScene stage={phase === 'question' ? 0 : phase === 'steps' ? (step as 1 | 2) : 3}/></div> : <div className="depth-field" aria-hidden="true">
            <span className="depth-ring depth-ring--one" />
            <span className="depth-ring depth-ring--two" />
            <span className="depth-ring depth-ring--three" />
            <span className="depth-axis depth-axis--one" />
            <span className="depth-axis depth-axis--two" />
            <span className="depth-token depth-token--a depth-token--unresolved">signal</span>
            <span className="depth-token depth-token--b depth-token--unresolved">evidence</span>
            <span className="depth-token depth-token--c depth-token--pressure">turn</span>
            <span className="depth-token depth-token--d depth-token--holds">structure</span>
          </div>}
          {phase === 'dive' ? <div className="dive-passage" aria-hidden="true" /> : null}
        </div>

        <p className="sr-only" aria-live="polite">{status}</p>
      </div>
    </section>
  )
}
