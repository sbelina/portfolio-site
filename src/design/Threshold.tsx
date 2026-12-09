import React, { useEffect, useRef, useState } from 'react'
import { publicPath } from '../public-path'
import type { ThresholdRenderer } from './threshold-canvas'
import { setbackPath } from '../construction/deco'

/** Art Deco order inside the art only (handoff §7.2): a stepped setback at two opposite corners, golden-ratio steps. */
const setback = setbackPath({ x: 1, y: 1, width: 150, height: 150 }, 3, 22)

/** The still, written by scripts/prerender.tsx from the same recipe as the live renderer. */
export const thresholdStillPath = '/art/threshold-opening.svg'
/** Scroll-linked camera movement runs only here (owner E09; handoff A09): strictly wider than 961 CSS px, motion
 *  allowed. A browser that cannot evaluate the range query reads it as false, so this fails closed. */
export const thresholdMotionQuery = '(width > 961px) and (prefers-reduced-motion: no-preference)'

type View = 'follow' | 'opening' | 'withdrawn'
const endpoints = { opening: 0, withdrawn: 1 } as const

const eligibleNow = () => { try { return window.matchMedia(thresholdMotionQuery).matches } catch { return false } }

/**
 * The Threshold (handoff §7.1): the homepage's art, a helical family seen through a perspective camera. The page
 * is complete without it: the words and links sit beside it in the document, and the prerendered still is the
 * resting state at every width, without JavaScript, with reduced motion, and whenever the renderer fails.
 *
 * Above 961 px with motion allowed, the reader's own scroll withdraws the camera (no loop, no scroll capture,
 * drawn only when the camera moves). Named views are buttons at every width; they set the camera directly.
 */
export function Threshold() {
  const host = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), renderer = useRef<ThresholdRenderer | null>(null)
  const [enhanced, setEnhanced] = useState(false)
  const [eligible, setEligible] = useState(false)
  const [view, setView] = useState<View>('opening')
  const [live, setLive] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setEnhanced(true)
    let query: MediaQueryList | null = null
    try { query = window.matchMedia(thresholdMotionQuery) } catch { /* fails closed: still only */ }
    const update = () => { const ok = eligibleNow(); setEligible(ok); setView(current => ok ? (current === 'opening' ? 'follow' : current) : current === 'follow' ? 'opening' : current) }
    update()
    query?.addEventListener('change', update)
    return () => { query?.removeEventListener('change', update); renderer.current?.destroy(); renderer.current = null }
  }, [])

  // Load the renderer only when it has something to draw: scroll-following on an eligible screen, or a view other
  // than the still's own frame. Loading failure, a missing context or a lost context leave the still showing.
  const wanted = enhanced && (view === 'withdrawn' || (view === 'follow' && eligible))
  useEffect(() => {
    if (!wanted || renderer.current || !canvas.current || !host.current) return
    let cancelled = false
    import('./threshold-canvas').then(({ mountThreshold }) => {
      if (cancelled || !canvas.current || !host.current) return
      const mounted = mountThreshold(canvas.current, host.current)
      if (!mounted) return
      renderer.current = mounted
      setLive(true)
    }).catch(() => { /* the still stays */ })
    const lost = (event: Event) => { event.preventDefault(); renderer.current?.destroy(); renderer.current = null; setLive(false) }
    const element = canvas.current
    element.addEventListener('contextlost', lost)
    return () => { cancelled = true; element.removeEventListener('contextlost', lost) }
  }, [wanted])

  // Explicit views: direct endpoints.
  useEffect(() => {
    if (!live || view === 'follow') return
    renderer.current?.draw(endpoints[view]); setProgress(endpoints[view])
  }, [live, view])

  // Scroll-following: only while the art is on screen; one draw per animation frame at most, and only on change.
  useEffect(() => {
    if (!live || view !== 'follow' || !eligible || !host.current) return
    const element = host.current
    let frame = 0, visible = true
    const measure = () => {
      frame = 0
      const box = element.getBoundingClientRect()
      const k = Math.min(1, Math.max(0, -box.top / (box.height * .85)))
      renderer.current?.draw(k); setProgress(Math.round(k * 1000) / 1000)
    }
    const onScroll = () => { if (visible && !frame) frame = requestAnimationFrame(measure) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) onScroll() })
    observer.observe(element)
    const onResize = () => { renderer.current?.resize(); onScroll() }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    measure()
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); if (frame) cancelAnimationFrame(frame) }
  }, [live, view, eligible])

  useEffect(() => {
    if (!live || view === 'follow') return
    const onResize = () => renderer.current?.resize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [live, view])

  const choose = (next: View) => setView(current => current === next && next !== 'follow' && eligible ? 'follow' : next)
  return <figure className="pc-threshold" ref={host} data-mode={live ? 'live' : 'still'} data-view={view} data-eligible={enhanced ? String(eligible) : undefined} data-progress={live ? progress : undefined}>
    <div className="pc-threshold-stage">
      <img className="pc-threshold-still" src={publicPath(thresholdStillPath)} alt="Forty-two helical lines seen in perspective, sweeping toward a lit opening." width={1000} height={720} decoding="async"/>
      {enhanced ? <canvas ref={canvas} className="pc-threshold-live" aria-hidden="true"/> : null}
      {(['start', 'end'] as const).map(corner => <svg key={corner} className={`pc-threshold-setback pc-threshold-setback--${corner}`} viewBox="0 0 152 152" aria-hidden="true" focusable="false"><path d={setback}/></svg>)}
    </div>
    <figcaption className="pc-threshold-caption">
      <span className="pc-threshold-label">FIG · Helical family in perspective · a geometric study, not data</span>
      {enhanced ? <span className="pc-threshold-views" role="group" aria-label="Viewpoint">
        {eligible ? <button type="button" aria-pressed={view === 'follow'} onClick={() => choose('follow')}>Follow scroll</button> : null}
        <button type="button" aria-pressed={view === 'opening'} onClick={() => choose('opening')}>Opening</button>
        <button type="button" aria-pressed={view === 'withdrawn'} onClick={() => choose('withdrawn')}>Withdrawn</button>
      </span> : null}
    </figcaption>
  </figure>
}
