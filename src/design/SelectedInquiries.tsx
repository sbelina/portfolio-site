import { rampCss } from '../construction/materials'
import { caseNames } from '../content/primary-evidence'
import { Stressed } from '../content/emphasis'
import { publicPath } from '../public-path'
import { FigureNote } from './FigureNote'

export type Inquiry = { slug: string; path: string; discovery: string; tension: string }

const studies = {
  'claims-operations': 'The strands cross and change order. In the investigation, the timing of verification changes.',
  'accessibility-ai': 'Successive loops leave a space open. The automated check and the question for a human reviewer have different boundaries.',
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
        const d = slug === 'civic-service'
          ? `M0 ${16 + 415 * t} C218 ${-24 + 430 * t} 154 ${378 - 420 * t} 331 220 S486 ${228 - 25 * t} 600 ${276 - t * 92}`
          : `M0 ${40 + 335 * t} C235 ${-102 + 720 * t} 375 ${578 - 745 * t} 600 ${405 - 335 * t}`
        return <path key={n} d={d} stroke={stroke}/>
      })}
    </svg>
    {explain ? <figcaption>{note}</figcaption> : <FigureNote label="About this construction">{note}</FigureNote>}
  </figure>
}

// Fragment targets keep every choice directly addressable, including without
// hydration. The links remain ordinary links in the reading order.
export function SelectedInquiries({ items }: { items: Inquiry[] }) {
  if (!items.length) return null
  return <section className="pc-inquiries" aria-label="Selected inquiries">
    {items.map((item, index) => <article key={item.slug} id={`inquiry-${item.slug}`} tabIndex={-1}
      aria-labelledby={`finding-${item.slug}`} data-study={item.slug}>
      <div className="pc-inquiry-copy">
        <p className="pc-inquiry-index">Selected inquiries &nbsp; / &nbsp; 0{index + 1} &nbsp; {caseNames[item.slug]}</p>
        <h2 id={`finding-${item.slug}`}><Stressed text={item.discovery}/></h2>
        <p><Stressed text={item.tension}/></p>
        <a className="pc-text-link" href={publicPath(item.path + '#pc-int-relationshipDiscovered')}>Follow the investigation <span aria-hidden="true">→</span></a>
        <a className="pc-text-link" href={publicPath('/system/question-field/#pc-qf-thread-' + item.slug)}>Trace the questions</a>
      </div>
      <Filaments slug={item.slug}/>
      <nav aria-label="Choose an inquiry">
        {items.map((option, n) => <a key={option.slug} href={`#inquiry-${option.slug}`} aria-current={option.slug === item.slug ? 'location' : undefined}>
          <span aria-hidden="true">0{n + 1}</span> {caseNames[option.slug]}
        </a>)}
      </nav>
    </article>)}
  </section>
}
