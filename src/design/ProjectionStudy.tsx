import { useEffect, useState } from 'react'
import { orthographic } from '../construction/helix'
import { publicPath } from '../public-path'
import { compositionPaths } from '../public-routes'

// Entanglement 0.0. Fixed open chain. Only the observer turns, so no solver or collision claim is needed.
const joints = [
  { id: 'A', x: -94, y: -66, z: -65 }, { id: 'B', x: 94, y: 66, z: -65 },
  { id: 'C', x: -94, y: 32, z: 65 }, { id: 'D', x: 94, y: -32, z: 65 },
] as const

function View({ angle }: { angle: number }) {
  const points = joints.map(point => {
    const { u, v } = orthographic(point, angle * Math.PI / 180)
    return { id: point.id, x: 160 + u, y: 100 - v }
  })
  return <svg viewBox="0 0 320 200" aria-hidden="true">
    {points.slice(1).map((end, i) => <line key={end.id} x1={points[i].x} y1={points[i].y} x2={end.x} y2={end.y}
      stroke={i === 0 ? 'var(--signal)' : 'currentColor'} strokeWidth="3" strokeDasharray={i === 2 ? '6 4' : undefined}/>)}
    {points.map(({ id, x, y }) => <g key={id} transform={`translate(${x} ${y})`}>
      <circle r="13" fill="var(--paper)" stroke="currentColor"/>
      <text textAnchor="middle" y="5" fontSize="14" fill="currentColor">{id}</text>
    </g>)}
  </svg>
}

export function ProjectionStudy() {
  const [angle, turn] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return <section id="entanglement" className="pc-section" aria-labelledby="crossing-title">
    <p className="pc-kicker">Entanglement · 0.0 · Illustrative model</p>
    <h2 id="crossing-title">Where do the strands meet?</h2>
    <p>Follow the line from A to D. In the first view the solid segment AB crosses the dashed segment CD. Is there a joint at the crossing?</p>
    <figure className="pc-turn">
      <View angle={angle}/>
      {ready ? <label>Turn the view <output>{angle}°</output>
        <input type="range" min="0" max="90" value={angle} aria-label="Viewing angle" aria-valuetext={angle + ' degrees'} onChange={e => turn(e.currentTarget.valueAsNumber)}/>
      </label> : null}
      <figcaption>One open chain in three dimensions. Only the four letters mark joints. The chain stays fixed.</figcaption>
    </figure>
    <details className="pc-spiral-studies">
      <summary>Compare with the side view</summary>
      <div className="pc-turn"><View angle={90}/></div>
      <p>At 90°, AB and CD are parallel. BC connects them across the gap in depth. The order A → B → C → D holds from every angle.</p>
      <p>The camera drops depth from the drawing. The model has no forces or moving joints.</p>
      <a href={publicPath(compositionPaths.atlas + '#compare-frames')}>Can two cases move closer without sharing anything new?</a>
    </details>
  </section>
}
