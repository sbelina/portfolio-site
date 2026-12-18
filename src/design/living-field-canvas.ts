/**
 * The living field's live renderer: Canvas 2D, loaded on demand after the page is readable, drawing the frames the
 * recipe walks (src/construction/living-field.ts). The view (time, camera, lens, detail, conditions) lives here, in
 * plain variables: nothing per frame goes through React. Colours are read from the tokens at mount.
 *
 * Lifecycle: it draws continuously only while motion is allowed, the tab is visible and the figure is on screen;
 * otherwise it draws once, when asked (a lens, a drag, a resize). A device that cannot keep up steps down: first
 * fewer pixels, then light detail, then motion pauses (the last frame stays, every control still works). Any failure
 * to mount leaves the still and the plain list of destinations.
 */
import { DETAIL, HAZE, PITCH_LIMIT, TONES, ZOOM, destinationPositions, fieldModel, fieldPalette, livingFieldSubject, placeLabels, renderField, renderPoints, restView, stageFor, type Bounds, type Conditions, type FieldModel, type FieldPoint, type FieldRelation, type FieldSink, type FieldView, type LabelBox, type Lens, type Quality } from '../construction/living-field'
import { parseColour, readRamp, type RGB } from '../construction/materials'

/** The canvas's pixel density: the display's, at most this, lowered to 1 if frames run slow. */
export const RATIO_CAP = 1.5

/**
 * The frame budget. A frame's cost is the longer of its drawing and the wait since the previous frame (which includes
 * the browser painting it), both from performance.now. After a short warm-up, when the median of a window of frames
 * is over `frameMs` (fewer than about 30 frames a second), the field steps down once and the window starts again.
 * Frames are judged when the window is full, or sooner, once at least `early` frames together take as long as a full
 * window would at budget: a device drawing a frame or two a second steps down in seconds, not after `window` frames.
 * One drawing over `stallMs` steps down at once.
 */
export const FIELD_BUDGET = { warmUp: 3, window: 24, early: 3, frameMs: 34, stallMs: 250 } as const
export type BudgetStep = 'density' | 'detail' | 'pause'
/** Pure: the next step down for a device at this density and detail, or null if motion should pause. */
export const nextStep = (ratio: number, quality: Quality): BudgetStep => ratio > 1 ? 'density' : quality === 'full' ? 'detail' : 'pause'
/** Pure: whether a window of frame costs is over budget (null while there are too few to judge). */
export function overBudget(costs: readonly number[]): boolean | null {
  const spent = costs.reduce((sum, cost) => sum + cost, 0)
  const ready = costs.length >= FIELD_BUDGET.window || (costs.length >= FIELD_BUDGET.early && spent >= FIELD_BUDGET.window * FIELD_BUDGET.frameMs)
  if (!ready) return null
  return [...costs].sort((a, b) => a - b)[costs.length >> 1] > FIELD_BUDGET.frameMs
}

export type FieldController = {
  readonly model: FieldModel
  setLens(lens: Lens): void
  setZoom(zoom: number): void
  rotate(yaw: number, pitch?: number): void
  resetView(): void
  setQuality(quality: Quality): void
  setConditions(conditions: Conditions): void
  setPaused(paused: boolean): void
  hold(id: string, held: boolean): void
  setActive(id: string | null): void
  /** Re-measures the labels (after fonts load) and redraws. */
  measure(): void
  destroy(): void
}

export type MountOptions = {
  canvas: HTMLCanvasElement
  /** The element the canvas and labels fill; label positions are relative to it. */
  stage: HTMLElement
  points: readonly FieldPoint[]
  relations: readonly FieldRelation[]
  anchors: ReadonlyMap<string, HTMLElement>
  /** Where the field may sit and its labels may go, relative to the stage, and which composition applies. Read on
   *  resize and on `measure`, never per frame. */
  layout: () => { composition: 'wide' | 'narrow'; region: Bounds }
  paused: boolean
  /** The device could not keep up and the field stepped down. */
  onStep: (step: BudgetStep, quality: Quality) => void
}

