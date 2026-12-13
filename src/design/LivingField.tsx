import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { publicPath } from '../public-path'
import { ZOOM, conditionsFrom, neutralConditions, restView, type Bounds, type Lens, type Quality } from '../construction/living-field'
import { fieldCopy, fieldDestinations, fieldLensIds, fieldLenses, lensDetail, statedMemberships } from '../content/landing-field'
import type { BudgetStep, FieldController } from './living-field-canvas'
import { describeObservation, requestConditions, type WeatherQuery } from './living-field-weather'

/** The still: the rest frame, written by scripts/prerender.tsx from the same recipe as the live renderer. */
export const livingFieldStillPath = '/art/living-field-rest.svg'
export const livingFieldMotionQuery = '(prefers-reduced-motion: reduce)'
/** Above this width the field is the hero band's background and its console sits under the band's copy. */
const WIDE = '(width > 961px)'
const ROTATE_STEP = .28

type Phase = 'still' | 'mounting' | 'live'
type Cause = 'renderer' | 'context-lost' | 'frame-budget' | 'density' | 'detail'

const lowData = () => {
  try { return matchMedia('(prefers-reduced-data: reduce)').matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData } catch { return false }
}

/**
 * The living field (PC-EX-01 living-field candidate, integrated 13 December 2026): the homepage hero's art and a way
 * to move through the site. The page is complete without it: the destinations are ordinary links, listed beside the
 * prerendered still, and the hero's words never depend on it.
 *
 * Once the page has loaded, the Canvas renderer is fetched and mounted; the same links then sit on the field as its
 * labels. The figure keeps its numbers out of React: per-frame state lives in the renderer, and React holds only what
 * a visitor chose (lens, scale, detail, pause, weather) and what is being inspected. Motion runs only while the field
 * is on screen and the tab is visible, and never when the device asks for reduced motion (then each control draws one
 * frame); a device too slow to draw it steps down (fewer pixels, then light detail, then a pause). Any failure leaves
 * the still and the list.
 */
