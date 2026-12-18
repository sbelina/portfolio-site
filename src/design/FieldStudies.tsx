import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { publicPath } from '../public-path'
import type { StudyId, StudyInput, StudyPath } from '../construction/field-studies'
import { fieldDestinations, statedMemberships } from '../content/landing-field'
import { domainNames, domainOrder, studiesCopy, type StudyCopy } from '../content/field-studies'
import { foundationPages } from '../content/site-map'
import { Stressed, plainText } from '../content/emphasis'
import type { StudyController, StudyQuality } from './field-studies-canvas'
import type { BudgetStep } from './living-field-canvas'

/** Each study's still: its rest frame, written by scripts/prerender.tsx from the same recipe as the live renderer. */
export const studyStillPath = (study: StudyId) => `/art/studies/${study}.svg`
export type StudiesData = { caseCount: number; paths: StudyPath[] }

/** The same query as the living field's (LivingField.tsx), written here so this page does not load the homepage figure. */
const motionQuery = '(prefers-reduced-motion: reduce)'
/** At this width and above, a figure's stage is wide (16:10) and every study carries its labels. */
const WIDE = '(min-width: 40rem)'
type Phase = 'still' | 'mounting' | 'live'
type Cause = 'renderer' | 'context-lost' | 'frame-budget' | 'density' | 'detail'
/** A label the renderer places on the figure: a link, or plain text (the domains). */
type Item = { id: string; text: ReactNode; href?: string; description?: string; group?: string }

/**
 * One study (13 December 2026; docs/codex/DEC-13-FIELD-STUDIES.md). Complete without JavaScript: the still and a plain
 * list of what it marks. Once the page is readable, the shared Canvas renderer mounts on it and the same list items
 * become the figure's labels. It follows the living field's rules: motion only when allowed and on screen, pause, the
 * frame budget, and the still on any failure.
 */
