import { followScroll, type ScrollPosition } from '../construction/follow-scroll'

// One observer and one short-lived animation loop per document. Each figure
// supplies its own choreography in motion.css. No wheel or touch interception.
type Figure = HTMLElement | SVGSVGElement
type Paint = (travel: number) => void
type Sample = ScrollPosition & { target: number }
let session: ReturnType<typeof motionSession> | undefined

/** A React 19 callback ref. Filtering Work, opening a disclosure or changing
 * a reading can mount a new figure or remove one while a turn is settling. */
export function watchFigure(element: Figure | null, paint?: Paint) {
  if (!element || !window.IntersectionObserver || !window.matchMedia || !window.requestAnimationFrame) return
  if (!window.CSS?.supports?.('(scale: 1 1) and (rotate: 1deg)')) return
  session ??= motionSession()
  return session.add(element, paint)
}

function motionSession() {
  const allowed = matchMedia('screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
  const figures = new Map<Figure, Paint | undefined>()
  const visible = new Map<Figure, Sample>()
  let frame = 0, last = 0, dirty = true

  function update(now: number) {
    frame = 0
    if (document.hidden || !allowed.matches) return
    // Batch geometry reads. Only scroll, layout and visibility changes require
    // another measurement. The spring settles on its own without layout reads.
    if (dirty) {
      dirty = false
      for (const [figure, sample] of visible) {
        const { top, height } = figure.getBoundingClientRect()
        const range = innerHeight * .62 + height
        sample.target = Math.max(0, Math.min(1, (innerHeight * .83 - top) / range))
        if (sample.progress < 0) sample.progress = sample.target
      }
    }
    // The closed-form step is stable across dropped frames. Advance by the
    // elapsed time so a slow paint never leaves the light several turns behind.
    const dt = last ? (now - last) / 1000 : 1 / 60
    let moving = false
    for (const [figure, sample] of visible) {
      followScroll(sample, sample.target, dt)
      const amount = sample.progress.toFixed(4)
      if (figure.style.getPropertyValue('--pc-travel') !== amount) {
        figure.style.setProperty('--pc-travel', amount)
        figure.style.setProperty('--pc-spread', Math.sin(Math.PI * sample.progress).toFixed(4))
        figures.get(figure)?.(sample.progress)
        if (figure.dataset.scrub === undefined) figure.dataset.scrub = ''
      }
      if (sample.speed || sample.progress !== sample.target) moving = true
    }
    last = moving ? now : 0
    if (moving) frame = requestAnimationFrame(update)
  }

  function measure() {
    dirty = true
    if (!frame && visible.size && !document.hidden) frame = requestAnimationFrame(update)
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const figure = entry.target as Figure
      if (!figures.has(figure)) continue
      if (entry.isIntersecting) visible.set(figure, { progress: -1, speed: 0, target: 0 })
      else visible.delete(figure)
    }
    measure()
  }, { rootMargin: '40px 0px' })
  const resize = window.ResizeObserver ? new ResizeObserver(measure) : null
  function clear(figure: Figure) {
    delete figure.dataset.scrub
    figure.style.removeProperty('--pc-travel')
    figure.style.removeProperty('--pc-spread')
  }
  function stop() {
    observer.disconnect()
    resize?.disconnect()
    visible.clear()
    cancelAnimationFrame(frame)
    frame = last = 0
    window.removeEventListener('scroll', measure)
    window.removeEventListener('resize', measure)
    document.removeEventListener('visibilitychange', measure)
    figures.forEach((_, figure) => clear(figure))
  }
  function preference() {
    if (!allowed.matches) return stop()
    figures.forEach((_, figure) => observer.observe(figure))
    resize?.observe(document.body)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    document.addEventListener('visibilitychange', measure)
  }
  allowed.addEventListener?.('change', preference)
  preference()
  return {
    add(figure: Figure, paint?: Paint) {
      figures.set(figure, paint)
      if (allowed.matches) observer.observe(figure)
      return () => {
        observer.unobserve(figure)
        visible.delete(figure)
        figures.delete(figure)
        clear(figure)
        if (!figures.size) {
          stop()
          allowed.removeEventListener?.('change', preference)
          session = undefined
        }
      }
    },
  }
}

// Position within a family of optical lines. Expresses neither order of
// importance nor quantity. Each path's original geometry remains in the SVG.
export const strand = (fraction: number) => ({ '--pc-strand': fraction.toFixed(4) } as import('react').CSSProperties)
