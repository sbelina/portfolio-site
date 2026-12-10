/**
 * The Threshold's live renderer: Canvas 2D, loaded on demand (never in the first paint), drawing the same frames as
 * the prerendered still (src/construction/threshold.ts). It draws only when asked (one call per frame of the
 * entrance, or on resize), never in a loop of its own. Colours are read from the tokens at mount, through computed
 * style. Any failure leaves the still in place.
 */
import { GLOW, TOLERANCE, VIEW, chunkColour, hex, entranceCamera, frameThreshold, lightColours, pointMark, sliceTransform, type ThresholdAnchors } from '../construction/threshold'
import { parseColour, readRamp, type RGB } from '../construction/materials'

export type ThresholdRenderer = { draw: (progress: number) => void; resize: () => void
  /** Draws at density 1 from now on (the frame budget's first step); false if it already does. */
  lower: () => boolean
  destroy: () => void }

/** The canvas's pixel density: the display's, at most this (directive §8), lowered to 1 if frames run slow. */
export const RATIO_CAP = 1.5

export function mountThreshold(canvas: HTMLCanvasElement, host: HTMLElement): ThresholdRenderer | null {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const style = getComputedStyle(host)
  const colour = (name: string): RGB => parseColour(style.getPropertyValue(name)) ?? [0, 0, 0]
  const anchors: ThresholdAnchors = { mineral: readRamp(host, 'mineral'), thermal: readRamp(host, 'thermal'), spectral: readRamp(host, 'spectral'), ground: colour('--paper'), dust: colour('--ramp-silver-3'), bright: colour('--ramp-silver-5'), point: colour('--signal-art') }
  const css = (rgb: RGB) => `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`
  // #rrggbbaa: alpha in 1/255 steps (exposures are in 1/100 steps, so no two collapse into one).
  const alphaHex = Array.from({ length: 256 }, (_, n) => n.toString(16).padStart(2, '0'))
  const translucent = (base: string, alpha: number) => base + alphaHex[Math.round(Math.min(1, Math.max(0, alpha)) * 255)]
  const dust = hex(anchors.dust), bright = hex(anchors.bright)
  const cache = new Map<string, string>()
  let width = 0, height = 0, last = -1, destroyed = false, cap: number = RATIO_CAP, ratio = 1
  const resize = () => {
    ratio = Math.min(cap, window.devicePixelRatio || 1)
    width = canvas.clientWidth; height = canvas.clientHeight
    canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio))
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    const previous = last; last = -1
    if (previous >= 0) draw(previous)
  }
  const point = (frame: ReturnType<typeof frameThreshold>) => {
    if (!frame.focal) return
    const mark = pointMark(frame.focal)
    context.globalAlpha = 1
    context.fillStyle = css(anchors.ground); context.beginPath(); context.arc(mark.x, mark.y, mark.gap, 0, 2 * Math.PI); context.fill()
    context.strokeStyle = css(anchors.point); context.lineWidth = 1.5; context.beginPath(); context.arc(mark.x, mark.y, mark.ring, 0, 2 * Math.PI); context.stroke()
    context.fillStyle = css(anchors.point); context.beginPath(); context.arc(mark.x, mark.y, mark.disc, 0, 2 * Math.PI); context.fill()
  }
  const draw = (progress: number) => {
    if (destroyed || !width || progress === last) return
    last = progress
    const frame = frameThreshold(entranceCamera(progress), TOLERANCE)
    const { scale, dx, dy } = sliceTransform(width, height)
    context.globalAlpha = 1
    context.fillStyle = css(anchors.ground); context.fillRect(0, 0, width, height)
    context.save(); context.translate(dx, dy); context.scale(scale, scale)
    if (frame.opening) {
      const { x, y } = frame.opening, glow = context.createRadialGradient(x, y, 0, x, y, GLOW)
      const { warm, ember } = lightColours(anchors)
      glow.addColorStop(0, `rgb(${warm.join(' ')} / .34)`); glow.addColorStop(.3, `rgb(${ember.join(' ')} / .1)`); glow.addColorStop(1, `rgb(${anchors.ground.join(' ')} / 0)`)
      // Only the glow's own square, clipped to the view: beyond its radius the gradient is transparent.
      const left = Math.max(0, x - GLOW), top = Math.max(0, y - GLOW)
      context.fillStyle = glow; context.fillRect(left, top, Math.min(VIEW.width, x + GLOW) - left, Math.min(VIEW.height, y + GLOW) - top)
    }
    // Opacity travels in each colour, never in globalAlpha: the same marks, each composited once at its opacity (as
    // stroke-opacity in the still), but some engines draw every globalAlpha mark through a layer of its own.
    for (const dot of frame.dots) { context.fillStyle = translucent(dot.tone === 'bright' ? bright : dust, dot.alpha); context.beginPath(); context.arc(dot.x, dot.y, dot.r, 0, 2 * Math.PI); context.fill() }
    context.lineCap = 'round'
    let placed = !frame.focal, style = '', lineWidth = -1
    for (const chunk of frame.chunks) {
      // Painter's order, as in the still: the point is drawn at its own depth, so nearer coils pass in front of it.
      if (!placed && chunk.depth < frame.focal!.depth) { point(frame); placed = true; style = ''; lineWidth = 1.5 }
      const key = `${chunk.registration ? 'r' : chunk.index}:${Math.round(chunk.warmth * 40)}`
      let base = cache.get(key)
      if (!base) { base = hex(chunkColour(chunk, anchors)); cache.set(key, base) }
      const stroke = translucent(base, chunk.exposure)
      // State is set only when it changes: some engines parse a colour on every assignment.
      if (stroke !== style) context.strokeStyle = style = stroke
      if (chunk.width !== lineWidth) context.lineWidth = lineWidth = chunk.width
      const points = chunk.points
      context.beginPath(); context.moveTo(points[0][0], points[0][1])
      for (let i = 1; i < points.length; i++) context.lineTo(points[i][0], points[i][1])
      context.stroke()
    }
    if (!placed) point(frame)
    context.restore()
  }
  resize()
  const lower = () => { if (ratio <= 1) return false; cap = 1; resize(); return true }
  return { draw, resize, lower, destroy: () => { destroyed = true } }
}
