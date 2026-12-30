/**
 * The living spiral's live renderer (Canvas 2D), loaded on demand on /system/living-spiral/. The recipe is
 * src/construction/living-spiral.ts; the lifecycle is the living field's (living-field-canvas.ts): it loops only while
 * motion is allowed, the tab is visible and the figure is on screen; otherwise it draws once, when asked. A device
 * that cannot keep up steps down with the same frame budget: fewer pixels, then light detail, then motion pauses.
 *
 * The field of view changes by gliding, never by cutting, while motion runs: looking at a zone eases the camera's
 * height, scale and tilt toward that zone; a change of form, of a construction study or of the experiment in form deforms
 * the spiral from one state to the other. With motion off, each happens in one frame. Every registered point keeps its place in the environment through all of it,
 * and its label follows it. A label whose point leaves the frame docks at the frame's top or bottom edge, in the
 * direction of its point, so nothing a visitor could follow disappears when the view changes.
 */
import { followScroll } from '../construction/follow-scroll'
import { drawOrbit, frameOrbit, heroTravel, orbitProgress, orbitView } from '../construction/spiral-orbit'
import { conditionsFrom, placeLabels, type Bounds, type LabelBox, type Observation } from '../construction/living-field'
import { OPENING_RANGE, SPIRAL_DETAIL, SPIRAL_HAZE, SPIRAL_PITCH_LIMIT, SPIRAL_TONES, TONE, renderSpiral, renderSpiralPoints, spiralModel, spiralPalette, spiralPositions, spiralRest, spiralStage, spiralSubject, studyBlend, viewpointPitch, zoneAnchors, zoneCamera, type Form, type SpiralInput, type SpiralLens, type SpiralModel, type SpiralSink, type SpiralStudies, type SpiralMaterial, type SpiralStudyId, type SpiralView, type ZoneId } from '../construction/living-spiral'
import type { Stage } from '../construction/living-field'
import { parseColour, readRamp, type RGB } from '../construction/materials'
import { FIELD_BUDGET, RATIO_CAP, nextStep, overBudget, type BudgetStep } from './living-field-canvas'

export type SpiralQuality = 'full' | 'light'
export type SpiralController = {
  setLens(lens: SpiralLens): void
  setPath(path: string | null): void
  setZone(zone: ZoneId | null): void
  setForm(form: Form): void
  /** One construction study's choice (S01–S05); the frame deforms toward it rather than cutting. */
  setStudy<K extends SpiralStudyId>(study: K, choice: SpiralStudies[K]): void
  /** The Possibilities lens's experiment in form: how far the body opens above the waist (1: the baseline form). */
  setOpening(opening: number): void
  /** The weather's observation (null: the spiral's own conditions); encoded here, so the page never loads the recipe. */
  setObservation(observation: Observation | null): void
  setQuality(quality: SpiralQuality): void
  /** The material the strands are developed in (proposed 15 December); re-reads the ground from the stage's style. */
  setMaterial(material: SpiralMaterial): void
  rotate(yaw: number, pitch?: number): void
  resetView(): void
  setPaused(paused: boolean): void
  hold(id: string, held: boolean): void
  setActive(id: string | null): void
  /** Re-measures the labels (after fonts load, or when the set shown changes) and redraws. */
  measure(): void
  destroy(): void
}
export type SpiralMountOptions = {
  canvas: HTMLCanvasElement
  /** The element the canvas and labels fill; label positions are relative to it. */
  stage: HTMLElement
  input: SpiralInput
  /** Labels the renderer places: destination and case links by id, zone names as `zone-<id>`. A hidden one is skipped. */
  anchors: ReadonlyMap<string, HTMLElement>
  /** Where the spiral may sit and its labels may go, and which composition applies. Read on resize and on `measure`. */
  layout: () => { composition: 'wide' | 'narrow'; region: Bounds; labelTop?: number }
  form: Form
  studies: SpiralStudies
  paused: boolean
  /** The material the strands are developed in; the material as built when absent. */
  material?: SpiralMaterial
  onStep: (step: BudgetStep, quality: SpiralQuality) => void
  /**
   * Another figure's marks over the spiral's body, in place of its registered points (the question field, 14 December
   * 2026). It positions its own labels and draws its own marks; the body, motion, camera, zones, pause and frame budget
   * stay the spiral's.
   */
  overlay?: SpiralOverlay
}
export type SpiralOverlay = {
  /** Called once per frame before `render`: where each label's point is. */
  positions(model: SpiralModel, view: SpiralView, stage: Stage): readonly { id: string; x: number; y: number }[]
  render(model: SpiralModel, view: SpiralView, stage: Stage, labels: ReadonlyMap<string, readonly [number, number]>, active: string | null, sink: SpiralSink): void
}

