import React, { useState } from 'react'
import type { Blueprint, Investigation } from '../content/investigation'
import { FigureNote } from '../design/FigureNote'

/**
 * Visuals for Specimen B (PC-WD-04 Creative and Experiential Amendment §11 and §20; Sami Belina, 15 December 2026:
 * "B needs a blueprint visual, and added other visuals connected to the walls of text"). Each is drawn only from the
 * case's released records: the service blueprint's lanes, stages, cells, marks and notes, and the decision's options
 * and their status. Nothing is counted, timed or invented: a mark is one documented cell, never a frequency.
 *
 * Shape carries the meaning and colour repeats it:
 * - circle: a step;
 * - triangle: a failure point, where a problem could enter or surface;
 * - diamond: a change.
 */
type View = Blueprint['views'][number]
type Stage = View['stages'][number]
type Cell = Stage['cells'][number]
type Lane = Blueprint['lanes'][number]
type Placed = { cell: Cell; stage: Stage; step: number; lane: Lane; x: number; y: number }

const markLabel = { failure: 'Failure point', change: 'Changed' } as const
/** Lines of text no wider than `width` characters, split at spaces (and after a colon, which ends a lane's short name). */
function wrap(text: string, width: number): string[] {
  const lines: string[] = []
  for (const part of text.split(/(?<=:)\s+/)) {
    let line = ''
    for (const word of part.split(' ')) {
      if (line && (line + ' ' + word).length > width) { lines.push(line); line = word } else line = line ? `${line} ${word}` : word
    }
    if (line) lines.push(line)
  }
  return lines
}
const describe = (placed: Placed) => `Stage ${placed.step} · ${placed.stage.label} · ${placed.lane.label}: ${placed.cell.mark ? `${markLabel[placed.cell.mark]}. ` : ''}${placed.cell.text}`

function Mark({ placed, size, onShow }: { placed: Placed; size: number; onShow: (placed: Placed) => void }) {
  const { cell, x, y } = placed
  const shape = cell.mark === 'failure' ? <path d={`M${x} ${y - size}L${x + size} ${y + size * .8}L${x - size} ${y + size * .8}Z`}/>
    : cell.mark === 'change' ? <path d={`M${x} ${y - size * 1.1}L${x + size * 1.1} ${y}L${x} ${y + size * 1.1}L${x - size * 1.1} ${y}Z`}/>
    : <circle cx={x} cy={y} r={size * .7}/>
  return <g className={`bp-node${cell.mark ? ` bp-node--${cell.mark}` : ''}`} onMouseEnter={() => onShow(placed)}><title>{describe(placed)}</title>{shape}</g>
}

/** Cells placed in their lane and stage, side by side when a stage has several in one lane; and the thread through the stages in order. */
function place(view: View, lanes: readonly Lane[], at: (stage: number, lane: number, index: number, count: number) => [number, number]) {
  const placed: Placed[] = view.stages.flatMap((stage, s) => lanes.flatMap((lane, l) => {
    const cells = stage.cells.filter(cell => cell.lane === lane.id)
    return cells.map((cell, i) => { const [x, y] = at(s, l, i, cells.length); return { cell, stage, step: s + 1, lane, x, y } })
  }))
  // The thread passes each stage at its annotated cell: a change, else a failure point, else the stage's first cell.
  const thread = view.stages.map(stage => { const here = placed.filter(item => item.stage === stage); return here.find(item => item.cell.mark === 'change') ?? here.find(item => item.cell.mark === 'failure') ?? here[0] }).filter((item): item is Placed => !!item)
  return { placed, thread }
}

