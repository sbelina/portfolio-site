/**
 * The Threshold's live renderer: Canvas 2D, loaded on demand (never in the first paint), drawing the same frames as
 * the prerendered still (src/construction/threshold.ts). It draws only when asked (one call per frame of the
 * entrance, or on resize), never in a loop of its own. Colours are read from the tokens at mount, through computed
 * style. Any failure leaves the still in place.
 */
import { GLOW, VIEW, chunkColour, entranceCamera, frameThreshold, lightColours, pointMark, sliceTransform, type ThresholdAnchors } from '../construction/threshold'
import { parseColour, readRamp, type RGB } from '../construction/materials'

export type ThresholdRenderer = { draw: (progress: number) => void; resize: () => void; destroy: () => void }

export function mountThreshold(canvas: HTMLCanvasElement, host: HTMLElement): ThresholdRenderer | null {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const style = getComputedStyle(host)
  const colour = (name: string): RGB => parseColour(style.getPropertyValue(name)) ?? [0, 0, 0]
  const anchors: ThresholdAnchors = { mineral: readRamp(host, 'mineral'), thermal: readRamp(host, 'thermal'), spectral: readRamp(host, 'spectral'), ground: colour('--paper'), dust: colour('--ramp-silver-3'), bright: colour('--ramp-silver-5'), point: colour('--signal-art') }
  const css = (rgb: RGB) => `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`
  const cache = new Map<string, string>()
  let width = 0, height = 0, last = -1, destroyed = false
  const resize = () => {
    const ratio = Math.min(1.5, window.devicePixelRatio || 1)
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
    const frame = frameThreshold(entranceCamera(progress))
    const { scale, dx, dy } = sliceTransform(width, height)
    context.globalAlpha = 1
    context.fillStyle = css(anchors.ground); context.fillRect(0, 0, width, height)
    context.save(); context.translate(dx, dy); context.scale(scale, scale)
    if (frame.opening) {
      const glow = context.createRadialGradient(frame.opening.x, frame.opening.y, 0, frame.opening.x, frame.opening.y, GLOW)
      const { warm, ember } = lightColours(anchors)
      glow.addColorStop(0, `rgb(${warm.join(' ')} / .34)`); glow.addColorStop(.3, `rgb(${ember.join(' ')} / .1)`); glow.addColorStop(1, `rgb(${anchors.ground.join(' ')} / 0)`)
      context.fillStyle = glow; context.fillRect(0, 0, VIEW.width, VIEW.height)
    }
    for (const dot of frame.dots) { context.globalAlpha = dot.alpha; context.fillStyle = css(dot.tone === 'bright' ? anchors.bright : anchors.dust); context.beginPath(); context.arc(dot.x, dot.y, dot.r, 0, 2 * Math.PI); context.fill() }
    context.lineCap = 'round'
    let placed = !frame.focal
    for (const chunk of frame.chunks) {
      // Painter's order, as in the still: the point is drawn at its own depth, so nearer coils pass in front of it.
      if (!placed && chunk.depth < frame.focal!.depth) { point(frame); placed = true }
      const key = `${chunk.registration ? 'r' : chunk.index}:${Math.round(chunk.warmth * 40)}`
      let stroke = cache.get(key)
      if (!stroke) { stroke = css(chunkColour(chunk, anchors)); cache.set(key, stroke) }
      context.globalAlpha = chunk.exposure; context.strokeStyle = stroke; context.lineWidth = chunk.width
      context.beginPath(); chunk.points.forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y)); context.stroke()
    }
    if (!placed) point(frame)
    context.restore()
  }
  resize()
  return { draw, resize, destroy: () => { destroyed = true } }
}
