import { rampCss } from '../construction/materials'
import { type demonstratedAreas, type PracticeAreaId, methodHref, methodsOf, workHref } from '../content/capabilities'
import { areaStartingPoints } from '../content/engagement'
import { caseNames } from '../content/primary-evidence'
import { publicPath } from '../public-path'

// The example gives each drawing a reading. It never adds a case to a group.
// Filament density and colour are optical choices, independent of case data.
const hiring: Record<PracticeAreaId, [string, string, string]> = {
  measurement: ['What can a metric miss?', 'brand-research', 'I co-designed survey questions that separated agreement from reported influence on trust.'],
  'process-evaluation': ['Where does a handoff break down?', 'claims-operations', 'I logged exceptions and traced the handoffs behind a change in when claims paperwork was verified.'],
  'technology-assessment': ['How would you evaluate an AI use case?', 'accessibility-ai', 'I paired automated checks with a developer’s review in an accessibility experiment I co-facilitated.'],
  'knowledge-systems': ['How can people learn a changed process?', 'knowledge-binder', 'I organized onboarding guidance around the tasks people needed to perform.'],
  'organizational-capacity': ['Which requests point to a shared problem?', 'enterprise-ai', 'I grouped proposals by challenge and checked the groupings with the facilitator.'],
}
const studies = {
  'process-evaluation': {
    slug: 'claims-operations', labels: ['Verify the file', 'Release payment'],
    reading: 'The loop traces a recurring problem back to the check that moved ahead of payment.',
  },
  'technology-assessment': {
    slug: 'accessibility-ai', labels: ['Automated checks', 'Human review'],
    reading: 'The tool can repeat its own checks inside a loop. A separate path outside the loop leaves a question for human review.',
  },
  measurement: {
    slug: 'brand-research', labels: ['Agreement', 'Influence on trust'],
    reading: 'Two distinct openings around the same subject. Agreement and reported influence on trust were asked about separately.',
  },
  'knowledge-systems': {
    slug: 'civic-service', labels: ['By office', 'By voting step'],
    reading: 'Strands from separate offices change order to follow the steps a resident takes.',
  },
  'organizational-capacity': {
    slug: 'knowledge-binder', labels: ['Shared reference', 'Team revisions'],
    reading: 'Separate sources meet in a shared reference. A path returns from the people using it, who can revise it themselves.',
  },
} satisfies Record<PracticeAreaId, { slug: string; labels: [string, string]; reading: string }>

function Drawing({ id }: { id: PracticeAreaId }) {
  // One family of curves, with a different geometric operation for each subject.
  const strands = (count: number, curve: (i: number) => string) =>
    Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1)
      return <path key={i} d={curve(i)} stroke={rampCss('spectral', .17 + .8 * t)}/>
    })
  switch (id) {
    case 'process-evaluation':
      return <>
        {strands(33, i => `M0 ${26+i*4} C91 ${26+i*4} 110 115 156 115 C264 115 252 ${4+i*5} 410 ${15+i*5} S539 115 597 115`)}
        <path d="M465 156C425 211 156 208 156 115" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="6 7"/>
        <path d="M156 32V162M146 140L156 124L168 140M584 105L597 115L584 125" stroke="var(--ink)" strokeWidth="3"/>
        <circle cx="156" cy="115" r="9" fill="var(--signal)"/>
      </>
    case 'technology-assessment':
      return <>
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={101 + i * 5} cy="100"
          rx="87" ry={46 + 1.6 * i} transform={`rotate(${i * 3 - 45} ${101 + i * 5} 100)`}
          stroke={rampCss('spectral', .18 + i / 38)}/>)}
        <path d="M358 14V186" stroke="var(--muted)" strokeDasharray="3 7"/>
        {strands(21, i => `M390 98 Q${463+i*6} 98 594 ${18+i*8}`)}
        <circle cx="390" cy="98" r="8" fill="var(--ink)"/>
      </>
    case 'measurement':
      return <>
        {[-1, 1].map(side => <g key={side} transform={`translate(${300 + 150 * side} 100)`}>
          {Array.from({ length: 26 }, (_, i) => <ellipse key={i} rx={130 - 1.9 * i} ry={34 + i * 1.9}
            transform={`rotate(${side * (i * 3 - 30)})`}
            stroke={rampCss('spectral', (side < 0 ? .19 : .55) + i / 62)}/>)}
        </g>)}
      </>
    case 'knowledge-systems':
      return strands(30, i => {
        // Transpose three groups into an interleaved reading order.
        const group = Math.floor(i / 10), step = i % 10
        const a = 18 + 66 * group + 3 * step, b = 13 + 6 * (3 * step + group)
        return `M0 ${a}H74 C${204+step*11} ${a} ${352-step*8} ${b} 514 ${b}H600`
      })
    case 'organizational-capacity':
      return <>
        {strands(33, i => {
          const y = 10 + i * 5
          return `M0 ${y} C125 ${y} 158 ${134-i*3} 228 ${94-i} S320 ${55+i*2} 368 ${66+i} C463 ${66+i} 448 ${14+i*2+Math.floor(i/11)*38} 582 ${14+i*2+Math.floor(i/11)*38}`
        })}
        <path d="M582 154C589 218 296 211 296 90" stroke="var(--ink)" strokeDasharray="6 6"/>
        <path d="M288 113L296 94L310 109" stroke="var(--ink)" strokeWidth="3"/>
      </>
  }
}