function Study({ id, copy, input, items, groups, options }: { id: StudyId; copy: StudyCopy; input: StudyInput; items: readonly Item[]; groups?: readonly { id: string; label: string }[]; options: readonly (readonly [string, string])[] }) {
  const stage = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const anchors = useRef(new Map<string, HTMLElement>())
  const controller = useRef<StudyController | null>(null)
  const renderer = useRef<typeof import('./field-studies-canvas') | null>(null)
  const [phase, setPhase] = useState<Phase>('still')
  const [cause, setCause] = useState<Cause | null>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [option, setOption] = useState(options[0][0])
  // F2's nine case names do not fit on a phone's figure: there they stay listed under it, in order.
  const [labels, setLabels] = useState(true)
  useEffect(() => {
    if (id !== 'paths') return
    let query: MediaQueryList
    try { query = matchMedia(WIDE) } catch { return }
    const update = () => setLabels(query.matches)
    update(); query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [id])
  useEffect(() => { controller.current?.measure() }, [labels])

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined' || typeof requestAnimationFrame === 'undefined') return
    let cancelled = false
    import('./field-studies-canvas').then(module => {
      if (cancelled) return
      renderer.current = module
      let reduce = false
      try { reduce = matchMedia(motionQuery).matches } catch { /* motion stays allowed */ }
      setPaused(reduce); setReduced(reduce); setPhase('mounting')
    }).catch(() => { if (!cancelled) setCause('renderer') })
    return () => { cancelled = true }
  }, [])

  const teardown = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    if (phase !== 'mounting' || !renderer.current || !canvas.current || !frame.current) return
    const canvasElement = canvas.current
    const labelled = () => { if (id !== 'paths') return true; try { return matchMedia(WIDE).matches } catch { return true } }
    let mounted: StudyController | null = null
    try {
      mounted = renderer.current.mountStudy({
        canvas: canvasElement, stage: frame.current, input, anchors: anchors.current, labelled, option, paused,
        onStep: (step: BudgetStep, _quality: StudyQuality) => { setCause(step === 'pause' ? 'frame-budget' : step); if (step === 'pause') setPaused(true) },
      })
    } catch { mounted = null }
    if (!mounted) { setCause('renderer'); setPhase('still'); return }
    controller.current = mounted
    let query: MediaQueryList | null = null
    const onPreference = () => { const reduce = !!query?.matches; setReduced(reduce); if (reduce) { controller.current?.setPaused(true); setPaused(true) } }
    const stop = () => {
      canvasElement.removeEventListener('contextlost', lost)
      query?.removeEventListener('change', onPreference)
      mounted?.destroy()
      controller.current = null; teardown.current = null
    }
    function lost(event: Event) { event.preventDefault(); stop(); setCause('context-lost'); setPhase('still') }
    canvasElement.addEventListener('contextlost', lost)
    try { query = matchMedia(motionQuery); query.addEventListener('change', onPreference) } catch { /* no preference events */ }
    document.fonts?.ready.then(() => controller.current?.measure()).catch(() => {})
    teardown.current = stop
    setPhase('live')
  }, [phase, input, option, paused])
  useEffect(() => () => teardown.current?.(), [])
  useEffect(() => { if (phase === 'live') controller.current?.measure() }, [phase])

  const live = phase !== 'still', flat = id === 'domains'
  const focus = (key: string, on: boolean) => { controller.current?.hold(key, on); controller.current?.setFocus(on ? key : null) }
  const register = (key: string) => (element: HTMLElement | null) => { if (element) anchors.current.set(key, element); else anchors.current.delete(key) }
  const label = (item: Item) => item.href
    ? <a href={publicPath(item.href)} data-point={item.id} ref={register(item.id)} aria-describedby={item.description ? `pc-study-about-${id}-${item.id}` : undefined}
      onPointerEnter={() => focus(item.id, true)} onPointerLeave={event => { if (document.activeElement !== event.currentTarget) focus(item.id, false) }}
      onFocus={() => focus(item.id, true)} onBlur={() => focus(item.id, false)}>{item.text}</a>
    : <span className="pc-study-tag" data-point={item.id} ref={register(item.id)}>{item.text}</span>
  const entry = (item: Item) => <li key={item.id}>{label(item)}{item.description ? <span className="pc-sr-only" id={`pc-study-about-${id}-${item.id}`}>{item.description}</span> : null}</li>
  const facets = (['principle', 'keeps', 'changes', 'states', 'elements', 'placement'] as const).filter(facet => copy[facet])

  return <section className="pc-section" id={id} aria-labelledby={`pc-study-${id}`}>
    <p className="pc-kicker">{copy.code}</p>
    <h2 id={`pc-study-${id}`}><Stressed text={copy.title} heading/></h2>
    <figure className="pc-study" data-study={id} data-mode={live ? 'live' : 'still'} data-labels={phase === 'live' ? (labels ? 'on' : 'off') : undefined} data-cause={cause ?? undefined}>
      <p className="pc-study-label">{copy.label}</p>
      <div className="pc-study-stage" ref={stage}>
        <div className="pc-study-frame" ref={frame}>
          <img className="pc-study-still" src={publicPath(studyStillPath(id))} alt={copy.still} width={1200} height={750} loading="lazy" decoding="async"/>
          {live ? <canvas className="pc-study-canvas" ref={canvas} tabIndex={flat ? undefined : 0} role="img" aria-label={copy.canvas}/> : null}
        </div>
        <div className="pc-study-points" role={flat ? undefined : 'navigation'} aria-label={flat ? undefined : copy.list}>
          <p className="pc-study-list-label" aria-hidden={flat ? undefined : true}>{copy.list}</p>
          {groups ? <>
            {groups.map(group => <div key={group.id} className="pc-study-group">
              <span className="pc-study-path" data-point={group.id} ref={register(group.id)}>{group.label}</span>
              <ol>{items.filter(item => item.group === group.id).map(entry)}</ol>
            </div>)}
          </> : <ul>{items.map(entry)}</ul>}
        </div>
      </div>
      {live ? <div className="pc-study-tools">
        <fieldset className="pc-study-options">
          <legend>{copy.optionsLabel}</legend>
          {options.map(([value, text]) => <button type="button" key={value} aria-pressed={option === value} onClick={() => { setOption(value); controller.current?.setOption(value) }}>{text}</button>)}
        </fieldset>
        {reduced ? null : <button type="button" onClick={() => { const next = !paused; setPaused(next); if (!next && cause === 'frame-budget') setCause(null); controller.current?.setPaused(next) }}>{paused ? studiesCopy.play : studiesCopy.pause}</button>}
        {flat ? null : <button type="button" onClick={() => controller.current?.resetView()}>{studiesCopy.reset}</button>}
        {reduced ? <p className="pc-study-motion">{studiesCopy.reduced}</p> : cause === 'frame-budget' && paused ? <p className="pc-study-motion">{studiesCopy.slow}</p> : null}
      </div> : null}
      <figcaption className="pc-study-caption">
        <p>{copy.text}</p>
        <dl className="pc-study-facets">{facets.map(facet => <div key={facet}><dt>{studiesCopy.facets[facet]}</dt><dd>{copy[facet]}</dd></div>)}</dl>
      </figcaption>
    </figure>
  </section>
}

