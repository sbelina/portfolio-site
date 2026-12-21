import { InquiryPlate, sourceTypes } from '../design/InquiryPlate'
import { artifacts as artifactLinks } from '../content/portfolio'
import { changeInPlace } from '../components/localSelection'
import type { Investigation } from '../content/investigation'
import React, { useEffect, useState } from 'react'

/** Alternatives share a record and a reading order. No script shows both readings. */
function Pair({ title, choices, children }: {
  title: string; choices: [string, string]; children: (second: boolean) => React.ReactNode
}) {
  const [selected, select] = useState<boolean | null>(null)
  useEffect(() => select(false), [])
  return <div className="pc-study pc-night" data-surface="observatory">
    <p className="study-kind">Conceptual study · {title}</p>
    {selected === null ? choices.map((choice, i) => <div key={choice}><strong>{choice}</strong>{children(!!i)}</div>) : <>
      <div className="study-controls" role="group" aria-label={title}>
        {choices.map((choice, i) => <button type="button" key={choice} aria-pressed={selected === !!i} onClick={e => changeInPlace(e.currentTarget, () => select(!!i))}>{choice}</button>)}
      </div>
      <div aria-live="polite">{children(selected)}</div>
    </>}
  </div>
}

/** Answer combinations are deliberately independent. Nothing is scored. */
export function TrustStudy() {
  const [agree, agreement] = useState(true)
  const [strong, influence] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const answer = (label:string, choices:string[], value:boolean, set:(next:boolean)=>void) =>
    <fieldset className="case-visual-controls"><legend>{label}</legend>
      {choices.map((choice,i) => <label key={choice}><input type="radio" name={label} checked={value === !!i} onChange={() => set(!!i)}/>{choice}</label>)}
    </fieldset>
  return <>
    <div className="pc-study pc-night" data-surface="observatory">
      <p>Imagine a company keeps its promises.</p>
      {ready && <>
        {answer('Agreement', ['Disagree','Agree'], agree, agreement)}
        {answer('Reported influence on trust', ['Little','Strong'], strong, influence)}
      </>}
      <TrustPoint agree={agree} strong={strong}/>
    </div>
    <details className="response-table"><summary>Compare all four pairs</summary>
      <table><caption>Illustrative responses to one statement</caption>
        <thead><tr><th scope="col">Agreement</th><th scope="col">Reported influence</th></tr></thead>
        <tbody>{['Agree','Disagree'].flatMap(a => ['Little','Strong'].map(b => <tr key={a+b}><td>{a}</td><td>{b}</td></tr>))}</tbody>
      </table>
      <p>Either position can coexist with either degree of reported influence.</p>
    </details>
  </>
}

function TrustPoint({agree,strong}:{agree:boolean;strong:boolean}) {
      const x = agree ? 334 : 66
      const y = strong ? 34 : 158
      return <>
        <div className="study-ends"><span>Agreement · {agree ? 'yes' : 'no'}</span><span>Influence · {strong ? 'strong' : 'little'}</span></div>
        <svg viewBox="0 0 400 192" aria-hidden="true" fill="none">
          <path d="M30 10V178H388" stroke="currentColor"/>
          {Array.from({ length: 25 }, (_, i) => <path key={i} stroke={`hsl(${192+i*5} 88% 71%)`}
            d={`M30 ${y} Q${x/2} ${y+(i-12)*5} ${x} ${y} Q${x+(i-12)*5} ${(y+178)/2} ${x} 178`}/>)}
          <circle cx={x} cy="178" r="6" fill="currentColor"/>
          <circle cx="30" cy={y} r="6" fill="currentColor"/>
          <circle cx={x} cy={y} r="9" fill="var(--signal)"/>
        </svg>
        <p>Across · disagreement to agreement. Up · little to strong reported influence.</p>
        <p role="status" aria-atomic="true" className="study-lead">{agree ? 'I agree.' : 'I disagree.'} {strong ? 'It shapes my trust.' : 'It barely affects my trust.'}</p>
        <p>Imagined answers. Neither answer establishes a cause or represents a respondent.</p>
      </>
}