type Area = ReturnType<typeof demonstratedAreas>[number]

export function PracticeArea({ area, engagement = false }: { area: Area; engagement?: boolean }) {
  const { id, label, slugs } = area
  const point = areaStartingPoints[id]
  const study = studies[id]
  const [question, evidence, contribution] = hiring[id]
  const example = slugs.includes(study.slug) ? study.slug : undefined
  const methods = [...new Set(slugs.flatMap(slug => methodsOf(slug)))]
  const caseLink = (slug: string) => <a key={slug} className={slug === example ? 'pc-area-example' : undefined} href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug]}</a>
  return <article id={engagement ? id : undefined} className="pc-entry-point" aria-labelledby={engagement ? `entry-${id}` : undefined}>
    {engagement && point.was.map(alias => <span key={alias} id={alias}/>)}
    <header>
      <h3 id={engagement ? `entry-${id}` : undefined}>{label}</h3>
      {!engagement && slugs.includes(evidence) && <p className="pc-hiring-example"><strong>{question}</strong> {contribution} {evidence !== example && caseLink(evidence)}</p>}
      <p className="pc-entry-line">{point.line}</p>
      {engagement && <p className="pc-area-when"><span className="pc-sr-only">When to bring me in. </span>{point.when}</p>}
    </header>
    {example && <figure>
      <svg viewBox="0 0 600 200" fill="none" role="img" aria-label={`Illustration for ${caseNames[example]}. ${study.reading}`}>
        <Drawing id={id}/>
      </svg>
      <figcaption><span>{study.labels[0]}</span><span>{study.labels[1]}</span></figcaption>
    </figure>}
    <div className="pc-area-examples">
      <span className="pc-sr-only">Demonstrated through </span>
      {example && caseLink(example)}
      {engagement ? <>
        {slugs.filter(slug => slug !== example).map(caseLink)}
        {'alsoShown' in point && <a href={publicPath(point.alsoShown.href)}>{point.alsoShown.label}</a>}
      </> : <a href={publicPath(workHref(id))}>{slugs.length} {slugs.length === 1 ? 'case study' : 'case studies'}<span className="pc-sr-only"> in {label}</span> <span aria-hidden="true">→</span></a>}
    </div>
    <details className="pc-area-delivers">
      <summary>Methods and deliverables<span className="pc-sr-only"> for {label}</span></summary>
      <div>
        <div><h4>Methods used in these investigations</h4>
          <p>{area.text}</p>
          <ul>{methods.map(item => <li key={item.id}><a href={publicPath(methodHref(item.id))}>{item.method}</a></li>)}</ul>
        </div>
        <div><h4>What you receive</h4>
          <ul className="pc-area-outputs">{point.receive.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </details>
    {engagement && <div className="pc-area-bridge">
      <a href={publicPath(workHref(id))}>Explore this area<span className="pc-sr-only"> of {label}</span></a>
      <a className="pc-discuss" href={publicPath('/contact/?reason=organization#from-' + id)}>Discuss the question<span className="pc-sr-only"> about {label}</span></a>
    </div>}
  </article>
}