export function LivingField({ caseCount }: { caseCount: number }) {
  const destinations = useMemo(() => fieldDestinations(caseCount), [caseCount])
  const stated = useMemo(() => statedMemberships(destinations), [destinations])
  const figure = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), consoleRef = useRef<HTMLDivElement>(null)
  const anchors = useRef(new Map<string, HTMLAnchorElement>())
  const controller = useRef<FieldController | null>(null)
  const renderer = useRef<typeof import('./living-field-canvas') | null>(null)
  const [phase, setPhase] = useState<Phase>('still')
  const [cause, setCause] = useState<Cause | null>(null)
  const [paused, setPaused] = useState(false)
  // The visitor's device asks for reduced motion: the field never loops, but every control still draws a frame.
  const [reduced, setReduced] = useState(false)
  const [lens, setLens] = useState<Lens>(restView.lens)
  const [zoom, setZoom] = useState(restView.zoom)
  const [quality, setQuality] = useState<Quality>(restView.quality)
  const [inspected, setInspected] = useState<string | null>(null)
  const [weather, setWeather] = useState<string>(fieldCopy.weather.idle)
  const weatherRequest = useRef<AbortController | null>(null)

  // Load the renderer after the page is readable; without the APIs it needs, the still stays.
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined' || typeof requestAnimationFrame === 'undefined') return
    let cancelled = false
    import('./living-field-canvas').then(module => {
      if (cancelled) return
      renderer.current = module
      let reduce = false
      try { reduce = matchMedia(livingFieldMotionQuery).matches } catch { /* motion stays allowed */ }
      setPaused(reduce); setReduced(reduce)
      setPhase('mounting')
    }).catch(() => { if (!cancelled) setCause('renderer') })
    return () => { cancelled = true }
  }, [])

  // Mount once the figure is in its live layout, before it paints, so the first live paint is a drawn frame.
  const teardown = useRef<(() => void) | null>(null)
  useLayoutEffect(() => {
    if (phase !== 'mounting' || !renderer.current || !canvas.current || !stage.current) return
    const stageElement = stage.current, canvasElement = canvas.current
    const layout = (): { composition: 'wide' | 'narrow'; region: Bounds } => {
      const box = stageElement.getBoundingClientRect(), width = box.width, height = box.height
      let wide = false
      try { wide = matchMedia(WIDE).matches } catch { /* narrow */ }
      if (!wide) return { composition: 'narrow', region: { left: 0, top: 0, right: width, bottom: height } }
      const copy = stageElement.closest('.pc-hero')?.querySelector('.pc-hero-copy')?.getBoundingClientRect()
      const panel = consoleRef.current?.getBoundingClientRect()
      const left = copy ? copy.right - box.left + 24 : width * .45
      const bottom = panel ? panel.top - box.top - 12 : height
      return { composition: 'wide', region: { left, top: 0, right: width - Math.max(16, width * .02), bottom } }
    }
    let mounted: FieldController | null = null
    try {
      mounted = renderer.current.mountLivingField({
        canvas: canvasElement, stage: stageElement, points: destinations, relations: stated, anchors: anchors.current, layout, paused,
        onStep: (step: BudgetStep, now: Quality) => { setCause(step === 'pause' ? 'frame-budget' : step); setQuality(now); if (step === 'pause') setPaused(true) },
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
    try { query = matchMedia(livingFieldMotionQuery); query.addEventListener('change', onPreference) } catch { /* no preference events */ }
    document.fonts?.ready.then(() => controller.current?.measure()).catch(() => {})
    teardown.current = stop
    setPhase('live')
  }, [phase, destinations, stated, paused])
  useEffect(() => () => teardown.current?.(), [])

  // The console's place changes where the field may sit: re-measure once it is there.
  useEffect(() => { if (phase === 'live') controller.current?.measure() }, [phase])

  const ask = (query: WeatherQuery, place: string) => {
    weatherRequest.current?.abort()
    const request = new AbortController()
    weatherRequest.current = request
    setWeather(fieldCopy.weather.requesting(place))
    requestConditions(query, request.signal).then(result => {
      if (request.signal.aborted) return
      if (result.status === 'observed') { controller.current?.setConditions(conditionsFrom(result.observation)); setWeather(describeObservation(result)) }
      else { controller.current?.setConditions(neutralConditions); setWeather(result.status === 'unsupported' ? fieldCopy.weather.unsupported : fieldCopy.weather.fallback) }
    }).catch(() => { /* aborted by a newer request or by leaving */ })
  }
  const askMadison = () => ask({ place: 'madison' }, 'Madison')
  const askLocal = () => {
    if (!('geolocation' in navigator)) { setWeather(fieldCopy.weather.denied); askMadison(); return }
    setWeather(fieldCopy.weather.waiting)
    navigator.geolocation.getCurrentPosition(
      position => ask({ lat: position.coords.latitude, lon: position.coords.longitude }, 'Your area'),
      () => { setWeather(fieldCopy.weather.denied); askMadison() },
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 15_000 },
    )
  }
  // Madison's conditions once the field is live, unless the visitor asked for less data.
  useEffect(() => {
    if (phase !== 'live') return
    if (!lowData()) askMadison()
    return () => weatherRequest.current?.abort()
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const live = phase !== 'still'
  const inspect = (id: string, on: boolean) => {
    controller.current?.hold(id, on)
    controller.current?.setActive(on ? id : null)
    if (on) setInspected(id)
  }
  const target = destinations.find(destination => destination.id === inspected)
  const section = target ? stated.find(link => link.to === target.id) : undefined
  const sectionLabel = section ? destinations.find(destination => destination.id === section.from)?.label : undefined

  return <figure className="pc-living" ref={figure} data-mode={live ? 'live' : 'still'} data-cause={cause ?? undefined}>
    <a className="pc-living-bypass" href="#selected-work">{fieldCopy.bypass}</a>
    <div className="pc-living-stage" ref={stage}>
      <img className="pc-living-still" src={publicPath(livingFieldStillPath)} alt={fieldCopy.still} width={1600} height={900} decoding="async"/>
      <nav className="pc-living-points" aria-label={fieldCopy.destinations}>
        <p className="pc-living-list-label" aria-hidden="true">{fieldCopy.destinations}</p>
        <ul>
          {destinations.map(destination => <li key={destination.id}>
            <a href={publicPath(destination.href)} data-point={destination.id} aria-label={destination.experimental ? `${destination.label} — experimental` : undefined} aria-describedby={`pc-living-about-${destination.id}`}
              ref={element => { if (element) anchors.current.set(destination.id, element); else anchors.current.delete(destination.id) }}
              onPointerEnter={() => inspect(destination.id, true)} onPointerLeave={event => { if (document.activeElement !== event.currentTarget) inspect(destination.id, false) }}
              onFocus={() => inspect(destination.id, true)} onBlur={() => inspect(destination.id, false)}>
              {destination.label}{destination.experimental ? <span aria-hidden="true">*</span> : null}
            </a>
            <span className="pc-sr-only" id={`pc-living-about-${destination.id}`}>{destination.description}</span>
          </li>)}
        </ul>
      </nav>
      {/* The canvas exists only once the renderer is mounting: without JavaScript, or after a failure, the still is the figure. */}
      {live ? <canvas className="pc-living-canvas" ref={canvas} tabIndex={0} role="img" aria-label={fieldCopy.canvas}/> : null}
    </div>
    {live ? <div className="pc-living-console" ref={consoleRef}>
      <div className="pc-living-panel">
        <fieldset className="pc-living-lenses">
          <legend>{fieldCopy.lenses}</legend>
          {fieldLensIds.map(id => <button type="button" key={id} aria-pressed={lens === id} onClick={() => { setLens(id); controller.current?.setLens(id) }}>{fieldLenses[id].label}</button>)}
        </fieldset>
        <p className="pc-living-lens-detail" aria-live="polite">{lensDetail(lens, stated)}</p>
        <div className="pc-living-tools">
          {reduced ? null : <button type="button" onClick={() => { const next = !paused; setPaused(next); if (!next && cause === 'frame-budget') setCause(null); controller.current?.setPaused(next) }}>{paused ? 'Play' : 'Pause'}</button>}
          <button type="button" onClick={() => { controller.current?.resetView(); setZoom(restView.zoom) }}>Reset view</button>
          <button type="button" aria-label="Rotate the view" onClick={() => controller.current?.rotate(ROTATE_STEP)}>Rotate</button>
          <label>Scale <input type="range" min={ZOOM.min} max={ZOOM.max} step={ZOOM.step} value={zoom} onChange={event => { const value = Number(event.currentTarget.value); setZoom(value); controller.current?.setZoom(value) }}/></label>
          <label>Detail <select value={quality} onChange={event => { const value = event.currentTarget.value === 'light' ? 'light' : 'full'; setQuality(value); controller.current?.setQuality(value) }}><option value="full">Full</option><option value="light">Light</option></select></label>
        </div>
        {reduced ? <p className="pc-living-motion">{fieldCopy.reduced}</p> : cause === 'frame-budget' && paused ? <p className="pc-living-motion">{fieldCopy.slow}</p> : null}
        <div className="pc-living-weather">
          <button type="button" onClick={askMadison}>{fieldCopy.weather.madison}</button>
          <button type="button" onClick={askLocal}>{fieldCopy.weather.local}</button>
          <p role="status">{weather}</p>
          <p className="pc-living-note">{fieldCopy.weather.note}</p>
        </div>
      </div>
      <div className="pc-living-inspector">
        <p className="pc-living-kind">{target ? fieldCopy.pointKind : fieldCopy.orientation.kind}</p>
        <p className="pc-living-title">{target ? target.label : fieldCopy.orientation.title}</p>
        {target ? <p>{target.description}</p> : <><p>{fieldCopy.hint}</p><p>{fieldCopy.orientation.text}</p></>}
        {sectionLabel ? <p>{fieldCopy.memberOf(sectionLabel)}</p> : null}
        <p className="pc-living-status">{fieldCopy.status}</p>
      </div>
    </div> : null}
    <figcaption className="pc-living-caption">{fieldCopy.label(destinations.length)}</figcaption>
  </figure>
}