/** Wide screens: lanes as rows, stages as columns, as the blueprint table reads. */
function Wide({ blueprint, view, onShow }: { blueprint: Blueprint; view: View; onShow: (placed: Placed) => void }) {
  const W = 960, LABEL = 158, TOP = 62, LANE = 82, lanes = blueprint.lanes, colW = (W - LABEL) / view.stages.length, H = TOP + lanes.length * LANE + 6
  const { placed, thread } = place(view, lanes, (s, l, i, n) => [LABEL + colW * (s + .5) + (i - (n - 1) / 2) * 22, TOP + LANE * (l + .5)])
  return <svg className="bp-map bp-map--wide" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${view.label}: the service blueprint as a diagram, ${view.stages.length} stages across ${lanes.length} lanes. Every cell is listed in the table below.`}>
    {view.stages.map((stage, s) => stage.note ? <rect key={stage.label} className="bp-noted" x={LABEL + colW * s + 3} y={4} width={colW - 6} height={H - 8}/> : null)}
    {lanes.map((lane, l) => <g key={lane.id}>
      <text className="bp-lane" x={6} y={TOP + LANE * (l + .5) - (wrap(lane.label, 18).length - 1) * 7}>{wrap(lane.label, 18).map((line, n) => <tspan key={n} x={6} dy={n ? 14 : 0}>{line}</tspan>)}</text>
      {lane.lineAfter ? <><line className="bp-line" x1={LABEL - 6} x2={W - 2} y1={TOP + LANE * (l + 1)} y2={TOP + LANE * (l + 1)}/><text className="bp-line-label" x={W - 6} y={TOP + LANE * (l + 1) - 5} textAnchor="end">{lane.lineAfter}</text></> : null}
    </g>)}
    {view.stages.map((stage, s) => <g key={stage.label}>
      <text className="bp-stage" x={LABEL + colW * (s + .5)} y={22} textAnchor="middle"><tspan className="bp-step">{s + 1}</tspan> {stage.label}</text>
      {stage.note ? <text className="bp-note" x={LABEL + colW * (s + .5)} y={42} textAnchor="middle">{stage.note}</text> : null}
    </g>)}
    <polyline className="bp-thread" points={thread.map(item => `${item.x},${item.y}`).join(' ')}/>
    {placed.map((item, n) => <Mark key={n} placed={item} size={8} onShow={onShow}/>)}
  </svg>
}

/** Narrow screens: the same blueprint turned, stages as rows and lanes as columns (§16: horizontal processes may become vertical). */
function Narrow({ blueprint, view, onShow }: { blueprint: Blueprint; view: View; onShow: (placed: Placed) => void }) {
  const W = 360, STAGE = 116, TOP = 50, ROW = 74, lanes = blueprint.lanes, colW = (W - STAGE) / lanes.length, H = TOP + view.stages.length * ROW + 6
  const { placed, thread } = place(view, lanes, (s, l, i, n) => [STAGE + colW * (l + .5) + (i - (n - 1) / 2) * 11, TOP + ROW * (s + .5)])
  return <svg className="bp-map bp-map--narrow" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${view.label}: the service blueprint as a diagram, ${view.stages.length} stages down, ${lanes.length} lanes across. Every cell is listed in the table below.`}>
    {view.stages.map((stage, s) => stage.note ? <rect key={stage.label} className="bp-noted" x={2} y={TOP + ROW * s + 3} width={W - 4} height={ROW - 6}/> : null)}
    {lanes.map((lane, l) => <g key={lane.id}>
      <text className="bp-lane bp-lane--narrow" x={STAGE + colW * (l + .5)} y={16} textAnchor="middle">{wrap(lane.label.split(':')[0], 8).map((line, n) => <tspan key={n} x={STAGE + colW * (l + .5)} dy={n ? 12 : 0}>{line}</tspan>)}</text>
      {lane.lineAfter ? <line className="bp-line" x1={STAGE + colW * (l + 1)} x2={STAGE + colW * (l + 1)} y1={TOP - 4} y2={H - 2}/> : null}
    </g>)}
    {view.stages.map((stage, s) => <text key={stage.label} className="bp-stage bp-stage--narrow" x={4} y={TOP + ROW * s + 20}>
      {wrap(`${s + 1} ${stage.label}`, 15).map((line, n) => <tspan key={n} x={4} dy={n ? 14 : 0}>{line}</tspan>)}
      {stage.note ? wrap(stage.note, 18).map((line, n) => <tspan key={`note${n}`} className="bp-note" x={4} dy={13}>{line}</tspan>) : null}
    </text>)}
    <polyline className="bp-thread" points={thread.map(item => `${item.x},${item.y}`).join(' ')}/>
    {placed.map((item, n) => <Mark key={n} placed={item} size={5.5} onShow={onShow}/>)}
  </svg>
}

/**
 * The service blueprint as a diagram, before above after, so the moved check is seen by comparison. Pointing at a
 * mark reads its cell aloud in the line beneath; the full text stays in the table (and every mark has a title). The key
 * and the provenance are in the figure note (Sami Belina, 15 December 2026).
 */
