import React, { useEffect, useMemo, useRef, useState } from 'react'
import { helixPoint, helixSubject, orthographic, specimen5, toScreen, type HelixFamily } from './helix'
import { contour, makeField, sampleField, type Grid } from './fields'
import { developField, rampCss, rampLut, ramps, readRamp, type RampId, type ScalarBinding } from './materials'
import { fanRays, flutePositions, setbackPath } from './deco'
import { publicPath } from '../public-path'

/**
 * The construction specimens (handoff PC-BA-01 §7, G1: S01–S05), on the noindex /system/ page. Each specimen names
 * its evidence kind, its formula, what a control changes (the frame, the model, or only the material), and has a
 * text version. Everything renders as complete SVG without JavaScript; controls appear after hydration.
 */
export function ConstructionSpecimens({ enhanced }: { enhanced: boolean }) {
  return <section className="pc-section pc-construction" id="construction" aria-labelledby="construction-title">
    <p className="pc-kicker">Construction · S01–S05 specimens · candidates for review by Sami Belina</p>
    <h2 id="construction-title">One subject, <em className="pc-accent">many</em> frames.</h2>
    <p>Reusable construction for figures across the site: a persistent subject, a frame that observes it, an optional analysis, an encoding and a material development. Changing the frame never changes the subject; changing the material never changes the values. These are mathematical and artistic specimens, not case evidence.</p>
    <HelixSpecimen enhanced={enhanced}/>
    <ConicSpecimen enhanced={enhanced}/>
    <InterferenceSpecimen enhanced={enhanced}/>
    <DecoSpecimen/>
    <EditorialSpecimen/>
  </section>
}

const deg = (d: number) => d * Math.PI / 180
const angles = [0, 45, 90] as const
const TRACK = { index: 12, t: Math.PI } as const

