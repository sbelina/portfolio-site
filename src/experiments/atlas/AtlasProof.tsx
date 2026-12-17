import React from 'react'
import { ExperimentNote } from '../../components/ExperimentNote'
import { PublicNavigation } from '../../components/PublicNavigation'
import { publicPath } from '../../public-path'
import { inquirySpacePath, inquirySpaceTitle } from '../../inquiry-space/paths'
import type { SemanticLayout } from './layout'
import { atlasPath, dimensions, type AtlasFixture } from './fixture'
import { rampCss } from '../../construction/materials'
import { FigureNote } from '../../design/FigureNote'

/**
 * Specimen C (PC-WD-04 Creative and Experiential Amendment §13 and §20, proposed 15 December 2026, for owner review):
 * the same model, layout and records, with the figure developed optically. Only the drawing changes:
 * - the cases become luminous rings, all the same size;
 * - the drawn relationships are coloured by their recorded type, with a legend and a second channel (line style);
 * - an art layer, a spectral sheaf built from the frame's size alone, can be switched off;
 * - a reading route can be marked by its order numbers, never by lines.
 * No case, relationship, category, cluster, count or route is added.
 */
type Composition = 'optical'
/** Relationship colour follows the recorded type (analytical, with a legend and a line style besides; proof.css). */
const typeLabels = { 'shares-question': 'shares a question', informed: 'informed (a recorded dependency)', 'may-contrast': 'may contrast' } as const
/** The art layer: a spectral sheaf derived from the frame alone (its origin and size), so it can encode nothing about a case. */
function sheaf([x0, y0, w, h]: readonly number[], count = 26, samples = 150) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    const points = Array.from({ length: samples + 1 }, (_, k) => {
      // From well left of the frame to well right of it, so the sheaf runs to the figure's edges at any aspect.
      const u = -.6 + 2.2 * k / samples
      const y = y0 + h * (.52 + .3 * Math.cos(2 * Math.PI * .72 * u + .35) * Math.cos(Math.PI * t) + .05 * Math.sin(2 * Math.PI * 1.4 * u + 2 * t))
      return `${(x0 + w * u).toFixed(4)} ${y.toFixed(4)}`
    })
    return { d: `M${points.join('L')}`, colour: rampCss('spectral', .14 + .82 * t) }
  })
}

const number = (value:number) => value.toFixed(3)
const percent = (value:number) => `${Math.round(value*100)}%`
function CompareFrames({ baseline, alternative, title }: {
  baseline: SemanticLayout; alternative: SemanticLayout; title: (id: string) => string
}) {
  const anchor = 'fixture-changed-rule'
  const rows = ['fixture-green-card', 'fixture-repeated-request']
  return <section id="compare-frames" aria-labelledby="frames-title">
    <p className="atlas-kicker">Synthetic study · Six cases · Two perspectives</p>
    <h2 id="frames-title">What moves when the method matters more?</h2>
    <p>Keep the six cases and their tags fixed. Exchange the weights for question and method. All other weights stay the same. The drawing above keeps the original weights.</p>
    {rows.map((id, index) => {
      const pair = (layout: SemanticLayout) => layout.pairs.find(p => p.fromId === anchor && p.toId === id)!
      const first = pair(baseline), second = pair(alternative)
      return <article key={id}>
        <h3>{title(anchor)} ↔ {title(id)}</h3>
        <p>Question overlap {percent(first.scores.question)} · Method overlap {percent(first.scores.methods)}</p>
        <details>
          <summary>{index ? 'Try the second pair. Will its target change?' : 'Predict which weighting brings the pair closer, then compare'}</summary>
          {[baseline, alternative].map(frame => {
            const item = pair(frame)
            return <div key={frame.inputDigest}>
              <p><strong>Question {percent(frame.weights.question)} · Method {percent(frame.weights.methods)}</strong></p>
              <svg viewBox="0 0 304 28" width="100%" aria-hidden="true">
                <path d="M6 14H298" stroke="currentColor" strokeDasharray="2 4"/>
                <path d={`M6 14h${292 * item.targetDistance}`} stroke="currentColor" strokeWidth="2"/>
                <circle cx={6 + 292 * item.targetDistance} cy="14" r="5" fill="currentColor"/>
                <path d={`M${6 + 292 * item.fittedDistance} 2v24`} stroke="currentColor" strokeWidth="2"/>
              </svg>
              <p>Target {number(item.targetDistance)} · Fitted {number(item.fittedDistance)} · Error {item.signedResidual > 0 ? '+' : ''}{number(item.signedResidual)}</p>
            </div>
          })}
          <p>Each line runs from zero difference to one. The tick marks the distance in the two-dimensional fit. Error is fitted distance minus target.</p>
          <p className="atlas-limit">{index
            ? 'Both overlaps are equal. Exchanging their weights leaves the target alone. The fit can still move because it balances all fifteen pairs.'
            : 'Only the method tags overlap out of these two dimensions. Giving them more weight brings the target closer. The cases and their findings stay the same.'}</p>
          <a href={'#' + anchor}>Read {title(anchor)}</a> · <a href={'#' + id}>Read {title(id)}</a>
        </details>
      </article>
    })}
    <a href="#pair-ledger">Inspect the original classifications and fit</a>
    <p><a href={publicPath('/system/compositions/encounter/#entanglement')}>Compare a change of viewpoint with a change of weights</a></p>
  </section>
}

