import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { publicPath } from '../public-path'
import type { Bounds } from '../construction/living-field'
import type { SpiralInput, ZoneId } from '../construction/living-spiral'
import { SPIRAL_DEFAULTS } from '../construction/living-spiral-studies'
import type { StudyPath } from '../construction/field-studies'
import { fieldModes, type FieldMode } from '../construction/question-field-modes'
import type { FieldState, QuestionFieldInput } from '../construction/question-field'
import { fieldDestinations, statedMemberships } from '../content/landing-field'
import { spiralPlacements, zoneNames, zoneOrder } from '../content/living-spiral'
import { caseNames } from '../content/primary-evidence'
import { fieldInvestigations, plainWords, questionFieldCopy as copy, questionFieldReview as review, visitorQuestions, type FieldElement, type FieldInvestigation } from '../content/question-field'
import { Stressed } from '../content/emphasis'
import type { SpiralController, SpiralQuality } from './living-spiral-canvas'
import type { BudgetStep } from './living-field-canvas'

/** The two stills (the question arrangement), written by scripts/prerender.tsx from the live renderer's recipe. */
export const questionStillPaths = { wide: '/art/questions/wide.svg', portrait: '/art/questions/portrait.svg' } as const
export type QuestionFieldData = { caseCount: number; paths: StudyPath[]; cases: { slug: string; href: string; title: string }[] }

const motionQuery = '(prefers-reduced-motion: reduce)'
const WIDE = '(width > 961px)'
const PORTRAIT = '(max-width: 39.99rem)'
type Phase = 'still' | 'mounting' | 'live'
type Cause = 'renderer' | 'context-lost' | 'frame-budget' | 'density' | 'detail'
const zoneKey = (zone: ZoneId) => `zone-${zone}`
/** The label id of an element's mark: one per domain for a question about two. */
const partIds = (element: FieldElement) => element.domains.length > 1 ? element.domains.map(domain => `${element.id}@${domain}`) : [element.id]
/** An investigation's elements in the order of its inquiry: the steps' order where it is recorded or reconstructed, else listed order. */
function inquiryOrder(investigation: FieldInvestigation): FieldElement[] {
  const order: string[] = [], seen = new Set<string>(), before = new Map<string, string[]>()
  for (const step of investigation.steps) before.set(step.to, [...(before.get(step.to) ?? []), step.from])
  const visit = (id: string) => { if (seen.has(id)) return; seen.add(id); for (const earlier of before.get(id) ?? []) visit(earlier); order.push(id) }
  for (const element of investigation.elements) visit(element.id)
  return order.map(id => investigation.elements.find(element => element.id === id)!)
}
const lowData = () => {
  try { return matchMedia('(prefers-reduced-data: reduce)').matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData } catch { return false }
}

/**
 * The question field's figure (14 December 2026; docs/codex/DEC-13-LIVING-SPIRAL.md). Complete without JavaScript:
 * the still of the question arrangement, and the list after it, which gives everything every arrangement shows. Once
 * the page is readable, the living spiral's renderer mounts with the question field drawn over its body; the
 * investigations sit on it as links, the domains' names change the field of view, and the console chooses the
 * arrangement. The spiral's rules hold: motion only when allowed and on screen, pause, the frame budget, the still on
 * any failure. Low data skips the renderer.
 */