/** S01 · Exact orthographic benchmark: one helical family, three projections, one tracked sample. */
function HelixSpecimen({ enhanced }: { enhanced: boolean }) {
  const [count, setCount] = useState(24)
  const family: HelixFamily = count === specimen5.count ? specimen5 : { ...specimen5, count, dr: specimen5.dr * (specimen5.count - 1) / (count - 1) }
  const subject = useMemo(() => helixSubject(family, 180), [count]) // eslint-disable-line react-hooks/exhaustive-deps
  const tracked = subject.trajectories[Math.round(TRACK.index * (count - 1) / (specimen5.count - 1))]
  // One scale for all three views (equal projected units): the widest extent is the oblique view, about 160 units.
  const size = 220, scale = (size / 2 - 8) / 160
  return <figure className="pc-specimen" id="specimen-helix" aria-labelledby="specimen-helix-title">
    <h3 id="specimen-helix-title">Construction · S01 · The same trajectory family, three projections</h3>
    <p className="pc-specimen-label">FIG · Mathematical specimen · not a model of a career, a case or an organization</p>
    <div className="pc-specimen-row">{angles.map(angle => <svg key={angle} className="pc-specimen-plot" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Projection at ${angle} degrees${angle === 0 ? ': every trajectory retraces a circle' : angle === 90 ? ': each trajectory becomes a sine wave' : ': the axial separation appears'}`}>
      {subject.trajectories.map(trajectory => <polyline key={trajectory.id} fill="none" strokeWidth={count > 10 ? .8 : 1.4} style={{ stroke: rampCss('mineral', .25 + .6 * trajectory.index / Math.max(1, count - 1)) }} points={trajectory.points.map(p => { const s = toScreen(orthographic(p, deg(angle)), scale, size / 2, size / 2); return `${s.x.toFixed(1)},${s.y.toFixed(1)}` }).join(' ')}/>)}
      {(() => { const point = toScreen(orthographic(helixPoint(family, tracked.index, TRACK.t), deg(angle)), scale, size / 2, size / 2); return <g className="pc-specimen-track"><circle cx={point.x} cy={point.y} r="5"/><path d={`M${point.x - 9} ${point.y}H${point.x + 9}M${point.x} ${point.y - 9}V${point.y + 9}`}/></g> })()}
      <text x="8" y={size - 8} className="pc-specimen-axis">θ = {angle}°</text>
    </svg>)}</div>
    <figcaption>
      <p><strong>Frame change only.</strong> All three views project subject <code>{subject.ref.id}</code>, revision <code>{subject.ref.revision}</code>, with u = x cos θ + z sin θ and v = y. End-on (0°) the axial coordinate disappears and each trajectory retraces a circle; side-on (90°) the horizontal coordinate is proportional to t, so each becomes a sinusoid. The ringed cross marks the same sample (trajectory h{tracked.index}, t = π) in every view.</p>
      <p className="pc-specimen-formula">r<sub>i</sub> = {family.r0} + {+family.dr.toFixed(3)}·i, φ<sub>i</sub> = {family.dphi}·i, x = r cos(t + φ), y = r sin(t + φ), z = {family.pitch}(t − 2π), t ∈ [0, 4π], i = 0…{count - 1}. Arbitrary model units; colour follows the trajectory index (mineral ramp), the same in every view.</p>
      {enhanced ? <fieldset className="pc-specimen-control"><legend>Model change: number of trajectories</legend>{[5, 24].map(n => <label key={n}><input type="radio" name="helix-count" checked={count === n} onChange={() => setCount(n)}/> {n === 5 ? 'Sparse (5)' : 'Dense (24, specimen 5)'}</label>)}</fieldset> : null}
      {enhanced && count !== specimen5.count ? <p className="pc-specimen-note" role="status">This changes the model, not the view: a new subject revision (<code>{subject.ref.revision}</code>) with the same outer radius.</p> : null}
    </figcaption>
  </figure>
}

const conicGrid: Grid = { x0: -200, x1: 200, y0: -140, y1: 140, cols: 161, rows: 113 }
const foci = { A: { id: 'A', x: -70, y: 0 }, B: { id: 'B', x: 70, y: 0 } } as const

/** S02 · Conics: the same two fixed points, two relations. */
function ConicSpecimen({ enhanced }: { enhanced: boolean }) {
  const [relation, setRelation] = useState<'conic-sum' | 'conic-difference'>('conic-sum')
  const field = useMemo(() => makeField({ recipe: relation, ...foci }), [relation])
  const samples = useMemo(() => sampleField(field, conicGrid), [field])
  const levels = relation === 'conic-sum' ? [160, 190, 230, 280, 340, 410] : [-120, -80, -40, 0, 40, 80, 120]
  const W = 400, H = 280, X = (x: number) => x - conicGrid.x0, Y = (y: number) => conicGrid.y1 - y
  return <figure className="pc-specimen" id="specimen-conic" aria-labelledby="specimen-conic-title">
    <h3 id="specimen-conic-title">Construction · S02 · Two fixed points, two relationships</h3>
    <p className="pc-specimen-label">FIG · Mathematical specimen · level sets of an explicit function</p>
    <svg className="pc-specimen-plot pc-specimen-plot--wide" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={relation === 'conic-sum' ? 'Level sets of the summed distances: nested ellipses around the two points' : 'Level sets of the difference of distances: hyperbola branches between the two points'}>
      {levels.map((level, n) => <path key={level} fill="none" strokeWidth="1.2" style={{ stroke: rampCss('silver', .35 + .6 * n / (levels.length - 1)) }} d={contour(samples, conicGrid, level).map(([x1, y1, x2, y2]) => `M${X(x1).toFixed(1)} ${Y(y1).toFixed(1)}L${X(x2).toFixed(1)} ${Y(y2).toFixed(1)}`).join('')}/>)}
      {Object.values(foci).map(point => <g key={point.id} className="pc-specimen-focus"><circle cx={X(point.x)} cy={Y(point.y)} r="4.5"/><text x={X(point.x) + 8} y={Y(point.y) - 8}>{point.id}</text></g>)}
    </svg>
    <figcaption>
      <p><strong>Relation change, points fixed.</strong> d<sub>A</sub> = |p − A|, d<sub>B</sub> = |p − B|, with A and B 140 units apart. {relation === 'conic-sum' ? <>Level sets of d<sub>A</sub> + d<sub>B</sub> (160 to 410) are ellipses with foci A and B.</> : <>Level sets of d<sub>A</sub> − d<sub>B</sub> (−120 to 120) are hyperbola branches; the zero level is the perpendicular bisector.</>} Different relations between the same points define different fields; neither implies a cause.</p>
      {enhanced ? <fieldset className="pc-specimen-control"><legend>Relation</legend>{([['conic-sum', 'Sum of distances'], ['conic-difference', 'Difference of distances']] as const).map(([id, label]) => <label key={id}><input type="radio" name="conic-relation" checked={relation === id} onChange={() => setRelation(id)}/> {label}</label>)}</fieldset> : null}
    </figcaption>
  </figure>
}

const fieldGrid: Grid = { x0: -200, x1: 200, y0: -125, y1: 125, cols: 320, rows: 200 }
const sources = { A: { id: 'A', x: -45, y: 0 }, B: { id: 'B', x: 45, y: 0 } } as const
const checksum = (samples: Float32Array) => { let sum = 0; for (let i = 0; i < samples.length; i += 7) sum += samples[i]; return sum.toFixed(4) }

/** S03 · Two-source interference: a continuous scalar field, developed with a chosen ramp. */
function InterferenceSpecimen({ enhanced }: { enhanced: boolean }) {
  const [frequency, setFrequency] = useState(12)
  const [rampId, setRampId] = useState<RampId>('silver')
  const canvas = useRef<HTMLCanvasElement>(null)
  const k = frequency / 40
  const field = useMemo(() => makeField({ recipe: 'interference', ...sources, k }), [k])
  const samples = useMemo(() => sampleField(field, fieldGrid), [field])
  const staticGrid: Grid = { ...fieldGrid, cols: 161, rows: 101 }
  const staticSamples = useMemo(() => sampleField(makeField({ recipe: 'interference', ...sources, k: 12 / 40 }), staticGrid), []) // eslint-disable-line react-hooks/exhaustive-deps
  const binding: ScalarBinding = { rampId, domain: [0, 1], units: 'normalized intensity (dimensionless)', clamp: false }
  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    element.width = fieldGrid.cols; element.height = fieldGrid.rows
    const pixels = developField(samples, binding, rampLut(readRamp(element, rampId)))
    context.putImageData(new ImageData(new Uint8ClampedArray(pixels), fieldGrid.cols, fieldGrid.rows), 0, 0)
  }, [samples, rampId]) // eslint-disable-line react-hooks/exhaustive-deps
  const X = (x: number) => (x - fieldGrid.x0) / (fieldGrid.x1 - fieldGrid.x0) * 400, Y = (y: number) => (fieldGrid.y1 - y) / (fieldGrid.y1 - fieldGrid.y0) * 250
  const ramp = ramps[rampId]
  return <figure className="pc-specimen" id="specimen-interference" aria-labelledby="specimen-interference-title" data-ramp={rampId} data-revision={field.revision} data-checksum={checksum(samples)}>
    <h3 id="specimen-interference-title">Construction · S03 · A continuous field, developed four ways</h3>
    <p className="pc-specimen-label">FIG · Idealized wave model · not heat, risk or any measurement</p>
    <div className="pc-specimen-field">
      {enhanced ? <canvas ref={canvas} className="pc-specimen-canvas" role="img" aria-label={`Intensity of two interfering sources, developed with the ${ramp.label} ramp`}/> : null}
      <svg className="pc-specimen-plot pc-specimen-plot--wide pc-specimen-overlay" viewBox="0 0 400 250" role={enhanced ? undefined : 'img'} aria-hidden={enhanced ? 'true' : undefined} aria-label={enhanced ? undefined : 'Contours of equal intensity for two interfering sources: bands of reinforcement and cancellation fanning out from between the sources'}>
        {enhanced ? null : [.5].map(level => <path key={level} fill="none" strokeWidth="1" className="pc-specimen-contour" d={contour(staticSamples, staticGrid, level).map(([x1, y1, x2, y2]) => `M${X(x1).toFixed(1)} ${Y(y1).toFixed(1)}L${X(x2).toFixed(1)} ${Y(y2).toFixed(1)}`).join('')}/>)}
        {Object.values(sources).map(point => <g key={point.id} className="pc-specimen-focus"><circle cx={X(point.x)} cy={Y(point.y)} r="4"/><text x={X(point.x) + 7} y={Y(point.y) - 7}>{point.id}</text></g>)}
      </svg>
    </div>
    <div className="pc-specimen-legend" role="group" aria-label="Legend">
      <span className="pc-specimen-ramp" style={{ background: `linear-gradient(to right, ${Array.from({ length: ramp.anchors }, (_, i) => `var(--ramp-${rampId}-${i})`).join(', ')})` }}/>
      <span className="pc-specimen-legend-ends"><span>0 · cancellation</span><span>1 · reinforcement</span></span>
      <span className="pc-specimen-legend-meta">Normalized intensity, dimensionless · {ramp.kind === 'sequential' ? 'Sequential ramp: lightness rises with intensity' : 'Artistic ramp: expressive development; lightness does not track intensity'} · Out of range: impossible (I ∈ [0, 1]) · Missing: masked</span>
    </div>
    <figcaption>
      <p><strong>Two kinds of change, kept apart.</strong> I = (1 + cos(k(d<sub>A</sub> − d<sub>B</sub>))) / 2, two equal coherent sources 90 units apart, no attenuation. Frequency changes the model (k = {k.toFixed(3)} rad per unit; revision <code>{field.revision}</code>). The ramp changes only the development: the sampled values, and their checksum <code>{checksum(samples)}</code>, stay the same. {ramp.note}</p>
      {enhanced ? <div className="pc-specimen-controls">
        <label className="pc-specimen-range">Model change: frequency <input type="range" min="4" max="28" step="1" value={frequency} onChange={event => setFrequency(Number(event.target.value))}/> <output>{frequency}</output></label>
        <fieldset className="pc-specimen-control"><legend>Development only: ramp</legend>{(Object.values(ramps)).map(item => <label key={item.id}><input type="radio" name="field-ramp" checked={rampId === item.id} onChange={() => setRampId(item.id)}/> {item.label}</label>)}</fieldset>
      </div> : <p className="pc-specimen-note">Without JavaScript this shows the equal-intensity contour I = 0.5 at k = 0.3; the developed field and its controls load with the page script.</p>}
    </figcaption>
  </figure>
}

/** S04 · Architectural order: the same construction in monochrome and developed. */
function DecoSpecimen() {
  const W = 300, H = 220, focus = { x: 210, y: 70 }
  const rays = fanRays(focus, deg(120), deg(215), 15, 420, 1.6)
  const flutes = flutePositions(150, 9, 1.18)
  const frame = setbackPath({ x: 10, y: 10, width: 280, height: 200 }, 3, 26)
  const draw = (developed: boolean) => <svg className={`pc-specimen-plot pc-specimen-deco${developed ? ' pc-specimen-deco--developed' : ''}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={developed ? 'The same construction developed on a cobalt ground with amber rays' : 'Monochrome construction: a stepped setback frame, a fan of rays from an off-centre opening, and widening flutes'}>
    <path className="pc-deco-frame" d={frame}/>
    <g className="pc-deco-rays">{rays.map(ray => <path key={ray.angle} d={ray.d}/>)}</g>
    <g className="pc-deco-flutes">{flutes.map(x => <path key={x} d={`M${(20 + x).toFixed(1)} 210V${(120 + x * .35).toFixed(1)}`}/>)}</g>
    <circle className="pc-deco-opening" cx={focus.x} cy={focus.y} r="9"/>
  </svg>
  return <figure className="pc-specimen" id="specimen-deco" aria-labelledby="specimen-deco-title">
    <h3 id="specimen-deco-title">Construction · S04 · Order before ornament</h3>
    <p className="pc-specimen-label">FIG · Artistic construction · geometry first, colour second</p>
    <div className="pc-specimen-row">{draw(false)}{draw(true)}</div>
    <figcaption><p>A setback corner (three steps, each 0.618 of the last), a fan of fifteen rays from an off-centre opening (denser toward the centre line), and nine flutes whose spacing widens by 18% each time. The left drawing works in monochrome; the right develops the same paths on the cobalt surface. The Threshold's corners use the same setback rule.</p></figcaption>
  </figure>
}

/** S05 · An editorial surface and a readable evidence unit: context, claim, explanation, figure, limits, source. */
function EditorialSpecimen() {
  return <figure className="pc-specimen" id="specimen-surface" aria-labelledby="specimen-surface-title">
    <h3 id="specimen-surface-title">Construction · S05 · A developed surface that still reads</h3>
    <p className="pc-specimen-label">FIG · Editorial specimen · wording from the released claims case</p>
    <div className="pc-cobalt pc-evidence-unit">
      <p className="pc-evidence-unit-context">Claims operations · the relationship found</p>
      <p className="pc-evidence-unit-claim">Delivered <em className="pc-accent">≠</em> verified.</p>
      <p>The status the system reported and the state the next step depended on were related but not equivalent. The gap was a question of when sufficiency was checked, not who had authority.</p>
      <svg className="pc-evidence-unit-figure" viewBox="0 0 320 44" role="img" aria-label="Schematic: delivery recorded, then payment, then the sufficiency check"><path d="M10 22H310"/>{[['Delivered', 20], ['Paid', 150], ['Checked', 290]].map(([label, x]) => <g key={label}><circle cx={x} cy="22" r="6" className={label === 'Checked' ? 'pc-evidence-unit-turn' : undefined}/><text x={x} y="42" textAnchor="middle">{label}</text></g>)}</svg>
      <p className="pc-evidence-unit-limit"><strong>Limits.</strong> Nothing here was measured in a controlled way; the schematic shows an order of steps, not how often anything happened.</p>
      <p><a href={publicPath('/investigations/claims-operations/#how-i-know')}>How I know</a></p>
    </div>
    <figcaption><p>Cobalt ground with paper text (10.9:1), muted text (6.8:1), line marks (4.4:1) and amber for the turn and focus (5.8:1), checked in tests/palette.spec.ts.</p></figcaption>
  </figure>
}