export function AtlasProof({account,layout,textOnly=false,composition,comparison}:{comparison?:SemanticLayout;account:AtlasFixture;layout:SemanticLayout;textOnly?:boolean;composition?:Composition}) {
  const optical = composition==='optical' && !textOnly
  const cases = layout.caseIds.map(id=>account.cases.find(item=>item.id===id)!)
  const identifier = (id:string) => String.fromCharCode(65+cases.findIndex(item=>item.id===id))
  const title = (id:string) => cases.find(item=>item.id===id)!.title
  const position = (id:string) => layout.positions.find(item=>item.id===id)!
  const xs=layout.positions.map(item=>item.x), ys=layout.positions.map(item=>-item.y)
  const span=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),1)
  const padding=span*.18, radius=span*.025
  const frame=[Math.min(...xs)-padding,Math.min(...ys)-padding,Math.max(...xs)-Math.min(...xs)+padding*2,Math.max(...ys)-Math.min(...ys)+padding*2]
  const viewBox=frame.join(' ')
  const drawn=account.relationships.filter(edge=>edge.status!=='proposed')
  const drawnTypes=[...new Set(drawn.map(edge=>edge.type))]
  // At most four routes can be marked in the figure; every route stays in the text below.
  const markable=account.routes.slice(0,4)
  return <div className="pc-site atlas-proof" data-surface="observatory" data-fixture-marker={account.marker} data-composition={composition}>
    <a className="atlas-skip" href="#atlas-main">Skip to the text account</a>
    <header className="atlas-header"><a href={publicPath("/")} className="atlas-brand"><span aria-hidden="true">*</span> Producing Curiosity</a><PublicNavigation currentPath={textOnly ? `${atlasPath}text/` : atlasPath}/><nav aria-label="Atlas navigation"><a href={atlasPath} aria-current={!textOnly&&!composition?'page':undefined}>Atlas overview</a><a href={`${atlasPath}text/`} aria-current={textOnly?'page':undefined}>Text account</a><a href="#case-index">Case index</a><a href="#pair-ledger">Distance ledger</a></nav></header>
    <main id="atlas-main" tabIndex={-1}>
      {optical ? <p className="atlas-specimen" role="note">Specimen C · a composition for review by Sami Belina, not the published Atlas. The model, every case, connection, route and calculation are the Atlas’s own; only the figure is composed differently. <a href={atlasPath}>Open the published Atlas</a></p> : null}
      <p className="atlas-warning"><strong>Synthetic experiment.</strong> Every case, source passage, tag and connection below is invented. These are not Sami’s investigations. The asterisk marks an experiment.</p>
      <header className="atlas-intro"><p className="atlas-kicker">Atlas of Inquiry / experimental semantic atlas</p><h1>What does being nearby allow us to conclude?</h1><p className="atlas-lead">Inspect the classification. Compare the accounts. Keep the limits visible.</p><p>This proof compares six fictional investigations. Producing Curiosity is Sami Belina’s applied human systems research and strategy portfolio; its real investigations remain separate from this demonstration.</p></header>
      <section aria-labelledby="model-title"><h2 id="model-title">An explicit spatial model</h2><p>Case-to-case dissimilarity is calculated from the declared tag rubric, then fitted into two dimensions. Page directions have no conceptual meaning. Rotation or reflection leaves the distances unchanged.</p><p>Similarity of questions is not equivalence of findings. A nearby case supplies no causal explanation; an explicit relationship can connect cases even when they are far apart. Guided reading order does not enter the distance calculation.</p><p>These weights and tags are illustrative design hypotheses, not validated measures of intellectual similarity. The five dimensions use Jaccard overlap: shared tags divided by all distinct tags. The weighted similarity is converted to a target dissimilarity; missing comparisons stop the layout rather than becoming zero.</p><ul className="atlas-weights">{dimensions.map(dimension=><li key={dimension}>{dimension}: {percent(account.weights[dimension])}</li>)}</ul>
        <p>Only investigations are plotted. Terms, evidence, methods and outcomes need a separately justified comparison model before they could share these distances.</p>
      </section>
      {!textOnly ? <section aria-labelledby="map-title"><h2 id="map-title">A geography of invented questions</h2><p>Letters identify entries; they are not steps or rankings. Use the full-size links in the case index to open an account. All markers have equal size. Lines show only separately explained relationships; an absent line does not establish that a pair is unrelated. Solid lines mark fictional documented dependencies; dashed lines mark interpretations. Arrowheads indicate the recorded direction, not causal effect.</p><div className="atlas-map-controls"><input id="atlas-tag-filter" type="checkbox"/><label htmlFor="atlas-tag-filter">Show only cases tagged “limits of signals” in the diagram</label><p>The text index remains complete. This filter hides markers without changing any coordinates or refitting the layout.</p>
          {optical ? <><input id="atlas-art" type="checkbox" defaultChecked/><label htmlFor="atlas-art">Show the art layer (the coloured sheaf behind the cases)</label>
            <fieldset className="atlas-routes"><legend>Mark a reading route by its order (an editorial choice; it draws no lines)</legend>
              <span><input id="atlas-route-none" type="radio" name="atlas-route" defaultChecked/><label htmlFor="atlas-route-none">No route</label></span>
              {markable.map((route,index)=><span key={route.id}><input id={`atlas-route-${index}`} type="radio" name="atlas-route"/><label htmlFor={`atlas-route-${index}`}>{route.title}</label></span>)}
            </fieldset></> : null}
          {optical ? <div className="atlas-mobile-choice"><input type="checkbox" id="atlas-enlarge"/><label htmlFor="atlas-enlarge">Enlarge the map to inspect the letters</label></div> : null}
          <figure className="atlas-figure"><div className="atlas-window" tabIndex={optical ? 0 : undefined} role={optical ? 'region' : undefined} aria-label={optical ? 'Map of the six fictional cases' : undefined}><svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="atlas-svg-title atlas-svg-desc" data-layout-digest={layout.inputDigest}>
            <title id="atlas-svg-title">Semantic layout of six fictional investigations</title><desc id="atlas-svg-desc">An approximate two-dimensional fit. Solid lines represent documented fictional sequences; dashed lines represent interpreted comparisons. Complete source accounts, distances, and limits follow as text.</desc>
            <defs><marker id="atlas-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="atlas-flow-arrowhead" d="M 1 1 L 9 5 L 1 9" fill="none" stroke="currentColor" strokeWidth="1.5"/></marker></defs>
            {optical ? <g className="atlas-art" aria-hidden="true">{sheaf(frame).map((curve,index)=><path key={index} d={curve.d} style={{stroke:curve.colour}} strokeWidth={span*.0022}/>)}</g> : null}
            {drawn.map(edge=>{
              const from=position(edge.fromId),to=position(edge.toId),distance=Math.hypot(to.x-from.x,to.y-from.y), inset=distance>radius*(optical?2.6:2)?radius*(optical?1.3:1)/distance:0
              return <line key={edge.id} data-map-edge={edge.id} data-visible-in-filter={cases.find(item=>item.id===edge.fromId)!.profile.question.includes('limits-of-signals')&&cases.find(item=>item.id===edge.toId)!.profile.question.includes('limits-of-signals')} className={`atlas-edge atlas-edge--${edge.status}`} data-type={edge.type} x1={from.x+(to.x-from.x)*inset} y1={-(from.y+(to.y-from.y)*inset)} x2={to.x+(from.x-to.x)*inset} y2={-(to.y+(from.y-to.y)*inset)} strokeWidth={span*(optical?.005:.003)} markerEnd={edge.directional?'url(#atlas-flow-arrow)':undefined}/>
            })}
            {cases.map(entry=>{const point=position(entry.id);return <g key={entry.id} data-map-node={entry.id} data-visible-in-filter={entry.profile.question.includes('limits-of-signals')}>{optical?<><circle className="atlas-node-halo" cx={point.x} cy={-point.y} r={radius*2.1}/><circle className="atlas-node-ring" cx={point.x} cy={-point.y} r={radius*1.45} strokeWidth={span*.002}/></>:null}<circle cx={point.x} cy={-point.y} r={radius}/><text x={point.x} y={-point.y} textAnchor="middle" dominantBaseline="central" fontSize={span*.027} aria-hidden="true">{identifier(entry.id)}</text></g>})}
            {optical ? markable.map((route,index)=><g key={route.id} className="atlas-route-marks" data-route={index} aria-hidden="true">{route.caseIds.map((id,order)=>{const point=position(id);return <g key={id}><circle cx={point.x+radius*1.75} cy={-point.y-radius*1.75} r={radius*.62} strokeWidth={span*.002}/><text x={point.x+radius*1.75} y={-point.y-radius*1.75} textAnchor="middle" dominantBaseline="central" fontSize={span*.02}>{order+1}</text></g>})}</g>) : null}
          </svg></div>{optical
            ? <figcaption className="atlas-figure-noted"><FigureNote label="Legend and how to read this figure"><p>Approximate semantic dissimilarity, not measured similarity, causal distance or evidential confidence. Orientation is arbitrary; no north, region boundary or quantitative contour is asserted. <a href="#pair-ledger">Read every pair and its distortion below</a>.</p>
            <ul className="atlas-legend">
              {drawnTypes.map(type=><li key={type}><span className="atlas-legend-swatch" data-type={type} aria-hidden="true"/>Colour: {typeLabels[type]}. {type==='informed'?'Solid with an arrowhead: documented within the fictional script.':'Dashed: an interpretation.'}</li>)}
              <li><span className="atlas-legend-ring" aria-hidden="true"/>A case. Every case is drawn the same size and brightness; none is more important.</li>
              <li><span className="atlas-legend-sheaf" aria-hidden="true"/>Art layer: a spectral sheaf built from the frame’s size alone. Where it passes, bends or brightens says nothing about any case, distance or relationship, and a crossing is not a connection.</li>
              <li><span className="atlas-legend-order" aria-hidden="true">1</span>A chosen reading route, by order only. It is an editorial sequence, not a distance or a cause.</li>
            </ul></FigureNote></figcaption>
            : <figcaption>Approximate semantic dissimilarity, not measured similarity, causal distance or evidential confidence. Orientation is arbitrary; no north, region boundary or quantitative contour is asserted. <a href="#pair-ledger">Read every pair and its distortion below</a>.</figcaption>}</figure>
        </div><p className="atlas-mobile-note">Use the full-size case index and distance accounts below. The diagram adds no information required for reading.</p>
      </section> : <section className="atlas-comparator"><h2>The same account, without spatial placement</h2><p>This comparator retains every case, classification, relationship, route and numerical layout diagnostic below. It omits only the spatial diagram and its filter. No reader comparison has been conducted.</p></section>}
      {comparison ? <CompareFrames baseline={layout} alternative={comparison} title={title}/> : null}
      <section id="case-index" aria-labelledby="case-title"><h2 id="case-title">Read the investigations</h2><nav aria-label="Fictional case index"><ul className="atlas-case-links">{cases.map(entry=><li key={entry.id}><a href={`#${entry.id}`}>{identifier(entry.id)} · {entry.title}</a></li>)}</ul></nav>
        {cases.map(entry=><article key={entry.id} id={entry.id} className="atlas-case" tabIndex={-1}><p className="atlas-kicker">{identifier(entry.id)} / Fictional investigation</p><h3>{entry.title}</h3><p><strong>Recorded observation:</strong> {entry.observation}</p><p><strong>Interpretation:</strong> {entry.interpretation}</p><p className="atlas-limit"><strong>Boundary:</strong> {entry.limitation}</p><blockquote>{entry.sourcePassage}</blockquote><details><summary>Inspect the classification of {entry.title}</summary><dl>{dimensions.map(dimension=><React.Fragment key={dimension}><dt>{dimension}</dt><dd>{entry.profile[dimension].join(' · ')}</dd></React.Fragment>)}</dl><p>The tags are author-assigned for this synthetic proof, not findings established by the source passage.</p></details><p><a href="#case-index">Return to case index ↑</a> · <a href="#pair-ledger">Inspect pair comparisons ↓</a></p></article>)}
      </section>
      <section id="explicit-links" aria-labelledby="links-title"><h2 id="links-title">Connections carry their own argument</h2><p>Relationship status is separate from semantic distance and from editorial approval. “Documented” below refers only to the invented script. A record’s availability does not establish that an interpretation is true.</p><ul className="atlas-account-list">{account.relationships.map(edge=><li key={edge.id} id={edge.id} data-relationship-status={edge.status}><p className="atlas-kicker">{edge.status==='documented'?'Documented within the fictional script':edge.status}{edge.status==='proposed'?' / excluded from drawn connections':''}</p><h3>{title(edge.fromId)} {edge.directional?'→':'↔'} {title(edge.toId)}</h3><p><strong>Type:</strong> {edge.type}. {edge.directional?'The arrow indicates the recorded preparation dependency, not causal effect.':'This comparison has no directional arrow.'}</p><p><strong>Rationale:</strong> {edge.rationale}</p><p><strong>Difference:</strong> {edge.difference}</p><p className="atlas-limit"><strong>Boundary:</strong> {edge.boundary}</p>{edge.sourcePassage?<blockquote>{edge.sourcePassage}</blockquote>:null}</li>)}</ul></section>
      <section id="pair-ledger" aria-labelledby="pairs-title"><h2 id="pairs-title">Why this distance—and what did the projection change?</h2><p>Every unordered pair appears once. The fit tries to approximate its target distance. A positive residual means the layout spreads the pair farther apart than requested; a negative residual means it compresses the pair. Neither sign is a finding about the cases. Three decimals expose arithmetic, not semantic certainty.</p>
        <ul className="atlas-pair-list">{layout.pairs.map(pair=><li key={`${pair.fromId}:${pair.toId}`}><details data-pair={`${pair.fromId}:${pair.toId}`}><summary>{title(pair.fromId)} ↔ {title(pair.toId)}</summary><p><strong>Target dissimilarity:</strong> {number(pair.targetDistance)}. <strong>Fitted distance:</strong> {number(pair.fittedDistance)}. <strong>Signed residual:</strong> {pair.signedResidual>0?'+':''}{number(pair.signedResidual)}.</p><p><strong>Classification rationale:</strong> {pair.rationale}</p><dl>{dimensions.map(dimension=><React.Fragment key={dimension}><dt>{dimension}</dt><dd>Tag overlap {number(pair.scores[dimension])} × weight {percent(account.weights[dimension])} = similarity contribution {number(pair.scores[dimension]*account.weights[dimension])}.</dd></React.Fragment>)}</dl><p>Similarity: {number(1-pair.targetDistance)}. Each case’s original account and limitation remain in the <a href="#case-index">case index</a>. Differences in tags describe the classification; equal scores do not establish equivalent observations or mechanisms.</p></details></li>)}</ul>
      </section>
      <section id="layout-record" aria-labelledby="record-title"><h2 id="record-title">Inspect the calculation record</h2><p>Raw stress: {number(layout.rawStress)}. Normalized stress: {layout.normalizedStress===null?'not estimable (zero denominator)':number(layout.normalizedStress)}. This is fitting error, not confidence, evidence quality or comprehension.</p><p>Selected restart converged: {layout.algorithm.converged?'yes':'no — treat the numerical fit as incomplete'}. A stopping condition does not establish a global optimum.</p><p>Algorithm: {layout.algorithm.name}, version {layout.algorithm.version}. The exact input digest, seeds, iteration limits, stopping tolerance, restarts, selected trace, coordinates and pair residuals are preserved in the downloadable record. The input download wraps the exact calculation arguments in its “input” field; the wrapper identifies it as illustrative.</p><p><a href={`${atlasPath}input.json`} download>Download synthetic classification input</a> · <a href={`${atlasPath}layout.json`} download>Download calculated layout</a></p><p className="atlas-digest">Input SHA-256: <code>{layout.inputDigest}</code></p><p>Display transformation: reflect y, translate into the SVG viewBox, and use one uniform viewport scale. Labels never move underlying coordinates. Filtering and disclosure do not run the calculation again.</p></section>
      <section id="guided-routes" aria-labelledby="routes-title"><h2 id="routes-title">Reading routes are a separate editorial choice</h2><ul className="atlas-account-list">{account.routes.map(route=><li key={route.id}><h3>{route.title}</h3><p>{route.rationale}</p><ol>{route.caseIds.map(id=><li key={id}><a href={`#${id}`}>{title(id)}</a></li>)}</ol></li>)}</ul></section>
      <section aria-labelledby="lexicon-title"><h2 id="lexicon-title">Working lexicon / deliberately unplotted</h2><ul className="atlas-account-list">{account.terms.map(term=><li key={term.id} id={term.id}><h3>{term.title}</h3><p>{term.definition}</p><p><strong>Boundary:</strong> {term.boundary}</p></li>)}</ul></section>
    </main>
    <footer className="atlas-footer"><p><a href={publicPath(inquirySpacePath)} aria-label={`${inquirySpaceTitle} — experimental`}>{inquirySpaceTitle}<span aria-hidden="true">*</span></a> — explore curiosity before explanation, outside this map’s geography.</p><p>Synthetic experiment · <a href={publicPath("/")}>Producing Curiosity home</a> · <a href="#atlas-main">Back to top ↑</a></p><ExperimentNote atlasProof/></footer>
  </div>
}