/** How quickly a glide closes on its target (per second): about 1.2 s to settle. */
const GLIDE = 3.2
const BLENDS = ['crest', 'returns', 'currents', 'local', 'light', 'opening'] as const
const zoneKey = (zone: string) => `zone-${zone}`

export function mountLivingSpiral(options: SpiralMountOptions): SpiralController | null {
  const { canvas, stage, anchors } = options
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null
  const model = spiralModel(spiralSubject(options.input))
  const style = getComputedStyle(stage)
  const colour = (name: string): RGB => parseColour(style.getPropertyValue(name)) ?? [0, 0, 0]
  const develop = (material: SpiralMaterial) => { const now = getComputedStyle(stage), read = (name: string): RGB => parseColour(now.getPropertyValue(name)) ?? colour(name); return spiralPalette({ spectral: readRamp(stage, 'spectral'), silver: readRamp(stage, 'silver'), cyanotype: readRamp(stage, 'cyanotype'), ground: read('--paper'), turn: read('--signal-art') }, material) }
  let material: SpiralMaterial = options.material ?? 'instrument'
  const palette = develop(material)
  if (palette.tones.length !== SPIRAL_TONES) return null
  const alphaHex = Array.from({ length: 256 }, (_, n) => n.toString(16).padStart(2, '0'))
  const hex = (rgb: RGB) => '#' + rgb.map(v => alphaHex[Math.max(0, Math.min(255, Math.round(v)))]).join('')
  let tones = palette.tones.map(hex), ground = hex(palette.ground), lift = hex(palette.lift)
  const withAlpha = (base: string, alpha: number) => base + alphaHex[Math.round(Math.min(1, Math.max(0, alpha)) * 255)]

  const studies: SpiralStudies = { ...options.studies }
  const view = spiralRest(options.form, studies)
  view.inquiry = !!stage.closest('.hire-field')
  // The first reading path is already selected by the Home control on first use.
  if (view.inquiry) view.path = options.input.paths[0]?.id ?? null
  const orbit = view.inquiry ? { progress: heroTravel(0, 0), speed: 0, trails: new Float64Array(4 * Math.ceil(SPIRAL_DETAIL.full.bed / 3)) } : null
  let coast = 0
  const target = { ...zoneCamera(null), pitch: view.pitch, shape: view.shape, ...studyBlend(studies), opening: 1 }
  let width = 0, height = 0, cap: number = RATIO_CAP, ratio = 1, frame = 0, last = 0, previous = 0, judged = 0
  let paused = options.paused, onScreen = true, destroyed = false, quality: SpiralQuality = 'full', active: string | null = null
  const costs: number[] = [], held = new Map<string, readonly [number, number]>(), sizes = new Map<string, LabelBox>()
  let labels: ReadonlyMap<string, readonly [number, number]> = new Map()
  const noLabels = new Map<string, readonly [number, number]>()
  const encounter = !!stage.closest('.pc-document--encounter')
  let constructionOnly = false, stacked = false
  let placement: { composition: 'wide' | 'narrow'; region: Bounds; labelTop?: number } = { composition: 'narrow', region: { left: 0, top: 0, right: 0, bottom: 0 } }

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
  const sink: SpiralSink = {
    haze(x, y, radius, tone, alpha) {
      flush()
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, withAlpha(tones[tone], SPIRAL_HAZE * alpha)); gradient.addColorStop(1, withAlpha(ground, 0))
      context.fillStyle = gradient; context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    },
    dot(x, y, r, tone, alpha) {
      const fill = withAlpha(tones[tone], Math.round(alpha * 32) / 32), list = batches.get(fill)
      if (list) list.push(x, y, r); else batches.set(fill, [x, y, r])
    },
    line(xy, count, tone, lineWidth, alpha) {
      if (count < 2) return
      flush()
      // Optical: the ember trajectory carries its own halo, a wide faint stroke under the line (light, not a new mark).
      if (material === 'optical' && tone === TONE.turn) {
        context.strokeStyle = withAlpha(tones[tone], alpha * .16); context.lineWidth = lineWidth * 5
        context.beginPath(); context.moveTo(xy[0], xy[1])
        for (let i = 1; i < count; i++) context.lineTo(xy[2 * i], xy[2 * i + 1])
        context.stroke()
      }
      // Optical: the twelve spectral hues are stronger and slightly wider (the same lines, more light).
      const spectral = material === 'optical' && tone < 12
      context.strokeStyle = withAlpha(tones[tone], spectral ? alpha * (constructionOnly ? 2.5 : encounter ? 2 : 1.45) : alpha)
      context.lineWidth = spectral ? lineWidth * (constructionOnly ? 2 : encounter ? 1.5 : 1.2) : lineWidth
      context.beginPath(); context.moveTo(xy[0], xy[1])
      for (let i = 1; i < count; i++) context.lineTo(xy[2 * i], xy[2 * i + 1])
      context.stroke()
    },
    marks(xy, count, tone, lineWidth, alpha) {
      flush()
      context.strokeStyle = withAlpha(tones[tone], alpha); context.lineWidth = lineWidth
      context.beginPath()
      for (let i = 0; i < count; i++) { context.moveTo(xy[4 * i], xy[4 * i + 1]); context.lineTo(xy[4 * i + 2], xy[4 * i + 3]) }
      context.stroke()
    },
    ring(x, y, r, tone, lineWidth, alpha) {
      flush()
      context.strokeStyle = withAlpha(tones[tone], alpha); context.lineWidth = lineWidth
      context.beginPath(); context.arc(x, y, r, 0, 2 * Math.PI); context.stroke()
    },
  }

  const shown = (id: string) => { const element = anchors.get(id); return !!element && !element.closest('[hidden]') }
  const measure = () => {
    // When enlarged text leaves too little room to project names, place the same
    // controls in reading order. A stacked name has no leader or dock on the map.
    stacked = !!view.inquiry && stage.clientWidth < 16 * parseFloat(getComputedStyle(document.documentElement).fontSize)
    stage.toggleAttribute('data-stacked', stacked)
    if (stacked) {
      held.clear()
      for (const element of anchors.values()) { element.style.removeProperty('translate'); delete element.dataset.dock }
    }
    for (const [id, element] of anchors) sizes.set(id, { width: element.offsetWidth || 90, height: element.offsetHeight || 44 })
    constructionOnly = stage.hasAttribute('data-expanded')
    placement = options.layout()
  }

  /**
   * Labels: zone names first (wide screens: beside the spiral at their zone's height; phones: along the stage's left
   * edge), then any label whose point is outside the frame, docked in rows along the top or bottom edge, then the rest
   * near their points without overlapping. Writes each element's place and dock; returns the labels with leaders.
   */
  const layoutLabels = (positions: readonly { id: string; x: number; y: number }[], zones: readonly { id: string; x: number; y: number }[], bounds: Bounds) => {
    const fixed = new Map<string, readonly [number, number]>(), docks = new Map<string, 'up' | 'down'>(), order: { id: string; x: number; y: number }[] = []
    const narrow = placement.composition === 'narrow'
    // In the compact path view only the selected strand has labels. Five wide
    // links cannot reliably pack around the waist. Give each its own row,
    // rising in reading order, and lead back to the same projected points.
    if (narrow && view.lens === 'relationships' && !zones.some(zone => shown(zoneKey(zone.id)))) {
      const path = options.input.paths.find(item => item.cases.length && shown(item.cases[0].slug))
      if (path) {
        const step = (bounds.bottom - bounds.top) / path.cases.length
        path.cases.forEach(({ slug }, index) => {
          const size = sizes.get(slug)
          if (size) fixed.set(slug, [bounds.right - size.width / 2, bounds.bottom - step * (index + .5)])
        })
      }
    }
    const rows = { up: [] as { id: string; x: number }[], down: [] as { id: string; x: number }[] }
    const inside: { id: string; x: number; y: number }[] = [], free: { id: string; x: number; y: number }[] = []
    // Whatever is out of view docks in a row at the edge it left by; the zones' names first, so they stay in reach.
    for (const zone of zones) {
      const id = zoneKey(zone.id)
      if (!shown(id) || !sizes.has(id)) continue
      if (zone.y < bounds.top || zone.y > bounds.bottom) rows[zone.y < bounds.top ? 'up' : 'down'].push({ id, x: -Infinity })
      else inside.push({ id, x: zone.x, y: zone.y })
    }
    for (const position of positions) {
      if (!shown(position.id) || fixed.has(position.id)) continue
      if (position.y < bounds.top || position.y > bounds.bottom) rows[position.y < bounds.top ? 'up' : 'down'].push({ id: position.id, x: position.x })
      else free.push(position)
    }
    // The docked rows take a band at each edge; the zones' names in view and the free labels keep out of both.
    const band = { up: bounds.top, down: bounds.bottom }
    for (const side of ['up', 'down'] as const) {
      const row = rows[side].sort((a, b) => a.x - b.x)
      let x = bounds.left, line = 0
      for (const item of row) {
        const size = sizes.get(item.id) ?? { width: 90, height: 44 }
        if (x + size.width > bounds.right && x > bounds.left) { x = bounds.left; line++ }
        const y = side === 'up' ? bounds.top + size.height / 2 + line * (size.height + 6) : bounds.bottom - size.height / 2 - line * (size.height + 6)
        fixed.set(item.id, [x + size.width / 2, y]); docks.set(item.id, side)
        if (side === 'up') band.up = Math.max(band.up, y + size.height / 2 + 6); else band.down = Math.min(band.down, y - size.height / 2 - 6)
        x += size.width + 6
      }
    }
    const open = { ...bounds, top: band.up, bottom: Math.max(band.up, band.down) }
    for (const zone of inside) {
      const size = sizes.get(zone.id)!
      const x = narrow ? bounds.left + size.width / 2 : Math.max(bounds.left + size.width / 2, zone.x - size.width / 2)
      fixed.set(zone.id, [x, Math.min(open.bottom - size.height / 2, Math.max(open.top + size.height / 2, zone.y))])
    }
    for (const [id, at] of fixed) order.push({ id, x: at[0], y: at[1] })
    const all = new Map([...held, ...fixed])
    const placed = placeLabels([...order, ...free], sizes, open, all)
    for (const [id, element] of anchors) {
      const at = placed.get(id), size = sizes.get(id), dock = docks.get(id)
      if (!at || !size || element.closest('[hidden]')) continue
      element.style.translate = `${Math.round(at[0] - size.width / 2)}px ${Math.round(at[1] - size.height / 2)}px`
      if (dock) element.dataset.dock = dock; else delete element.dataset.dock
    }
    const leaders = new Map<string, readonly [number, number]>()
    for (const point of positions) { const at = fixed.get(point.id); if (at && !docks.has(point.id)) leaders.set(point.id, at) }
    for (const position of free) { const at = placed.get(position.id); if (at) leaders.set(position.id, at) }
    return leaders
  }

  const browsingMap = () => view.zone || view.lens !== 'structure' || stage.hasAttribute('data-oriented')
  const draw = () => {
    if (destroyed || !width || !height) return 0
    const began = performance.now(), { composition, region } = placement
    const geometry = spiralStage(width, height, composition, region)
    if (orbit) {
      // A paused visitor can still switch to the map in a single frame.
      if (paused && browsingMap()) { orbit.progress = 0; orbit.speed = 0 }
      frameOrbit(geometry, orbit.progress)
    }
    const background = context.createRadialGradient(geometry.cx, geometry.cy, geometry.scale * .1, geometry.cx, geometry.cy, Math.max(width, height) * .6)
    background.addColorStop(0, lift); background.addColorStop(1, ground)
    // The bitmap rounds to whole device pixels. At a fractional ratio the
    // last row or column can extend past the stage and retain the old path.
    context.fillStyle = background
    context.fillRect(0, 0, canvas.width / ratio, canvas.height / ratio)
    context.lineCap = 'round'; context.lineJoin = 'round'
    view.moving = running()
    const camera = orbit ? orbitView(view, orbit) : view
    // The optical material adds the strands' light together, so crossings brighten; the points and labels drawn after keep ordinary paint.
    context.globalCompositeOperation = material === 'optical' ? 'lighter' : 'source-over'
    if (orbit) drawOrbit(model, camera, geometry, sink, SPIRAL_DETAIL[quality], orbit, orbit.trails)
    renderSpiral(model, camera, geometry, sink, SPIRAL_DETAIL[quality])
    flush()
    context.globalCompositeOperation = 'source-over'
    // An enlarged study still shows the selected trajectory or source relationships.
    // Its navigation controls and their leader lines stay hidden until the map returns.
    const studyingLinks = view.inquiry && (view.lens === 'relationships' || view.lens === 'knowledge')
    // Hidden map labels need no collision pass or DOM writes during the orbit.
    const showingMap = !constructionOnly && (!view.inquiry || stage.hasAttribute('data-oriented'))
    if (!showingMap && !studyingLinks) return performance.now() - began
    const inset = 8, bounds = { left: region.left + inset, top: Math.max(region.top, placement.labelTop ?? 0) + inset, right: region.right - inset, bottom: region.bottom - inset }
    const overlay = options.overlay
    const positions = overlay ? overlay.positions(model, camera, geometry) : spiralPositions(model, camera, geometry)
    const zones = zoneAnchors(model, camera, geometry)
    labels = !showingMap || stacked ? noLabels : layoutLabels(positions, zones, bounds)
    if (overlay) overlay.render(model, camera, geometry, labels, active, sink)
    else renderSpiralPoints(model, camera, positions, labels, showingMap ? active : null, sink, view.lens === 'knowledge' ? zones : [])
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
  /** Moves the camera and the form toward their targets: by a step while motion runs, all the way when it does not. */
  const glide = (dt: number) => {
    const k = running() ? 1 - Math.exp(-dt * GLIDE) : 1
    // A full step lands exactly on the target: a + (b − a) is not always b in floating point, so a paused frame would
    // otherwise depend on where motion stopped and on the path taken since (seen as single-pixel drift in WebKit).
    const to = (from: number, goal: number) => k === 1 ? goal : from + (goal - from) * k
    if (!running()) coast = 0
    if (!drag && coast) {
      view.yaw += coast * dt
      coast *= Math.exp(-6 * dt)
      if (Math.abs(coast) < .001) coast = 0
    }
    view.focus = to(view.focus, target.focus); view.zoom = to(view.zoom, target.zoom)
    view.pitch = to(view.pitch, target.pitch); view.shape = to(view.shape, target.shape)
    for (const key of BLENDS) view[key] = to(view[key], target[key])
  }
  const stepDown = () => {
    const step = nextStep(ratio, quality)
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
    last = now; view.t += dt; glide(dt)
    if (orbit) {
      // Settle back to the navigable map when the visitor asks for labels.
      const progress = browsingMap() ? 0 : heroTravel(orbitProgress(stage.getBoundingClientRect().top, height, innerHeight, scrollY), view.t)
      followScroll(orbit, progress, dt)
    }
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
  /** One frame on request when the loop is not running (a control, a drag, a resize); a pending glide completes in it. */
  const redraw = () => { if (!frame) { glide(0); draw() } }

  // Drag turns the view (mouse and pen in both axes; touch only sideways, so vertical swipes still scroll).
  let drag: { id: number; x: number; y: number; touch: boolean } | null = null
  const onDown = (event: PointerEvent) => { coast = 0; drag = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === 'touch' }; if (!drag.touch) canvas.setPointerCapture(event.pointerId) }
  const onMove = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    if (view.inquiry && running()) coast = Math.max(-1.4, Math.min(1.4, .063 * (event.clientX - drag.x)))
    view.yaw += .004 * (event.clientX - drag.x)
    if (!drag.touch) { view.pitch = Math.max(-SPIRAL_PITCH_LIMIT, Math.min(SPIRAL_PITCH_LIMIT, view.pitch + .004 * (event.clientY - drag.y))); target.pitch = view.pitch }
    drag.x = event.clientX; drag.y = event.clientY; redraw()
  }
  const onUp = () => { drag = null }
  const onKey = (event: KeyboardEvent) => {
    const turn = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[event.key]
    if (!turn) return
    coast = 0; event.preventDefault(); controller.rotate(turn[0], turn[1])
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

  const controller: SpiralController = {
    setLens(lens) { view.lens = lens; redraw() },
    setPath(path) { view.path = path; redraw() },
    setZone(zone) { view.zone = zone; const camera = zoneCamera(zone); target.focus = camera.focus; target.zoom = camera.zoom; target.pitch = viewpointPitch(studies.viewpoint, zone); held.clear(); redraw() },
    setForm(form) { target.shape = form === 'vortex' ? 1 : 0; redraw() },
    setStudy(study, choice) {
      studies[study] = choice
      Object.assign(target, studyBlend(studies))
      if (study === 'viewpoint') target.pitch = viewpointPitch(studies.viewpoint, view.zone)
      redraw()
    },
    setOpening(opening) { target.opening = Math.max(OPENING_RANGE[0], Math.min(OPENING_RANGE[1], opening)); redraw() },
    setObservation(observation) { view.conditions = { ...conditionsFrom(observation) }; redraw() },
    setMaterial(next) {
      material = next
      const developed = develop(next)
      tones = developed.tones.map(hex); ground = hex(developed.ground); lift = hex(developed.lift)
      redraw()
    },
    setQuality(value) { quality = value === 'light' ? 'light' : 'full'; costs.length = 0; judged = 0; redraw() },
    rotate(yaw, pitch = 0) { view.yaw += yaw; view.pitch = Math.max(-SPIRAL_PITCH_LIMIT, Math.min(SPIRAL_PITCH_LIMIT, view.pitch + pitch)); target.pitch = view.pitch; redraw() },
    resetView() { coast = 0; const rest = spiralRest(); view.yaw = rest.yaw; controller.setZone(null) },
    setPaused(value) { paused = value; schedule(); redraw() },
    hold(id, on) { const at = labels.get(id); if (on && at) held.set(id, at); else held.delete(id) },
    setActive(id) { active = id; redraw() },
    measure() { measure(); redraw() },
    destroy() {
      destroyed = true
      if (frame) cancelAnimationFrame(frame)
      resizer.disconnect(); visibility.disconnect(); stage.removeAttribute('data-stacked')
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove)
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) canvas.removeEventListener(type, onUp)
      canvas.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('pageshow', onShow)
      for (const element of anchors.values()) { element.style.removeProperty('translate'); delete element.dataset.dock }
    },
  }
  resize()
  schedule()
  return controller
}
