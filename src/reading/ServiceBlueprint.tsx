import { ClaimsMemo, ExampleLinks, ReadingStop } from '../components/DecisionExamples'
import { InquiryPlate } from '../design/InquiryPlate'
import { publicPath } from '../public-path'
import React from 'react'
import type { Blueprint } from '../content/investigation'
import { BlueprintMap } from './BlueprintMap'

const markLabel = { failure: 'Failure point', change: 'Changed' } as const
const markSymbol = { failure: '⚠\uFE0E', change: '✦' } as const

function View({ blueprint, view }: { blueprint: Blueprint; view: Blueprint['views'][number] }) {
  const titleId = `blueprint-${view.id}-title`
  return <div className="blueprint-view" data-view={view.id}>
    <h3 id={titleId}>{view.label}</h3>
    <p className="blueprint-summary">{view.summary}</p>
    <div className="blueprint-scroll" role="region" tabIndex={0} aria-label={`${view.label}: who acts, stage by stage`}>
      <table>
        <caption className="blueprint-sr">{blueprint.title}: {view.label}. Rows are who acts; columns are stages, in order.</caption>
        <thead><tr><th scope="col">Who acts</th>{view.stages.map((stage, index) => <th key={stage.label} scope="col"><span className="blueprint-step">{index + 1}</span> {stage.label}{stage.note ? <em className="blueprint-note">{stage.note}</em> : null}</th>)}</tr></thead>
        <tbody>{blueprint.lanes.map(lane => <React.Fragment key={lane.id}>
          <tr data-lane={lane.id}>
            <th scope="row">{lane.label}</th>
            {view.stages.map(stage => <td key={stage.label}>{stage.cells.filter(cell => cell.lane === lane.id).map(cell =>
              <p key={cell.text} data-mark={cell.mark}>{cell.mark ? <><span aria-hidden="true" className="blueprint-symbol">{markSymbol[cell.mark]}</span> <strong>{markLabel[cell.mark]}:</strong> </> : null}{cell.text}</p>)}</td>)}
          </tr>
          {lane.lineAfter ? <tr className="blueprint-line"><td colSpan={view.stages.length + 1}>{lane.lineAfter}</td></tr> : null}
        </React.Fragment>)}</tbody>
      </table>
    </div>
    <ol className="blueprint-stages" aria-label={`${view.label}, stage by stage`}>{view.stages.map((stage, index) => <li key={stage.label}>
      <h4><span className="blueprint-step">{index + 1}</span> {stage.label}{stage.note ? <em className="blueprint-note">{stage.note}</em> : null}</h4>
      <dl>{blueprint.lanes.filter(lane => stage.cells.some(cell => cell.lane === lane.id)).map(lane => <div key={lane.id} data-lane={lane.id}>
        <dt>{lane.label}</dt>
        {stage.cells.filter(cell => cell.lane === lane.id).map(cell => <dd key={cell.text} data-mark={cell.mark}>{cell.mark ? <><span aria-hidden="true" className="blueprint-symbol">{markSymbol[cell.mark]}</span> <strong>{markLabel[cell.mark]}:</strong> </> : null}{cell.text}</dd>)}
      </div>)}</dl>
    </li>)}</ol>
  </div>
}

/**
 * A before/after service blueprint. Both views are in the initial HTML. Where the browser supports
 * :has(), a native radio pair shows one view at a time; elsewhere (and when printing) both are shown
 * one after the other, so nothing depends on JavaScript or on the switch. Wide screens get the
 * lane-by-stage table; narrow screens get the same content as a stage-by-stage list.
 */
