/**
 * Material development (handoff PC-BA-01 §4, CH-01–CH-10). A material says how marks are developed (colour ramp,
 * tone, exposure, opacity); it never changes the subject, the samples or the analytical meaning.
 *
 * Colours are never written here: every ramp anchor is a token in src/design/tokens.css (--ramp-<id>-<n>). The
 * browser reads them with `readRamp`; build scripts and tests read them through scripts/palette.ts. Interpolation
 * runs in OKLab and is clipped back to sRGB.
 *
 * Scale kinds (CH-07): `sequential` ramps rise in lightness and may encode an ordered magnitude (tests check the
 * order); `artistic` ramps are expressive development only (spectral, thermal-inspired) and never a measurement
 * default or a physical wavelength or temperature.
 */

export type RampId = 'spectral' | 'thermal' | 'mineral' | 'silver' | 'cyanotype'
export type Ramp = { id: RampId; label: string; kind: 'sequential' | 'artistic'; anchors: number; note: string }

export const ramps: Readonly<Record<RampId, Ramp>> = {
  silver: { id: 'silver', label: 'Silver', kind: 'sequential', anchors: 6, note: 'Monochrome, from deep shadow to paper. The default for any ordered value.' },
  cyanotype: { id: 'cyanotype', label: 'Cyanotype', kind: 'sequential', anchors: 6, note: 'Monochrome blue, developed like a cyanotype print.' },
  mineral: { id: 'mineral', label: 'Mineral', kind: 'sequential', anchors: 9, note: 'Cool to warm, rising in lightness at every step.' },
  thermal: { id: 'thermal', label: 'Thermal-inspired', kind: 'artistic', anchors: 10, note: 'Expressive heat-map colour. Not a temperature.' },
  spectral: { id: 'spectral', label: 'Spectral', kind: 'artistic', anchors: 12, note: 'Expressive spectral separation. Lightness rises and falls, so it cannot carry magnitude.' },
}

export const rampToken = (id: RampId, index: number) => `--ramp-${id}-${index}`

/** CSS for an anchor or an OKLab mix between two anchors: keeps SVG colour in the tokens (no literal values). */
export function rampCss(id: RampId, t: number): string {
  const n = ramps[id].anchors - 1, x = Math.min(1, Math.max(0, t)) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i
  if (k < .02) return `var(${rampToken(id, i)})`
  if (k > .98) return `var(${rampToken(id, i + 1)})`
  return `color-mix(in oklab, var(${rampToken(id, i)}) ${Math.round((1 - k) * 100)}%, var(${rampToken(id, i + 1)}))`
}

export type RGB = [number, number, number]

export function parseColour(value: string): RGB | null {
  const hex = value.trim().match(/^#([0-9a-f]{6})$/i)
  if (hex) return [0, 2, 4].map(i => parseInt(hex[1].slice(i, i + 2), 16)) as RGB
  const rgb = value.trim().match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i)
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null
}

/** Read a ramp's anchors from the computed style of an element inside the current edition. */
export function readRamp(element: Element, id: RampId): RGB[] {
  const style = getComputedStyle(element)
  return Array.from({ length: ramps[id].anchors }, (_, i) => parseColour(style.getPropertyValue(rampToken(id, i))) ?? [0, 0, 0])
}

const toLinear = (c: number) => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 }
const fromLinear = (c: number) => 255 * (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055)

export function toOklab([r8, g8, b8]: RGB): [number, number, number] {
  const r = toLinear(r8), g = toLinear(g8), b = toLinear(b8)
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b)
  const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b)
  const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b)
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]
}

export function fromOklab([L, a, b]: [number, number, number]): RGB {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3
  const clip = (c: number) => Math.round(Math.min(255, Math.max(0, fromLinear(c))))
  return [clip(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s), clip(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s), clip(-.0041960863 * l - .7034186147 * m + 1.707614701 * s)]
}

/** A lookup table of `size` colours along a ramp, interpolated in OKLab. */
export function rampLut(anchors: readonly RGB[], size = 256): Uint8ClampedArray {
  const lab = anchors.map(toOklab), out = new Uint8ClampedArray(size * 3), n = anchors.length - 1
  for (let j = 0; j < size; j++) {
    const x = j / (size - 1) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i
    const mixed = fromOklab([0, 1, 2].map(c => lab[i][c] + (lab[i + 1][c] - lab[i][c]) * k) as [number, number, number])
    out.set(mixed, j * 3)
  }
  return out
}

/** A scalar binding (CH-06/CH-07): a fixed domain, units, and an explicit policy for missing and out-of-range values. */
export type ScalarBinding = { rampId: RampId; domain: readonly [number, number]; units: string; clamp: boolean }
export type Mapped = { t: number; status: 'ok' | 'below' | 'above' | 'missing' }

export function mapScalar(value: number, binding: ScalarBinding): Mapped {
  if (!Number.isFinite(value)) return { t: NaN, status: 'missing' }
  const [lo, hi] = binding.domain, t = (value - lo) / (hi - lo)
  if (t < 0) return { t: binding.clamp ? 0 : NaN, status: 'below' }
  if (t > 1) return { t: binding.clamp ? 1 : NaN, status: 'above' }
  return { t, status: 'ok' }
}

/**
 * Develop sampled values into RGBA pixels. Missing values are masked (alpha 0); out-of-range values follow the
 * binding. `exposure` scales lightness only after mapping, so it cannot reorder values. The samples are read, never
 * written.
 */
export function developField(samples: Float32Array, binding: ScalarBinding, lut: Uint8ClampedArray, exposure = 1): Uint8ClampedArray {
  const size = lut.length / 3, out = new Uint8ClampedArray(samples.length * 4)
  for (let i = 0; i < samples.length; i++) {
    const { t } = mapScalar(samples[i], binding)
    if (Number.isNaN(t)) continue
    const j = Math.round(t * (size - 1)) * 3
    out[i * 4] = lut[j] * exposure; out[i * 4 + 1] = lut[j + 1] * exposure; out[i * 4 + 2] = lut[j + 2] * exposure; out[i * 4 + 3] = 255
  }
  return out
}
