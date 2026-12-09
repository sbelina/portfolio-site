/**
 * Architectural order (handoff PC-BA-01 §3): Art Deco rhythm as construction, not ornament. Three primitives, each
 * a pure function returning SVG path data in the caller's units:
 *
 *  - setbacks: a stepped outline, each step set back by a ratio of the one before (a ziggurat corner);
 *  - fan: rays from one focal point, spaced by an angular progression (radial organization);
 *  - fluting: parallel channels whose spacing follows a progression (proportion and repetition).
 *
 * The same construction can be drawn in monochrome or developed with a material: geometry first, colour second.
 */

export type Box = { x: number; y: number; width: number; height: number }

/**
 * A stepped (setback) corner at the box's top-left: up the left edge, then `steps` steps up and inward, each `ratio`
 * of the one before (a ziggurat corner), then along the top edge. Mirror it with a transform for other corners.
 */
export function setbackPath(box: Box, steps: number, first: number, ratio = .618): string {
  const sizes = setbackSteps(steps, first, ratio), total = sizes.reduce((a, b) => a + b, 0)
  let x = box.x, y = box.y + total
  let d = `M${round(x)} ${round(box.y + box.height)}V${round(y)}`
  for (const size of sizes) { x += size; d += `H${round(x)}`; y -= size; d += `V${round(y)}` }
  return d + `H${round(box.x + box.width)}`
}

/** Offsets of each setback step (for tests and for aligning other marks to the same rhythm). */
export function setbackSteps(steps: number, first: number, ratio = .618): number[] {
  return Array.from({ length: steps }, (_, i) => first * ratio ** i)
}

/** Rays from a focal point between two angles (radians), denser toward the centre angle when `bias` > 1. */
export function fanRays(focus: { x: number; y: number }, from: number, to: number, count: number, length: number, bias = 1): { angle: number; d: string }[] {
  const mid = (from + to) / 2, half = (to - from) / 2
  return Array.from({ length: count }, (_, i) => {
    const s = count === 1 ? 0 : (i / (count - 1)) * 2 - 1
    const angle = mid + half * Math.sign(s) * Math.abs(s) ** bias
    return { angle, d: `M${round(focus.x)} ${round(focus.y)}L${round(focus.x + Math.cos(angle) * length)} ${round(focus.y + Math.sin(angle) * length)}` }
  })
}

/** Positions of `count` flutes across `width`, widening geometrically by `growth` (1 = even spacing). */
export function flutePositions(width: number, count: number, growth = 1): number[] {
  const gaps = Array.from({ length: count - 1 }, (_, i) => growth ** i), total = gaps.reduce((a, b) => a + b, 0)
  const out = [0]
  for (const gap of gaps) out.push(out[out.length - 1] + gap / total * width)
  return out
}

const round = (n: number) => Math.round(n * 10) / 10
