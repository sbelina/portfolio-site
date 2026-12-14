/**
 * The field studies' live renderer (Canvas 2D), loaded on demand on /system/field-studies/. One mount per study; the
 * recipe is src/construction/field-studies.ts. Same lifecycle rules as the living field (living-field-canvas.ts): it
 * loops only while motion is allowed, the tab is visible and the figure is on screen; otherwise it draws once, when
 * asked. A device that cannot keep up steps down with the living field's frame budget: fewer pixels, then light
 * detail, then motion pauses. Any failure to mount leaves the still and the plain list.
 */
import { PITCH_LIMIT, placeLabels, type LabelBox } from '../construction/living-field'
import { STUDY_DETAIL, STUDY_TONES, domainLabelPositions, pathStarts, renderStudy, renderStudyPoints, studyModel, studyPalette, studyPositions, studyRest, studyStage, studySubject, type StudyInput, type StudySink } from '../construction/field-studies'
import { parseColour, readRamp, type RGB } from '../construction/materials'
import { FIELD_BUDGET, RATIO_CAP, overBudget, type BudgetStep } from './living-field-canvas'

export type StudyQuality = 'full' | 'light'
export type StudyController = {
  setOption(option: string): void
  setFocus(id: string | null): void
  hold(id: string, held: boolean): void
  rotate(yaw: number, pitch?: number): void
  resetView(): void
  setPaused(paused: boolean): void
  measure(): void
  destroy(): void
}
export type StudyMountOptions = {
  canvas: HTMLCanvasElement
  stage: HTMLElement
  /** What the study is built from; the subject is made here, so the page never loads the recipe itself. */
  input: StudyInput
  /** The labels the renderer places: links (families, paths) or plain text (domains). */
  anchors: ReadonlyMap<string, HTMLElement>
  option: string
  /** Whether the labels sit on the figure (read on resize); when not, they stay where the page lists them. */
  labelled: () => boolean
  paused: boolean
  onStep: (step: BudgetStep, quality: StudyQuality) => void
}

