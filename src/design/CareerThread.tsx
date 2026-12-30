import { examples, ReadingStop } from '../components/DecisionExamples'
import { watchFigure } from './figure-motion'
import { ExperienceSummary } from './Experience'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { aiReading, areaLabels, assignmentOf, careerContexts, careerEras, careerNext, careerRecords, contextOf, degreeNote, directionLabel, isMethodAnchor, methodAnchor, omittedRecords, periodOf, recognition, recordsByMove, type CareerRecord, type Context } from '../content/career'
import { differentiator, stormWorkflow } from '../content/about'
import { recruiterContact } from '../content/recruiter'
import { publicPath } from '../public-path'

/**
 * The career on About: one record (src/content/career.ts), two views (G3 revision, PR 2; directive v2.1 §7.2).
 * Without JavaScript both views read in order, By time first. With it, a switch shows one view at a time; focus
 * stays on the switch, and the items move from where they were to where they are now. They move, never fade, and
 * only when motion is allowed: with reduced motion the views switch at once. A fragment such as
 * `#career-method-storm-workflow` (Practice links to these) opens *By method* at that item, without movement.
 */
type View = 'time' | 'method'
const byMove = recordsByMove()
const left = omittedRecords()
const inMethod = careerRecords.length - left.length
const frames: Record<View, string> = {
  time: `FIG · BY TIME · all ${careerRecords.length} items, in the employment or volunteer work each belongs to, newest first · dates outside recorded assignments are not inferred`,
  method: `FIG · BY METHOD · the same items, grouped by the move each shows: ${inMethod} of ${careerRecords.length} · ${left.length === 1 ? 'one left out' : `${left.length} left out`}: ${left.map(record => record.omitted).join('; ')} · side by side means the same move, not that one led to another`,
}

// These three entries explicitly document what colleagues did with the work.
// The guide’s adoption is the final sentence. In the other records it is the second clause.
function Contribution({ record }: { record: CareerRecord }) {
  const split = record.id === 'claims-guide' ? record.text.lastIndexOf('. ') : record.text.indexOf('; ')
  if (split < 0 || !['claims-guide', 'operational-automation', 'storm-workflow'].includes(record.id)) return record.text
  return <>{record.text.slice(0, split + 2)}<strong className="pc-record-use">{record.text.slice(split + 2)}</strong></>
}

function Item({ record, view }: { record: CareerRecord; view: View }) {
  const context = contextOf(record)
  const areas = areaLabels(record)
  // By time shows an item's date only where it has its own; its band carries the rest. By method shows both, since
  // the band is not there.
  const meta = view === 'method' ? `${context.short} · ${periodOf(record)}` : record.year
  return <li className="pc-record" data-record={record.id} data-move={record.move} id={view === 'method' ? methodAnchor({ record: record.id }) : undefined}>
    {meta || (view === 'time' && record.move) ? <p className="pc-record-meta">
      {view === 'time' && record.move && <strong className="pc-record-move">{record.move}</strong>} {meta}
    </p> : null}
    <p className="pc-record-text">{record.talk ? <><strong>{record.talk.title}</strong>, {record.talk.where}: </> : null}<Contribution record={record}/></p>
    {record.direction || areas.length || record.proof ? <p className="pc-record-marks">
      {record.direction ? <span className="pc-record-direction" data-way={record.direction.way}>{directionLabel(record.direction)}</span> : null}
      {areas.length ? <span className="pc-record-areas">{areas.join(' · ')}</span> : null}
      {record.proof ? <a href={publicPath(record.proof.href)}><span className="pc-sr-only">Proof: </span>{record.proof.label}</a> : null}
    </p> : null}
    {record.id === 'storm-workflow' ? <details className="pc-disclosure pc-record-more">
      <summary>How the shared response worked<span className="pc-sr-only">, reconstructed</span></summary>
      <p>{stormWorkflow.context}</p>
      <figure className="pc-storm-figure" aria-labelledby={`storm-label-${view}`}>
        <p id={`storm-label-${view}`} className="pc-storm-label">{stormWorkflow.label}</p>
        <ol className="pc-storm-steps">{stormWorkflow.steps.map(step => <li key={step.title}><strong>{step.title}</strong> <span>{step.text}</span></li>)}</ol>
      </figure>
      <p>{stormWorkflow.outcome}</p>
      <p className="pc-storm-why">{stormWorkflow.why}</p>
    </details> : null}
  </li>
}

