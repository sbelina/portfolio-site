import React, { useEffect, useState } from 'react'
import { releaseRule } from '../content/handoff'
import { changeInPlace } from '../components/localSelection'
import { CheckpointField } from './CheckpointField'

export function Packet() {
  const [packet, set] = useState({ inspect: false, verify: false, missing: true })
  const [ready, enable] = useState(false)
  useEffect(() => {
    if (history.state?.packet) set(history.state.packet)
    enable(true)
  }, [])
  const { inspect, verify, missing } = packet
  const decision = releaseRule(verify, missing)
  function toggle(button: HTMLButtonElement, key: keyof typeof packet) {
    const next = { ...packet, inspect: true, [key]: !packet[key] }
    history.replaceState({ ...history.state, packet: next }, '')
    changeInPlace(button, () => set(next))
  }
  return <div className="packet">
    <p>Illustrative file · Vehicle pickup complete. Other payment conditions met.</p>
    <CheckpointField wait={verify} missing={inspect && missing} view={inspect ? 'act' : 'record'}/>
    {ready ? <>
      <div className="packet-actions">
        <button aria-pressed={inspect} onClick={e => toggle(e.currentTarget, 'inspect')}>Inspect paperwork</button>
        <button aria-pressed={verify} onClick={e => toggle(e.currentTarget, 'verify')}>Verify before payment</button>
        <button aria-pressed={!missing} onClick={e => toggle(e.currentTarget, 'missing')}>Use complete file</button>
      </div>
      <div role="status" aria-atomic="true">
        {inspect ? <><strong>{missing ? 'Missing requirement' : 'File complete'} · {decision.held ? 'Awaiting correction' : 'Payment released'}</strong>
          <p>{decision.explanation}</p></> : <strong>Receipt recorded. Check what arrived.</strong>}
      </div>
    </> : <p>A missing requirement could surface after payment. Checking first holds an incomplete file for correction. A complete file can proceed under either rule.</p>}
    <p>Leadership moved verification ahead of payment.</p>
  </div>
}