export function ReviewStudy() {
  return <Pair title="Set the scope of review" choices={['Check the code', 'Evaluate the states']}>{human => <>
    <InquiryPlate slug="accessibility-ai" active={human} caption={false}/>
    <div className="study-ends"><span>■ Focus</span><span>● Break</span></div>
    <div className="review-scope">
      <span aria-current={!human}>Code restored</span>
      <span aria-current={human}>Perception unresolved</span>
    </div>
    <p className="study-lead">{human ? 'Can people tell the states apart?' : 'Was the removed code restored?'}</p>
    <p>{human ? 'Open. Both states had text labels. A developer’s simulation raised a concern. Ask people with relevant visual differences to identify the active state as it changes.'
      : 'Yes. The accessibility agent restored the code. That check leaves perception unresolved.'}</p>
    <p>Conceptual reconstruction. A check marks the restored code. The square and circle identify the two states under review. This drawing does not simulate anyone’s vision or establish a violation.</p>
  </>}</Pair>
}

function Measures({ figures }: { figures: Investigation['figures'] }) {
  const app = figures?.find(f => f.unit === 'SUS')
  const wider = figures?.find(f => f.unit === 'NPS')
  if (!app || !wider) return null
  return <Pair title="Same five participants" choices={['App usability', 'Program recommendation']}>{program => <>
    <details><summary>What could the screen still tell us?</summary>
      <p>Retrospective reading · Start with the assigned task. Follow the gesture to the screen it exposed. Look for the same search pattern in another session.</p>
      <p>With unreliable audio, I could locate a search for answers the interface did not provide. The gesture alone could not tell me why someone might leave the program. Marketing analytics pursued that question separately.</p>
    </details>
    <InquiryPlate slug="telematics" active={program} caption={false}/>
    <div className="study-scales">
      {[app, wider].map(figure => <div key={figure.id} aria-current={figure === (program ? wider : app)}>
        <strong>{figure.unit} {figure.value.replace('~', '≈ ')}</strong>
        <span>{figure.label}</span>
        {figure.qualifier && <span>{figure.qualifier}</span>}
      </div>)}
    </div>
    <p>{program ? 'Program recommendation uses a scale from −100 to 100. What about the wider program would you investigate?' : 'App usability uses a scale from 0 to 100. Would you recommend the program on that evidence alone?'}</p>
    <details><summary>Read both measures with their limits</summary>
      <table><caption>Same five people · small sample</caption>
        <thead><tr><th>Question</th><th>Result</th><th>Limit</th></tr></thead>
        <tbody>{[app,wider].map((f,i)=><tr key={f.id}><td>{f.label}</td><td>{f.unit} {f.value.replace('~','≈ ')}</td><td>{i?'Reported willingness, not a reason for leaving.':'Rates the app, not the wider program.'}</td></tr>)}</tbody>
      </table>
      <a href="#method">How I recovered the observations</a>
    </details>
    <p>Five people. Different scales. Subtracting the scores would be meaningless. Neither explains attrition.</p>
  </>}</Pair>
}

function Shortcut() {
  return <Pair title="Decide what to repeat" choices={['Enter each field', 'Apply a shortcut']}>{apply => <>
    <InquiryPlate slug="operational-friction" active={apply} caption={false}/>
    <div className="study-ends"><span>{apply ? 'Shortcut' : 'Repeated text'}</span><span>2 security inputs · 3 choices</span></div>
    <p className="study-lead">{apply ? 'One shortcut. Five inputs still belong to a person.' : 'Which parts can stay the same?'}</p>
    <details><summary>Which entries still require a decision?</summary>
      <p>Illustrative progression · Enter each field by hand. Try carrying over a single repeated phrase. Then apply the reusable text together. At every level, stop for the secure inputs, make the selections and review the entry.</p>
      <p>These are ways to inspect the work. The middle step has no separate timing. A faster entry does not measure the entire transaction.</p>
    </details>
    <p>Text A stands for repeated entries. The example gives no estimate of time saved. Two security inputs (squares), three choices (circles) and final review stay with the person. Which fields would need fresh judgment on another form?</p>
  </>}</Pair>
}