function Band({ context }: { context: Context }) {
  const own = careerRecords.filter(record => record.context === context.id)
  const direct = own.filter(record => !record.assignment)
  const honours = recognition.filter(item => item.context === context.id)
  return <div className="pc-career-band" data-alongside={context.alongside ? '' : undefined}>
    <h5 className="pc-career-band-head"><span className="pc-career-band-years">{context.years}</span> {context.alongside ? <span className="pc-career-lane">Alongside · </span> : null}<strong>{context.role}</strong> <span className="pc-career-band-setting">{context.setting}</span></h5>
    {context.note ? <p className="pc-career-band-note">{context.note}</p> : null}
    {direct.length ? <ul className="pc-career-records">{direct.map(record => <Item key={record.id} record={record} view="time"/>)}</ul> : null}
    {context.assignments?.map(assignment => {
      const items = own.filter(record => record.assignment === assignment.id)
      return <div key={assignment.id} className="pc-career-assignment">
        <p className="pc-career-assignment-head"><span className="pc-career-band-years">{assignment.years}</span> {assignment.text}</p>
        {items.length ? <ul className="pc-career-records">{items.map(record => <Item key={record.id} record={record} view="time"/>)}</ul> : null}
      </div>
    })}
    {honours.map(item => <p key={item.text} className="pc-career-recognition" id="about-recognition"><span className="pc-career-band-years">{item.year}</span> <strong>Recognition:</strong> {item.text}</p>)}
    {context.id === 'auto-insurer' ? <p className="pc-career-reading"><em>The AI work, as I read it:</em> {aiReading.map(step => `${step.word} (${step.year})`).join(', ')}.</p> : null}
  </div>
}

function ByTime({ heading }: { heading: 'visible' | 'hidden' }) {
  return <div className="pc-career-view" data-view="time">
    <h3 id="career-time-title" className={heading === 'hidden' ? 'pc-sr-only' : undefined}>By time</h3>
    <p className="pc-frame-label">{frames.time}</p>
    {/* Newest first: the stage that ends latest comes first, as on a résumé. */}
    <ol className="pc-career-eras">{[...careerEras].reverse().map(era => {
      const contexts = era.contexts.map(id => careerContexts.find(context => context.id === id)!)
      return <li ref={watchFigure} key={era.id} id={`career-era-${era.id}`} aria-labelledby={`career-era-title-${era.id}`}>
        <div className="pc-era-context">
          <p className="pc-kicker">{era.years}</p>
          <h4 id={`career-era-title-${era.id}`}>{era.title} <span className="pc-career-sub">{era.subtitle}</span></h4>
          <p className="pc-career-turn">{era.turn}</p>
          {contexts.filter(context => context.alongside).map(context => <Band key={context.id} context={context}/>)}
          {era.id === 'foundations' && <p className="pc-era-branch">{degreeNote}.</p>}
        </div>
        <div className="pc-era-evidence">
          {contexts.filter(context => !context.alongside).map(context => <Band key={context.id} context={context}/>)}
        </div>
      </li>
    })}</ol>
  </div>
}

function ByMethod({ heading }: { heading: 'visible' | 'hidden' }) {
  return <div className="pc-career-view" data-view="method">
    <h3 id="career-method-title" className={heading === 'hidden' ? 'pc-sr-only' : undefined}>By method</h3>
    <p className="pc-frame-label">{frames.method}</p>
    <div className="pc-career-moves">{byMove.map(group => <div key={group.move} className="pc-career-move" data-move={group.move}>
      <h4 id={methodAnchor({ move: group.move })}>{group.move} <span className="pc-career-sub">{group.clause}</span></h4>
      <a className="pc-follow-move" href={publicPath('/practice/#practice-' + group.move.toLowerCase())}>Explore {group.move} in Practice</a>
      <ul className="pc-career-records">{group.items.map(record => <Item key={record.id} record={record} view="method"/>)}</ul>
    </div>)}</div>
    <p className="pc-career-omitted">Left out of this view: {left.map(record => <span key={record.id} data-omitted={record.id}>{record.text} ({contextOf(record).short}, {periodOf(record)}), because {record.omitted}</span>)}.</p>
  </div>
}

/** Items move from their old place to their new one: a translation only, clamped to one screen, never a fade. */
function useMoveBetweenViews(root: React.RefObject<HTMLDivElement | null>, view: View) {
  const before = useRef<Map<string, DOMRect> | null>(null)
  const remember = () => {
    const rects = new Map<string, DOMRect>()
    root.current?.querySelectorAll<HTMLElement>('[data-record]').forEach(element => rects.set(element.dataset.record!, element.getBoundingClientRect()))
    before.current = rects
  }
  useLayoutEffect(() => {
    const rects = before.current
    before.current = null
    if (!rects || !root.current) return
    let allowed = false
    try { allowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches } catch { /* no motion */ }
    if (!allowed) return
    const reach = window.innerHeight
    root.current.querySelectorAll<HTMLElement>('[data-record]').forEach(element => {
      const from = rects.get(element.dataset.record!)
      if (!from || typeof element.animate !== 'function') return
      const to = element.getBoundingClientRect()
      const dx = from.left - to.left, dy = Math.max(-reach, Math.min(reach, from.top - to.top))
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
      element.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.215, .61, .355, 1)' })
    })
  }, [view, root])
  return remember
}

