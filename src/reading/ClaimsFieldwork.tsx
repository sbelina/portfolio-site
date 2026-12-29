import React from 'react'
import type { Investigation } from '../content/investigation'
import { publicPath } from '../public-path'

type Artifact = NonNullable<Investigation['artifacts']>[number]
const prompts: Record<string, string> = {
  'office-exchanges': 'Who needed what from the office?',
  'workload-record': 'What did I record alongside completed tasks?',
  'shared-routing': 'Which resources did I help develop?',
}
export const isFieldwork = (item: Artifact) => item.id === 'completion-guidance' || Object.hasOwn(prompts, item.id)

// Abstract marks only. The adjacent question and explanation carry the whole meaning.
function Paper({ index }: { index: number }) {
  return <svg className="pc-paper-study pc-material" viewBox="0 0 100 128" aria-hidden="true" focusable="false">
    <rect x="7" y="6" width="89" height="120" rx="5" fill="currentColor" opacity=".3"/>
    <rect x="3" y="2" width="89" height="120" rx="5" fill="var(--ink)" stroke="var(--muted)"/>
    <g fill="none" stroke="var(--paper)" strokeWidth="3">
      <path strokeWidth="6" d="M13 16H65"/>
      {index === 0 ? <>
        <path opacity=".44" d="M13 29H82M13 36H73M13 56H81M13 63H54M13 83H72M13 104H65"/>
        <path d="M13 48H48M13 75H37M13 96H54"/>
        <rect x="9" y="89" width="77" height="23" stroke="var(--paper)" strokeWidth="1" rx="6"/>
        <path stroke="var(--signal)" strokeWidth="3" d="M12 91H81"/>
      </> : index === 1 ? <>
        {[0, 1].map(i => <g key={i} transform={'translate(0 ' + i * 38 + ')'}>
          <circle cx="21" cy="37" r="10" fill="var(--paper)" strokeWidth="1"/>
          <text x="21" y="41" fill="var(--ink)" stroke="none" fontSize="12" textAnchor="middle">{i + 1}</text>
          <path strokeWidth="1" d="M31 37H42"/>
          <rect x="42" y="29" width="39" height="16" strokeWidth="1.5"/>
          <path opacity=".45" d="M42 53H80"/>
        </g>)}
        <path strokeDasharray="3 3" strokeWidth="1" d="M12 98H82"/>
        <path opacity=".45" d="M13 107H60"/>
      </> : <>
        <path opacity=".4" d="M13 31H81M13 41H73M13 51H81M13 83H50M13 108H67"/>
        <path d="M12 69H69M12 96H51M57 96H82" strokeWidth="12" stroke="var(--ramp-thermal-8)"/>
        <path d="M12 73H69M12 100H51M57 100H82" strokeWidth="4" stroke="var(--ramp-thermal-7)"/>
        <path strokeWidth="1" stroke="var(--ramp-silver-0)" d="M13 71H66M13 98H48M58 98H79"/>
      </>}
    </g>
  </svg>
}

/** The same request is compared across two assignments. The other trace
 * returns to the customer when a discrepancy sends work back around. */
function RequestTrace({ item }: { item: Artifact }) {
  if (!item.steps?.length) return null
  const routing = item.id === 'shared-routing'
  const List = routing ? 'ul' : 'ol'
  return <div className="pc-request">
    <p className="pc-request-origin">{routing ? 'The same request, two assignments' : 'How a request could come back'}</p>
    {routing && <svg className="pc-routing-fork" viewBox="0 0 320 38" preserveAspectRatio="none" aria-hidden="true">
      {[80, 240].map(x => <g key={x}>
        {[0, 4, 8].map(i => <path key={i} d={`M160 0 C160 ${12+i} ${x} ${18-i} ${x} 38`}/>)}
      </g>)}
    </svg>}
    <List role="list" className={routing ? 'pc-routing' : 'pc-repeat'}>
      {item.steps.map((step, i) => <li key={step.title}>
        <strong>{step.title}</strong> {step.text}
        {!routing && i === 0 && <span className="pc-check-window">Before physical return · photo review</span>}
      </li>)}
    </List>
  </div>
}

export function ClaimsFieldwork({ artifacts, id }: { artifacts: Investigation['artifacts']; id: string }) {
  const item = artifacts?.find(record => record.id === id)
  if (!item?.table) return null
  const papers = id === 'completion-guidance'
  const service = id === 'office-exchanges'
  const pairs = <dl>{item.table.rows.map(([term, question, choice], i) => <div key={term}>
    <dt>{papers ? <><Paper index={i}/><span>{term}</span></> : term}</dt>
    <dd>{choice ? <><span className="pc-fieldwork-question">{question}</span> {choice}</> : question}</dd>
  </div>)}</dl>
  return <section id={'artifact-' + id} className="pc-fieldwork" data-study={id} aria-labelledby={'artifact-' + id + '-title'}>
    <h3 id={'artifact-' + id + '-title'}>{item.title}</h3>
    {item.intro && <p>{item.intro}</p>}
    {item.steps && <RequestTrace item={item}/>}
    {papers ? pairs : <details open={service}>
      <summary>{prompts[id]}</summary>
      {service && <p className="pc-support">Claims administrative support</p>}
      {pairs}
    </details>}
    <p className="pc-fieldwork-key">{item.label}</p>
    {item.note && <p>{item.note}</p>}
    {papers && <a href="#blueprint">Follow a correction through the service blueprint</a>}
    {id === 'shared-routing' && <p className="pc-fieldwork-next">
      <a href={publicPath('/investigations/knowledge-binder/')}>How the team organized the binder</a>
      <a href={publicPath('/investigations/operational-friction/')}>What I automated and what needed judgment</a>
    </p>}
  </section>
}
