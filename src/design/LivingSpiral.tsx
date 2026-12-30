import { changeInPlace } from '../components/localSelection'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { SelectedInquiries, type Inquiry } from './SelectedInquiries'
import { ProjectionStudy } from './ProjectionStudy'
import { publicPath } from '../public-path'
import type { Bounds } from '../construction/living-field'
import type { Form, SpiralInput, SpiralMaterial, ZoneId } from '../construction/living-spiral'
import { OPENING_RANGE, SPIRAL_BASELINE, SPIRAL_DEFAULTS, SPIRAL_STUDIES, spiralLenses, spiralStudyIds, type SpiralLens, type SpiralStudies, type SpiralStudyId } from '../construction/living-spiral-studies'
import type { StudyPath } from '../construction/field-studies'
import { fieldCopy, fieldDestinations, statedMemberships } from '../content/landing-field'
import { foundationPages } from '../content/site-map'
import { professionalIdentity } from '../content/recruiter'
import { compositionCopy, inquiryLensDetails, spiralCopy, spiralFixtures, spiralHeadline, spiralLensCopy, spiralPlacements, spiralStudyCopy, zoneDescriptions, zoneNames, zoneOrder, type SpiralFixture } from '../content/living-spiral'
import { Stressed } from '../content/emphasis'
import { HeroHeadline, HeroLead, OriginationStudy, type HeadlineId, type HeroComposition, type IntroId, type OriginDisplays } from './OriginationStudy'
import type { SpiralController, SpiralQuality } from './living-spiral-canvas'
import type { BudgetStep } from './living-field-canvas'
import { describeObservation, requestConditions, type WeatherQuery } from './living-field-weather'

/** The two stills, one per composition, written by scripts/prerender.tsx from the same recipe as the live renderer. */
export const inquiryStill = '/art/spiral/inquiry.svg'
export const spiralStillPaths = { wide: '/art/spiral/wide.svg', portrait: '/art/spiral/portrait.svg' } as const
/** `origins`: the origination study's selections as the projection admitted them (scripts/prerender.tsx). */
export type SpiralData = { caseCount: number; paths: StudyPath[]; origins?: OriginDisplays; encounter?: boolean; inquiries?: Inquiry[] }

const motionQuery = '(prefers-reduced-motion: reduce)'
/** Above this width the spiral is the band's background, beside the words; below it, a figure of its own. */
const WIDE = '(width > 961px)'
/** Below this width the stage is portrait (the phone composition) and the portrait still is used. */
const PORTRAIT = '(max-width: 39.99rem)'
const shortLens: Record<SpiralLens, string> = {
  structure: 'Form', relationships: 'Paths', conditions: 'Conditions',
  time: 'Time', knowledge: 'Sources', possibilities: 'Possibilities',
}
const forms: readonly Form[] = ['cone', 'vortex']
type Phase = 'still' | 'mounting' | 'live'
type Cause = 'renderer' | 'context-lost' | 'frame-budget' | 'density' | 'detail'
const zoneKey = (zone: ZoneId) => `zone-${zone}`

const lowData = () => {
  try { return matchMedia('(prefers-reduced-data: reduce)').matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData } catch { return false }
}

// The native fragment also works before hydration. Check the URL before the dynamic
// import, since the first hydrated render still matches the full prerendered entrance.
export function readingHome() {
  return location.hash === '#spiral-reading' || new URLSearchParams(location.search).get('view') === 'read'
}

/**
 * The living spiral (13 December 2026; docs/codex/DEC-13-LIVING-SPIRAL.md): the band's figure. Complete without
 * JavaScript: the still for the visitor's screen, and the reading alternative after the band, which lists everything
 * the figure marks. Once the page is readable the Canvas renderer mounts; the destinations then sit on the spiral as
 * links, the domains' names become the controls that change the field of view, and the console offers six lenses, the
 * reading paths, form, the construction studies (Spiral · S01–S05), one bounded experiment in form, pause, the weather and its fixtures. The living field's rules hold: motion only when allowed and on screen, pause, the
 * frame budget, and the still on any failure.
 */
