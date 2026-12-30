import { SpiralThread } from './SpiralThread'
import { foldFor } from '../construction/reading-thread'
import { ExternalArrow } from '../design/ExternalArrow'
import { InquiryPlate } from './InquiryPlate'
import { Packet } from './Packet'
import { flushSync } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
import { artifacts } from '../content/portfolio'
import { changeInPlace, plainActivation, rememberReading, useReadingReturn } from '../components/localSelection'
import { rampCss } from '../construction/materials'
import { CaseThumb } from './CaseFigures'
import { CaseStatus } from '../reading/CaseStatus'
import { caseLabel, caseNames, selectedSlugs, type InvestigationSummary } from '../content/primary-evidence'
import { plainText, Stressed } from '../content/emphasis'
import { publicPath } from '../public-path'
import { FigureNote } from './FigureNote'

export type Inquiry = { slug: string; path: string; discovery: string; tension: string }

const studies = {
  'enterprise-ai': 'Separate paths gather around common bends. Proposals can address a shared challenge without being identical.',
  'claims-operations': 'The strands cross and change order. In the investigation, the timing of verification changes.',
  'accessibility-ai': 'Successive loops leave a space open. The automated check and the question for a human reviewer have different boundaries.',
  'brand-research': 'Two waves share a rhythm and separate into different paths. Agreement and reported influence on trust were asked about separately.',
  'civic-service': 'Several paths gather into one sequence. The information is rearranged around the steps a resident takes.',
}

// A family of ruled curves. Only the parameter of the drawing varies.
// Never infer case attributes or connections from a strand, hue or crossing.
export function Filaments({ slug, explain = false }: { slug: string; explain?: boolean }) {
  const note = <p>{studies[slug as keyof typeof studies]} The curves are expressive. Their number and colour carry no measurements.</p>
  return <figure className="pc-filaments">
    <svg viewBox="0 0 600 450" aria-hidden="true" fill="none" strokeWidth="1.6">
      {Array.from({ length: 57 }, (_, n) => {
        const t = n / 56
        const stroke = rampCss('spectral', .16 + t * .8)
        if (slug === 'accessibility-ai') return <ellipse key={n} stroke={stroke}
          cx={300 + 50 * Math.sin(2 * Math.PI * t)} cy="225" rx="202" ry={68 + 35 * t}
          transform={`rotate(${180 * t} 300 225)`}/>
        // Two phase-shifted families. Their offsets illustrate separation,
        // never the relative strength or direction of a survey response.
        if (slug === 'brand-research') return [1, -1].map(sign => {
          const y = 225 + sign * (28 + 126 * t)
          const bend = sign * (225 - 144 * t)
          return <path key={n * 2 + (sign + 1) / 2} d={`M4 ${y} C200 ${y - bend * 2} 400 ${y + bend * 2} 596 ${y}`}
            stroke={sign === 1 ? stroke : rampCss('spectral', .96 - t * .8)}/>
        })
        if (slug === 'enterprise-ai') return <path key={n} stroke={stroke}
          d={`M6 ${28 + 392*t} C188 ${35+380*t} 154 ${225+174*Math.sin(t*6.28)} 302 225 S468 ${128+194*t} 594 ${160+130*t}`}/>
        const d = slug === 'civic-service'
          ? `M0 ${16 + 415 * t} C218 ${-24 + 430 * t} 154 ${378 - 420 * t} 331 220 S486 ${228 - 25 * t} 600 ${276 - t * 92}`
          : `M0 ${40 + 335 * t} C235 ${-102 + 720 * t} 375 ${578 - 745 * t} 600 ${405 - 335 * t}`
        return <path key={n} d={d} stroke={stroke}/>
      })}
    </svg>
    {explain ? <figcaption>{note}</figcaption> : <FigureNote label="About this construction">{note}</FigureNote>}
  </figure>
}

