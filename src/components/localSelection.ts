import { useLayoutEffect } from 'react'
import { flushSync } from 'react-dom'

export function plainActivation(event: React.MouseEvent | MouseEvent) {
  return !event.defaultPrevented && !event.button && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

const top = (node: HTMLElement) => node.getBoundingClientRect().top - (window.visualViewport?.offsetTop ?? 0)

function align(node: HTMLElement, before: number) {
  // Measure the residual after layout. The browser may already have anchored the control.
  // Round once here. WebKit truncates fractional scroll coordinates, which
  // otherwise costs a pixel on every other turn even across a closed loop.
  const delta = Math.round(top(node) - before)
  if (delta) window.scrollBy({ top: delta, behavior: 'instant' })
}

/** One discrete selection, completed before paint. Never follow later scrolls or intercept navigation. */
export function changeInPlace(control: HTMLElement, update: () => void, replacement?: () => HTMLElement | null) {
  const before = top(control)
  flushSync(update)
  const next = replacement ? replacement() : control
  if (!next?.isConnected || !next.getClientRects().length) return
  if (next !== control) next.focus({ preventScroll: true })
  align(next, before)
}

// Only a same-site link's position and the indices of open disclosures on this
// history entry, plus the optional choice of an invented example. No visitor text or browsing trail.
export function rememberReading(event: React.MouseEvent<HTMLElement>, example?: {pair: [boolean, boolean]} | {request: number}) {
  if (!plainActivation(event)) return
  const link = (event.target as Element).closest('a')
  if (!(link instanceof HTMLAnchorElement) || link.target || link.origin !== location.origin || link.pathname === location.pathname) return
  const scope = event.currentTarget
  const open = Array.from(scope.querySelectorAll('details')).flatMap((item, n) => item.open ? [n] : [])
  // A comparison and the featured story can link to the same case.
  const index = Array.from(scope.querySelectorAll('a[href]')).indexOf(link)
  const readingPoint = { scope: scope.dataset.readingScope, index, href: link.getAttribute('href'), top: top(link), open, example }
  history.replaceState({ ...history.state, readingPoint }, '')
}

/** BFCache already keeps the document. A fresh Back load may build the
 * selected case or pair only after the browser tried to restore its scroll. */
export function useReadingReturn(scope: React.RefObject<HTMLElement | null>, ready: boolean) {
  useLayoutEffect(() => {
    if (!ready || !scope.current) return
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const saved = history.state?.readingPoint
    if (navigation?.type !== 'back_forward' || !saved || saved.scope !== scope.current.dataset.readingScope) return
    const node = scope.current.querySelectorAll<HTMLAnchorElement>('a[href]')[saved.index]
    if (!node || node.getAttribute('href') !== saved.href) return
    // A returned method can also be inside a folded section outside the list.
    for (let ancestor = node.closest('details'); ancestor; ancestor = ancestor.parentElement?.closest('details') ?? null) {
      ancestor.open = true
    }
    // A method link may be inside a disclosure that was closed on fresh load.
    scope.current.querySelectorAll('details').forEach((item, n) => { if (saved.open.includes(n)) item.open = true })
    if (!node.getClientRects().length) return
    let frame = 0
    let layout: ResizeObserver | undefined
    const stop = () => {
      layout?.disconnect()
      cancelAnimationFrame(frame)
      for (const event of events) window.removeEventListener(event, stop, true)
    }
    const events = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'pagehide', 'hashchange', 'resize']
    for (const event of events) window.addEventListener(event, stop, true)
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const active = document.activeElement
        // A native fragment can have focused the article while Back was loading.
        const nativeTarget = location.hash && active?.id === location.hash.slice(1)
        if (!node.isConnected || (active !== document.body && active !== node && !nativeTarget)) return stop()
        // Leave this entry intact for another Forward / Back cycle. A later
        // outbound link replaces its own reading point. No trail is stored.
        node.focus({ preventScroll: true })
        // A keyboard activation may precede the browser's focus scroll. Also
        // allow for a shorter viewport on return. Never restore an invisible
        // activation point, but keep even a partially visible reading position.
        const height = node.getBoundingClientRect().height
        const viewport = window.visualViewport?.height ?? window.innerHeight
        const outside = saved.top >= viewport || saved.top + height <= 0
        const target = outside ? (viewport - height) / 2 : saved.top
        align(node, target)
        // WebKit can restore the static document's position after focus.
        // A reading page can also start at a different fragment than the
        // outgoing link. Recheck that Back entry while the link has focus.
        const reading = node.closest('#reading-main')
        const fragment = location.hash
        if (reading || (fragment && document.getElementById(fragment.slice(1))?.contains(node))) {
          frame = requestAnimationFrame(() => {
            if (location.hash === fragment && document.activeElement === node) align(node, target)
          })
        }
        // On fresh Back, the header can compact and the live hero can settle
        // after focus. Follow those size changes only until the visitor acts.
        if (typeof ResizeObserver === 'undefined') return stop()
        const observer = new ResizeObserver(() => {
          if (document.activeElement !== node || !node.isConnected) return stop()
          align(node, target)
        })
        layout = observer
        // Static blueprint alternatives collapse to one interactive view
        // above the link. Observe that reflow until the first reader input.
        if (reading) observer.observe(reading)
        document.querySelectorAll('.pc-header, .pc-hero, .hire, .reading-entry-header, .pc-discovery, .decision-study').forEach(el => observer.observe(el))
      })
    })
    return stop
  }, [scope, ready])
}
