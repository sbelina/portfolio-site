/** The spiral seen across its axis. These are interpretations of the drawings
 * at a change of subject. No positions in this construction represent records. */
export type Fold = 'crossing' | 'gather' | 'aperture' | 'pair' | 'practice'

export function foldFor(subject?: string): Fold {
  switch (subject) {
    case 'accessibility-ai': case 'knowledge-binder': return 'aperture'
    case 'brand-research': case 'telematics': return 'pair'
    case 'civic-service': case 'enterprise-ai': case 'knowledge-publishing': return 'gather'
    default: return 'crossing'
  }
}

// Orthographic view along a tilted axis. Turn the cross-sections around the
// axis, opening the twist when the seam is in view. All tips meet the rule.
export function readingThread(fold: Fold, travel: number) {
  const open = Math.sin(Math.PI * travel)
  const phase = -1.65 + travel * 5.1
  const turns = fold === 'practice' ? 3 : fold === 'aperture' ? 1 : 2
  const tilt = .3 + .9 * (1 - travel)
  const sin = Math.sin(tilt), cos = Math.cos(tilt)
  const points = 84
  const sections = Array.from({ length: points + 1 }, (_, j) => {
    const u = j / points, v = 2 * u - 1
    const envelope = Math.sin(Math.PI * u)
    const profile = fold === 'gather' ? (1 - u)
      : fold === 'pair' ? .25 + .76 * Math.abs(Math.sin(2 * Math.PI * u))
      : fold === 'crossing' ? Math.abs(Math.sin(2 * Math.PI * u))
      : fold === 'practice' ? Math.abs(Math.sin(3 * Math.PI * u))
      : envelope
    const radius = 92 * profile * (.23 + .77 * open) * Math.min(1, 6 * envelope)
    const angle = phase + u * Math.PI * turns * (1.85 - .8 * travel)
    return { x: 350 + 344 * v * cos, radius, angle, fan: .48 + .78 * envelope }
  })
  // Pack each colour group into one path. Round directly to tenths.
  const strokes = ['', '', '', '']
  const strand = (offset: number, reverse: boolean) => {
    let path = 'M'
    for (const { x, radius, angle, fan } of sections) {
      const a = (reverse ? -angle : angle) + fan * offset
      const z = Math.cos(a) * radius
      path += Math.round(10 * (x + sin * z)) / 10 + ',' + Math.round(10 * (100 + Math.sin(a) * radius)) / 10 + ' '
    }
    return path
  }
  for (let i = 0; i < 32; i++) {
    strokes[Math.floor(i / 8)] += strand((i % 16 - 7.5) * .205, i >= 16)
  }
  return [...strokes, strand(.82, true), strand(0, false)]
}