function NextNote() {
  return <div className="pc-career-next-note">
    <p className="pc-kicker">{careerNext.title}</p>
    <h3 id="career-next-title">{careerNext.subtitle}</h3>
    <p className="pc-career-turn">{careerNext.turn}</p>
    <p>{careerNext.text} {careerNext.ready}</p>
    <p className="pc-career-ask"><strong>{careerNext.ask}</strong></p>
    <p className="pc-career-actions"><a className="pc-cta-primary" href={publicPath('/contact/')} data-count="career-next-contact">Start a conversation</a> <a href={publicPath('/contact/?reason=employment')}>Discuss a role</a> <a href={publicPath('/work-with-me/')}>How an engagement works</a> <a href={publicPath(recruiterContact.resumeHref)} download>Download résumé (PDF)</a></p>
  </div>
}

export function CareerThread() {
  const [enhanced, setEnhanced] = useState(false)
  const [view, setView] = useState<View>('time')
  const root = useRef<HTMLDivElement>(null)
  const remember = useMoveBetweenViews(root, view)
  // A fragment into *By method* opens that view before the first enhanced paint, then lands on its target.
  const landing = useRef<string | null>(null)
  useLayoutEffect(() => {
    const follow = (first: boolean) => {
      const method = isMethodAnchor(window.location.hash)
      if (!method && !careerEras.some(era => window.location.hash === '#career-era-' + era.id)) return
      const id = window.location.hash.slice(1)
      // Before enhancement both views are in the page; afterwards a target already shown needs nothing more.
      if (!first && document.getElementById(id)) return
      landing.current = id
      setView(method ? 'method' : 'time')
    }
    const onHash = () => follow(false)
    follow(true)
    setEnhanced(true)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    const id = landing.current
    if (!enhanced || !id) return
    landing.current = null
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView()
    // Move the reading position as a fragment link does: focus lands on the target without making it a tab stop.
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1')
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    }
    target.focus({ preventScroll: true })
  }, [enhanced, view])
  const choose = (next: View) => { if (next === view) return; remember(); setView(next) }
  return <section className="pc-career" aria-labelledby="about-history-title">
    <p className="pc-kicker">Career</p>
    <h2 id="about-history-title">From interfaces to the <em className="pc-accent">systems</em> behind them.</h2>
    <p className="pc-positioning-differentiator">{differentiator.lead} <strong>{differentiator.turn}</strong></p>
    <p className="pc-career-lead">One record of the work, in two views: by time, in the employment each item belongs to, and by method, grouped by the move each shows. Employers are described rather than named.</p>
    <ExperienceSummary/>
    <ReadingStop name="experience-examples"><details className="experience-examples">
      <summary>Teaching, speaking and facilitation in practice</summary>
      <p>As a guest speaker and mentor, I worked with students balancing personalization, privacy and equity. A related question in <a href={publicPath(examples.trust)}>customer research</a> is what a person’s answer can actually tell us.</p>
      <p>I spoke about inclusive design, accessibility and innovation. In a separate <a href={publicPath('/investigations/accessibility-ai/#review-map')}>accessibility experiment</a>, a developer identified a distinction that still needed human review.</p>
      <p>I led proposal synthesis and coached a combined team in an innovation sprint. <a href={publicPath(examples.proposals)}>See how I tested a grouping</a>.</p>
    </details></ReadingStop>
    <p className="pc-career-key"><strong>Upstream</strong> marks an outcome traced back to its conditions; <strong>downstream</strong> marks an existing capability traced forward to a possibility, with how far it got.</p>
    {enhanced ? <div className="pc-career-switch" role="group" aria-label="Show the career">
      {(['time', 'method'] as const).map(option => <button key={option} type="button" aria-pressed={view === option} onClick={() => choose(option)}>{option === 'time' ? 'By time' : 'By method'}</button>)}
    </div> : null}
    <div ref={root} className="pc-career-views">
      {enhanced ? (view === 'time' ? <ByTime heading="hidden"/> : <ByMethod heading="hidden"/>) : <><ByTime heading="visible"/><ByMethod heading="visible"/></>}
    </div>
    <NextNote/>
  </section>
}