/** The field studies page: the baseline, three studies as working specimens, a comparison, and what remains open. */
export function FieldStudies({ data }: { data?: StudiesData }) {
  const caseCount = data?.caseCount ?? 0, paths = useMemo(() => data?.paths ?? [], [data])
  const destinations = useMemo(() => fieldDestinations(caseCount), [caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  const families = useMemo((): StudyInput => ({ study: 'families', points: destinations, relations: stated }), [destinations, stated])
  const pathInput = useMemo((): StudyInput => ({ study: 'paths', paths }), [paths])
  const domains = useMemo((): StudyInput => ({ study: 'domains', names: domainNames }), [])
  const copy = studiesCopy.studies

  return <>
    <p className="pc-kicker">{studiesCopy.kicker}</p>
    <h1><Stressed text={studiesCopy.title} heading/></h1>
    <p className="pc-lead">{studiesCopy.lead}</p>
    <p className="pc-boundary">{studiesCopy.boundary}</p>
    <p>{studiesCopy.spiral.text} <a className="pc-text-link" href={publicPath(foundationPages.spiral.path)}>{studiesCopy.spiral.link}</a></p>
    <nav className="pc-study-contents" aria-label={studiesCopy.contents}>
      <ul>
        {(['families', 'paths', 'domains'] as const).map(study => <li key={study}><a href={`#${study}`}>{copy[study].code} · {plainText(copy[study].title)}</a></li>)}
        <li><a href="#compare">Side by side</a></li>
      </ul>
    </nav>
    <section className="pc-section" aria-labelledby="pc-study-baseline">
      <h2 id="pc-study-baseline"><Stressed text={studiesCopy.baseline.title} heading/></h2>
      <p>{studiesCopy.baseline.text}</p>
      <p><a className="pc-text-link" href={publicPath('/')}>{studiesCopy.baseline.link}</a></p>
    </section>
    <Study id="families" copy={copy.families} input={families}
      items={destinations.map(destination => ({ id: destination.id, href: destination.href, text: destination.label, description: destination.description }))}
      options={copy.families.options}/>
    <Study id="paths" copy={copy.paths} input={pathInput}
      groups={paths.map(path => ({ id: path.id, label: path.label }))}
      items={paths.flatMap(path => path.cases.map((item, index) => ({ id: item.slug, href: item.href, group: path.id, text: <><span className="pc-study-order" aria-hidden="true">{index + 1}</span>{item.name}</> })))}
      options={[...copy.paths.options, ...paths.map(path => [path.id, path.label] as const)]}/>
    <Study id="domains" copy={copy.domains} input={domains}
      items={domainOrder.map(id => ({ id, text: domainNames[id] }))}
      options={copy.domains.options}/>
    <section className="pc-section" id="compare" aria-labelledby="pc-study-compare">
      <h2 id="pc-study-compare"><Stressed text={studiesCopy.compare.title} heading/></h2>
      <div className="pc-study-table" role="region" aria-labelledby="pc-study-compare" tabIndex={0}>
        <table>
          <caption>{studiesCopy.compare.caption}</caption>
          <thead><tr>{studiesCopy.compare.head.map((cell, index) => index ? <th key={index} scope="col">{cell}</th> : <td key={index}/>)}</tr></thead>
          <tbody>{studiesCopy.compare.rows.map(([head, ...cells]) => <tr key={head}><th scope="row">{head}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </section>
    <section className="pc-section" aria-labelledby="pc-study-history">
      <h2 id="pc-study-history"><Stressed text={studiesCopy.history.title} heading/></h2>
      <ul>{studiesCopy.history.items.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="pc-section" aria-labelledby="pc-study-open">
      <h2 id="pc-study-open"><Stressed text={studiesCopy.open.title} heading/></h2>
      <ul>{studiesCopy.open.items.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
  </>
}
