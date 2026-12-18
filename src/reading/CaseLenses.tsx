import { changeInPlace } from '../components/localSelection'
import React, { useEffect, useState } from 'react'
import type { Blueprint } from '../content/investigation'
import { lensFrame, stageId, type CaseLens, type CaseLensSet } from '../content/case-lenses'
import type { SubjectRef } from '../construction/model'
import { checkSequence } from '../construction/frames'
import { revisionOf } from '../construction/identity'

/**
 * Successive lenses over one schematic (owner E09; handoff §7.6), on the cobalt surface. The subject is the released
 * blueprint's before view; every lens draws all of its stages and changes one thing. Without JavaScript the three
 * lenses are shown one after another; with it, one figure steps through them (buttons, previous and next, and
 * #lens-<id> links). A text version is always in the page. If the lenses do not match the released stages, only the
 * text is shown (fails closed).
 */
export function CaseLenses({ blueprint, set, sourceHref = '#how-i-know' }: { blueprint: Blueprint; set: CaseLensSet; sourceHref?: string }) {
  const stages = blueprint.views[0].stages
  const subject: SubjectRef = { id: `${set.id}-subject`, revision: revisionOf(stages.map(stage => [stage.label, stage.note ?? ''])), evidenceKind: 'schematic', sourceIds: [] }
  const valid = checkSequence(set.lenses.map(lens => lensFrame(lens, subject)), new Set(stages.map(stage => stageId(stage.label)))).length === 0
    && set.lenses.every(lens => lens.focus.every(label => stages.some(stage => stage.label === label)))
  const [enhanced, setEnhanced] = useState(false)
  const [index, setIndex] = useState(0)
  useEffect(() => {
    setEnhanced(true)
    const fromHash = () => { const at = set.lenses.findIndex(lens => location.hash === `#lens-${lens.id}`); if (at >= 0) setIndex(at) }
    fromHash(); window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [set])
  const textVersion = <details className="case-lenses-text"><summary>Text version</summary><ol>{set.lenses.map(lens => <li key={lens.id}>{lens.textEquivalent} <span className="case-lenses-caveat">{lens.caveat}</span></li>)}</ol><p>{set.caveat}</p></details>
  const source = <a className="case-source-mark" href={sourceHref}>Source: How I know</a>
  if (!valid) return <figure className="case-lenses pc-cobalt" id="lenses" data-valid="false"><h3>{set.heading}</h3>{textVersion}</figure>
  const lens = set.lenses[index]
  return <figure className="case-lenses pc-cobalt" id="lenses" aria-labelledby="case-lenses-title" data-subject={subject.revision} data-lens={enhanced ? lens.id : 'all'}>
    <h3 id="case-lenses-title">{set.heading}</h3>
    <p className="case-lenses-label">FIG · Schematic · the steps are documented; the marks carry no counts</p>
    <p className="case-lenses-intro">{set.intro}</p>
    {enhanced ? <>
      <div className="case-lenses-steps" role="group" aria-label="Lens">
        {set.lenses.map((item, n) => <button key={item.id} type="button" aria-pressed={n === index} onClick={e => changeInPlace(e.currentTarget, () => setIndex(n))}><span aria-hidden="true">{n + 1}</span> {item.title}</button>)}
      </div>
      <LensDrawing stages={stages} lens={lens}/>
      <p className="case-lenses-caption" aria-live="polite"><strong>{index + 1} of {set.lenses.length} · {lens.title}.</strong> {lens.proposition}</p>
      <p className="case-lenses-nav">
        <button type="button" aria-disabled={index === 0} onClick={e => { if (index > 0) changeInPlace(e.currentTarget, () => setIndex(index - 1)) }}>Previous lens</button>
        <button type="button" aria-disabled={index === set.lenses.length - 1} onClick={e => { if (index < set.lenses.length - 1) changeInPlace(e.currentTarget, () => setIndex(index + 1)) }}>Next lens</button>
        {source}
      </p>
    </> : <ol className="case-lenses-all">{set.lenses.map((item, n) => <li key={item.id} id={`lens-${item.id}`}>
      <LensDrawing stages={stages} lens={item}/>
      <p className="case-lenses-caption"><strong>{n + 1} of {set.lenses.length} · {item.title}.</strong> {item.proposition}</p>
      <Changed lens={item}/>
    </li>)}</ol>}
    <figcaption>
      {enhanced ? <Changed lens={lens}/> : null}
      <p className="case-lenses-caveat">{set.caveat}</p>
      {enhanced ? null : <p>{source}</p>}
      {textVersion}
      <p className="case-lenses-next">{set.next}</p>
    </figcaption>
  </figure>
}

/** What this lens changed and what it leaves out (CD-09: what changed, what remained, what is omitted). */
const Changed = ({ lens }: { lens: CaseLens }) => <p className="case-lenses-changed"><span>Changed:</span> {lens.changed.join('; ')}. <span>Left out:</span> {lens.omitted.map((item, n) => n ? item.charAt(0).toLowerCase() + item.slice(1) : item).join('; ')}.</p>

const W = 360, ROW = 68, TOP = 34, X = 40, PX = 214
const y = (n: number) => TOP + n * ROW

/**
 * One lens drawn, top to bottom so it stays legible in the case's text column at any width: every stage, always;
 * the packet mark changes what it shows; the timing lens adds the order of the check.
 */
function LensDrawing({ stages, lens }: { stages: Blueprint['views'][0]['stages']; lens: CaseLens }) {
  const last = stages.length - 1
  const at = (label: string) => stages.findIndex(stage => stage.label === label)
  const paid = at('Paid'), review = at('Salvage review'), rework = at('Rework')
  const focused = (label: string) => lens.focus.includes(label)
  const arc = (from: number, to: number) => `M${PX - 22} ${y(from) + 12}C${PX - 44} ${y(from) + 34} ${PX - 44} ${y(to) - 34} ${PX - 22} ${y(to) - 10}l-1 -9m1 9l-9 -3`
  return <svg className="case-lenses-drawing" viewBox={`0 0 ${W} ${y(last) + 44}`} role="img" aria-label={lens.textEquivalent}>
    <path className="case-lenses-track" d={`M${X} ${y(0) - 18}V${y(last) + 18}`}/>
    {stages.map((stage, n) => <g key={stage.label} className={focused(stage.label) ? 'case-lenses-stage case-lenses-stage--focus' : 'case-lenses-stage'}>
      <circle cx={X} cy={y(n)} r="7"/>
      <text x={X + 22} y={y(n) + 5}>{stage.label}</text>
      {lens.attribute === 'timing' && stage.note ? <text className="case-lenses-note" x={X + 22} y={y(n) + 25}>{stage.note}</text> : null}
    </g>)}
    {/* The packet: one symbolic mark, never a sample. */}
    {paid >= 0 ? <g className="case-lenses-packet" transform={`translate(${PX} ${y(paid)})`}>
      <rect x="-15" y="-11" width="30" height="22" rx="2"/>
      <path d="M-15 -11L0 2L15 -11"/>
      <text x="24" y="5">Delivered</text>
      {lens.attribute !== 'delivered' ? <g className="case-lenses-verified">
        <circle cx="0" cy="27" r="6"/>
        <text x="24" y="32">Verified: not yet</text>
      </g> : null}
    </g> : null}
    {lens.attribute === 'verified' && review >= 0 ? <g className="case-lenses-decides"><path d={`M${PX - 40} ${y(review)}H${PX - 22}`}/><text x={PX - 15} y={y(review) + 5}>Decides sufficiency</text></g> : null}
    {lens.attribute === 'timing' && paid >= 0 && review > paid ? <g className="case-lenses-gap">
      <path d={arc(paid, review)}/>
      <text x={PX - 15} y={y(review) + 5}>Checked after payment</text>
      {rework > review ? <path d={arc(review, rework)}/> : null}
    </g> : null}
  </svg>
}