function QuestionFieldFigure({ data }: { data: QuestionFieldData }) {
  const destinations = useMemo(() => fieldDestinations(data.caseCount), [data.caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  const spiralInput = useMemo((): SpiralInput => ({ points: destinations, placements: spiralPlacements, relations: stated, paths: data.paths, zones: zoneNames }), [destinations, stated, data.paths])
  const hrefs = useMemo(() => new Map(data.cases.map(item => [item.slug, item.href])), [data.cases])
  const investigations = useMemo(() => fieldInvestigations.filter(item => hrefs.has(item.slug)), [hrefs])
  const fieldInput = useMemo((): QuestionFieldInput => ({
    investigations: investigations.map(item => ({ ...item, href: hrefs.get(item.slug)!, name: caseNames[item.slug] ?? item.slug })),
    visitors: visitorQuestions.map(item => ({ ...item, relevant: item.relevant.filter(link => hrefs.has(link.slug)) })).filter(item => item.relevant.length),
    paths: data.paths.map(path => ({ id: path.id, label: path.label, cases: path.cases.map(entry => ({ slug: entry.slug })) })),
  }), [investigations, hrefs, data.paths])
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), visitorLabel = useRef<HTMLParagraphElement>(null)
  const anchors = useRef(new Map<string, HTMLElement>())
  const controller = useRef<SpiralController | null>(null)
  const modules = useRef<{ canvas: typeof import('./living-spiral-canvas'); field: typeof import('../construction/question-field'); spiral: typeof import('../construction/living-spiral') } | null>(null)
  const [phase, setPhase] = useState<Phase>('still')
  const [cause, setCause] = useState<Cause | null>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [mode, setMode] = useState<FieldMode>('question')
  const [chosen, setChosen] = useState<string>(investigations[0]?.slug ?? '')
  const [visitor, setVisitor] = useState<string>(fieldInput.visitors[0]?.id ?? '')
  const [zone, setZone] = useState<ZoneId | null>(null)
  const [portrait, setPortrait] = useState(false)
  const [, setQuality] = useState<SpiralQuality>('full')
  // The state the overlay reads each frame; the page writes it and asks for a new layout.
  const state = useRef<FieldState & { fresh: boolean }>({ mode: 'question', investigation: chosen, visitor, fresh: true })

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined' || typeof requestAnimationFrame === 'undefined' || lowData()) return
    let cancelled = false
    Promise.all([import('./living-spiral-canvas'), import('../construction/question-field'), import('../construction/living-spiral')]).then(([canvasModule, field, spiral]) => {
      if (cancelled) return
      modules.current = { canvas: canvasModule, field, spiral }
      let reduce = false
      try { reduce = matchMedia(motionQuery).matches } catch { /* motion stays allowed */ }
      setPaused(reduce); setReduced(reduce); setPhase('mounting')
    }).catch(() => { if (!cancelled) setCause('renderer') })
    return () => { cancelled = true }
  }, [])

  const teardown = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    if (phase !== 'mounting' || !modules.current || !canvas.current || !stage.current) return
    const { canvas: renderer, field } = modules.current
    const stageElement = stage.current, canvasElement = canvas.current
    const layout = (): { composition: 'wide' | 'narrow'; region: Bounds; labelTop?: number } => {
      const box = stageElement.getBoundingClientRect(), width = box.width, height = box.height
      let wide = false
      try { wide = matchMedia(WIDE).matches } catch { /* narrow */ }
      if (!wide) return { composition: 'narrow', region: { left: 0, top: 0, right: width, bottom: height } }
      const band = stageElement.closest('.pc-spiral-band')
      const words = band?.querySelector('.pc-spiral-copy')?.getBoundingClientRect(), caption = band?.querySelector('.pc-spiral-caption')?.getBoundingClientRect()
      const labelTop = caption && caption.height ? Math.max(0, caption.bottom - box.top) : 0
      return { composition: 'wide', region: { left: words ? words.right - box.left + 24 : width * .45, top: 0, right: width - Math.max(16, width * .02), bottom: height }, labelTop }
    }
    let mounted: SpiralController | null = null
    try {
      const model = field.questionFieldModel(field.questionFieldSubject(fieldInput), modules.current.spiral.spiralModel(modules.current.spiral.spiralSubject(spiralInput)))
      // What the overlay keeps between frames: each investigation's meridian and anchor as they glide to their targets.
      const meridians = new Map(model.investigations.map(item => [item.slug, item.meridian])), spreads = new Map(model.investigations.map(item => [item.slug, 1]))
      const places = new Map(model.investigations.map(item => [item.slug, field.anchorFor(model, item.slug, state.current.mode)]))
      let front = 0, last: number | null = null, screen: ReturnType<typeof field.fieldScreen> | null = null, origin: readonly [number, number] | null = null
      mounted = renderer.mountLivingSpiral({
        canvas: canvasElement, stage: stageElement, input: spiralInput, anchors: anchors.current, layout, form: 'cone', studies: SPIRAL_DEFAULTS, paused,
        onStep: (step: BudgetStep, now: SpiralQuality) => { setCause(step === 'pause' ? 'frame-budget' : step); setQuality(now); if (step === 'pause') setPaused(true) },
        overlay: {
          positions(_, view, geometry) {
            const now = state.current
            if (now.fresh) { front = field.frontOf(view.yaw); now.fresh = false }
            const widths = field.spreadsFor(model, now)
            const dt = last === null ? 0 : Math.max(0, view.t - last), k = view.moving ? 1 - Math.exp(-dt * 2.4) : 1
            last = view.t
            const targets = field.meridiansFor(model, now, front)
            for (const item of model.investigations) {
              meridians.set(item.slug, field.glideAngle(meridians.get(item.slug)!, targets.get(item.slug)!, k))
              spreads.set(item.slug, spreads.get(item.slug)! + (widths.get(item.slug)! - spreads.get(item.slug)!) * k)
              const to = field.anchorFor(model, item.slug, now.mode, targets.get(item.slug), widths.get(item.slug)), from = places.get(item.slug)!
              places.set(item.slug, field.glideAnchor(from, to, k))
            }
            screen = field.fieldScreen(model, view, geometry, places, meridians, spreads)
            const box = visitorLabel.current?.getBoundingClientRect(), base = stageElement.getBoundingClientRect()
            origin = now.mode === 'visitor' && box && box.width ? [box.left - base.left + Math.min(box.width, 18), box.bottom - base.top] : null
            const shown = now.mode === 'thread' ? model.parts.filter(part => part.investigation === now.investigation) : []
            return [
              ...model.investigations.map(item => { const at = screen!.anchors.get(item.slug)!; return { id: item.slug, x: at[0], y: at[1] } }),
              ...shown.map(part => { const at = screen!.parts.get(part.id)!; return { id: part.id, x: at[0], y: at[1] } }),
            ]
          },
          render(_, view, geometry, labels, active, sink) {
            if (screen) field.renderQuestionField(model, view, geometry, state.current, screen, places, labels, active, sink, origin)
          },
        },
      })
      mounted?.setLens(field.bodyLens(state.current.mode))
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
  }, [phase, spiralInput, fieldInput, paused])
  useEffect(() => () => teardown.current?.(), [])
  useEffect(() => {
    let query: MediaQueryList
    try { query = matchMedia(PORTRAIT) } catch { return }
    const update = () => setPortrait(query.matches)
    update(); query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  // The arrangement, the chosen investigation and the visitor's question are read by the overlay each frame.
  useEffect(() => {
    const fresh = (mode === 'visitor' && (state.current.mode !== 'visitor' || state.current.visitor !== visitor)) || (mode === 'thread' && (state.current.mode !== 'thread' || state.current.investigation !== chosen))
    state.current = { mode, investigation: chosen, visitor, fresh: fresh || state.current.fresh }
    if (phase !== 'live' || !modules.current) return
    controller.current?.setLens(modules.current.field.bodyLens(mode))
    controller.current?.setPath(null)
    controller.current?.measure()
  }, [phase, mode, chosen, visitor, portrait])

  const live = phase !== 'still'
  const chooseZone = (next: ZoneId | null) => { setZone(next); controller.current?.setZone(next) }
  const inspect = (id: string, on: boolean) => { controller.current?.hold(id, on); controller.current?.setActive(on ? id : null) }
  const register = (key: string) => (element: HTMLElement | null) => { if (element) anchors.current.set(key, element); else anchors.current.delete(key) }
  const pointer = (id: string) => ({
    'data-point': id, ref: register(id),
    onPointerEnter: () => inspect(id, true),
    onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => { if (document.activeElement !== event.currentTarget) inspect(id, false) },
    onFocus: () => inspect(id, true), onBlur: () => inspect(id, false),
  })
  const thread = investigations.find(item => item.slug === chosen) ?? investigations[0]
  const ordered = thread ? inquiryOrder(thread) : []
  const asked = fieldInput.visitors.find(item => item.id === visitor)
  const numberOf = new Map(ordered.map((element, index) => [element.id, index + 1]))
  const pathLabel = (slug: string) => data.paths.find(path => path.cases.some(entry => entry.slug === slug))?.label
  // Following one investigation, or a visitor's question, the others turn behind the body: their labels leave the
  // figure (the console and the list keep every link), so they never cover the work in front.
  const onFigure = (slug: string) => mode === 'thread' ? slug === thread?.slug : mode === 'visitor' ? !!asked?.relevant.some(item => item.slug === slug) : true

  return <figure className="pc-spiral pc-qf" data-mode={live ? 'live' : 'still'} data-cause={cause ?? undefined} data-arrangement={mode} data-zone={zone ?? 'whole'}>
    <a className="pc-spiral-bypass" href="#question-reading">{copy.bypass}</a>
    <div className="pc-spiral-stage" ref={stage}>
      <picture>
        <source media={PORTRAIT} srcSet={publicPath(questionStillPaths.portrait)} width={750} height={1125}/>
        <img className="pc-spiral-still" src={publicPath(questionStillPaths.wide)} alt={copy.still} width={1600} height={900} decoding="async"/>
      </picture>
      {live ? <canvas className="pc-spiral-canvas" ref={canvas} tabIndex={0} role="img" aria-label={copy.canvas}/> : null}
      {live && mode === 'visitor' && asked ? <p className="pc-qf-visitor" ref={visitorLabel}><span className="pc-spiral-kind">{copy.generative}</span> {asked.label}</p> : null}
      {live ? <nav className="pc-spiral-points" aria-label={copy.points}>
        <div className="pc-spiral-group">
          {zoneOrder.map(id => <button key={id} type="button" className="pc-spiral-zone" aria-pressed={zone === id} {...pointer(zoneKey(id))} onClick={() => chooseZone(zone === id ? null : id)}>{zoneNames[id]}</button>)}
        </div>
        <ul aria-label={copy.investigationsLegend}>
          {investigations.map(item => <li key={item.slug} hidden={!onFigure(item.slug)}><a href={publicPath(hrefs.get(item.slug)!)} {...pointer(item.slug)}>{caseNames[item.slug]}</a></li>)}
        </ul>
        {thread ? <ol aria-hidden="true" hidden={mode !== 'thread'}>
          {ordered.flatMap(element => partIds(element).map(id => <li key={id}><span className="pc-qf-step" ref={register(id)}>{numberOf.get(element.id)}</span></li>))}
        </ol> : null}
      </nav> : null}
    </div>
    {live ? <div className="pc-spiral-console">
      <div className="pc-spiral-panel">
        <fieldset className="pc-spiral-set">
          <legend>{copy.modesLegend}</legend>
          {fieldModes.map(id => <button type="button" key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>{copy.modes[id].label}{copy.modes[id].note ? <span className="pc-spiral-baseline"> {copy.modes[id].note}</span> : null}</button>)}
        </fieldset>
        <p className="pc-spiral-detail" aria-live="polite">{copy.modes[mode].detail}</p>
        {mode === 'thread' ? <fieldset className="pc-spiral-set">
          <legend>{copy.investigationsLegend}</legend>
          {investigations.map(item => <button type="button" key={item.slug} aria-pressed={chosen === item.slug} onClick={() => setChosen(item.slug)}>{caseNames[item.slug]}</button>)}
        </fieldset> : null}
        {mode === 'visitor' ? <fieldset className="pc-spiral-set">
          <legend>{copy.visitorsLegend}</legend>
          {fieldInput.visitors.map(item => <button type="button" key={item.id} aria-pressed={visitor === item.id} onClick={() => setVisitor(item.id)}>{item.label}</button>)}
        </fieldset> : null}
        <div className="pc-spiral-tools">
          {reduced ? null : <button type="button" onClick={() => { const next = !paused; setPaused(next); if (!next && cause === 'frame-budget') setCause(null); controller.current?.setPaused(next) }}>{paused ? copy.play : copy.pause}</button>}
          <button type="button" onClick={() => { controller.current?.resetView(); setZone(null) }}>{copy.reset}</button>
        </div>
        {reduced ? <p className="pc-spiral-motion">{copy.reduced}</p> : cause === 'frame-budget' && paused ? <p className="pc-spiral-motion">{copy.slow}</p> : null}
        <details className="pc-spiral-studies pc-qf-legend">
          <summary>{copy.legend.title}</summary>
          <dl>{copy.legend.items.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        </details>
      </div>
      <div className="pc-spiral-inspector">
        {mode === 'thread' && thread ? <>
          <p className="pc-spiral-kind">{copy.modes.thread.label}</p>
          <p className="pc-spiral-title">{caseNames[thread.slug]}</p>
          <ol className="pc-qf-thread">{ordered.map(element => <li key={element.id}><span className="pc-qf-what">{copy.kind[element.kind]}{element.role ? `, ${copy.role[element.role]}` : ''}</span> {element.label}</li>)}</ol>
        </> : mode === 'visitor' && asked ? <>
          <p className="pc-spiral-kind">{copy.generative}</p>
          <p className="pc-spiral-title">{asked.label}</p>
          <ul className="pc-qf-thread">{asked.relevant.map(item => <li key={item.element}><span className="pc-qf-what">{caseNames[item.slug]}</span> {item.why}</li>)}</ul>
          <p>{copy.gathers([...new Set(asked.relevant.map(item => pathLabel(item.slug)).filter((label): label is string => !!label))])}</p>
        </> : <>
          <p className="pc-spiral-kind">{copy.modes[mode].label}</p>
          <ul className="pc-qf-thread">{investigations.map(item => { const origin = item.elements.find(element => element.role === 'originating')!; return <li key={item.slug}><span className="pc-qf-what">{caseNames[item.slug]}</span> {origin.label} <span className="pc-qf-status">({origin.provenance ? copy.provenance[origin.provenance] : copy.wording[origin.wording]})</span></li> })}</ul>
        </>}
        <p className="pc-spiral-status">{copy.statusLine}</p>
      </div>
    </div> : null}
    <figcaption className="pc-spiral-caption">{review.caption}</figcaption>
  </figure>
}

/** A question's provenance, wording, approval and scope, each said apart (Sami Belina, 14 December). */
const questionLine = (element: FieldElement) => [
  element.provenance ? copy.provenance[element.provenance] : null, copy.wording[element.wording], copy.approval[element.approval],
  element.scope ? copy.scope[element.scope] : null, element.asker ? copy.asker[element.asker] : null,
].filter(Boolean).join('; ')

/** A case text excerpt as the case shows it, with its verbal stress. */
const Excerpt = ({ text }: { text: string }) => <q className="pc-qf-excerpt"><Stressed text={text}/></q>

/**
 * The list: every arrangement's content, in order, with every link, complete without JavaScript. Each element says
 * what kind it is, whose words, which domain it is placed in (a proposal), and the case text it rests on.
 */
function QuestionFieldReading({ data }: { data: QuestionFieldData }) {
  const cases = new Map(data.cases.map(item => [item.slug, item]))
  const investigations = fieldInvestigations.filter(item => cases.has(item.slug))
  const shown = new Set(investigations.map(item => item.slug))
  const pathOf = (slug: string) => data.paths.find(path => path.cases.some(entry => entry.slug === slug))
  return <section className="pc-section pc-spiral-reading" id="question-reading" aria-labelledby="pc-qf-reading">
    <h2 id="pc-qf-reading"><Stressed text={copy.reading.title} heading/></h2>
    <p>{copy.reading.intro}</p>
    <h3>{copy.reading.readingTitle}</h3>
    <p>{copy.reading.readingIntro}</p>
    <div className="pc-spiral-zones">
      {data.paths.map(path => <section key={path.id} aria-labelledby={`pc-qf-path-${path.id}`}>
        <h4 id={`pc-qf-path-${path.id}`}>{path.label}</h4>
        <ol>{path.cases.map(entry => <li key={entry.slug}>{shown.has(entry.slug) ? <a href={publicPath(entry.href)}>{entry.name}</a> : <span>{entry.name}</span>}</li>)}</ol>
      </section>)}
    </div>
    <h3>{copy.reading.questionTitle}</h3>
    <ul className="pc-qf-list">{investigations.map(item => {
      const origin = item.elements.find(element => element.role === 'originating' && !element.within)!, path = pathOf(item.slug), present = path?.cases.filter(entry => shown.has(entry.slug)) ?? []
      return <li key={item.slug}>
        <a href={publicPath(cases.get(item.slug)!.href)}>{caseNames[item.slug]}</a>: “{origin.label}” <span className="pc-qf-status">({questionLine(origin)}). {copy.domainLine(origin.domains.map(id => zoneNames[id]))}. {copy.historical}</span>
        {path ? <span className="pc-qf-status"> {present.length > 1 ? copy.inPath(path.label, present.findIndex(entry => entry.slug === item.slug) + 1, present.length) : copy.notInPath}.</span> : null}
      </li>
    })}</ul>
    <h3>{copy.reading.threadTitle}</h3>
    <p>{copy.reading.threadIntro}</p>
    {investigations.map(item => {
      const ordered = inquiryOrder(item)
      return <section key={item.slug} className="pc-qf-case" aria-labelledby={`pc-qf-thread-${item.slug}`}>
        <h4 id={`pc-qf-thread-${item.slug}`}>{caseNames[item.slug]}</h4>
        <ol className="pc-qf-list">{ordered.map(element => {
          const into = item.steps.filter(step => step.to === element.id)
          return <li key={element.id} id={`pc-qf-${element.id}`}>
            <span className="pc-qf-what">{copy.kind[element.kind]}{element.role ? `, ${copy.role[element.role]}` : ''}</span> {element.wording === 'claude' ? element.label : `“${element.label}”`}
            <span className="pc-qf-status"> {element.kind === 'question' ? `${questionLine(element)}. ` : ''}{copy.domainLine(element.domains.map(id => zoneNames[id]))}: {element.why}{element.within ? ` ${copy.within(plainWords(item.elements.find(other => other.id === element.within)!.label))}` : ''}{element.form ? ` ${copy.form(element.form)}` : ''}</span>
            <ul className="pc-qf-sources">{element.sources.map(source => <li key={source.field + source.excerpt}>{copy.reading.source} {copy.field[source.field]}: <Excerpt text={source.excerpt}/></li>)}
              {into.map(step => <li key={step.from}>{copy.stepLine[step.basis]}, after {plainWords(item.elements.find(other => other.id === step.from)!.label)}{step.source ? <>: <Excerpt text={step.source.excerpt}/></> : '.'}</li>)}
            </ul>
          </li>
        })}</ol>
        <p><a href={publicPath(cases.get(item.slug)!.href)}>{copy.readCase(plainWords(cases.get(item.slug)!.title))}</a></p>
      </section>
    })}
    <h3>{copy.reading.visitorTitle}</h3>
    <p>{copy.reading.visitorIntro}</p>
    <ul className="pc-qf-list">{visitorQuestions.map(question => <li key={question.id}>
      <span className="pc-qf-what">{copy.generative}</span> {question.label} <span className="pc-qf-status">{copy.gathers([...new Set(question.relevant.filter(item => shown.has(item.slug)).map(item => pathOf(item.slug)?.label).filter((label): label is string => !!label))])}</span>
      <ul className="pc-qf-sources">{question.relevant.filter(item => shown.has(item.slug)).map(item => <li key={item.element}>
        <a href={`#pc-qf-${item.element}`}>{caseNames[item.slug]}</a>: {item.why} {copy.reading.source} {copy.field[item.source.field]}: <Excerpt text={item.source.excerpt}/>
      </li>)}</ul>
    </li>)}</ul>
  </section>
}

/**
 * The specimen page (/system/question-field/, noindex; linked from the living spiral's page only): the figure, its
 * list, what each mapping means and does not, what the comparison shows, and what Sami Belina is asked to decide.
 */
export function QuestionFieldSpecimen({ data }: { data?: QuestionFieldData }) {
  const field = data ?? { caseCount: 0, paths: [], cases: [] }
  return <>
    <p className="pc-kicker pc-spiral-specimen">{copy.kicker} · <a href={publicPath('/system/living-spiral/')}>{copy.spiralLink}</a></p>
    <section className="pc-spiral-band" aria-labelledby="pc-qf-title">
      <div className="pc-spiral-copy">
        <h1 id="pc-qf-title"><Stressed text={copy.title} heading/></h1>
        <p className="pc-qf-intro">{copy.intro}</p>
      </div>
      <QuestionFieldFigure data={field}/>
    </section>
    <QuestionFieldReading data={field}/>
    <section className="pc-section" aria-labelledby="pc-qf-mappings">
      <h2 id="pc-qf-mappings"><Stressed text={review.mappings.title} heading/></h2>
      <p>{review.mappings.intro}</p>
      <div className="pc-qf-table"><table>
        <thead><tr>{review.mappings.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{review.mappings.rows.map(([term, ...cells]) => <tr key={term}><th scope="row">{term}</th>{cells.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    </section>
    <section className="pc-section" aria-labelledby="pc-qf-reveals">
      <h2 id="pc-qf-reveals"><Stressed text={review.reveals.title} heading/></h2>
      <p>{review.reveals.intro}</p>
      <ul>{review.reveals.items.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section className="pc-section" aria-labelledby="pc-qf-distinctions">
      <h2 id="pc-qf-distinctions"><Stressed text={review.distinctions.title} heading/></h2>
      <p>{review.distinctions.intro}</p>
      <dl className="pc-spiral-built">{review.distinctions.items.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <section className="pc-section" aria-labelledby="pc-qf-compare">
      <h2 id="pc-qf-compare"><Stressed text={review.compare.title} heading/></h2>
      <p>{review.compare.intro}</p>
      <div className="pc-qf-table"><table>
        <thead><tr>{review.compare.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{review.compare.rows.map(([term, ...cells]) => <tr key={term}><th scope="row">{term}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
    </section>
    <section className="pc-section" aria-labelledby="pc-qf-open">
      <h2 id="pc-qf-open"><Stressed text={review.open.title} heading/></h2>
      <ul>{review.open.items.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
  </>
}
