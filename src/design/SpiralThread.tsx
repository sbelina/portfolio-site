import { useCallback } from 'react'
import { readingThread, type Fold } from '../construction/reading-thread'
import { watchFigure } from './figure-motion'

/** The moving part of a section rule. It occupies only the existing gutter.
 * Keep it outside the labelled figures and their interactive hit areas. */
export function SpiralThread({ fold }: { fold: Fold }) {
  const bind = useCallback((svg: SVGSVGElement | null) => {
    if (!svg) return
    const paths = svg.querySelectorAll('path')
    return watchFigure(svg, travel => {
      const strokes = readingThread(fold, travel)
      strokes.forEach((line, i) => paths[i].setAttribute('d', line))
      paths[strokes.length].setAttribute('d', strokes[strokes.length - 1])
    })
  }, [fold])
  return <svg ref={bind} className="pc-spiral-thread" data-fold={fold} aria-hidden="true" focusable="false"
    viewBox="0 0 700 200" preserveAspectRatio="none" width="0" height="0" fill="none" strokeLinecap="round">
    <path stroke="var(--ramp-cyanotype-4)"/>
    <path stroke="var(--ramp-spectral-3)"/>
    <path stroke="var(--unresolved)"/>
    <path stroke="var(--holds)"/>
    <path stroke="var(--ramp-cyanotype-5)"/>
    <path stroke="var(--signal)"/>
    <path stroke="var(--ramp-cyanotype-5)" pathLength="1"/>
  </svg>
}
