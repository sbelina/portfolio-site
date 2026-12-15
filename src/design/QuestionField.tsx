import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { publicPath } from '../public-path'
import type { Bounds } from '../construction/living-field'
import type { SpiralInput, ZoneId } from '../construction/living-spiral'
import { SPIRAL_DEFAULTS } from '../construction/living-spiral-studies'
import type { StudyPath } from '../construction/field-studies'
import { LOCAL_PERSPECTIVE, angleStudies, fieldModes, fieldSets, scopeViews, type AngleStudy, type FieldMode, type FieldSet, type ScopeView } from '../construction/question-field-modes'
import type { FieldState, QuestionFieldInput } from '../construction/question-field'
import type { OriginDisplay } from '../construction/origination'
import { noOrigin } from '../content/origination'
import { fieldDestinations, statedMemberships } from '../content/landing-field'
import { spiralPlacements, zoneNames, zoneOrder } from '../content/living-spiral'
import { caseNames } from '../content/primary-evidence'
import { fieldInvestigations, firstFour, perspectives, plainWords, questionFieldCopy as copy, questionFieldReview as review, type FieldElement, type FieldInvestigation } from '../content/question-field'
import { Stressed } from '../content/emphasis'
import type { SpiralController, SpiralQuality } from './living-spiral-canvas'
import type { BudgetStep } from './living-field-canvas'

/** The two stills (the question arrangement), written by scripts/prerender.tsx from the live renderer's recipe. */
export const questionStillPaths = { wide: '/art/questions/wide.svg', portrait: '/art/questions/portrait.svg' } as const
/** `origins`: each work's proposed introduction as the projection admitted it (PC-WD-04 Structural Revision v3 §3.3.6). */
export type QuestionFieldData = { caseCount: number; paths: StudyPath[]; cases: { slug: string; href: string; title: string }[]; origins?: Readonly<Record<string, OriginDisplay>> }

const motionQuery = '(prefers-reduced-motion: reduce)'
const WIDE = '(width > 961px)'
const PORTRAIT = '(max-width: 39.99rem)'
/** The longest question a visitor can bring: long enough for a question, short enough to sit on the figure. */
const LOCAL_LENGTH = 160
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
/** The construction's input for a set of works: their elements, the perspectives that reach them, and the paths. */
function fieldInputFor(investigations: readonly FieldInvestigation[], hrefs: ReadonlyMap<string, string>, paths: readonly StudyPath[]): QuestionFieldInput {
  const present = new Set(investigations.map(item => item.slug))
  return {
    investigations: investigations.map(item => ({ ...item, href: hrefs.get(item.slug)!, name: caseNames[item.slug] ?? item.slug })),
    visitors: perspectives.filter(item => !item.from || present.has(item.from.slug)).map(item => ({ ...item, relevant: item.relevant.filter(link => present.has(link.slug)) })).filter(item => item.relevant.length),
    paths: paths.map(path => ({ id: path.id, label: path.label, cases: path.cases.map(entry => ({ slug: entry.slug })) })),
  }
}

/**
 * The question field's figure (14 December 2026; docs/codex/DEC-13-LIVING-SPIRAL.md). Complete without JavaScript:
 * the still of the question arrangement, and the list after it, which gives everything every arrangement shows. Once
 * the page is readable, the living spiral's renderer mounts with the question field drawn over its body; the
 * investigations sit on it as links, the domains' names change the field of view, and the console chooses the
 * arrangement, the works shown, the angle study and the scope view. The spiral's rules hold: motion only when allowed
 * and on screen, pause, the frame budget, the still on any failure. Low data skips the renderer.
 *
 * A visitor's own question lives in this component's state and nowhere else: it is not stored, counted or sent, and it
 * never enters the construction's subject or model, which are frozen.
 */
