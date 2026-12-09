/**
 * Scalar fields (handoff PC-BA-01 §3): conics and two-source interference, in arbitrary model units.
 *
 *  - Conics: dA = |p − A|, dB = |p − B|. Level sets of dA + dB are ellipses with foci A and B; level sets of
 *    dA − dB are hyperbola branches. The points stay fixed; only the relation changes.
 *  - Interference: two idealized coherent sources of equal amplitude, no attenuation. Normalized intensity
 *    I = (1 + cos(k (dA − dB))) / 2 ∈ [0, 1], k in radians per model unit. Not heat, not risk, not data.
 *
 * A field is registered code (a recipe id plus numeric parameters), never an executable string from content.
 * Sampling is resolution only: the same field sampled twice gives the same values, and a material (colour) change
 * never touches the samples (A04).
 */
import { revisionOf } from './identity'

export type Point = { id: string; x: number; y: number }
export type FieldRecipe =
  | { recipe: 'conic-sum'; A: Point; B: Point }
  | { recipe: 'conic-difference'; A: Point; B: Point }
  | { recipe: 'interference'; A: Point; B: Point; /** radians per model unit */ k: number }

export type Field = { id: string; revision: string; recipe: FieldRecipe; domain: readonly [number, number]; units: string; evaluate: (x: number, y: number) => number }

const distance = (x: number, y: number, p: Point) => Math.hypot(x - p.x, y - p.y)

export function makeField(recipe: FieldRecipe): Field {
  for (const value of Object.values(recipe).flatMap(v => typeof v === 'object' ? [v.x, v.y] : typeof v === 'number' ? [v] : [])) if (!Number.isFinite(value)) throw new Error('field: parameters must be finite')
  const revision = revisionOf(recipe), focal = distance(recipe.A.x, recipe.A.y, recipe.B)
  switch (recipe.recipe) {
    case 'conic-sum': return { id: 'conic-sum', revision, recipe, domain: [focal, Infinity], units: 'model units (dA + dB)', evaluate: (x, y) => distance(x, y, recipe.A) + distance(x, y, recipe.B) }
    case 'conic-difference': return { id: 'conic-difference', revision, recipe, domain: [-focal, focal], units: 'model units (dA − dB)', evaluate: (x, y) => distance(x, y, recipe.A) - distance(x, y, recipe.B) }
    case 'interference':
      if (!(recipe.k > 0)) throw new Error('field: k must be positive')
      return { id: 'interference', revision, recipe, domain: [0, 1], units: 'normalized intensity (dimensionless)', evaluate: (x, y) => (1 + Math.cos(recipe.k * (distance(x, y, recipe.A) - distance(x, y, recipe.B)))) / 2 }
  }
}

export type Grid = { x0: number; x1: number; y0: number; y1: number; cols: number; rows: number }

/** Sample a field on a regular grid (row-major, y from y0 to y1). Non-finite values stay NaN: missing is masked. */
export function sampleField(field: Field, grid: Grid): Float32Array {
  const out = new Float32Array(grid.cols * grid.rows)
  for (let r = 0; r < grid.rows; r++) {
    const y = grid.y0 + (grid.y1 - grid.y0) * (grid.rows === 1 ? 0 : r / (grid.rows - 1))
    for (let c = 0; c < grid.cols; c++) {
      const x = grid.x0 + (grid.x1 - grid.x0) * (grid.cols === 1 ? 0 : c / (grid.cols - 1))
      const value = field.evaluate(x, y)
      out[r * grid.cols + c] = Number.isFinite(value) ? value : NaN
    }
  }
  return out
}

/**
 * Marching squares: line segments of the level set field = level, in grid coordinates mapped back to model units.
 * Used for exact contours (conic level sets, intensity levels). Returns [x1, y1, x2, y2] segments.
 */
export function contour(samples: Float32Array, grid: Grid, level: number): [number, number, number, number][] {
  const segments: [number, number, number, number][] = []
  const X = (c: number) => grid.x0 + (grid.x1 - grid.x0) * c / (grid.cols - 1)
  const Y = (r: number) => grid.y0 + (grid.y1 - grid.y0) * r / (grid.rows - 1)
  for (let r = 0; r < grid.rows - 1; r++) for (let c = 0; c < grid.cols - 1; c++) {
    const v = [samples[r * grid.cols + c], samples[r * grid.cols + c + 1], samples[(r + 1) * grid.cols + c + 1], samples[(r + 1) * grid.cols + c]]
    if (v.some(Number.isNaN)) continue
    const corners: [number, number][] = [[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]]
    const crossings: [number, number][] = []
    for (let e = 0; e < 4; e++) {
      const a = v[e], b = v[(e + 1) % 4]
      if ((a < level) !== (b < level)) {
        const k = (level - a) / (b - a), [ax, ay] = corners[e], [bx, by] = corners[(e + 1) % 4]
        crossings.push([X(ax + (bx - ax) * k), Y(ay + (by - ay) * k)])
      }
    }
    if (crossings.length >= 2) segments.push([...crossings[0], ...crossings[1]])
    if (crossings.length === 4) segments.push([...crossings[2], ...crossings[3]])
  }
  return segments
}
