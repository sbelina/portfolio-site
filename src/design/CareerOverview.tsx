import { strand, watchFigure } from './figure-motion'
import { rampCss } from '../construction/materials'
import { alongside, careerContexts, careerEras, careerRecords, education, moves, type Era } from '../content/career'
import { publicPath } from '../public-path'

// All three sections meet with the same tangent, pigment and spread. Rotate the
// same drawing for a narrow column. Only the order carries time, never distance,
// number of filaments or amplitude. The words identify the recurring moves.
function Thread({ era }: { era: Era }) {
  return <div className="pc-era-thread" aria-hidden="true">
    <svg viewBox="0 0 400 400" preserveAspectRatio="none" fill="none">
      <g>{Array.from({ length: 37 }, (_, index) => {
        const t = index / 36
        const offset = Math.round((t - .5) * 320)
        const seam = 200 + Math.round(offset / 4)
        const bend = Math.round(150 * Math.sin(t * Math.PI * 2))
        const d = era.id === 'enterprise-investigation'
          ? `M0 ${seam} C105 ${seam} 90 ${200 + offset * 2} 200 200 S304 ${seam} 400 ${seam}`
          : era.id === 'information-systems'
            ? `M0 ${seam} C135 ${seam} 120 ${200 + bend * 2} 200 200 S270 ${seam} 400 ${seam}`
            : `M0 ${seam} C85 ${seam} 95 ${200 - offset * 2} 200 200 C305 ${200 + offset * 2} 315 ${seam} 400 ${seam}`
        return <path key={index} d={d} style={strand(t)} stroke={rampCss('spectral', .16 + .82 * t)} vectorEffect="non-scaling-stroke"/>
      })}</g>
    </svg>
  </div>
}

function Concurrent({ era }: { era: Era }) {
  const parallel = careerContexts.filter(item => item.alongside && era.contexts.includes(item.id))
  return <>
    {parallel.map(context => <p className="pc-era-branch" key={context.id}>
      <strong>Alongside · {context.years}</strong>
      {context.id === 'vote-huntsville' ? <>{alongside.text}.</> : <>{context.role}, {context.setting}.</>}
    </p>)}
    {era.id === 'foundations' && <p className="pc-era-branch">
      <strong>Alongside · {education.completed}</strong>
      {education.degree}, {education.school}.
    </p>}
  </>
}

export function CareerOverview() {
  return <section className="pc-section pc-career-brief" aria-labelledby="pc-career-title">
    <h2 id="pc-career-title"><span>The <i>domain</i> changes;</span>{' '}the <em>investigative practice</em> remains.</h2>
    <ol ref={watchFigure} className="pc-career-brief-list">{[...careerEras].reverse().map(era => {
      const present = moves.filter(({ move }) => careerRecords.some(item => era.contexts.includes(item.context) && item.move === move))
      return <li key={era.id} data-era={era.id}>
        <header>
          <span className="pc-career-brief-years">{era.years}</span>
          <h3><a href={publicPath('/about/#career-era-' + era.id)}>{era.title}</a></h3>
          <i>{era.sector}</i>
        </header>
        <Thread era={era}/>
        <div className="pc-era-insight">
          <p>{era.turn}</p>
          <ul className="pc-era-moves" aria-label={`Investigative practice in ${era.title}`}>
            {present.map(({ move }) => <li key={move}>{move}</li>)}
          </ul>
        </div>
        <Concurrent era={era}/>
      </li>
    })}</ol>
    <a className="pc-text-link" href={publicPath('/about/#about-history-title')}>Career history, education and recognition</a>
  </section>
}