// The same professional record supports the close reading and the four-case overview.
export function ProfessionalReading({ entry, inquiry }: { entry: InvestigationSummary; inquiry?: Inquiry }) {
  return <>
    {entry.visual && entry.composition ? <div className="pc-case-mark"><CaseThumb composition={entry.composition} left={plainText(entry.visual.left)} right={plainText(entry.visual.right)} slug={entry.slug}/></div> : null}
    <h3 className="pc-selected-descriptor">{entry.descriptor ?? caseLabel(entry.slug) ?? plainText(entry.title)}</h3>
    <p className="pc-selected-title" style={entry.slug ? { viewTransitionName: `case-${entry.slug}` } as React.CSSProperties : undefined}><Stressed text={entry.title} heading/></p>
    <p><Stressed text={entry.summary}/></p>
    {entry.status ? <p className="pc-selected-status"><CaseStatus status={entry.status}/></p> : null}
    <p className="pc-selected-links">
      <a href={publicPath(entry.path)} data-count="case-open" data-count-detail={entry.slug}>Read the case study: {(entry.slug && caseNames[entry.slug]) ?? plainText(entry.title)}</a>
      {entry.slug && (entry.slug === 'enterprise-ai' || selectedSlugs.some(slug => slug === entry.slug)) ? <a href={publicPath(entry.path + '#how-i-knew')}>How I knew<span className="pc-sr-only"> · {caseNames[entry.slug]}</span></a> : null}
    </p>
    {inquiry && entry.brief ? <div className="pc-inquiry-depth">
      <details><summary>My part</summary><p><Stressed text={entry.brief.call}/></p></details>
      <details><summary>What I drew on</summary><p><Stressed text={entry.brief.evidence}/></p></details>
    </div> : null}
  </>
}

