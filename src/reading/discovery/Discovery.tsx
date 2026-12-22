import { useSelection } from './selection'
import { families, requests, records, contrasts } from './examples'
import React, { useEffect, useRef, useState, type ReactNode } from 'react'
import { changeInPlace } from '../../components/localSelection'
import { publicPath } from '../../public-path'

// The Studio worker and static renderer share the reading without bundling browser assets.
type LoadInstrument = () => Promise<typeof import('./instrument.js')>
export const DiscoveryLoader = React.createContext<LoadInstrument | null>(null)

type Props = { slug?: string | null; collection?: boolean; children: ReactNode }

// Keep the published reading intact, including on script failure. Only the two
// reviewed cases load this enhancement. Native links stay in the reading scope.
export function Discovery({ slug, collection = false, children }: Props) {
  if (slug !== 'brand-research' && slug !== 'enterprise-ai') return <>{children}</>
  return <Instrument key={slug} slug={slug} collection={collection}>{children}</Instrument>
}

function Instrument({ slug, collection, children }: Required<Props>) {
  const load = React.useContext(DiscoveryLoader)
  const link = useSelection()?.link
  const ref = useRef<HTMLDivElement>(null)
  const overview = useRef<HTMLDetailsElement>(null)
  const [mode, setMode] = useState<'static' | 'interactive' | 'reading'>('static')
  const ready = mode !== 'static'
  const enterprise = slug === 'enterprise-ai'
  const path = collection ? publicPath('/investigations/' + slug + '/') : ''

  useEffect(() => {
    if (!load) return
    const host = ref.current!
    const original = overview.current!
    let disposed = false
    let cleanup: (() => void) | undefined
    load().then(({ mount }) => {
      if (disposed) return
      // Preserve a trace opened while the optional drawing was in flight.
      const active = document.activeElement
      const anchor = active instanceof HTMLElement && original.contains(active)
        ? active : original.querySelector<HTMLElement>(':scope details[open] > summary, :target')
      cleanup = mount(host, enterprise, collection, link)
      if (anchor) changeInPlace(anchor, () => setMode('reading'))
      else {
        original.open = false
        setMode('interactive')
      }
    }).catch(() => { if (!disposed) original.open = true })
    return () => { disposed = true; cleanup?.() }
  }, [enterprise, collection, load, link])

  return <div className="pc-discovery" data-case={slug} data-ready={ready || undefined}>
    <div className="pc-instrument" ref={ref}>
      <a slot="continue" href={collection ? path : '#contribution'}>{collection ? 'Read the case study' : 'Contribution and scope'} →</a>
      <a slot="source" href={path + '#how-i-know'}>Sources and attribution →</a>
      <a slot="activity" href={path + (enterprise ? '#proposals-title' : '#ask-differently-title')}>
        {enterprise ? 'Check a grouping against a request' : 'Compare the survey questions'} →
      </a>
    </div>
    <details ref={overview} className="pc-discovery-record" open>
      <summary>{collection ? 'Problem, role and outcome' : 'Case summary'}</summary>
      <div className="pc-discovery-text">
        {children}
        {mode !== 'interactive' && (enterprise ? <>
          <p>38 proposals and eight challenges are documented. The following requests and groupings are invented. A directory and a locator both help someone find a source. A glossary explains a term.</p>
          <details><summary>Trace the 38 examples through eight challenges</summary>
            {families.map(([,job,reason], g) => <section key={job}><h2>{job}</h2><p>{reason} {contrasts[g][1]}</p>
              <ul>{records.filter(r => r.g === g).map(r => <li key={r.id}>{String(r.id + 1).padStart(2,'0')} · {r.word} — {requests[g][r.j]}</li>)}</ul>
            </section>)}
          </details>
        </> : <>
          <p>“This company keeps its promises.” Agreement and reported influence can vary independently. Self-reports cannot establish causation.</p>
          <ul>{['I agree.', 'I disagree.'].flatMap(a => ['It shapes my trust.', 'It barely affects my trust.'].map(b => <li key={a+b}>{a} {b}</li>))}</ul>
          <p>Four illustrative pairings. These are possible answers, not survey data.</p>
        </>) }
      </div>
    </details>
  </div>
}
