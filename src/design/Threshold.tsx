import React, { useEffect, useRef, useState } from 'react'
import { publicPath } from '../public-path'
import type { ThresholdRenderer } from './threshold-canvas'
import { setbackPath } from '../construction/deco'
import { sampleBeats, type ChoreographyState } from '../construction/choreography'
import { ENTRANCE_FAILSAFE_MS, ENTRANCE_FRAME_BUDGET, ENTRANCE_MS, entranceKey, heroEntrance, thresholdMotionQuery } from './threshold-entrance'

export { thresholdMotionQuery }

/** Art Deco order inside the art only: a stepped setback, golden-ratio steps. */
const setback = setbackPath({ x: 1, y: 1, width: 150, height: 150 }, 3, 22)

/** The still: the entrance's rest frame, written by scripts/prerender.tsx from the same recipe as the live renderer. */
export const thresholdStillPath = '/art/threshold-rest.svg'

const masked = heroEntrance.beats.filter(beat => beat.reveal !== 'none')
const blocks = (stage: HTMLElement) => masked.flatMap(beat => beat.contentIds.map(id => [beat.id, stage.querySelector<HTMLElement>(`#${CSS.escape(id)}`)] as const))
function reveal(stage: HTMLElement, progress: number) {
  const sample = sampleBeats(heroEntrance, progress)
  for (const [beat, element] of blocks(stage)) element?.style.setProperty('--reveal', String(sample[beat]))
}
const release = (stage: HTMLElement) => { for (const [, element] of blocks(stage)) element?.style.removeProperty('--reveal') }

/**
 * The Threshold (website directive v2.1 §6, candidate T03): the homepage hero's art. The page is complete without
 * it: the words and links are ordinary HTML, and the prerendered still (the rest frame) is the art at every width,
 * without JavaScript, with reduced motion, after the entrance and whenever the renderer fails.
 *
 * On an eligible first visit (decided before first paint by the boot script in threshold-entrance.ts), one bounded
 * sequence runs once: the camera approaches the registered point while pitching, and the hero's text blocks enter
 * behind a moving aperture in reading order, all sampled from one progression. Any input (wheel, touch, pointer,
 * key, focus, scroll), a hidden tab, a changed preference, a missing renderer, a device too slow to draw it (see
 * ENTRANCE_FRAME_BUDGET) or "Show all" settles it at once. It never replays on Back, and the renderer is released when
 * it settles.
 */