export function mountStudy(options: StudyMountOptions): StudyController | null {
  const { canvas, stage, anchors } = options, study = options.input.study
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const model = studyModel(studySubject(options.input))
  const style = getComputedStyle(stage)
  const colour = (name: string): RGB => parseColour(style.getPropertyValue(name)) ?? [0, 0, 0]
  const palette = studyPalette({ spectral: readRamp(stage, 'spectral'), silver: readRamp(stage, 'silver'), ground: colour('--paper'), turn: colour('--signal-art') })
  if (palette.length !== STUDY_TONES) return null
  const alphaHex = Array.from({ length: 256 }, (_, n) => n.toString(16).padStart(2, '0'))
  const hex = (rgb: RGB) => '#' + rgb.map(v => alphaHex[Math.max(0, Math.min(255, Math.round(v)))]).join('')
  const tones = palette.map(hex), ground = hex(colour('--paper'))
  const withAlpha = (base: string, alpha: number) => base + alphaHex[Math.round(Math.min(1, Math.max(0, alpha)) * 255)]

  const flat = study === 'domains'
  const view = studyRest(options.option)
  let width = 0, height = 0, cap: number = RATIO_CAP, ratio = 1, frame = 0, last = 0, previous = 0, judged = 0
  let paused = options.paused, onScreen = true, destroyed = false, quality: StudyQuality = 'full'
  const costs: number[] = [], held = new Map<string, readonly [number, number]>(), sizes = new Map<string, LabelBox>()
  let labels: ReadonlyMap<string, readonly [number, number]> = new Map()

  const batches = new Map<string, number[]>()
  const flush = () => {
    for (const [fill, dots] of batches) {
      context.fillStyle = fill; context.beginPath()
      for (let i = 0; i < dots.length; i += 3) { context.moveTo(dots[i] + dots[i + 2], dots[i + 1]); context.arc(dots[i], dots[i + 1], dots[i + 2], 0, 2 * Math.PI) }
      context.fill()
    }
    batches.clear()
  }
  const sink: StudySink = {
    line(xy, count, tone, lineWidth, alpha) {
      if (count < 2) return
      flush()
      context.strokeStyle = withAlpha(tones[tone], alpha); context.lineWidth = lineWidth
      context.beginPath(); context.moveTo(xy[0], xy[1])
      for (let i = 1; i < count; i++) context.lineTo(xy[2 * i], xy[2 * i + 1])
      context.stroke()
    },
    dot(x, y, r, tone, alpha) {
      const fill = withAlpha(tones[tone], Math.round(alpha * 32) / 32), list = batches.get(fill)
      if (list) list.push(x, y, r); else batches.set(fill, [x, y, r])
    },
    ring(x, y, r, tone, lineWidth, alpha) {
      flush()
      context.strokeStyle = withAlpha(tones[tone], alpha); context.lineWidth = lineWidth
      context.beginPath(); context.arc(x, y, r, 0, 2 * Math.PI); context.stroke()
    },
    disc(x, y, r, tone, fill, stroke, lineWidth) {
      flush()
      context.beginPath(); context.arc(x, y, r, 0, 2 * Math.PI)
      context.fillStyle = withAlpha(tones[tone], fill); context.fill()
      context.strokeStyle = withAlpha(tones[tone], stroke); context.lineWidth = lineWidth; context.stroke()
    },
  }

  let labelled = true
  const measure = () => {
    labelled = options.labelled()
    if (!labelled) for (const element of anchors.values()) element.style.removeProperty('translate')
    for (const [id, element] of anchors) sizes.set(id, { width: element.offsetWidth || 90, height: element.offsetHeight || 44 })
  }
  const draw = () => {
    if (destroyed || !width || !height) return 0
    const began = performance.now(), geometry = studyStage(width, height, study)
    context.fillStyle = ground; context.fillRect(0, 0, width, height)
    context.lineCap = 'round'; context.lineJoin = 'round'
    view.moving = running()
    renderStudy(model, view, geometry, sink, STUDY_DETAIL[quality])
    flush()
    const inset = 8, bounds = { left: inset, top: inset, right: width - inset, bottom: height - inset }
    if (flat) {
      // The domains' labels sit where the recipe puts them: inside each circle, away from the overlap.
      for (const position of domainLabelPositions(model, view, geometry)) {
        const element = anchors.get(position.id), size = sizes.get(position.id)
        if (element && size) element.style.translate = `${Math.round(position.x - size.width / 2)}px ${Math.round(position.y - size.height / 2)}px`
      }
    } else {
      const positions = studyPositions(model, view, geometry)
      labels = labelled ? placeLabels([...positions, ...pathStarts(model, view, geometry)], sizes, bounds, held) : new Map()
      for (const [id, element] of labelled ? anchors : []) {
        const at = labels.get(id), size = sizes.get(id)
        if (at && size) element.style.translate = `${Math.round(at[0] - size.width / 2)}px ${Math.round(at[1] - size.height / 2)}px`
      }
      renderStudyPoints(model, view, positions, labels, sink)
    }
    flush()
    return performance.now() - began
  }
  const resize = () => {
    ratio = Math.min(cap, window.devicePixelRatio || 1)
    width = stage.clientWidth; height = stage.clientHeight
    canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio))
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    measure(); draw()
  }

  function running() { return !paused && !destroyed && onScreen && !document.hidden }
  const stepDown = () => {
    const step: BudgetStep = ratio > 1 ? 'density' : quality === 'full' ? 'detail' : 'pause'
    costs.length = 0; judged = 0
    if (step === 'density') { cap = 1; resize() }
    else if (step === 'detail') quality = 'light'
    else { paused = true; schedule() }
    options.onStep(step, quality)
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
  const redraw = () => { if (!frame) draw() }

  // Drag turns the families (mouse and pen in both axes; touch only sideways, so vertical swipes still scroll). The
  // domains are a flat diagram and do not turn.
  let drag: { id: number; x: number; y: number; touch: boolean } | null = null
  const onDown = (event: PointerEvent) => { if (flat) return; drag = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' }; if (!drag.touch) canvas.setPointerCapture(event.pointerId) }
  const onMove = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    view.yaw += .004 * (event.clientX - drag.x)
    if (!drag.touch) view.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, view.pitch + .004 * (event.clientY - drag.y)))
    drag.x = event.clientX; drag.y = event.clientY; redraw()
  }
  const onUp = () => { drag = null }
  const onKey = (event: KeyboardEvent) => {
    const turn = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[event.key]
    if (!turn || flat) return
    event.preventDefault(); controller.rotate(turn[0], turn[1])
  }
  const onVisibility = () => schedule()
  const onShow = (event: PageTransitionEvent) => { if (event.persisted) { resize(); schedule() } }
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove)
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) canvas.addEventListener(type, onUp)
  canvas.addEventListener('keydown', onKey)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pageshow', onShow)
  const resizer = new ResizeObserver(() => resize())
  resizer.observe(stage)
  const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; schedule() }, { threshold: 0 })
  visibility.observe(canvas)

  const controller: StudyController = {
    setOption(option) { view.option = option; redraw() },
    setFocus(id) { view.focus = id; redraw() },
    hold(id, on) { const at = labels.get(id); if (on && at) held.set(id, at); else held.delete(id) },
    rotate(yaw, pitch = 0) { if (flat) return; view.yaw += yaw; view.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, view.pitch + pitch)); redraw() },
    resetView() { const rest = studyRest(view.option); view.yaw = rest.yaw; view.pitch = rest.pitch; view.zoom = rest.zoom; held.clear(); redraw() },
    setPaused(value) { paused = value; schedule(); redraw() },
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
