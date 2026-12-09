import { useEffect, useState } from 'react'

/**
 * The section a reader is in, for the contents rail's aria-current="location". It reads the rail's own links, so
 * the rail and its targets cannot drift apart. Reads layout only while scrolling (one rAF per frame), never moves
 * focus or scroll, and does nothing without JavaScript: the rail is then a plain list of links.
 */
export function useCurrentSection(selector: string) {
  const [current, setCurrent] = useState<string>()
  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLAnchorElement>(selector)]
      .map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))))
      .filter((element): element is HTMLElement => !!element)
    if (!targets.length) return
    let frame = 0
    const measure = () => {
      frame = 0
      const line = innerHeight * .3
      let found: HTMLElement | undefined
      for (const target of targets) {
        const top = target.getBoundingClientRect().top
        if (top <= line && (!found || top > found.getBoundingClientRect().top)) found = target
      }
      setCurrent(found?.id)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    measure()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => { removeEventListener('scroll', schedule); removeEventListener('resize', schedule); cancelAnimationFrame(frame) }
  }, [selector])
  return current
}
