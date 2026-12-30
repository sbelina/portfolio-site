import { strand, watchFigure } from './figure-motion'
import { changeInPlace } from '../components/localSelection'
import { useEffect, useState } from 'react'
import { orthographic } from '../construction/helix'
import { rampCss } from '../construction/materials'
import { publicPath } from '../public-path'
import { compositionPaths } from '../public-routes'

// Entanglement 0.0. Fixed open chain. Only the observer turns, so no solver or collision claim is needed.
const joints = [
  { id: 'A', x: -94, y: -66, z: -65 }, { id: 'B', x: 94, y: 66, z: -65 },
  { id: 'C', x: -94, y: 32, z: 65 }, { id: 'D', x: 94, y: -32, z: 65 },
] as const

function project(angle: number) {
  return joints.map(point => {
    const { u, v } = orthographic(point, angle * Math.PI / 180)
    return { id: point.id, x: 160 + u, y: 100 - v }
  })
}

// The envelope is the same chain sampled every three degrees. Pigment separates
// overlapping strokes optically. Only the heavy chain represents the selected view.
const envelope = Array.from({ length: 31 }, (_, i) => {
  const d = project(i * 3).map(({ x, y }) => x.toFixed(2) + ',' + y.toFixed(2)).join(' ')
  return <path key={i} style={strand(i/30)} d={'M' + d} stroke={rampCss('spectral', .14 + i * .027)} fill="none" strokeWidth=".48" opacity=".78"/>
})

function View({ angle, multiple = false }: { angle: number; multiple?: boolean }) {
  const points = project(angle)
  return <svg viewBox="0 0 320 200" aria-hidden="true">
    {multiple ? envelope : null}
    {multiple ? <polyline points={points.map(p => p.x + ',' + p.y).join(' ')} fill="none" stroke="var(--ramp-spectral-0)" strokeWidth="5"/> : null}
    {points.slice(1).map((end, i) => <line key={end.id} x1={points[i].x} y1={points[i].y} x2={end.x} y2={end.y}
      stroke={i === 0 ? 'var(--signal)' : 'currentColor'} strokeWidth="3" strokeDasharray={i === 2 ? '6 4' : undefined}/>)}
    {points.map(({ id, x, y }) => <g key={id} transform={`translate(${x} ${y})`}>
      <circle r="13" fill="var(--paper)" stroke="currentColor"/>
      <text textAnchor="middle" y="5" fontSize="14" fill="currentColor">{id}</text>
    </g>)}
  </svg>
}

// The two segments are in distinct depth planes. A crossing is a property
// of this projection. Strict signs distinguish interior crossings from contact.
function crossing(angle: number) {
  const [a, b, c, d] = project(angle)
  type P = typeof a
  const side = (p: P, q: P, r: P) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)
  return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0
}
const description = (angle: number) => crossing(angle)
  ? 'AB and CD cross in this view. There is no joint at the crossing.'
  : 'AB and CD no longer cross in this view. A, B, C and D are still connected in order.'

export function ProjectionStudy({ layered = false }: { layered?: boolean }) {
  const [angle, turn] = useState(0)
  const [held, hold] = useState<number | null>(null)
  const [multiple, setMultiple] = useState(layered)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const toggleComparison = (button: HTMLButtonElement) => {
    changeInPlace(button, () => hold(held === null ? angle : null))
  }
  return <section id="entanglement" className="pc-section" aria-labelledby="crossing-title">
    <div>
      <p className="pc-kicker">Entanglement · 0.0 · Illustrative model</p>
      <h2 id="crossing-title">Where do the strands meet?</h2>
      <p>Follow the line from A to D. In the first view the solid segment AB crosses the dashed segment CD. Is there a joint at the crossing?</p>
      {ready ? <button type="button" aria-pressed={multiple} onClick={e => changeInPlace(e.currentTarget, () => setMultiple(!multiple))}>Layer the views</button> : null}
      {multiple ? <p>Fine lines show the same chain every 3° from the front to the side. The heavy line marks your view. Colour separates the strands.</p> : null}
    </div>
    <figure className="pc-projection">
      {layered ? <div ref={watchFigure} className="pc-angle-views" data-comparing={held !== null}>
        {held !== null && <div><View angle={held} multiple={multiple}/><p>Held at {held}° · {description(held)}</p></div>}
        <div><View angle={angle} multiple={multiple}/>
          <p>At {angle}° · {description(angle)}</p>
        </div>
      </div> : <View angle={angle} multiple={multiple}/>}
      {ready ? <label>Turn the view <output>{angle}°</output>
        <input type="range" min="0" max="90" value={angle} aria-label="Viewing angle" aria-valuetext={angle + ' degrees' + (layered ? '. ' + description(angle) : '')} onChange={e => turn(e.currentTarget.valueAsNumber)}/>
      </label> : null}
      {layered && ready && <button type="button" className="pc-hold-angle" aria-pressed={held !== null}
        onClick={event => toggleComparison(event.currentTarget)}>{held === null ? 'Hold this view for comparison' : 'Release the held view'}</button>}
      <figcaption>One open chain in three dimensions. Only the four letters mark joints. The chain stays fixed.</figcaption>
    </figure>
    <details className="pc-spiral-studies">
      <summary>Compare with the side view</summary>
      <div className="pc-projection"><View angle={90}/></div>
      <p>At 90°, AB and CD are parallel. BC connects them across the gap in depth. The order A → B → C → D holds from every angle.</p>
      <p>The camera drops depth from the drawing. The model has no forces or moving joints.</p>
      <a href={publicPath(compositionPaths.atlas + '#compare-frames')}>Can two cases move closer without sharing anything new?</a>
    </details>
  </section>
}