export function Threshold({ stage }: { stage: React.RefObject<HTMLElement | null> }) {
  const host = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), settleRef = useRef<(state: ChoreographyState) => void>(() => {})
  const [state, setState] = useState<ChoreographyState | 'none' | null>(null)
  const [live, setLive] = useState(false)

  // Was this visit made eligible before first paint? If not, the page rests complete: nothing loads.
  useEffect(() => { setState(document.documentElement.getAttribute('data-entrance') === 'pending' ? 'ready' : 'none') }, [])
  const eligible = state !== null && state !== 'none'

  useEffect(() => {
    const html = document.documentElement, hero = stage.current, element = canvas.current, figure = host.current
    // Claim the entrance once; a second mount (or a guard that already settled it) finds nothing pending.
    if (!eligible || !hero || !element || !figure || html.getAttribute('data-entrance') !== 'pending') return
    html.setAttribute('data-entrance', 'running')
    try { sessionStorage.setItem(entranceKey, 'seen') } catch { /* without storage the entrance can still settle */ }
    reveal(hero, 0)
    setState('running')
    let renderer: ThresholdRenderer | null = null, frame = 0, start = 0, done = false, previous = 0, judged = -1
    const costs: number[] = []
    let query: MediaQueryList | null = null
    try { query = window.matchMedia(thresholdMotionQuery) } catch { /* settles below */ }
    const settle = (reason: ChoreographyState, cause?: 'frame-budget' | 'renderer' | 'context-lost') => {
      if (done) return
      done = true
      if (cause) figure.dataset.cause = cause
      if (frame) cancelAnimationFrame(frame)
      clearTimeout(failsafe)
      html.removeAttribute('data-entrance'); release(hero)
      renderer?.destroy(); renderer = null
      unlisten()
      figure.dataset.progress = reason === 'settled' ? '1.000' : figure.dataset.progress ?? '0.000'
      setLive(false); setState(reason)
    }
    settleRef.current = settle
    // The renderer has this long to be ready; otherwise the page rests complete.
    const failsafe = setTimeout(() => settle('failed', 'renderer'), ENTRANCE_FAILSAFE_MS)
    // Draws one frame and reports whether the device keeps up (ENTRANCE_FRAME_BUDGET): if frames run slow, fewer
    // pixels first; if they still do, the entrance gives way. Times are real (performance.now), never the frame clock.
    const drawn = (progress: number) => {
      const began = performance.now()
      renderer!.draw(progress)
      const took = performance.now() - began
      if (took > ENTRANCE_FRAME_BUDGET.stallMs) { settle('failed', 'frame-budget'); return false }
      if (judged++ >= ENTRANCE_FRAME_BUDGET.warmUp) costs.push(Math.max(took, began - previous))
      previous = began
      if (costs.length > ENTRANCE_FRAME_BUDGET.window) costs.shift()
      const { window: enough, slowWindow, slowTotalMs, frameMs, densityHelpsMs } = ENTRANCE_FRAME_BUDGET
      if (costs.length < enough && (costs.length < slowWindow || costs.reduce((sum, cost) => sum + cost, 0) < slowTotalMs)) return true
      const median = [...costs].sort((a, b) => a - b)[costs.length >> 1]
      if (median <= frameMs) return true
      costs.length = 0
      if (median <= densityHelpsMs && renderer!.lower()) return true
      settle('failed', 'frame-budget')
      return false
    }
    const tick = (now: number) => {
      frame = 0
      if (done || !renderer) return
      if (!start) start = now
      const progress = Math.min(1, (now - start) / ENTRANCE_MS)
      if (!drawn(progress)) return
      reveal(hero, progress)
      figure.dataset.progress = progress.toFixed(3)
      if (progress >= 1) settle('settled'); else frame = requestAnimationFrame(tick)
    }
    const interrupt = () => settle('skipped')
    const onScroll = () => { if (window.scrollY > 2) interrupt() }
    const onVisibility = () => { if (document.hidden) interrupt() }
    const onPreference = () => { if (!query?.matches) interrupt() }
    const onResize = () => renderer?.resize()
    const lost = (event: Event) => { event.preventDefault(); settle('failed', 'context-lost') }
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    function unlisten() {
      inputs.forEach(type => window.removeEventListener(type, interrupt, { capture: true }))
      window.removeEventListener('scroll', onScroll); window.removeEventListener('pagehide', interrupt); window.removeEventListener('resize', onResize)
      document.removeEventListener('focusin', interrupt); document.removeEventListener('visibilitychange', onVisibility)
      query?.removeEventListener('change', onPreference); element!.removeEventListener('contextlost', lost)
    }
    inputs.forEach(type => window.addEventListener(type, interrupt, { passive: true, capture: true }))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', interrupt)
    window.addEventListener('resize', onResize)
    document.addEventListener('focusin', interrupt)
    document.addEventListener('visibilitychange', onVisibility)
    query?.addEventListener('change', onPreference)
    element.addEventListener('contextlost', lost)
    if (!query?.matches || window.scrollY > 2 || document.hidden) { settle('skipped'); return }
    import('./threshold-canvas').then(({ mountThreshold }) => {
      if (done) return
      renderer = mountThreshold(element, figure)
      if (!renderer) return settle('failed', 'renderer')
      clearTimeout(failsafe)
      if (!drawn(0)) return
      setLive(true)
      frame = requestAnimationFrame(tick)
    }).catch(() => settle('failed', 'renderer'))
    return () => settle('skipped')
  }, [eligible, stage])

  const running = state === 'ready' || state === 'running'
  return <figure className="pc-threshold" ref={host} data-mode={live ? 'live' : 'still'} data-entrance={state ?? undefined}>
    <div className="pc-threshold-stage">
      <img className="pc-threshold-still" src={publicPath(thresholdStillPath)} alt="Forty-two helical lines seen from above at an angle, receding toward a lit opening, with one orange point among them." width={1600} height={900} decoding="async"/>
      {running ? <canvas ref={canvas} className="pc-threshold-live" aria-hidden="true"/> : null}
      <svg className="pc-threshold-setback" viewBox="0 0 152 152" aria-hidden="true" focusable="false"><path d={setback}/></svg>
    </div>
    <figcaption className="pc-threshold-caption">
      {/* Always in the markup, shown only while the entrance is pending or running (threshold.css), so it is there
          from the first eligible frame; before the page's script runs, the boot script settles on the press. It sits
          above the label, so when it goes nothing moves under the pointer. */}
      <button type="button" className="pc-threshold-skip" onClick={() => settleRef.current('skipped')}>Show all</button>
      <span className="pc-threshold-label">FIG · Helical family, one point marked · a geometric study, not data</span>
    </figcaption>
  </figure>
}