export function ServiceBlueprint({ blueprint, composed = false }: { blueprint: Blueprint; composed?: boolean }) {
  const key = <ul className="blueprint-key" aria-label="Key">
    <li><span aria-hidden="true" className="blueprint-symbol" data-mark="failure">{markSymbol.failure}</span> Failure point: where a problem could enter or surface</li>
    <li><span aria-hidden="true" className="blueprint-symbol" data-mark="change">{markSymbol.change}</span> Changed: what is different after</li>
  </ul>
  const table = <>
    <fieldset className="blueprint-switch"><legend>Show</legend>
      {blueprint.views.map(view => <label key={view.id}><input type="radio" name="blueprint-view" value={view.id} defaultChecked={view.id === 'after'}/> {view.label}</label>)}
    </fieldset>
    {[...blueprint.views].reverse().map(view => <View key={view.id} blueprint={blueprint} view={view}/>)}
  </>
  // Specimen B: the blueprint drawn as a diagram; the table, its key and the provenance stay, behind disclosures.
  if (composed) return <section className="blueprint" id="blueprint" aria-labelledby="blueprint-title" data-composed="true">
    <p className="blueprint-kicker">Service blueprint · before and after</p>
    <h2 id="blueprint-title">{blueprint.title}</h2>
    <p><strong>Claims operations · Sami Belina</strong> · I traced total-loss documentation problems across three departments and recommended an earlier check. Leadership moved verification ahead of payment.</p>
    <p><a href="#reading-title">Full case</a> · <a href={publicPath('/investigations/')}>Work</a> · <a href={publicPath('/resume/')}>Résumé</a></p>
    <p>{blueprint.caption}</p>
    {blueprint.shift ? <p className="blueprint-shift">{blueprint.shift}</p> : null}
    <BlueprintMap blueprint={blueprint}/>
    <details className="blueprint-cells"><summary>Read every cell, as a table</summary>{key}{table}</details>
  </section>
  return <section className="blueprint decision-study" id="blueprint" aria-labelledby="blueprint-title">
    <p className="blueprint-kicker">Claims operations · Service blueprint · before and after</p>
    <h2 id="blueprint-title">{blueprint.title}</h2>
    <div className="rule-reading">
      <div>
        <p><strong>Sami Belina</strong> · A delivery record could tell us the documents arrived. Could we safely release payment? I traced total-loss documentation problems across three departments and recommended checking earlier. Leadership moved verification before payment. Training now clarifies the expectation. The change was not formally announced as a new policy.</p>
        <ReadingStop name="blueprint-links"><ExampleLinks item="claims"/></ReadingStop>
        <fieldset className="blueprint-switch"><legend>Show</legend>
          {blueprint.views.map(view => <label key={view.id}><input type="radio" name="blueprint-view" value={view.id} defaultChecked={view.id === 'after'}/> {view.label}</label>)}
        </fieldset>
      </div>
      <div className="rule-print">
        {['after','before'].map(order => <div key={order} data-order={order}>
          <InquiryPlate slug="claims-operations" active={order === 'after'} caption={false}/>
          <p>{order === 'after' ? 'After · Payment waits for correction.' : 'Before · A missing detail could surface after payment.'}</p>
        </div>)}
        <small>Illustrative file · Missing detail, vehicle already picked up.</small>
      </div>
    </div>
    <p className="decision-path"><a href="#checkpoint-title">Try a different file</a> <a href="#how-i-know">Evidence and limits</a></p>
    <ClaimsMemo/>
    <p>{blueprint.caption}</p>
    {blueprint.shift ? <p className="blueprint-shift">{blueprint.shift}</p> : null}
    <p>Retrospective service blueprint. Letters and requests are visible to the customer. Internal review sits below the line of visibility. An empty cell means the record does not specify that handoff.</p>
    {key}
    {[...blueprint.views].reverse().map(view => <View key={view.id} blueprint={blueprint} view={view}/>)}
    <p className="blueprint-provenance">{blueprint.provenance}</p>
    <p><a href="#reading-title">Full case</a> · <a href={publicPath('/investigations/')}>Work</a> · <a href={publicPath('/resume/')}>Résumé</a></p>
  </section>
}
