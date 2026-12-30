import { watchFigure } from './figure-motion'
import React from 'react'

/** One handoff. Order is ordinal, never elapsed time. The fan is optical material.
 * Keep the event groups mounted even when a decision changes their positions. */
export function CheckpointField({ wait, missing, view = 'act', everyday = false }: {
  wait: boolean; missing: boolean; view?: 'test' | 'record' | 'review' | 'act'; everyday?: boolean
}) {
  const review = wait ? 240 : 404
  const action = wait ? 404 : 240
  const turn = missing ? review : 404
  const visible = view === 'act'
  const nodes = [
    { id: 'sent', x: 76, label: everyday ? 'Sent' : 'Delivered', lit: view !== 'review' },
    { id: 'check', x: review, label: 'Review', lit: view !== 'record' },
    { id: 'act', x: action, label: everyday ? 'Proceed' : 'Payment', lit: visible && !(wait && missing) },
  ]
  return <svg ref={watchFigure} className="pc-tse-svg" style={{ width: '100%', display: 'block', fill: 'none' }} viewBox="0 0 480 270" aria-hidden="true" focusable="false">
    <g opacity={view==='record' ? 1 : .38} style={{transform:'translateX('+(view==='record'?76:review)+'px)'}}>
      {Array.from({length:24},(_,i)=><ellipse key={i} cy="114" rx={14+i} ry={58+i*.8}
        stroke={'hsl('+(175+i*5)+' 93% 76%)'} opacity=".58" transform={'rotate('+(i*2-23)+' 0 114)'}/>)}
    </g>
    <g className="pc-tse-scene" data-scene={view} fontSize="19" fontWeight="600" textAnchor="middle">
      {Array.from({ length: 29 }, (_, i) => {
        const t = (i - 14) / 14
        const height = 94 * t
        const end = missing ? 212 + 40 * t : 114
        return <path key={i} pathLength="1" stroke={`hsl(${178 + 143 * i / 28} 93% 71%)`} opacity={view === 'record' ? .45 : .8}
          d={`M 0 ${114 + 62*t} Q 42 114 76 114 C 128 ${114-height} ${turn-60} ${114-height} ${turn} 114 C ${turn+56} ${114+height/2} ${missing ? turn : 454} ${end} ${missing ? 76 : 480} ${end}`}/>
      })}
      <path d="M76 114 H404" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6"/>
      {nodes.map(node => <g key={node.id} data-event={node.id} style={{ transform: `translateX(${node.x}px)` }}>
        {node.id === 'check' && <g className="pc-tse-lens"><ellipse cy="114" rx="18" ry="54" stroke="currentColor" strokeWidth="2"/></g>}
        <text y="30" style={{ fill: 'currentColor', font: 'inherit', letterSpacing: 0 }}>{node.label}</text>
        <path d="M0 40 V102" stroke="currentColor" opacity=".6"/>
        {node.id === 'check' ? <path d="M0 99 14 114 0 129 -14 114Z" fill="var(--paper)" stroke="currentColor" strokeWidth="3"/> :
          node.id === 'act' ? <rect x="-12" y="102" width="24" height="24" fill={node.lit ? 'var(--signal-art)' : 'var(--paper)'} stroke="currentColor" strokeWidth="2"/> :
          <circle cy="114" r="10" fill={node.lit ? 'currentColor' : 'var(--paper)'} stroke="currentColor" strokeWidth="2"/>}
        {node.id === 'check' && missing && visible && <>
          <path d="M0 130 V162" stroke="currentColor" strokeDasharray="3 3"/>
          <rect x="-47" y="165" width="94" height="28" rx="6" fill="var(--paper)"/>
          <text y="185" style={{fill:'var(--signal)',font:'inherit',stroke:'var(--paper)',strokeWidth:8,strokeLinejoin:'round',paintOrder:'stroke'}}>Missing</text>
        </>}
        {node.id === 'act' && visible && wait && missing && <path d="M-3 109v10 M3 109v10" stroke="currentColor" strokeWidth="2"/>}
      </g>)}
      {missing && <path d="M94 197 76 212 94 227" stroke="currentColor" strokeWidth="3"/>}
    </g>
  </svg>
}