const sources = sourceTypes
function Binder({ artifacts }: { artifacts: Investigation['artifacts'] }) {
  const contents = artifacts?.find(a => a.id === 'sources-to-binder')?.steps?.find(step => step.by === 'me' && step.text?.includes('new-hire support'))?.text
  return <Pair title="Find support for a new hire" choices={['Search by source', 'Organize by task']}>{task => <>
    <InquiryPlate slug="knowledge-binder" active={task} caption={false}/>
    <div className="study-sources" data-task={task}>{sources.map(source => <span key={source}>{source}</span>)}</div>
    {task && contents && <div className="study-index">{contents.split(', ').map(section =>
      <span key={section} aria-current={section === 'new-hire support'}>{section}</span>)}</div>}
    <p className="study-lead">{task ? 'New hire support' : 'Where was that answer?'}</p>
    <p>{task ? 'One of nine sections in a shared binder. Who would you ask to check whether the instructions still hold?' : 'Six kinds of source. Which would you search if you knew the task but had never seen the instructions?'}</p>
    <details><summary>Who keeps the answer current?</summary>
      <p>Illustrative lookup · Begin with the task of helping a new hire. Instead of remembering which colleague sent an email, open the new-hire section. The team maintains the binder and gives it to each new administrative hire. Time to proficiency was not measured.</p>
    </details>
    <p>Conceptual regrouping. The record establishes provision, without tracking use or the origin of each answer.</p>
  </>}</Pair>
}

function Tags() {
  return <Pair title="Retrieve the first quarter" choices={['Match q1_2020', 'Reconcile spellings']}>{join => <>
    <InquiryPlate slug="knowledge-publishing" active={join} caption={false}/>
    <div className="study-tags" data-joined={join}>{['q1_2020', 'q1, 2020'].map(tag =>
      <span key={tag}><code>{tag}</code><small>{join || tag === 'q1_2020' ? 'Included' : 'Missed'}</small></span>)}</div>
    <p className="study-lead">{join ? 'One period. Both spellings found.' : 'One spelling drops out.'}</p>
    <p>{join ? 'You treated these two forms as equivalent. Would a project named for that quarter belong in the same category?' : 'An exact match misses the comma variant even when a reader understands both.'}</p>
    <details><summary>From a search term to a reporting rule</summary>
      <p>A quarterly project and a calendar quarter can share a name. I checked the exported tags and condensed the distinctions into a reference the team kept. The team approved changes. Two colleagues and I separately audited the resources.</p>
    </details>
    <details><summary>Read the matching rule</summary>
      <table><caption>Illustrative first-quarter lookup</caption>
        <thead><tr><th>Tag</th><th>Exact</th><th>Reconciled</th></tr></thead>
        <tbody><tr><td>q1_2020</td><td>Included</td><td>Included</td></tr><tr><td>q1, 2020</td><td>Missed</td><td>Included</td></tr></tbody>
      </table>
      <p>The punctuation differs. Group them only when both tags identify the reporting period.</p>
    </details>
    <p>Illustrative query using recorded variants. The team approved the actual metadata changes. Coverage of people in the materials required a separate audit.</p>
  </>}</Pair>
}

export function InquiryStudy({ slug, narrative }: { slug?: string; narrative: Investigation }) {
  const target = slug && artifactLinks[slug]
  const operation = operationFor(slug, narrative)
  if (!target || !operation) return null
  return <section id={target.anchor} aria-label={target.label} className="case-operation">
    <h3>{target.label}</h3>
    {operation}
  </section>
}

function operationFor(slug: string | undefined, narrative: Investigation) {
  switch (slug) {
    case 'telematics': return <Measures figures={narrative.figures}/>
    case 'operational-friction': return <Shortcut/>
    case 'knowledge-binder': return <Binder artifacts={narrative.artifacts}/>
    case 'knowledge-publishing': return <Tags/>
    default: return null
  }
}
