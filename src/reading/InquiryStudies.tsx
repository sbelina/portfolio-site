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
  return <Pair title="Hold agreement steady" choices={['Little influence', 'Strong influence']}>{strong => <>
    <div className="study-ends"><span>Agreement · fixed</span><span>Influence · {strong ? 'strong' : 'little'}</span></div>
    <svg viewBox="0 0 400 150" aria-hidden="true" fill="none">
      {Array.from({ length: 25 }, (_, i) => <path key={i} stroke={`hsl(${192+i*5} 88% 71%)`}
        d={`M20 75 Q160 ${i*5} 200 75 T380 ${strong ? 32 : 118}`}/>)}
      <circle cx="20" cy="75" r="7" fill="currentColor"/>
      <path d="M20 75 Q160 60 200 75 T380 32" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4"/>
      <circle cx="380" cy="32" r="8" stroke="currentColor" strokeWidth="2"/>
      <circle cx="380" cy={strong ? 32 : 118} r="5" fill="var(--signal)"/>
    </svg>
    <p className="study-lead">I agree. {strong ? 'It shapes my trust.' : 'It barely affects my trust.'}</p>
    <p>Imagined answers to the two questions. {strong ? 'Would an example of poor service change that answer?' : 'What else carries more weight?'}</p>
    <p>Neither answer establishes a cause or represents a respondent.</p>
  </>}</Pair>
}

export function ReviewStudy() {
  return <Pair title="Set the scope of review" choices={['Check the code', 'Evaluate the states']}>{human => <>
    <div className="study-aperture" data-expanded={human}>
      <span>Focus</span><span>Break</span>
    </div>
    <div className="review-scope">
      <span aria-current={!human}>Code restored</span>
      <span aria-current={human}>Perception unresolved</span>
    </div>
    <p className="study-lead">{human ? 'Can people tell the states apart?' : 'Was the removed code restored?'}</p>
    <p>{human ? 'Open. Both states had text labels. A developer’s simulation raised a concern. Ask people with relevant visual differences to identify the active state as it changes.'
      : 'Yes. The accessibility agent restored the code. That check leaves perception unresolved.'}</p>
    <p>The outline marks the question under review. This drawing does not simulate anyone’s vision or establish a violation.</p>
  </>}</Pair>
}

function Measures({ figures }: { figures: Investigation['figures'] }) {
  const app = figures?.find(f => f.unit === 'SUS')
  const wider = figures?.find(f => f.unit === 'NPS')
  if (!app || !wider) return null
  return <Pair title="Same five participants" choices={['App usability', 'Program recommendation']}>{program => <>
    <div className="study-people" aria-hidden="true">{[1,2,3,4,5].map(i => <i key={i}/>)}</div>
    <div className="study-scales">
      {[app, wider].map(figure => <div key={figure.id} aria-current={figure === (program ? wider : app)}>
        <strong>{figure.unit} {figure.value.replace('~', '≈ ')}</strong>
        <span>{figure.label}</span>
        {figure.qualifier && <span>{figure.qualifier}</span>}
      </div>)}
    </div>
    <p>{program ? 'What about the wider program would you investigate?' : 'Usability concerns the app. Would you recommend the program on that evidence alone?'}</p>
    <p>Different scales. Subtracting the scores would be meaningless. Neither explains attrition.</p>
  </>}</Pair>
}

function Shortcut() {
  return <Pair title="Decide what to repeat" choices={['Enter each field', 'Apply a shortcut']}>{apply => <>
    <div className="study-entry" data-applied={apply} aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => <i key={i}/>)}<b/><b/><em/><em/><em/>
    </div>
    <div className="study-ends"><span>{apply ? 'Shortcut' : 'Repeated text'}</span><span>2 security inputs · 3 choices</span></div>
    <p className="study-lead">{apply ? 'One shortcut. Five inputs still belong to a person.' : 'Which parts can stay the same?'}</p>
    <p>Lines stand for repeated text, with no count or time implied. Two security inputs (squares), three choices (circles) and final review stay with the person. Which fields would need fresh judgment on another form?</p>
  </>}</Pair>
}

const sources = ['Email', 'Print', 'Training', 'Documents', 'Spreadsheets', 'Templates']
function Binder({ artifacts }: { artifacts: Investigation['artifacts'] }) {
  const contents = artifacts?.find(a => a.id === 'sources-to-binder')?.steps?.find(step => step.by === 'me' && step.text?.includes('new-hire support'))?.text
  return <Pair title="Find support for a new hire" choices={['Search by source', 'Organize by task']}>{task => <>
    <div className="study-sources" data-task={task}>{sources.map(source => <span key={source}>{source}</span>)}</div>
    {task && contents && <div className="study-index">{contents.split(', ').map(section =>
      <span key={section} aria-current={section === 'new-hire support'}>{section}</span>)}</div>}
    <p className="study-lead">{task ? 'New hire support' : 'Where was that answer?'}</p>
    <p>{task ? 'One of nine sections in a shared binder. Who would you ask to check whether the instructions still hold?' : 'Six kinds of source. Which would you search if you knew the task but had never seen the instructions?'}</p>
    <p>Conceptual regrouping. The record establishes provision, without tracking use or the origin of each answer.</p>
  </>}</Pair>
}

function Tags() {
  return <Pair title="Retrieve the first quarter" choices={['Match q1_2020', 'Reconcile spellings']}>{join => <>
    <div className="study-tags" data-joined={join}>{['q1_2020', 'q1, 2020'].map(tag =>
      <span key={tag}><code>{tag}</code><small>{join || tag === 'q1_2020' ? 'Included' : 'Missed'}</small></span>)}</div>
    <p className="study-lead">{join ? 'One period. Both spellings found.' : 'One spelling drops out.'}</p>
    <p>{join ? 'You treated these two forms as equivalent. Would a project named for that quarter belong in the same category?' : 'An exact match misses the comma variant even when a reader understands both.'}</p>
    <p>Illustrative query using recorded variants. The team approved the actual metadata changes. Coverage of people in the materials required a separate audit.</p>
  </>}</Pair>
}

export function InquiryStudy({ slug, narrative }: { slug?: string; narrative: Investigation }) {
  switch (slug) {
    case 'telematics': return <Measures figures={narrative.figures}/>
    case 'operational-friction': return <Shortcut/>
    case 'knowledge-binder': return <Binder artifacts={narrative.artifacts}/>
    case 'knowledge-publishing': return <Tags/>
    default: return null
  }
}
