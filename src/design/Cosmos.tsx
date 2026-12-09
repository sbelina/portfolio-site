import React from 'react'

/**
 * The cosmos: a swirl of points and faint links on three spiral arms around one centre. The same field sits behind
 * the introduction on the Observatory and behind the homepage hero (owner, 9 December 2026: "the swirling cosmos
 * would be great as a hero background"; "it was more swirling").
 *
 * The field is cut into four rings by distance from the centre. Each ring is its own layer, and motion.css turns
 * the rings at different speeds, the inner fastest, so the field swirls instead of spinning as one plate. Turning
 * a whole layer keeps the motion on the compositor; nothing is redrawn while it moves.
 *
 * Decorative and aria-hidden: positions are composition, not data, and no point stands for a case or a
 * relationship. The resting state is the complete drawing; it only moves under @supports and
 * prefers-reduced-motion: no-preference. Deterministic, so the prerendered page and the browser draw the same field.
 */
const R = 560
const hash = (n: number) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v) }

type Star = { x: number; y: number; tone?: 'bright' | 'measure' }
type Ring = { stars: Star[]; links: [Star, Star][]; orbit: number }

const limits = [140, 270, 410, R] as const
export const cosmosRings: readonly Ring[] = (() => {
  const rings: Ring[] = limits.map((_, i) => ({ stars: [], links: [], orbit: [92, 214, 344, 492][i] }))
  for (let i = 0; i < 240; i++) {
    // Five in six points sit on an arm; the rest are scattered dust between the arms.
    const onArm = i % 6 !== 0
    const radius = 30 + Math.pow(hash(i * 12.9898 + .7), .8) * (R - 44)
    const spread = onArm ? (hash(i * 78.233 + 1.3) - .5) * .5 : hash(i * 78.233 + 1.3) * 2 * Math.PI
    const angle = (i % 3) * (2 * Math.PI / 3) + radius / 160 + spread
    const tone = i % 13 === 0 ? 'bright' : i % 17 === 5 ? 'measure' : undefined
    rings[limits.findIndex(limit => radius < limit)].stars.push({ x: Math.round(Math.cos(angle) * radius), y: Math.round(Math.sin(angle) * radius), ...(tone ? { tone } : {}) })
  }
  // Faint links between near neighbours in the same ring, so each link turns with its points.
  for (const ring of rings) {
    const seen = new Set<string>()
    ring.stars.forEach((p, i) => {
      let best = -1, distance = Infinity
      ring.stars.forEach((q, j) => { if (j !== i) { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d < distance) { distance = d; best = j } } })
      const key = `${Math.min(i, best)}:${Math.max(i, best)}`
      if (best >= 0 && distance < 76 && !seen.has(key)) { seen.add(key); ring.links.push([p, ring.stars[best]]) }
    })
  }
  return rings
})()

const starClass = { bright: 'pc-cosmos-star pc-cosmos-star--bright', measure: 'pc-cosmos-star pc-cosmos-star--measure' } as const

/** `turn` adds the ember point and its dashed orbit at the centre (the homepage); the introduction draws its own. */
export function Cosmos({ className, turn = false }: { className: string; turn?: boolean }) {
  return <div className={`pc-cosmos ${className}`} aria-hidden="true">
    {cosmosRings.map((ring, index) => <svg key={index} className="pc-cosmos-ring" viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} focusable="false" style={{ ['--ring' as string]: index } as React.CSSProperties}>
      <circle r={ring.orbit} className="pc-cosmos-orbit"/>
      {ring.links.map(([p, q], i) => <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className="pc-cosmos-link"/>)}
      {ring.stars.map((star, i) => <circle key={i} cx={star.x} cy={star.y} r={star.tone === 'bright' ? 3 : 1.8} className={star.tone ? starClass[star.tone] : 'pc-cosmos-star'}/>)}
    </svg>)}
    {turn ? <svg className="pc-cosmos-ring pc-cosmos-centre" viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} focusable="false">
      <circle r="38" className="pc-cosmos-orbit pc-cosmos-orbit--turn"/>
      <circle r="7" className="pc-cosmos-turn"/>
    </svg> : null}
  </div>
}
