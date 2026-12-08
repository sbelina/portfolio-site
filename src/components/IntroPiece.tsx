import React, { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { IntroExperience } from './IntroExperience'

class IntroRecovery extends Component<{ children: ReactNode; recover: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.recover() }
  render() { return this.state.failed ? null : this.props.children }
}

/**
 * The authored introduction as one of the Observatory's pieces (owner, 8 December 2026: "a piece of
 * the observatory, not an opener"). It starts only when a visitor chooses it, never on arrival, and it
 * stores nothing. Closing it (Dive in, Skip, or an error) returns focus to the control that started it.
 */
export function useIntroPiece() {
  const [visible, setVisible] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const returnTo = useRef<HTMLElement | null>(null)
  const restoreFocus = useRef(false)
  const start = useCallback(() => {
    returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    restoreFocus.current = false
    setRunKey(value => value + 1)
    setVisible(true)
  }, [])
  const complete = useCallback(() => {
    restoreFocus.current = true
    setVisible(false)
  }, [])
  useEffect(() => {
    if (visible || !restoreFocus.current) return
    const frame = requestAnimationFrame(() => {
      restoreFocus.current = false
      const target = returnTo.current?.isConnected ? returnTo.current : document.getElementById('content')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'instant', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [visible])
  return { visible, runKey, start, complete }
}

export function IntroPiece({ runKey, complete }: { runKey: number; complete: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => { host.current?.querySelector<HTMLButtonElement>('.question-trigger')?.focus({ preventScroll: true }) }, [])
  return <div className="pc-site pc-intro" data-surface="observatory" ref={host}>
    <IntroRecovery key={runKey} recover={complete}><IntroExperience diveMode="explicit" forceReplayKey={runKey} onComplete={complete}/></IntroRecovery>
  </div>
}