// Native links still handle entry, the overview, modified clicks and no-script reading.
// Turning between featured cases is local. Keep any existing deep link truthful
// without navigating to the article or adding a Back stop for every turn.
export function SelectedInquiries({ items, records, thread }: { items: Inquiry[]; records?: readonly InvestigationSummary[]; thread?: boolean }) {
  const region = useRef<HTMLElement>(null)
  const [local, select] = useState<string>()
  const [announcement, announce] = useState('')
  // The first article and direct fragments can be visited without a prior switch.
  const requested = () => {
    const id = location.hash.match(/^#(?:inquiry|finding)-(.+)$/)?.[1]
    if (records && id && items.some(item => item.slug === id)) return id
    return history.state?.inquiry ?? (records ? items[0]?.slug : undefined)
  }
  useEffect(() => {
    const sync = () => {
      select(requested())
      announce('')
    }
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])
  const selected = items.find(item => item.slug === local)
  useEffect(() => {
    // A deliberate hero link can target a currently hidden article. Expose
    // it before native fragment positioning, without overriding the link.
    if (!selected) return
    const entry = document.querySelector<HTMLAnchorElement>('.pc-inquiry-entry')
    if (!entry) return
    const reveal = (event: MouseEvent) => {
      if (plainActivation(event)) flushSync(() => select(entry.hash.slice('#inquiry-'.length)))
    }
    entry.addEventListener('click', reveal)
    return () => entry.removeEventListener('click', reveal)
  }, [selected])
  useReadingReturn(region, typeof window !== 'undefined' && local === requested())
  const choose = (event: React.MouseEvent<HTMLAnchorElement>, item: Inquiry, index: number) => {
    if (!plainActivation(event)) return
    event.preventDefault()
    const link = event.currentTarget
    if (link.hasAttribute('aria-current')) return
    const fragment = /^#(inquiry|finding)-/.test(location.hash) ? link.hash : undefined
    history.replaceState({ ...history.state, inquiry: item.slug }, '', fragment)
    changeInPlace(link, () => {
      select(item.slug)
      announce(`${index + 1} of ${items.length} · ${caseNames[item.slug]}. ${plainText(item.discovery)}`)
    }, records ? undefined : () => document.getElementById('inquiry-' + item.slug)?.querySelector('nav a[aria-current]') ?? null)
  }
  if (!items.length) return null
  if (records) return <section ref={region} className="hire-stories" aria-label="Selected inquiries" data-reading-scope="featured" onClick={rememberReading}>
    {thread && <SpiralThread fold={foldFor(selected?.slug)}/>}
    <nav aria-label="Choose an inquiry">
      {items.map((item, n) => <a key={item.slug} href={'#inquiry-' + item.slug} onClick={event => choose(event, item, n)}
        aria-current={selected === item ? 'location' : undefined}>{['Claims', 'Vote Huntsville', 'Customer Trust', 'AI accessibility'][n]}</a>)}
      {local && <button onClick={e => changeInPlace(e.currentTarget, () => {
        history.replaceState({ ...history.state, inquiry: 'all' }, '', /^#(inquiry|finding)-/.test(location.hash) ? '#selected-work' : undefined)
        select('all')
        announce('All four summaries')
      })} aria-pressed={!selected}>Read all four</button>}
    </nav>
    <span className="pc-sr-only" role="status">{announcement}</span>
    {items.map(item => {
      const entry = records.find(r => r.slug === item.slug)
      const claims = item.slug === 'claims-operations'
      const artifact = artifacts[item.slug]
      return <article key={item.slug} id={'inquiry-' + item.slug} hidden={!!selected && selected !== item} tabIndex={-1}>
        <div><h3 id={'finding-' + item.slug} style={{ viewTransitionName: 'case-' + item.slug }}>{claims ? 'The paperwork arrived. Was it complete?' : <Stressed text={item.discovery}/>}</h3>
          <p>{claims ? 'An adjuster could release payment on receipt. A missing requirement might surface only when the salvage partner checked the paperwork.' : artifact?.invite?.[0] ?? item.tension}</p>
          <p><a href={publicPath(item.path)}>Read the case study · {caseNames[item.slug]}</a></p>
          {artifact && <p><a href={publicPath(item.path + '#' + artifact.anchor)}>{artifact.label} <ExternalArrow/></a></p>}
          {entry?.brief && <details><summary>My part and evidence</summary><p><Stressed text={entry.brief.call}/></p><p><Stressed text={entry.brief.evidence}/></p>
            <a href={publicPath(item.path + '#how-i-know')}>Sources and limits</a></details>}
        </div>
        {claims ? <Packet/> : <InquiryPlate slug={item.slug}/>}
      </article>
    })}
  </section>
  return <section className="pc-inquiries" aria-label="Selected inquiries" ref={region} data-local={selected?.slug} onClick={rememberReading}>
    <span className="pc-sr-only" role="status" aria-atomic="true">{announcement}</span>
    <ul className={records ? 'pc-selected-list' : 'pc-study-list'}>{items.map((item, index) => {
      const finding = item.slug === 'enterprise-ai' ? '#how-i-knew' : item.slug === 'brand-research' ? '#ask-differently-title' : '#pc-int-relationshipDiscovered'
      return <li key={item.slug} hidden={!!selected && selected.slug !== item.slug}>
        <article id={`inquiry-${item.slug}`} tabIndex={-1} aria-labelledby={`finding-${item.slug}`} data-study={item.slug}>
          <div className="pc-inquiry-copy">
            <p className="pc-inquiry-index">Selected inquiries &nbsp; / &nbsp; 0{index + 1} &nbsp; {caseNames[item.slug]}</p>
            <h2 id={`finding-${item.slug}`}><Stressed text={item.discovery}/></h2>
            <p><Stressed text={item.tension}/></p>

            <a className="pc-text-link" href={publicPath(item.path + finding)}>Follow the investigation <span aria-hidden="true">→</span></a>
            <a className="pc-text-link" href={publicPath('/system/question-field/#pc-qf-thread-' + item.slug)}>Trace the questions</a>
          </div>
          <Filaments slug={item.slug}/>
          <nav aria-label="Choose an inquiry">
            {items.map((option, n) => <a key={option.slug} href={`#inquiry-${option.slug}`} onClick={event => choose(event, option, n)} aria-current={option.slug === item.slug ? 'location' : undefined}>
              <span aria-hidden="true">0{n + 1}</span> {caseNames[option.slug]}
            </a>)}
          </nav>
        </article>
      </li>
    })}</ul>
  </section>
}