export function BlueprintMap({ blueprint }: { blueprint: Blueprint }) {
  const [shown, setShown] = useState<string | null>(null)
  const show = (placed: Placed) => setShown(describe(placed))
  return <figure className="bp-figure" aria-labelledby="bp-figure-title">
    <p className="bp-figure-label" id="bp-figure-title">FIG · Documented process · reconstructed; marks are documented cells, not counts</p>
    <div className="bp-graphic">
      {blueprint.views.map(view => <div key={view.id} className="bp-view" data-view={view.id}>
        <p className="bp-view-label">{view.label}</p>
        <Wide blueprint={blueprint} view={view} onShow={show}/>
        <Narrow blueprint={blueprint} view={view} onShow={show}/>
      </div>)}
      <p className="bp-readout" aria-live="polite">{shown ?? 'Point to a mark to read its cell here. Every cell is also in the table below.'}</p>
    </div>
    <FigureNote>
      <ul className="bp-key">
        <li><svg viewBox="-9 -9 18 18" aria-hidden="true" className="bp-key-mark"><g className="bp-node"><circle r={5.6}/></g></svg> A step: one documented cell.</li>
        <li><svg viewBox="-9 -9 18 18" aria-hidden="true" className="bp-key-mark"><g className="bp-node bp-node--failure"><path d="M0 -8L8 6.4L-8 6.4Z"/></g></svg> Failure point: where a problem could enter or surface. It is a documented possibility, not a count of how often.</li>
        <li><svg viewBox="-9 -9 18 18" aria-hidden="true" className="bp-key-mark"><g className="bp-node bp-node--change"><path d="M0 -8.8L8.8 0L0 8.8L-8.8 0Z"/></g></svg> Changed: what is different after.</li>
        <li>The thread joins the stages in order, passing each at its change, else its failure point, else its first cell. A shaded column is a stage the blueprint annotates.</li>
      </ul>
      <p>{blueprint.provenance}</p>
    </FigureNote>
  </figure>
}

/** The pinned panel's figure: one view's stages in order, with each stage's documented failure points and changes. */
export function ProcessThread({ view }: { view: View }) {
  const ROW = 44, H = view.stages.length * ROW + 10
  return <svg className="bp-thread-mini" viewBox={`0 0 236 ${H}`} aria-hidden="true">
    <line className="bp-thread" x1={12} x2={12} y1={ROW / 2} y2={H - ROW / 2 - 10}/>
    {view.stages.map((stage, s) => {
      const y = ROW * s + ROW / 2, failures = stage.cells.filter(cell => cell.mark === 'failure').length, changes = stage.cells.filter(cell => cell.mark === 'change').length
      return <g key={stage.label}>
        <g className="bp-node"><circle cx={12} cy={y} r={5}/></g>
        <text className={stage.note ? 'bp-stage bp-stage--noted' : 'bp-stage'} x={26} y={y + 1}>{s + 1} {stage.label}</text>
        {stage.note ? <text className="bp-note" x={26} y={y + 15}>{stage.note}</text> : null}
        {Array.from({ length: failures }, (_, n) => <g key={`f${n}`} className="bp-node bp-node--failure"><path d={`M${172 + n * 13} ${y - 5}L${177 + n * 13} ${y + 4}L${167 + n * 13} ${y + 4}Z`}/></g>)}
        {Array.from({ length: changes }, (_, n) => <g key={`c${n}`} className="bp-node bp-node--change"><path d={`M${172 + (failures + n) * 13} ${y - 6}L${178 + (failures + n) * 13} ${y}L${172 + (failures + n) * 13} ${y + 6}L${166 + (failures + n) * 13} ${y}Z`}/></g>)}
      </g>
    })}
  </svg>
}

const statusLabels = { considered: 'Considered', recommended: 'Recommended', chosen: 'Chosen', not_chosen: 'Not chosen' } as const
/**
 * The decision as a fork: the explanation people held, and the options taken from it, each with its status (a solid
 * branch and a filled mark for chosen, a dashed branch and a hollow mark for not chosen). Numbered as the list beside it.
 */
export function DecisionFork({ decision }: { decision: NonNullable<Investigation['decision']> }) {
  const options = decision.alternatives, ROW = 46, H = options.length * ROW + 8, rootY = H / 2
  return <svg className="bp-fork" viewBox={`0 0 560 ${H}`} aria-hidden="true">
    <g className="bp-node"><circle cx={14} cy={rootY} r={7}/></g>
    {options.map((item, n) => {
      const y = ROW * n + ROW / 2 + 4, taken = item.status === 'chosen' || item.status === 'recommended'
      return <g key={item.option} data-status={item.status}>
        <path className={taken ? 'bp-branch' : 'bp-branch bp-branch--not'} d={`M21 ${rootY}C90 ${rootY} 90 ${y} 150 ${y}`}/>
        <g className={taken ? 'bp-node bp-node--taken' : 'bp-node bp-node--not'}><circle cx={158} cy={y} r={8}/></g>
        <text className="bp-fork-n" x={158} y={y + 4} textAnchor="middle">{n + 1}</text>
        <text className="bp-fork-label" x={176} y={y - 3}>{wrap(item.option, 56).map((line, k) => <tspan key={k} x={176} dy={k ? 14 : 0}>{line}</tspan>)}</text>
        <text className="bp-note" x={176} y={y + 13 + (wrap(item.option, 56).length - 1) * 14}>{statusLabels[item.status]}</text>
      </g>
    })}
  </svg>
}
