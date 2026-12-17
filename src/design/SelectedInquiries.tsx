import { rampCss } from '../construction/materials'
import { CaseThumb } from './CaseFigures'
import { CaseStatus } from '../reading/CaseStatus'
import { caseLabel, caseNames, selectedSlugs, type InvestigationSummary } from '../content/primary-evidence'
import { plainText, Stressed } from '../content/emphasis'
import { publicPath } from '../public-path'
import { FigureNote } from './FigureNote'

export type Inquiry = { slug: string; path: string; discovery: string; tension: string }

const studies = {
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
      {entry.slug && selectedSlugs.some(slug => slug === entry.slug) ? <a href={publicPath(entry.path + '#how-i-knew')}>How I knew<span className="pc-sr-only"> · {caseNames[entry.slug]}</span></a> : null}
    </p>
    {inquiry && entry.brief ? <div className="pc-inquiry-depth">
      <details><summary>My part</summary><p><Stressed text={entry.brief.call}/></p></details>
      <details><summary>What I drew on</summary><p><Stressed text={entry.brief.evidence}/></p></details>
    </div> : null}
  </>
}

// A fragment selects a reading. #selected-work restores the four summaries
// in their editorial order. Both views work before hydration and without it.
export function SelectedInquiries({ items, records }: { items: Inquiry[]; records?: readonly InvestigationSummary[] }) {
  if (!items.length) return null
  return <section className="pc-inquiries" aria-label="Selected inquiries">
    <ul className={records ? 'pc-selected-list' : 'pc-study-list'}>{items.map((item, index) => {
      const entry = records?.find(record => record.slug === item.slug)
      const finding = item.slug === 'brand-research' ? '#ask-differently-title' : '#pc-int-relationshipDiscovered'
      return <li key={item.slug}>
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
            {items.map((option, n) => <a key={option.slug} href={`#inquiry-${option.slug}`} aria-current={option.slug === item.slug ? 'location' : undefined}>
              <span aria-hidden="true">0{n + 1}</span> {caseNames[option.slug]}
            </a>)}
          </nav>
          {entry ? <div className="pc-inquiry-record">
            <ProfessionalReading entry={entry} inquiry={item}/>
            <a className="pc-inquiry-toggle" href={`#inquiry-${item.slug}`}>Explore the finding<span className="pc-sr-only"> · {caseNames[item.slug]}</span></a>
          </div> : null}
          {entry ? <a className="pc-inquiry-overview" href="#selected-work">See all four summaries</a> : null}
        </article>
      </li>
    })}</ul>
  </section>
}