export function mountLivingField(options: MountOptions): FieldController | null {
  const { canvas, stage, anchors } = options
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const model = fieldModel(livingFieldSubject(options.points, options.relations))
  const style = getComputedStyle(stage)
  const colour = (name: string): RGB => parseColour(style.getPropertyValue(name)) ?? [0, 0, 0]
  const palette = fieldPalette({ spectral: readRamp(stage, 'spectral'), silver: readRamp(stage, 'silver'), ground: colour('--paper'), turn: colour('--signal-art') })
  // Opacity travels in each colour (#rrggbbaa), never in globalAlpha; colours are built once.
  const alphaHex = Array.from({ length: 256 }, (_, n) => n.toString(16).padStart(2, '0'))
  const hex = (rgb: RGB) => '#' + rgb.map(v => alphaHex[v]).join('')
  const tones = palette.tones.map(hex)
  if (tones.length !== TONES) return null
  const withAlpha = (base: string, alpha: number) => base + alphaHex[Math.round(Math.min(1, Math.max(0, alpha)) * 255)]
  const ground = hex(palette.ground), lift = hex(palette.lift), core = hex(palette.glowCore), edge = hex(palette.glowEdge), turn = hex(palette.turn)

  const view: FieldView = { ...restView, conditions: { ...restView.conditions } }
  let width = 0, height = 0, cap: number = RATIO_CAP, ratio = 1, frame = 0, last = 0, previous = 0, judged = 0
  let paused = options.paused, onScreen = true, destroyed = false, active: string | null = null
  const costs: number[] = [], held = new Map<string, readonly [number, number]>(), sizes = new Map<string, LabelBox>()
  let labels: ReadonlyMap<string, readonly [number, number]> = new Map()
  let placement: { composition: 'wide' | 'narrow'; region: Bounds } = { composition: 'narrow', region: { left: 0, top: 0, right: 0, bottom: 0 } }

  // Dots are batched by colour between other marks, so painter's order holds and a frame fills a few dozen paths.
  const batches = new Map<string, number[]>()
  const flush = () => {
    for (const [fill, dots] of batches) {
      context.fillStyle = fill; context.beginPath()
      for (let i = 0; i < dots.length; i += 3) { context.moveTo(dots[i] + dots[i + 2], dots[i + 1]); context.arc(dots[i], dots[i + 1], dots[i + 2], 0, 2 * Math.PI) }
      context.fill()
    }
    batches.clear()
  }
  const sink: FieldSink = {
    haze(x, y, radius, tone, alpha) {
      flush()
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, withAlpha(tones[tone], HAZE * alpha)); gradient.addColorStop(1, withAlpha(ground, 0))
      context.fillStyle = gradient; context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    },
    dot(x, y, r, tone, alpha) {
      const fill = withAlpha(tones[tone], Math.round(alpha * 32) / 32)
      const list = batches.get(fill)
      if (list) list.push(x, y, r); else batches.set(fill, [x, y, r])
    },
    line(xy, count, tone, lineWidth, alpha) {
      flush()
      context.strokeStyle = withAlpha(tones[tone], alpha); context.lineWidth = lineWidth
      context.beginPath(); context.moveTo(xy[0], xy[1])
      for (let i = 1; i < count; i++) context.lineTo(xy[2 * i], xy[2 * i + 1])
      context.stroke()
    },
    glow(x, y, isActive) {
      flush()
      const radius = isActive ? 22 : 16, gradient = context.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, core); gradient.addColorStop(.2, withAlpha(isActive ? turn : edge, .63)); gradient.addColorStop(1, withAlpha(isActive ? turn : edge, 0))
      context.fillStyle = gradient; context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    },
  }

  const measure = () => {
    for (const [id, element] of anchors) sizes.set(id, { width: element.offsetWidth || 90, height: element.offsetHeight || 44 })
    placement = options.layout()
  }
  const draw = () => {
    if (destroyed || !width || !height) return 0
    const began = performance.now()
    const { composition, region } = placement
    const stageGeometry = stageFor(width, height, composition, region)
    context.globalAlpha = 1
    const background = context.createRadialGradient(stageGeometry.cx, stageGeometry.cy, stageGeometry.scale * .1, stageGeometry.cx, stageGeometry.cy, Math.max(width, height) * .6)
    background.addColorStop(0, lift); background.addColorStop(1, ground)
    // The rounded backing store can extend half a pixel past the CSS bounds at fractional DPR.
    // Cover the last row and column fully so successive still frames never accumulate opacity.
    context.fillStyle = background
    context.fillRect(0, 0, Math.ceil(canvas.width / ratio), Math.ceil(canvas.height / ratio))
    context.lineCap = 'round'; context.lineJoin = 'round'
    renderField(model, view, stageGeometry, sink)
    flush()
    const positions = destinationPositions(model, view, stageGeometry)
    const inset = 8
    labels = placeLabels(positions, sizes, { left: region.left + inset, top: region.top + inset, right: region.right - inset, bottom: region.bottom - inset }, held)
    for (const [id, element] of anchors) {
      const at = labels.get(id), size = sizes.get(id)
      if (at && size) element.style.translate = `${Math.round(at[0] - size.width / 2)}px ${Math.round(at[1] - size.height / 2)}px`
    }
    renderPoints(model, view, positions, labels, active, sink)
    return performance.now() - began
  }
  const resize = () => {
    ratio = Math.min(cap, window.devicePixelRatio || 1)
    width = stage.clientWidth; height = stage.clientHeight
    canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio))
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    measure(); draw()
  }

  const running = () => !paused && !destroyed && onScreen && !document.hidden
  const stepDown = () => {
    const step = nextStep(ratio, view.quality)
    costs.length = 0; judged = 0
    if (step === 'density') { cap = 1; resize() }
    else if (step === 'detail') view.quality = 'light'
    else { paused = true; schedule() }
    options.onStep(step, view.quality)
  }
  const loop = (now: number) => {
    frame = 0
    if (!running()) return
    const dt = last ? Math.min(.05, (now - last) / 1000) : 0
    last = now; view.t += dt
    const began = performance.now(), took = draw()
    if (took > FIELD_BUDGET.stallMs) stepDown()
    else {
      if (judged++ >= FIELD_BUDGET.warmUp) costs.push(Math.max(took, previous ? began - previous : 0))
      if (costs.length > FIELD_BUDGET.window) costs.shift()
      if (overBudget(costs)) stepDown()
    }
    previous = began
    if (running()) frame = requestAnimationFrame(loop)
  }
  function schedule() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0; last = 0; previous = 0; judged = 0; costs.length = 0
    if (running()) frame = requestAnimationFrame(loop)
  }
  /** One frame on request, when the loop is not running (a control, a drag, a resize). */
  const redraw = () => { if (!frame) draw() }

  // Pointer: drag turns the view (mouse and pen in both axes; touch only sideways, so vertical swipes still scroll).
  let drag: { id: number; x: number; y: number; touch: boolean } | null = null
  const onDown = (event: PointerEvent) => { drag = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' }; if (!drag.touch) canvas.setPointerCapture(event.pointerId) }
  const onMove = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    view.yaw += .004 * (event.clientX - drag.x)
    if (!drag.touch) view.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, view.pitch + .004 * (event.clientY - drag.y)))
    drag.x = event.clientX; drag.y = event.clientY; redraw()
  }
  const onUp = () => { drag = null }
  const onKey = (event: KeyboardEvent) => {
    const turn = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[event.key]
    if (!turn) return
    event.preventDefault(); controller.rotate(turn[0], turn[1])
  }
  const onVisibility = () => schedule()
  const onShow = (event: PageTransitionEvent) => { if (event.persisted) { resize(); schedule() } }
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove)
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) canvas.addEventListener(type, onUp)
  canvas.addEventListener('keydown', onKey)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pageshow', onShow)
  const resizer = new ResizeObserver(() => {
    // Observers also deliver an initial notification. Reassigning an unchanged canvas size clears it.
    if (stage.clientWidth !== width || stage.clientHeight !== height || Math.min(cap, window.devicePixelRatio || 1) !== ratio) resize()
  })
  resizer.observe(stage)
  const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; schedule() }, { threshold: 0 })
  visibility.observe(canvas)

  const controller: FieldController = {
    model,
    setLens(lens) { view.lens = lens; redraw() },
    setZoom(zoom) { view.zoom = Math.max(ZOOM.min, Math.min(ZOOM.max, zoom)); redraw() },
    rotate(yaw, pitch = 0) { view.yaw += yaw; view.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, view.pitch + pitch)); redraw() },
    resetView() { view.yaw = restView.yaw; view.pitch = restView.pitch; view.zoom = restView.zoom; held.clear(); redraw() },
    setQuality(quality) { view.quality = quality in DETAIL ? quality : 'full'; costs.length = 0; judged = 0; redraw() },
    setConditions(conditions) { view.conditions = { ...conditions }; redraw() },
    setPaused(value) { paused = value; schedule(); redraw() },
    hold(id, on) { const at = labels.get(id); if (on && at) held.set(id, at); else held.delete(id) },
    setActive(id) { active = id; redraw() },
    measure() { measure(); redraw() },
    destroy() {
      destroyed = true
      if (frame) cancelAnimationFrame(frame)
      resizer.disconnect(); visibility.disconnect()
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove)
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) canvas.removeEventListener(type, onUp)
      canvas.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('pageshow', onShow)
      for (const element of anchors.values()) element.style.removeProperty('translate')
    },
  }
  resize()
  schedule()
  return controller
}