function QuestionFieldFigure({ data }: { data: QuestionFieldData }) {
  const destinations = useMemo(() => fieldDestinations(data.caseCount), [data.caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  const spiralInput = useMemo((): SpiralInput => ({ points: destinations, placements: spiralPlacements, relations: stated, paths: data.paths, zones: zoneNames }), [destinations, stated, data.paths])
  const hrefs = useMemo(() => new Map(data.cases.map(item => [item.slug, item.href])), [data.cases])
  const sets = useMemo(() => {
    const all = fieldInvestigations.filter(item => hrefs.has(item.slug))
    return { nine: all, four: all.filter(item => (firstFour as readonly string[]).includes(item.slug)) } satisfies Record<FieldSet, readonly FieldInvestigation[]>
  }, [hrefs])
  const inputs = useMemo(() => ({ nine: fieldInputFor(sets.nine, hrefs, data.paths), four: fieldInputFor(sets.four, hrefs, data.paths) }), [sets, hrefs, data.paths])
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), visitorLabel = useRef<HTMLParagraphElement>(null)
  const anchors = useRef(new Map<string, HTMLElement>())
  const controller = useRef<SpiralController | null>(null)
  const modules = useRef<{ canvas: typeof import('./living-spiral-canvas'); field: typeof import('../construction/question-field'); spiral: typeof import('../construction/living-spiral') } | null>(null)
  const [phase, setPhase] = useState<Phase>('still')
  const [cause, setCause] = useState<Cause | null>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [mode, setMode] = useState<FieldMode>('question')
  const [set, setSet] = useState<FieldSet>('nine')
  const [angle, setAngle] = useState<AngleStudy>('alphabetical')
  const [scope, setScope] = useState<ScopeView>('size-connection')
  const [chosen, setChosen] = useState<string>(sets.nine[0]?.slug ?? '')
  const [emphasis, setEmphasis] = useState<string | null>(null)
  const [visitor, setVisitor] = useState<string>(inputs.nine.visitors[0]?.id ?? '')
  // A visitor's own question: the words and works being chosen, and the question once brought (both only here).
  const [draft, setDraft] = useState('')
  const [draftWorks, setDraftWorks] = useState<string[]>([])
  const [local, setLocal] = useState<{ label: string; works: string[] } | null>(null)
  const [zone, setZone] = useState<ZoneId | null>(null)
  const [portrait, setPortrait] = useState(false)
  const [, setQuality] = useState<SpiralQuality>('full')
  const investigations = sets[set], fieldInput = inputs[set]
  // The state the overlay reads each frame; the page writes it and asks for a new layout.
  const state = useRef<FieldState & { set: FieldSet; fresh: boolean }>({ mode: 'question', investigation: chosen, visitor, set, angle, scope, emphasis, local, fresh: true })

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
      const spiralModel = modules.current.spiral.spiralModel(modules.current.spiral.spiralSubject(spiralInput))
      // The nine and the first four are two models of two subjects; the page shows one at a time.
      const models = { nine: field.questionFieldModel(field.questionFieldSubject(inputs.nine), spiralModel), four: field.questionFieldModel(field.questionFieldSubject(inputs.four), spiralModel) }
      // What the overlay keeps between frames: each investigation's meridian and anchor as they glide to their targets.
      const start = models[state.current.set]
      const meridians = new Map(models.nine.investigations.map(item => [item.slug, item.meridian])), spreads = new Map(models.nine.investigations.map(item => [item.slug, 1]))
      const places = new Map(models.nine.investigations.map(item => [item.slug, field.anchorFor(models.nine, item.slug, state.current.mode)]))
      for (const item of start.investigations) places.set(item.slug, field.anchorFor(start, item.slug, state.current.mode))
      let front = 0, last: number | null = null, screen: ReturnType<typeof field.fieldScreen> | null = null, origin: readonly [number, number] | null = null
      mounted = renderer.mountLivingSpiral({
        canvas: canvasElement, stage: stageElement, input: spiralInput, anchors: anchors.current, layout, form: 'cone', studies: SPIRAL_DEFAULTS, paused,
        onStep: (step: BudgetStep, now: SpiralQuality) => { setCause(step === 'pause' ? 'frame-budget' : step); setQuality(now); if (step === 'pause') setPaused(true) },
        overlay: {
          positions(_, view, geometry) {
            const now = state.current, model = models[now.set]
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
            const shownPlaces = new Map(model.investigations.map(item => [item.slug, places.get(item.slug)!]))
            screen = field.fieldScreen(model, view, geometry, shownPlaces, meridians, spreads)
            const box = visitorLabel.current?.getBoundingClientRect(), base = stageElement.getBoundingClientRect()
            origin = now.mode === 'visitor' && box && box.width ? [box.left - base.left + Math.min(box.width, 18), box.bottom - base.top] : null
            const shown = now.mode === 'thread' ? model.parts.filter(part => part.investigation === now.investigation) : []
            return [
              ...model.investigations.map(item => { const at = screen!.anchors.get(item.slug)!; return { id: item.slug, x: at[0], y: at[1] } }),
              ...shown.map(part => { const at = screen!.parts.get(part.id)!; return { id: part.id, x: at[0], y: at[1] } }),
            ]
          },
          render(_, view, geometry, labels, active, sink) {
            const now = state.current, model = models[now.set]
            if (screen) field.renderQuestionField(model, view, geometry, now, screen, new Map(model.investigations.map(item => [item.slug, places.get(item.slug)!])), labels, active, sink, origin)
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
  }, [phase, spiralInput, inputs, paused])
  useEffect(() => () => teardown.current?.(), [])
  useEffect(() => {
    let query: MediaQueryList
    try { query = matchMedia(PORTRAIT) } catch { return }
    const update = () => setPortrait(query.matches)
    update(); query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  // Choosing a set keeps the followed investigation and the perspective only if they are in it.
  const thread = investigations.find(item => item.slug === chosen) ?? investigations[0]
  const perspective = visitor === LOCAL_PERSPECTIVE ? null : fieldInput.visitors.find(item => item.id === visitor) ?? fieldInput.visitors[0]
  const visitorId = visitor === LOCAL_PERSPECTIVE && local ? LOCAL_PERSPECTIVE : perspective?.id ?? ''
  const localShown = visitorId === LOCAL_PERSPECTIVE && local ? { label: local.label, works: local.works.filter(slug => investigations.some(item => item.slug === slug)) } : null
  const emphasized = emphasis && thread?.elements.some(element => element.id === emphasis && element.kind === 'question') ? emphasis : thread?.elements.find(element => element.places)?.id ?? null
  // The arrangement and every choice are read by the overlay each frame.
  useEffect(() => {
    const before = state.current
    const fresh = (mode === 'visitor' && (before.mode !== 'visitor' || before.visitor !== visitorId || before.local !== localShown)) || (mode === 'thread' && (before.mode !== 'thread' || before.investigation !== thread?.slug)) || before.set !== set
    state.current = { mode, investigation: thread?.slug ?? null, visitor: visitorId, set, angle, scope, emphasis: emphasized, local: localShown, fresh: fresh || before.fresh }
    if (phase !== 'live' || !modules.current) return
    controller.current?.setLens(modules.current.field.bodyLens(mode))
    controller.current?.setPath(null)
    controller.current?.measure()
  // localShown is derived from local, visitorId and the set, which are listed.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, thread?.slug, visitorId, local, set, angle, scope, emphasized, portrait])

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
  const ordered = thread ? inquiryOrder(thread) : []
  const numberOf = new Map(ordered.map((element, index) => [element.id, index + 1]))
  const pathLabel = (slug: string) => data.paths.find(path => path.cases.some(entry => entry.slug === slug))?.label
  const forward = mode === 'visitor' ? (localShown ? localShown.works : [...new Set(perspective?.relevant.map(item => item.slug) ?? [])]) : []
  // Following one investigation, or a perspective, the others turn behind the body: their labels leave the figure (the
  // console and the list keep every link), so they never cover the work in front.
  const onFigure = (slug: string) => investigations.some(item => item.slug === slug) && (mode === 'thread' ? slug === thread?.slug : mode === 'visitor' ? forward.includes(slug) : true)
  const bringYours = (event: FormEvent) => {
    event.preventDefault()
    const label = draft.trim().slice(0, LOCAL_LENGTH), works = draftWorks.filter(slug => investigations.some(item => item.slug === slug))
    if (!label || !works.length) return
    setLocal({ label, works }); setVisitor(LOCAL_PERSPECTIVE)
  }
  const clearYours = () => { setLocal(null); setDraft(''); setDraftWorks([]); setVisitor(fieldInput.visitors[0]?.id ?? '') }
  const anchorOf = (item: FieldInvestigation) => item.elements.find(element => element.places)!

  return <figure className="pc-spiral pc-qf" data-mode={live ? 'live' : 'still'} data-cause={cause ?? undefined} data-arrangement={mode} data-set={set} data-angle={angle} data-scope={scope} data-zone={zone ?? 'whole'}>
    <a className="pc-spiral-bypass" href="#question-reading">{copy.bypass}</a>
    <div className="pc-spiral-stage" ref={stage}>
      <picture>
        <source media={PORTRAIT} srcSet={publicPath(questionStillPaths.portrait)} width={750} height={1125}/>
        <img className="pc-spiral-still" src={publicPath(questionStillPaths.wide)} alt={copy.still} width={1600} height={900} decoding="async"/>
      </picture>
      {live ? <canvas className="pc-spiral-canvas" ref={canvas} tabIndex={0} role="img" aria-label={copy.canvas}/> : null}
      {live && mode === 'visitor' && (localShown || perspective) ? <p className="pc-qf-visitor" ref={visitorLabel}>
        <span className="pc-spiral-kind">{localShown ? copy.source.yours : copy.source[perspective!.source ?? 'generative']}</span> {localShown ? localShown.label : perspective!.label}
      </p> : null}
      {live ? <nav className="pc-spiral-points" aria-label={copy.points}>
        <div className="pc-spiral-group">
          {zoneOrder.map(id => <button key={id} type="button" className="pc-spiral-zone" aria-pressed={zone === id} {...pointer(zoneKey(id))} onClick={() => chooseZone(zone === id ? null : id)}>{zoneNames[id]}</button>)}
        </div>
        <ul aria-label={copy.investigationsLegend}>
          {sets.nine.map(item => <li key={item.slug} hidden={!onFigure(item.slug)}><a href={publicPath(hrefs.get(item.slug)!)} {...pointer(item.slug)}>{caseNames[item.slug]}</a></li>)}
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
        <fieldset className="pc-spiral-set">
          <legend>{copy.sets.legend}</legend>
          {fieldSets.map(id => <button type="button" key={id} aria-pressed={set === id} onClick={() => setSet(id)}>{copy.sets[id]}</button>)}
        </fieldset>
        {mode === 'question' ? <>
          <fieldset className="pc-spiral-set">
            <legend>{copy.angles.legend}</legend>
            {angleStudies.map(id => <button type="button" key={id} aria-pressed={angle === id} onClick={() => setAngle(id)}>{copy.angles[id].label}</button>)}
          </fieldset>
          <p className="pc-qf-note">{copy.angles[angle].detail}</p>
        </> : null}
        {mode === 'thread' ? <>
          <fieldset className="pc-spiral-set">
            <legend>{copy.investigationsLegend}</legend>
            {investigations.map(item => <button type="button" key={item.slug} aria-pressed={thread?.slug === item.slug} onClick={() => { setChosen(item.slug); setEmphasis(null) }}>{caseNames[item.slug]}</button>)}
          </fieldset>
          <fieldset className="pc-spiral-set">
            <legend>{copy.scopes.legend}</legend>
            {scopeViews.map(id => <button type="button" key={id} aria-pressed={scope === id} onClick={() => setScope(id)}>{copy.scopes[id].label}</button>)}
          </fieldset>
          <p className="pc-qf-note">{copy.scopes[scope].detail}</p>
          {scope === 'emphasis' && thread ? <fieldset className="pc-spiral-set">
            <legend>{copy.emphasisLegend}</legend>
            {ordered.filter(element => element.kind === 'question').map(element => <button type="button" key={element.id} aria-pressed={emphasized === element.id} onClick={() => setEmphasis(element.id)}>{numberOf.get(element.id)}. {plainWords(element.label)}</button>)}
          </fieldset> : null}
        </> : null}
        {mode === 'visitor' ? <>
          <fieldset className="pc-spiral-set">
            <legend>{copy.visitorsLegend}</legend>
            {fieldInput.visitors.map(item => <button type="button" key={item.id} aria-pressed={visitorId === item.id} onClick={() => setVisitor(item.id)}><span className="pc-qf-source">{copy.source[item.source ?? 'generative']}</span> {item.label}</button>)}
            {local ? <button type="button" aria-pressed={visitorId === LOCAL_PERSPECTIVE} onClick={() => setVisitor(LOCAL_PERSPECTIVE)}><span className="pc-qf-source">{copy.source.yours}</span> {local.label}</button> : null}
          </fieldset>
          <form className="pc-qf-local" onSubmit={bringYours}>
            <fieldset>
              <legend>{copy.local.legend}</legend>
              <label className="pc-qf-input">{copy.local.label} <input type="text" value={draft} maxLength={LOCAL_LENGTH} autoComplete="off" spellCheck onChange={event => setDraft(event.currentTarget.value)}/></label>
              <fieldset className="pc-qf-works">
                <legend>{copy.local.works}</legend>
                {investigations.map(item => <label key={item.slug}><input type="checkbox" checked={draftWorks.includes(item.slug)} onChange={event => { const on = event.currentTarget.checked; setDraftWorks(works => on ? [...works, item.slug] : works.filter(slug => slug !== item.slug)) }}/> {caseNames[item.slug]}</label>)}
              </fieldset>
              <p className="pc-qf-note">{copy.local.note}</p>
              <div className="pc-spiral-tools">
                <button type="submit" disabled={!draft.trim() || !draftWorks.length}>{copy.local.apply}</button>
                {local || draft || draftWorks.length ? <button type="button" onClick={clearYours}>{copy.local.clear}</button> : null}
              </div>
              {!draft.trim() || !draftWorks.length ? <p className="pc-qf-note">{copy.local.none}</p> : null}
            </fieldset>
          </form>
        </> : null}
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
          <OriginLine display={data.origins?.[`inspector:${thread.slug}`]} slug={thread.slug}/>
          <ol className="pc-qf-thread">{ordered.map(element => <li key={element.id}><span className="pc-qf-what">{copy.kind[element.kind]}{element.role ? `, ${copy.role[element.role]}` : ''}</span> {element.label}</li>)}</ol>
        </> : mode === 'visitor' && localShown ? <>
          <p className="pc-spiral-kind">{copy.source.yours}</p>
          <p className="pc-spiral-title">{localShown.label}</p>
          <ul className="pc-qf-thread">{localShown.works.map(slug => <li key={slug}>{caseNames[slug]}</li>)}</ul>
          <p>{copy.local.chosen}</p>
        </> : mode === 'visitor' && perspective ? <>
          <p className="pc-spiral-kind">{copy.source[perspective.source ?? 'generative']}</p>
          <p className="pc-spiral-title">{perspective.label}</p>
          <ul className="pc-qf-thread">{perspective.relevant.map(item => <li key={item.element}><span className="pc-qf-what">{caseNames[item.slug]}</span> {item.why}</li>)}</ul>
          <p>{copy.gathers([...new Set(perspective.relevant.map(item => pathLabel(item.slug)).filter((label): label is string => !!label))])}</p>
        </> : <>
          <p className="pc-spiral-kind">{copy.modes[mode].label}</p>
          <ul className="pc-qf-thread">{investigations.map(item => { const anchor = anchorOf(item); return <li key={item.slug}><span className="pc-qf-what">{caseNames[item.slug]}</span> {anchor.label} <span className="pc-qf-status">({anchor.provenance ? copy.provenance[anchor.provenance] : copy.wording[anchor.wording]})</span></li> })}</ul>
        </>}
        {thread && mode !== 'visitor' ? <p><a href={`#pc-qf-thread-${thread.slug}`}>Inspect the sources for {caseNames[thread.slug]}</a></p> : null}
        <p className="pc-spiral-status">{copy.statusLine}</p>
      </div>
    </div> : null}
    <figcaption className="pc-spiral-caption">{review.caption}</figcaption>
  </figure>
}

/**
 * A work's proposed introduction (I44): the case's own words, in the origination role only when the projection admitted
 * the selection, with who proposed it. Without one, the work reads in ordinary text, and the reason is given.
 */
function OriginLine({ display, slug }: { display: OriginDisplay | undefined; slug: string }) {
  if (display && display.kind !== 'ordinary') return <p className="pc-qf-origin"><span className="pc-origin">{display.text}</span>{display.kind === 'review-proposal' ? <span className="pc-origin-attribution"> {display.attribution}</span> : null}</p>
  return noOrigin[slug] ? <p className="pc-qf-status">{noOrigin[slug]}</p> : null
}

/** A question's provenance, wording, approval and focus, each said apart (Sami Belina, 14 December); who asked only where the case says. */
const questionLine = (element: FieldElement) => [
  element.provenance ? copy.provenance[element.provenance] : null, copy.wording[element.wording], copy.approval[element.approval],
  element.focus ? copy.focus[element.focus] : null, element.asker ? copy.asker[element.asker] : null,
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
      const anchor = item.elements.find(element => element.places)!, path = pathOf(item.slug), present = path?.cases.filter(entry => shown.has(entry.slug)) ?? []
      return <li key={item.slug}>
        <a href={publicPath(cases.get(item.slug)!.href)}>{caseNames[item.slug]}</a>: “{anchor.label}” <span className="pc-qf-status">({questionLine(anchor)}). {copy.domainLine(anchor.domains.map(id => zoneNames[id]))}. {copy.anchorLine} {copy.historical} {copy.examines(item.examines)}</span>
        {path ? <span className="pc-qf-status"> {present.length > 1 ? copy.inPath(path.label, present.findIndex(entry => entry.slug === item.slug) + 1, present.length) : copy.notInPath}.</span> : null}
      </li>
    })}</ul>
    <h3>{copy.reading.threadTitle}</h3>
    <p>{copy.reading.threadIntro}</p>
    {investigations.map(item => {
      const ordered = inquiryOrder(item)
      const labelOf = (id: string) => plainWords(item.elements.find(other => other.id === id)!.label)
      return <section key={item.slug} className="pc-qf-case" aria-labelledby={`pc-qf-thread-${item.slug}`}>
        <h4 id={`pc-qf-thread-${item.slug}`}>{caseNames[item.slug]}</h4>
        <a className="pc-text-link" href={publicPath(cases.get(item.slug)!.href)}>Read the investigation</a>
        <OriginLine display={data.origins?.[`inspector:${item.slug}`]} slug={item.slug}/>
        <ol className="pc-qf-list">{ordered.map(element => {
          const into = item.steps.filter(step => step.to === element.id)
          return <li key={element.id} id={`pc-qf-${element.id}`}>
            <span className="pc-qf-what">{copy.kind[element.kind]}{element.role ? `, ${copy.role[element.role]}` : ''}</span> {element.wording === 'case' ? `“${element.label}”` : element.label}
            <span className="pc-qf-status"> {element.kind === 'question' ? `${questionLine(element)}. ` : ''}{copy.domainLine(element.domains.map(id => zoneNames[id]))}: {element.why}{element.within?.length ? ` ${copy.within(element.within.map(labelOf))}` : ''}{element.form ? ` ${copy.form(element.form)}` : ''}</span>
            <ul className="pc-qf-sources">{element.sources.map(source => <li key={source.field + source.excerpt}>{copy.reading.source} {copy.field[source.field]}: <Excerpt text={source.excerpt}/></li>)}
              {into.map(step => <li key={step.from}>{copy.stepLine[step.basis]}, after {labelOf(step.from)}{step.source ? <>: <Excerpt text={step.source.excerpt}/></> : '.'}</li>)}
            </ul>
          </li>
        })}</ol>
        <p><a href={publicPath(cases.get(item.slug)!.href)}>{copy.readCase(plainWords(cases.get(item.slug)!.title))}</a></p>
      </section>
    })}
    <h3>{copy.reading.visitorTitle}</h3>
    <p>{copy.reading.visitorIntro}</p>
    <ul className="pc-qf-list">{perspectives.filter(question => question.relevant.some(item => shown.has(item.slug))).map(question => <li key={question.id}>
      <span className="pc-qf-what">{copy.source[question.source]}</span> {question.label} <span className="pc-qf-status">{copy.gathers([...new Set(question.relevant.filter(item => shown.has(item.slug)).map(item => pathOf(item.slug)?.label).filter((label): label is string => !!label))])}</span>
      <ul className="pc-qf-sources">{question.from ? <li><a href={`#pc-qf-${question.from.element}`}>{caseNames[question.from.slug]}</a>: {copy.provenance[question.provenance]}; {copy.wording[question.wording]}.</li> : null}
        {question.relevant.filter(item => shown.has(item.slug)).map(item => <li key={item.element}>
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
    <p><a className="pc-text-link" href={publicPath('/system/compositions/atlas-of-inquiry/#compare-frames')}>Explore how weighting changes distance in a fictional Atlas</a></p>
    <QuestionFieldReading data={field}/>
    <section className="pc-section" aria-labelledby="pc-qf-mappings">
      <h2 id="pc-qf-mappings"><Stressed text={review.mappings.title} heading/></h2>
      <p>{review.mappings.intro}</p>
      <div className="pc-qf-table" role="region" aria-labelledby="pc-qf-mappings" tabIndex={0}><table>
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
      <div className="pc-qf-table" role="region" aria-labelledby="pc-qf-compare" tabIndex={0}><table>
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
