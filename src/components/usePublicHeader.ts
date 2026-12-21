import { useEffect, useRef, useState } from 'react'

/** Shared compact-header measurements for current and retained home experiences. */
export function usePublicHeader() {
  const header = useRef<HTMLElement>(null)
  const [compactHeader, setCompactHeader] = useState(false)
  const [headerMeasured, setHeaderMeasured] = useState(false)
  const [oversizedHeader, setOversizedHeader] = useState(false)

  useEffect(() => {
    // Hysteresis prevents the change in header height from toggling its own state.
    const update = () => {
      const index = document.getElementById('index')
      const distance = window.scrollY - (index?.offsetTop ?? 0)
      setCompactHeader(current => current ? distance > 48 : distance > 120)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const element = header.current
    if (!element) return
    const measure = () => {
      const height = element.getBoundingClientRect().height
      const oversized = height > window.innerHeight * .45
      document.documentElement.style.setProperty('--site-header-height', `${oversized ? 0 : height}px`)
      setOversizedHeader(oversized)
      setHeaderMeasured(true)
    }
    measure()
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
    observer?.observe(element)
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      document.documentElement.style.removeProperty('--site-header-height')
    }
  }, [])

  return { header, compactHeader, headerMeasured, oversizedHeader }
}

export function useInitialFragment(home = false) {
  // Both the header and the live field can settle after native fragment navigation.
  // Follow their layout only until the visitor takes control. Preserve browser Back restoration.
  useEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const hash = location.hash
    if (!hash || (home && !['#selected-work', '#spiral-reading', '#pc-capabilities-title', '#pc-areas-title', '#contact'].includes(hash) && !hash.startsWith('#inquiry-')) || navigation?.type === 'back_forward' || typeof ResizeObserver !== 'function') return
    const section = document.getElementById(hash.slice(1))
    const header = document.querySelector('.pc-header')
    const hero = document.querySelector(home ? '.hire, .pc-hero' : '.pc-spiral-band')
    if (!section || !header) return
    const observer = new ResizeObserver(() => {
      if (header.getBoundingClientRect().bottom > 0 && location.hash === hash)
        section.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    observer.observe(header)
    if (hero) observer.observe(hero)
    const controller = new AbortController()
    const cancel = () => { observer.disconnect(); controller.abort() }
    for (const event of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'hashchange', 'pagehide']) {
      window.addEventListener(event, cancel, { signal: controller.signal, passive: true })
    }
    return cancel
  }, [home])
}