export function LivingSpiral({ data, material = 'instrument', homeActions, signature }: { data: SpiralData; signature?: React.ReactNode; homeActions?: React.ReactNode; material?: SpiralMaterial }) {
  const destinations = useMemo(() => fieldDestinations(data.caseCount), [data.caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  const input = useMemo((): SpiralInput => ({ points: destinations, placements: spiralPlacements, relations: stated, paths: data.paths, zones: zoneNames }), [destinations, stated, data.paths])
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const anchors = useRef(new Map<string, HTMLElement>())
  const controller = useRef<SpiralController | null>(null)
  // The material is read when the renderer mounts and changed in place after (Specimen A); it never remounts the figure.
  const materialNow = useRef(material)
  const renderer = useRef<typeof import('./living-spiral-canvas') | null>(null)
  const [phase, setPhase] = useState<Phase>('still')
  const [cause, setCause] = useState<Cause | null>(null)
  const [expanded, setExpanded] = useState(false)
  const expandButton = useRef<HTMLButtonElement>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [lens, setLens] = useState<SpiralLens>('structure')
  const [path, setPath] = useState<string | null>(data.paths[0]?.id ?? null)
  const [zone, setZone] = useState<ZoneId | null>(null)
  const [form, setForm] = useState<Form>('cone')
  const [studies, setStudies] = useState<SpiralStudies>({ ...SPIRAL_DEFAULTS })
  const [studied, setStudied] = useState<SpiralStudyId | null>(null)
  const [opening, setOpening] = useState(1)
  const [quality, setQuality] = useState<SpiralQuality>('full')
  const [inspected, setInspected] = useState<string | null>(null)
  // The phone composition: the zones' names are the way in; a zone's destinations are labelled once it is chosen
  // (all of them stay in the reading alternative after the band).
  const [oriented, orient] = useState(false)
  // A paused camera also needs to reveal or clear registration marks.
  useEffect(() => { if (signature) controller.current?.rotate(0) }, [oriented])
  const [portrait, setPortrait] = useState(false)
  const [weather, setWeather] = useState<string>(fieldCopy.weather.idle)
  const weatherRequest = useRef<AbortController | null>(null)

  const onHome = !!homeActions
  const [perspectives, setPerspectives] = useState(false)
  const perspectiveButton = useRef<HTMLButtonElement>(null)
  // Location prompts cannot be aborted. A later choice must win even if permission arrives last.
  const locationChoice = useRef(0)
  const [waiting, setWaiting] = useState(false)
  const cancelLocation = () => { locationChoice.current++; setWaiting(false) }
  const closePerspectives = () => {
    cancelLocation()
    setPerspectives(false)
    perspectiveButton.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (onHome && readingHome()) return
    if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined' || typeof requestAnimationFrame === 'undefined') return
    let cancelled = false
    import('./living-spiral-canvas').then(module => {
      if (cancelled) return
      renderer.current = module
      let reduce = false
      try { reduce = matchMedia(motionQuery).matches } catch { /* motion stays allowed */ }
      setPaused(reduce); setReduced(reduce); setPhase('mounting')
    }).catch(() => { if (!cancelled) setCause('renderer') })
    return () => { cancelled = true }
  }, [onHome])

  const teardown = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    if (phase !== 'mounting' || !renderer.current || !canvas.current || !stage.current) return
    const stageElement = stage.current, canvasElement = canvas.current
    const layout = (): { composition: 'wide' | 'narrow'; region: Bounds; labelTop?: number } => {
      const box = stageElement.getBoundingClientRect(), width = box.width, height = box.height
      let wide = false
      try { wide = matchMedia(WIDE).matches } catch { /* narrow */ }
      if (!signature && stageElement.hasAttribute('data-expanded')) return {
        // The bed projects below the waist farther than the crown rises above it.
        composition: wide ? 'wide' : 'narrow',
        region: { left: 0, top: wide ? height * .035 : 0, right: width, bottom: wide ? height * .88 : height },
      }
      if (!wide || signature) return { composition: 'narrow', region: { left: 0, top: 0, right: width, bottom: height } }
      const band = stageElement.closest('.pc-spiral-band')
      const copy = band?.querySelector('.pc-spiral-copy')?.getBoundingClientRect(), caption = band?.querySelector('.pc-spiral-caption')?.getBoundingClientRect()
      // The caption sits over the stage's top right corner: the labels (and docked rows) keep below it; the spiral does not move.
      const labelTop = caption && caption.height ? Math.max(0, caption.bottom - box.top) : 0
      return { composition: 'wide', region: { left: copy ? copy.right - box.left + 24 : width * .45, top: 0, right: width - Math.max(16, width * .02), bottom: height }, labelTop }
    }
    let mounted: SpiralController | null = null
    try {
      mounted = renderer.current.mountLivingSpiral({
        canvas: canvasElement, stage: stageElement, input, anchors: anchors.current, layout, form, studies, paused, material: materialNow.current,
        onStep: (step: BudgetStep, now: SpiralQuality) => { setCause(step === 'pause' ? 'frame-budget' : step); setQuality(now); if (step === 'pause') setPaused(true) },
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
  }, [phase, input, form, studies, paused])
  useEffect(() => () => teardown.current?.(), [])
  // After the band's data-material has changed the ground the stage inherits, the renderer re-reads it.
  useEffect(() => { materialNow.current = material; controller.current?.setMaterial(material) }, [material])
  useEffect(() => {
    let query: MediaQueryList
    try { query = matchMedia(onHome ? '(max-width: 42rem)' : PORTRAIT) } catch { return }
    const update = () => setPortrait(query.matches)
    update(); query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [onHome])
  // The set of labels on the figure changes with the lens, the path and (on a phone) the zone: measure the ones shown.
  useEffect(() => { if (phase === 'live') controller.current?.measure() }, [phase, lens, path, zone, portrait])

  // Resize the existing model inside the same local selection transaction.
  // Only Escape transfers focus from the expanded canvas to the map control.
  useLayoutEffect(() => { controller.current?.measure() }, [expanded])
  const changeFrame = (control: HTMLElement) => changeInPlace(control, () => setExpanded(value => !value))

  const ask = (query: WeatherQuery, place: string) => {
    // A location prompt may resolve after the visitor has left the live view.
    if (!controller.current) return
    weatherRequest.current?.abort()
    const request = new AbortController()
    weatherRequest.current = request
    setWeather(fieldCopy.weather.requesting(place))
    requestConditions(query, request.signal).then(result => {
      if (request.signal.aborted) return
      if (result.status === 'observed') { controller.current?.setObservation(result.observation); setWeather(describeObservation(result)) }
      else { controller.current?.setObservation(null); setWeather(result.status === 'unsupported' ? fieldCopy.weather.unsupported : 'place' in query ? fieldCopy.weather.fallback : 'Your area · weather unavailable. The field uses its own conditions.') }
    }).catch(() => { /* aborted by a newer request or by leaving */ })
  }
  const askMadison = () => { cancelLocation(); ask({ place: 'madison' }, 'Madison') }
  // A fixture is synthetic and says so; it replaces any observation, and a request still in flight is dropped.
  const applyFixture = (id: SpiralFixture) => {
    weatherRequest.current?.abort()
    cancelLocation()
    const fixture = spiralFixtures[id]
    controller.current?.setObservation(fixture.observation)
    setWeather(spiralCopy.fixtures.status(fixture.label, fixture.detail))
  }
  const askLocal = () => {
    if (!('geolocation' in navigator)) { setWeather(fieldCopy.weather.denied); askMadison(); return }
    const choice = ++locationChoice.current
    setWaiting(true)
    navigator.geolocation.getCurrentPosition(
      position => {
        if (choice !== locationChoice.current) return
        cancelLocation()
        ask({ lat: position.coords.latitude, lon: position.coords.longitude }, 'Your area')
      },
      () => { if (choice === locationChoice.current) askMadison() },
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 15_000 },
    )
  }
  const requestWeather = !signature || lens === 'conditions'
  useEffect(() => {
    if (phase !== 'live' || !requestWeather) return
    if (!lowData()) askMadison()
    return () => { locationChoice.current++; weatherRequest.current?.abort() }
  }, [phase, requestWeather]) // eslint-disable-line react-hooks/exhaustive-deps

  const live = phase !== 'still'
  const chooseZone = (next: ZoneId | null) => { setZone(next); controller.current?.setZone(next); setInspected(next ? zoneKey(next) : null) }
  const tryForm = (next: number) => { setOpening(next); controller.current?.setOpening(next) }
  // Leaving Possibilities ends the experiment in form: the baseline form is what every other lens shows.
  const chooseLens = (next: SpiralLens) => {
    if (lens === 'conditions' && next !== lens) cancelLocation()
    setLens(next)
    controller.current?.setLens(next)
    if (next !== 'possibilities' && opening !== 1) tryForm(1)
    if (next !== lens) setInspected(null)
  }
  const study = <K extends SpiralStudyId>(key: K, choice: SpiralStudies[K]) => { setStudies(now => ({ ...now, [key]: choice })); setStudied(key); controller.current?.setStudy(key, choice) }
  const studyAll = (to: Readonly<SpiralStudies>) => { for (const key of spiralStudyIds) controller.current?.setStudy(key, to[key]); setStudies({ ...to }); setStudied(null) }
  const choosePath = (next: string) => { setPath(next); controller.current?.setPath(next) }
  const inspect = (id: string, on: boolean) => {
    controller.current?.hold(id, on)
    controller.current?.setActive(on ? id : null)
    if (on) setInspected(id)
  }
  const register = (key: string) => (element: HTMLElement | null) => { if (element) anchors.current.set(key, element); else anchors.current.delete(key) }
  const pointer = (id: string) => ({
    'data-point': id, ref: register(id),
    onPointerEnter: () => inspect(id, true),
    onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => { if (document.activeElement !== event.currentTarget) inspect(id, false) },
    onFocus: () => inspect(id, true), onBlur: () => inspect(id, false),
  })

  // What the inspector shows: the point or zone being inspected, else the zone being looked at, else orientation.
  const subject = inspected ?? (zone ? zoneKey(zone) : null)
  const inspectedZone = zoneOrder.find(id => subject === zoneKey(id))
  const target = destinations.find(destination => destination.id === subject)
  const pathOf = data.paths.find(item => item.cases.some(entry => entry.slug === subject))
  const caseOf = pathOf?.cases.find(entry => entry.slug === subject)
  const section = target ? stated.find(link => link.to === target.id) : undefined
  const sectionLabel = section ? destinations.find(destination => destination.id === section.from)?.label : undefined
  const chosen = data.paths.find(item => item.id === path) ?? data.paths[0]
  const endpoints = new Set(stated.flatMap(link => [link.from, link.to]))
  const percent = Math.round(opening * 100)
  const studyLine = (key: SpiralStudyId) => {
    const copy = spiralStudyCopy[key], choice = (copy.choices as Record<string, { label: string; detail: string }>)[studies[key]]
    return spiralCopy.studies.now(copy.code, copy.label, choice.label, choice.detail)
  }
  const sources = lens !== 'knowledge' ? null : inspectedZone ? spiralCopy.sources.zone : caseOf ? spiralCopy.sources.case : target ? spiralCopy.sources.destination : null

  const viewTools = <>
    <button type="button" aria-pressed={zone === null} onClick={() => chooseZone(null)}>{spiralCopy.whole}</button>
    <button type="button" onClick={() => controller.current?.rotate(.28)}>{spiralCopy.rotate}</button>
    <button type="button" onClick={() => { controller.current?.resetView(); setZone(null); setInspected(null) }}>{spiralCopy.reset}</button>
  </>
  const toggleForm = () => {
    const next = form === 'cone' ? 'vortex' : 'cone'
    setForm(next)
    controller.current?.setForm(next)
  }
  const caption = data.encounter ? 'Living spiral · An expressive model. Positions guide navigation and carry no classification.' : spiralCopy.label
  return <figure className="pc-spiral" onKeyDown={event => {
    if (onHome && perspectives && event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault()
      closePerspectives()
      return
    }
    if (data.encounter && expanded && event.key === 'Escape' && !event.defaultPrevented && expandButton.current) {
      changeFrame(expandButton.current)
      expandButton.current.focus()
    }
  }} data-mode={live ? 'live' : 'still'} data-paused={paused || undefined} data-cause={cause ?? undefined} data-lens={lens} data-zone={zone ?? 'whole'}>
    {!signature && <a className="pc-spiral-bypass" href={onHome ? '#selected-work' : '#spiral-reading'}>{spiralCopy.bypass}</a>}
    {!data.encounter ? <nav id="spiral-studies" className="pc-study-index" aria-label="Living spiral studies">
      <a href={publicPath('/lab/')}>Experiments</a>
      {live ? <>
        <button type="button" onClick={() => {
          const studies = document.querySelector<HTMLDetailsElement>('#spiral-construction')
          if (studies) { studies.open = true; studies.querySelector('summary')?.focus() }
        }}>S01–S05 · Construction</button>
        <a href="#spiral-views">S06 · Lenses</a>
        <a href="#spiral-map">S07 · Navigation</a>
        <button type="button" onClick={() => {
          chooseLens('conditions')
          document.querySelector<HTMLButtonElement>('#spiral-views [data-view="conditions"]')?.focus()
        }}>S08 · Conditions</button>
      </> : <a href="#spiral-reading">Read the destinations and paths</a>}
      <a href={publicPath('/')}>S09 · Integrated entrance</a>
    </nav> : null}
    {signature && <><div className="hire-orientation">
      <a className="hire-skip" href="#selected-work">Skip to selected work ↓</a>
      {live && !expanded && <button className="hire-orient" aria-pressed={oriented} onClick={() => orient(!oriented)}>Show destinations</button>}
    </div>{signature}</>}
    <div className="pc-spiral-stage" id={data.encounter ? undefined : "spiral-map"} ref={stage} data-oriented={oriented || undefined} data-expanded={live && expanded ? true : undefined}>
      <picture>
        {signature ? <img className="pc-spiral-still" src={publicPath(inquiryStill)} width={600} height={520} decoding="async"
          alt="One warm thread crosses a cool, open spiral. A quieter line returns from what else is possible, through how we understand it, to what exists."/> : <>
        <source media={PORTRAIT} srcSet={publicPath(spiralStillPaths.portrait)} width={750} height={1125}/>
        <img className="pc-spiral-still" src={publicPath(spiralStillPaths.wide)} alt={spiralCopy.still} width={1600} height={900} decoding="async"/>
        </>}
      </picture>
      {live ? <canvas className="pc-spiral-canvas" ref={canvas} tabIndex={0} role="img"
        aria-label={signature ? `Living spiral. ${inquiryLensDetails[lens]} Use the arrow keys to turn the view.` : spiralCopy.canvas}/> : null}
      {live ? <nav hidden={expanded} className="pc-spiral-points" aria-label={spiralCopy.points}>
        {zoneOrder.map(id => <div key={id} className="pc-spiral-group" hidden={onHome && portrait && lens === 'relationships'}>
          <button type="button" className="pc-spiral-zone" aria-pressed={zone === id} aria-label={spiralCopy.zoneHint(zoneNames[id])} {...pointer(zoneKey(id))} onClick={() => chooseZone(zone === id ? null : id)}>{zoneNames[id]}</button>
          <ul hidden={portrait && zone !== id} aria-label={spiralCopy.placedList(zoneNames[id])}>
            {destinations.filter(destination => spiralPlacements[destination.id] === id).map(destination => <li key={destination.id} hidden={lens === 'relationships' && !endpoints.has(destination.id)}>
              <a href={publicPath(destination.href)} aria-label={destination.experimental ? `${destination.label} — experimental` : undefined} aria-describedby={`pc-spiral-about-${destination.id}`} {...pointer(destination.id)}>
                {destination.label}{destination.experimental ? <span aria-hidden="true">*</span> : null}
              </a>
              <span className="pc-sr-only" id={`pc-spiral-about-${destination.id}`}>{destination.description}</span>
            </li>)}
          </ul>
        </div>)}
        {data.paths.map(item => <ol key={item.id} className="pc-spiral-group" hidden={lens !== 'relationships' || chosen?.id !== item.id} aria-label={item.label}>
          {item.cases.map((entry, index) => <li key={entry.slug}>
            <a href={publicPath(entry.href)} {...pointer(entry.slug)}><span className="pc-spiral-order" aria-hidden="true">{index + 1}</span>{entry.name}</a>
          </li>)}
        </ol>)}
      </nav> : null}
    </div>
    {homeActions ? <div className="pc-home-actions">{homeActions}</div> : null}
    {live ? <div className="pc-spiral-console">
      <div className="pc-spiral-panel">
        <div className="pc-spiral-tools">
          {onHome ? <button type="button" className="pc-perspective-trigger" ref={perspectiveButton}
            aria-expanded={perspectives} aria-controls="spiral-perspectives"
            onClick={() => { if (perspectives) closePerspectives(); else { setPerspectives(true); orient(true) } }}>
            Perspective{lens !== 'structure' ? <span className="pc-sr-only"> · {spiralLensCopy[lens].label}</span> : null}
          </button> : null}
          {data.encounter ? <button type="button" ref={expandButton} className="pc-frame-toggle" onClick={event => changeFrame(event.currentTarget)}>
            {expanded ? 'Return to the map' : onHome ? 'Spiral alone' : 'View the spiral alone'}
          </button> : null}
          {reduced ? null : <button type="button" onClick={() => { const next = !paused; setPaused(next); if (!next && cause === 'frame-budget') setCause(null); controller.current?.setPaused(next) }}>{paused ? spiralCopy.play : spiralCopy.pause}</button>}
          {onHome ? null : viewTools}
        </div>
        {reduced ? <p className={onHome ? "pc-sr-only" : "pc-spiral-motion"}>{spiralCopy.reduced}</p> : !signature && cause === 'frame-budget' && paused ? <p className="pc-spiral-motion">{spiralCopy.slow}</p> : null}
        {!onHome && data.encounter && chosen ? <>
          <div className="pc-spiral-tools">
            <button type="button" aria-pressed={!expanded && lens === 'relationships'} onClick={event => changeInPlace(event.currentTarget, () => {
              setExpanded(false)
              orient(true)
              chooseLens(expanded || lens !== 'relationships' ? 'relationships' : 'structure')
            })}>Trace a reading path</button>
            <button type="button" aria-pressed={form === 'vortex'} onClick={toggleForm}>Open into a vortex</button>
          </div>
          <p className="pc-spiral-detail" role="status">{form === 'cone' ? 'Cone' : 'Vortex'} · {lens === 'relationships'
            ? chosen.label + ' · ' + chosen.cases.map(entry => entry.name).join(' → ')
            : 'Change the form. The destinations and reading order stay the same.'}</p>
        </> : null}
        <SpiralOptions compact={data.encounter} home={onHome} open={perspectives}>
          {signature && <p className="pc-spiral-detail">{caption}</p>}
          <fieldset className="pc-spiral-set" id="spiral-views">
            <legend className={onHome ? "pc-sr-only" : undefined}>{spiralCopy.lenses}</legend>
            {spiralLenses.map(id => <button type="button" key={id} data-view={id} aria-pressed={lens === id} onClick={event => changeInPlace(event.currentTarget, () => chooseLens(id))}>{onHome ? shortLens[id] : spiralLensCopy[id].label}</button>)}
          </fieldset>
          {!onHome ? <p className="pc-spiral-detail" aria-live="polite">{spiralLensCopy[lens].detail}</p> : null}
          {onHome && lens === 'possibilities' ? <button type="button" aria-pressed={form === 'vortex'} onClick={toggleForm}>
            {form === 'cone' ? 'Open into a vortex' : 'Return to the cone'}
          </button> : null}
          {lens === 'possibilities' ? <div className="pc-spiral-experiment">
            <label>{signature ? 'Spiral opening' : spiralCopy.experiment.label} <input type="range" min={OPENING_RANGE[0] * 100} max={OPENING_RANGE[1] * 100} step={5} value={percent} aria-valuetext={spiralCopy.experiment.value(percent)} onChange={event => tryForm(Number(event.currentTarget.value) / 100)}/></label>
            <output>{spiralCopy.experiment.value(percent)}</output>
            <button type="button" disabled={opening === 1} onClick={() => tryForm(1)}>{spiralCopy.experiment.restore}</button>
            <p aria-live="polite">{signature
              ? opening === 1 ? 'Original opening.' : `${percent}% of the original opening. Steel lines trace the original.`
              : opening === 1 ? spiralCopy.experiment.none : spiralCopy.experiment.shown(percent)}</p>
          </div> : null}
          {lens === 'relationships' && data.paths.length ? <fieldset className="pc-spiral-set">
            <legend>{spiralCopy.paths}</legend>
            {data.paths.map(item => <button type="button" key={item.id} aria-pressed={chosen?.id === item.id} onClick={event => changeInPlace(event.currentTarget, () => choosePath(item.id))}>{item.label}</button>)}
          </fieldset> : null}
          {!onHome ? <details className="pc-spiral-studies" id="spiral-construction">
            <summary>{spiralCopy.studies.title}</summary>
            <fieldset className="pc-spiral-set">
              <legend>{spiralCopy.form}</legend>
              {forms.map(id => <button type="button" key={id} aria-pressed={form === id} onClick={() => { setForm(id); controller.current?.setForm(id) }}>{spiralCopy.forms[id]}</button>)}
            </fieldset>
            <div className="pc-spiral-tools"><label>{spiralCopy.detail} <select value={quality} onChange={event => { const value = event.currentTarget.value === 'light' ? 'light' : 'full'; setQuality(value); controller.current?.setQuality(value) }}><option value="full">Full</option><option value="light">Light</option></select></label></div>
            <p>{spiralCopy.studies.intro}</p>
            {spiralStudyIds.map(key => <fieldset key={key} className="pc-spiral-set">
              <legend>{spiralStudyCopy[key].code} · {spiralStudyCopy[key].label}</legend>
              {(SPIRAL_STUDIES[key] as readonly string[]).map(choice => <button type="button" key={choice} aria-pressed={studies[key] === choice} onClick={() => study(key, choice as SpiralStudies[typeof key])}>
                {(spiralStudyCopy[key].choices as Record<string, { label: string }>)[choice].label}{SPIRAL_BASELINE[key] === choice ? <span className="pc-spiral-baseline"> {spiralCopy.studies.baseline}</span> : null}
              </button>)}
            </fieldset>)}
            <div className="pc-spiral-tools">
              <button type="button" onClick={() => studyAll(SPIRAL_BASELINE)}>{spiralCopy.studies.restore}</button>
              <button type="button" onClick={() => studyAll(SPIRAL_DEFAULTS)}>{spiralCopy.studies.candidates}</button>
            </div>
            <p className="pc-spiral-detail" aria-live="polite">{studied ? studyLine(studied) : null}</p>
          </details> : null}
          <div className="pc-spiral-weather" hidden={lens !== 'conditions'}>
            <p role="status">{waiting ? fieldCopy.weather.waiting : weather}</p>
            <p id="spiral-privacy" className="pc-spiral-note">{fieldCopy.weather.note}</p>
            <button type="button" onClick={askMadison}>{fieldCopy.weather.madison}</button>
            <button type="button" aria-describedby="spiral-privacy" onClick={askLocal}>{fieldCopy.weather.local}</button>
            {lens === 'conditions' ? <fieldset className="pc-spiral-set pc-spiral-fixtures">
              <legend>{spiralCopy.fixtures.title}</legend>
              {(Object.keys(spiralFixtures) as SpiralFixture[]).map(id => <button type="button" key={id} onClick={event => changeInPlace(event.currentTarget, () => applyFixture(id))}>{spiralFixtures[id].label}</button>)}
            </fieldset> : null}
          </div>
          {onHome ? <div className="pc-spiral-tools">{viewTools}</div> : null}
          {onHome ? <div className="pc-spiral-tools">
            <details className="pc-view-guide">
              <summary>{spiralLensCopy[lens].label}</summary>
              <p className="pc-spiral-detail">{signature ? inquiryLensDetails[lens] : spiralLensCopy[lens].detail}</p>
            </details>
            <a href={publicPath(foundationPages.spiral.path + '#spiral-studies')}>Spiral studies</a>
          </div> : null}
        </SpiralOptions>
      </div>
      {onHome && !(sources && !expanded && (perspectives || (signature && oriented))) ? <p className="pc-spiral-hint">
        {signature && cause === 'frame-budget' && paused && !target && !inspectedZone ? 'Paused for performance. Press Play to resume.'
          : expanded ? 'Drag or use the arrow keys to turn the spiral.'
          : caseOf && pathOf ? spiralCopy.inPath(pathOf.label, pathOf.cases.indexOf(caseOf) + 1, pathOf.cases.length)
          : target ? target.description : inspectedZone ? zoneDescriptions[inspectedZone]
          : lens === 'relationships' ? chosen?.label + ' · Crossings alone imply no link.'
          : lens === 'conditions' ? 'Weather changes color, density and drift.'
          : lens === 'knowledge' ? 'Focus a destination to inspect its sources.'
          : lens === 'time' ? 'The trails show motion over 1.4 seconds.'
          : lens === 'possibilities' ? 'Compare the outline. Only the drawing changes.'
          : oriented ? 'Choose a zone or turn the spiral.' : 'Turn the spiral or show destinations to choose a zone.'}
      </p> : <div className="pc-spiral-inspector">
        <p className="pc-spiral-kind">{inspectedZone ? spiralCopy.zoneKind : caseOf ? spiralCopy.caseKind : target ? spiralCopy.pointKind : spiralCopy.orientation.kind}</p>
        <p className="pc-spiral-title">{expanded ? 'The construction alone' : inspectedZone ? zoneNames[inspectedZone] : caseOf ? caseOf.name : target ? target.label : spiralCopy.orientation.title}</p>
        {expanded ? <p>Drag or use the arrow keys on the spiral to turn it. Return to the map for the names and links.</p>
          : inspectedZone ? <p>{zoneDescriptions[inspectedZone]}</p>
          : caseOf && pathOf ? <p>{spiralCopy.inPath(pathOf.label, pathOf.cases.indexOf(caseOf) + 1, pathOf.cases.length)}</p>
          : target ? <><p>{target.description}</p>{sectionLabel ? <p>{spiralCopy.memberOf(sectionLabel)}</p> : null}<p>{spiralCopy.placed(zoneNames[spiralPlacements[target.id]])}</p></>
          : <p>{spiralCopy.orientation.text}</p>}
        {sources ? <><p className="pc-spiral-kind">{spiralCopy.sources.title}</p><ul className="pc-spiral-evidence">{sources.map(line => <li key={line}>{line}</li>)}</ul></> : null}
        <p className="pc-spiral-status">{spiralCopy.status}</p>
      </div>}
    </div> : null}
    {(!signature || !live) && <figcaption className="pc-spiral-caption">{caption}</figcaption>}
  </figure>
}

function SpiralOptions({ compact, home, open, children }: { compact?: boolean; home: boolean; open: boolean; children: React.ReactNode }) {
  if (home) return <div className="pc-perspectives" id="spiral-perspectives" hidden={!open}>{children}</div>
  return compact ? <details className="pc-spiral-studies">
    <summary>Explore lenses, construction and weather</summary>
    {children}
  </details> : <>{children}</>
}

/**
 * The reading alternative: everything the figure marks, in reading order, with every link. Complete without JavaScript.
 * The domains and the destinations are listed apart: a destination's height is where to find it in the figure, said
 * beside it, not membership of a domain (Sami Belina, 14 December 2026).
 */
export function SpiralReading({ data }: { data: SpiralData }) {
  const destinations = useMemo(() => fieldDestinations(data.caseCount), [data.caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  return <section className="pc-section pc-spiral-reading" id="spiral-reading" tabIndex={-1} aria-labelledby="pc-spiral-reading">
    <h2 id="pc-spiral-reading"><Stressed text={spiralCopy.reading.title} heading/></h2>
    <p>{spiralCopy.reading.intro}</p>
    <h3><Stressed text={spiralCopy.reading.domainsTitle} heading/></h3>
    <p>{spiralCopy.reading.altitude}</p>
    <div className="pc-spiral-zones">
      {zoneOrder.map(id => <section key={id} aria-labelledby={`pc-spiral-zone-${id}`}>
        <h4 id={`pc-spiral-zone-${id}`}>{zoneNames[id]}</h4>
        <p>{zoneDescriptions[id]}</p>
      </section>)}
    </div>
    <h3><Stressed text={spiralCopy.reading.destinationsTitle} heading/></h3>
    <p>{spiralCopy.reading.destinationsIntro}</p>
    <ul className="pc-spiral-destinations">{destinations.map(destination => <li key={destination.id}>
      <a href={publicPath(destination.href)}>{destination.label}{destination.experimental ? <span aria-hidden="true">*</span> : null}</a>
      <span> {destination.description}</span>
      <span> {spiralCopy.placed(zoneNames[spiralPlacements[destination.id]])}</span>
    </li>)}</ul>
    <h3><Stressed text={spiralCopy.reading.pathsTitle} heading/></h3>
    <p>{spiralCopy.reading.pathsIntro}</p>
    <div className="pc-spiral-zones">
      {data.paths.map(item => <section key={item.id} aria-labelledby={`pc-spiral-path-${item.id}`}>
        <h4 id={`pc-spiral-path-${item.id}`}>{item.label}</h4>
        <ol>{item.cases.map(entry => <li key={entry.slug}><a href={publicPath(entry.href)}>{entry.name}</a></li>)}</ol>
      </section>)}
    </div>
    {stated.length ? <><h3>{spiralCopy.reading.relationsTitle}</h3><ul>{stated.map(link => <li key={`${link.from}-${link.to}`}>{link.rationale}</li>)}</ul></> : null}
  </section>
}

// One entrance renderer for the ordinary homepage and the comparison study.
export function SpiralEntrance({ spiral, band, home, introduction, controls, reading = false }: {
  spiral: SpiralData; band: BandComposition; home?: React.ReactNode; introduction?: React.ReactNode; controls?: React.ReactNode; reading?: boolean
}) {
  const origins = spiral.origins ?? {}
  const title = home ? 'index-title' : 'pc-spiral-title'
  return (
    <section className="pc-spiral-band" data-reading={reading || undefined} aria-labelledby={title} data-material={band.material} data-labels={band.labels} data-headline={band.headline}>
      <div className="pc-spiral-copy">
        {/* Neutral labels: the identity line leaves .pc-kicker (whose orange is an unlayered rule) for its own neutral class. */}
        <p id={home ? 'pc-hero-identity' : undefined} className={band.labels === 'neutral' ? 'pc-identity pc-identity--neutral' : 'pc-kicker pc-identity'}><span className="pc-identity-name">Sami Belina</span> <span className="pc-identity-role">{professionalIdentity}</span></p>
        {introduction ? null : <HeroLead intro={band.intro} origins={origins}/> }
        <h1 id={title}><HeroHeadline text={spiralHeadline} headline={band.headline} origins={origins}/></h1>
        {introduction}
        {home ? null : <p className="pc-spiral-actions"><a className="pc-cta-primary" href={publicPath('/investigations/')}>{spiralCopy.actions.work}</a> <a className="pc-text-link" href={publicPath('/contact/')}>{spiralCopy.actions.contact}</a>
          {spiral.encounter ? <a className="pc-text-link" href="#spiral-reading">Read without the spiral</a> : null}
          {spiral.inquiries?.length ? <a className="pc-inquiry-entry" href={`#inquiry-${spiral.inquiries[0].slug}`}>Selected inquiries <span aria-hidden="true">↓</span></a> : null}
        </p>}
        {controls}
      </div>
      {reading ? <div className="pc-home-actions">{home}</div>
        : <LivingSpiral data={spiral} material={band.material} homeActions={home}/>}
    </section>
  )
}

/** The dedicated spiral ends with its accessible reading. Editorial studies belong to the comparison. */
export function SpiralSpecimen({ data }: { data?: SpiralData }) {
  const spiral = data ?? { caseCount: 0, paths: [] }
  // The band as built unless Specimen A or the origination study composes it otherwise, live.
  const [band, setBand] = useState<BandComposition>(spiral.encounter ? BAND_PROPOSED_ORIGIN : BAND_AS_BUILT)
  const origins = spiral.origins ?? {}
  const hero: HeroComposition = { intro: band.intro, headline: band.headline }
  return <>
    {!spiral.encounter ? <>
      <p className="pc-kicker pc-spiral-specimen">{spiralCopy.kicker} · <a href={publicPath('/system/field-studies/')}>{spiralCopy.studiesLink}</a> · <a href={publicPath('/system/question-field/')}>{spiralCopy.questionsLink}</a></p>
      <BandControls band={band} setBand={setBand} origins={origins}/>
    </> : null}
    <SpiralEntrance spiral={spiral} band={band} controls={spiral.encounter ? <BandControls compact band={band} setBand={setBand} origins={origins}/> : null}/>
    {spiral.encounter ? <SelectedInquiries items={spiral.inquiries ?? []}/> : null}
    {spiral.encounter ? <section className="pc-section" aria-labelledby="trace-title">
      <h2 id="trace-title">What changes with the point of view?</h2>
      <p><a href={publicPath('/practice/')}>Follow a change from Test to Show to Enable</a>. Or <a href={publicPath('/writing/#how-i-got-here')}>see where geometry meets poetry</a>.</p>
      <p><a href={publicPath('/system/question-field/')}>Rearrange the investigations by question</a> or <a href={publicPath('/system/compositions/atlas-of-inquiry/#map-title')}>compare six invented cases in the Atlas</a>.</p>
      <a className="pc-text-link" href="#entanglement">Investigate a crossing from another angle ↓</a>
    </section> : null}
    {spiral.encounter ? <ProjectionStudy/> : null}
    {spiral.encounter ? <SpiralReading data={spiral}/> : <>
      <details className="pc-spiral-text">
        <summary>Read the destinations and paths</summary>
        <SpiralReading data={spiral}/>
      </details>
      {/* Preserve old study bookmarks without including the studies on the spiral page. */}
      {['origination', 'pc-origination-title', 'pc-spiral-built', 'pc-spiral-history', 'pc-spiral-open'].map(id =>
        <a key={id} id={id} className="pc-spiral-bookmark" href={publicPath(foundationPages.encounter.path + '#' + id)}>Open this section in the comparison</a>
      )}
    </>}
    {spiral.encounter && <details className="pc-spiral-studies">
      <summary>Construction, editorial choices and open questions</summary>
      <section className="pc-section" aria-labelledby="pc-spiral-built">
        <h2 id="pc-spiral-built"><Stressed text={spiralCopy.built.title} heading/></h2>
        <dl className="pc-spiral-built">{spiralCopy.built.items.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <OriginationStudy origins={origins} hero={hero} setHero={next => setBand(now => ({ ...now, ...next }))}/>
      <section className="pc-section" aria-labelledby="pc-spiral-history">
        <h2 id="pc-spiral-history"><Stressed text={spiralCopy.history.title} heading/></h2>
        <ul>{spiralCopy.history.items.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="pc-section" aria-labelledby="pc-spiral-open">
        <h2 id="pc-spiral-open"><Stressed text={spiralCopy.open.title} heading/></h2>
        <ul>{spiralCopy.open.items.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
    </details>}
  </>
}

/** The band as a whole (Specimen A): the introduction, how the H1 is set, the figure's material and the labels. */
export type BandComposition = HeroComposition & { material: SpiralMaterial; labels: 'built' | 'neutral' }
export const BAND_AS_BUILT: Readonly<BandComposition> = Object.freeze({ intro: 'none', headline: 'published', material: 'instrument', labels: 'built' })
/**
 * Claude's two proposals, for Sami Belina's review, from the homepage reference (`9a92dd2c`; DEC-15): the optical
 * ground, the H1 heavy with no dimension singled out, neutral labels and the research philosophy above the H1. They
 * differ only in that introduction: in ink, as the reference sets it, or in orange, as I44 admits it.
 */
export const BAND_PROPOSED: Readonly<BandComposition> = Object.freeze({ intro: 'philosophy', headline: 'equal', material: 'optical', labels: 'neutral' })
export const BAND_PROPOSED_ORIGIN: Readonly<BandComposition> = Object.freeze({ ...BAND_PROPOSED, intro: 'philosophy-origin' })
const bandOptions = {
  intro: ['none', 'philosophy', 'philosophy-origin', 'principle', 'principle-origin'] as readonly IntroId[],
  headline: ['published', 'unaccented', 'equal', 'origin-span'] as readonly HeadlineId[],
  material: ['instrument', 'optical'] as readonly SpiralMaterial[],
  labels: ['built', 'neutral'] as const,
}
const bandProperties = ['intro', 'headline', 'material', 'labels'] as const

/**
 * Specimen A's controls: one property at a time (a controlled comparison) or a whole composition (an integrated one),
 * and a live line saying what differs from the band as built (Creative and Experiential Amendment §19). Shown once
 * JavaScript runs; without it the band is as built and a note says so.
 */
function BandControls({ band, setBand, origins, compact }: { compact?: boolean; band: BandComposition; setBand: (next: BandComposition) => void; origins: OriginDisplays }) {
  const [enhanced, setEnhanced] = useState(false)
  useEffect(() => setEnhanced(true), [])
  const label = (property: typeof bandProperties[number], value: string) => (compositionCopy[property === 'intro' ? 'intros' : property === 'headline' ? 'headlines' : property === 'material' ? 'materials' : 'labels'] as Record<string, string>)[value]
  const changed = bandProperties.filter(property => band[property] !== BAND_AS_BUILT[property]).map(property => `${compositionCopy.properties[property]} (${label(property, band[property]).toLowerCase()})`)
  const same = (preset: Readonly<BandComposition>) => bandProperties.every(property => band[property] === preset[property])
  // An introduction is offered only where the projection admitted its statement.
  const available = (intro: IntroId) => intro === 'none' || !!origins[intro.startsWith('principle') ? 'hero:principle' : 'hero:lead']
  if (compact) return enhanced && available('philosophy') ? <details className="pc-spiral-studies">
    <summary>Compare introductions</summary>
    <fieldset className="pc-spiral-set">
      <legend>Lead</legend>
      {([['Orange', BAND_PROPOSED_ORIGIN], ['Ink', BAND_PROPOSED], ['Headline alone', { ...BAND_PROPOSED, intro: 'none' }]] as const).map(([name, preset]) =>
        <button type="button" key={name} aria-pressed={same(preset)} onClick={() => setBand(preset)}>{name}</button>)}
    </fieldset>
  </details> : null
  // Three whole compositions first; one property at a time only on request (disclosure in stages, DEC-15).
  return <div className="pc-composition" role="group" aria-labelledby="pc-composition-title">
    <p className="pc-composition-title" id="pc-composition-title">{compositionCopy.summary}</p>
    {enhanced ? <>
      <fieldset className="pc-spiral-set">
        <legend>{compositionCopy.presetsLegend}</legend>
        <button type="button" aria-pressed={same(BAND_AS_BUILT)} onClick={() => setBand({ ...BAND_AS_BUILT })}>{compositionCopy.presets.built}</button>
        <button type="button" aria-pressed={same(BAND_PROPOSED)} onClick={() => setBand({ ...BAND_PROPOSED })}>{compositionCopy.presets.proposed}</button>
        <button type="button" aria-pressed={same(BAND_PROPOSED_ORIGIN)} onClick={() => setBand({ ...BAND_PROPOSED_ORIGIN })}>{compositionCopy.presets.proposedOrigin}</button>
      </fieldset>
      <p className="pc-composition-changed" aria-live="polite">{changed.length ? compositionCopy.changed(changed) : compositionCopy.unchanged}</p>
      <details className="pc-composition-more">
        <summary>{compositionCopy.more}</summary>
        <p>{compositionCopy.intro}</p>
        {bandProperties.map(property => <fieldset key={property} className="pc-spiral-set">
          <legend>{compositionCopy.legends[property]}</legend>
          {(bandOptions[property] as readonly string[]).filter(value => property !== 'intro' || available(value as IntroId)).map(value => <button type="button" key={value} aria-pressed={band[property] === value} onClick={() => setBand({ ...band, [property]: value })}>{label(property, value)}</button>)}
        </fieldset>)}
        <ul className="pc-composition-notes">
          {band.material === 'optical' ? <li>{compositionCopy.notes.material}</li> : null}
          {band.headline === 'equal' ? <li>{compositionCopy.notes.equal}</li> : null}
          {band.labels === 'neutral' ? <li>{compositionCopy.notes.neutral}</li> : null}
        </ul>
      </details>
    </> : <p>{compositionCopy.noScript}</p>}
  </div>
}
