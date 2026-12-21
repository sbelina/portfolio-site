import { ok } from 'node:assert/strict'
import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, statedLinks } from '../src/construction/system'
import { toOklab, type RGB } from '../src/construction/materials'
import { DISTANCE, SPIRAL_BASELINE, SPIRAL_DEFAULTS, SPIRAL_DETAIL, SPIRAL_STUDIES, SPIRAL_TONES, STRAND_STRIDE, TONE, ZONES, ZONE_BANDS, spiralLenses, spiralModel, spiralPalette, spiralPositions, spiralProjector, spiralRest, spiralStage, spiralStudyIds, spiralSubject, strandClock, renderSpiral, renderSpiralPoints, zoneAnchors, zoneCamera, zoneIds, type SpiralInput, type SpiralSink, type SpiralStudies, type SpiralView } from '../src/construction/living-spiral'
import { spiralCopy, spiralFixtures, spiralHeadline, spiralLensCopy, spiralPlacements, spiralStudyCopy, zoneNames, zoneOrder } from '../src/content/living-spiral'
import { studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { workPaths } from '../src/content/capabilities'
import { foundationPages, menuDestinations } from '../src/content/site-map'

/**
 * The living spiral (13 December 2026; docs/codex/DEC-13-LIVING-SPIRAL.md): the integrated construction specimens
 * for the homepage, on a noindex page, for review. Pure checks first: the subject states Sami Belina's three domain
 * names, the destinations and their links, the stated relationship and the curated paths in order; the height each
 * destination is placed at is for navigation (hypothetical, a spatial placement that classifies nothing), and every
 * form is art. Every registered point keeps its identity in every view, lens, form and construction study; each
 * strand's clock only runs forward; the experiment in form never touches the subject. Then the page, against the
 * production build behind the Worker: complete without JavaScript, with the domains and the destinations listed apart
 * in the reading alternative; live once loaded, with its own phone composition, the six lenses, the studies, the
 * experiment in form, the fixtures and the living field's rules (pause, reduced motion, the frame budget, failure).
 */
const origin = 'http://127.0.0.1:4175'
const route = foundationPages.spiral.path
const caseCount = 9
const destinations = fieldDestinations(caseCount)
const stated = statedMemberships(destinations)
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: `/investigations/${slug}/` }))))
const input: SpiralInput = { points: destinations, placements: spiralPlacements, relations: stated, paths, zones: zoneNames }
const headline = spiralHeadline.replace(/==/g, '')

/** A sink that records every call, so a frame can be compared and inspected. */
function recorder() {
  const calls: string[] = [], rings: { x: number; y: number }[] = [], lines: { tone: number; width: number }[] = []
  const r = (value: number) => Math.round(value * 100) / 100
  const sink: SpiralSink = {
    haze(x, y, radius, tone, alpha) { calls.push(`h${r(x)},${r(y)},${r(radius)},${tone},${r(alpha)}`) },
    dot(x, y, radius, tone, alpha) { calls.push(`d${r(x)},${r(y)},${r(radius)},${tone},${r(alpha)}`) },
    line(xy, count, tone, width, alpha) { lines.push({ tone, width }); calls.push(`l${tone},${width},${r(alpha)}:${Array.from(xy.subarray(0, count * 2), r).join(',')}`) },
    marks(xy, count, tone, width, alpha) { calls.push(`m${tone},${width},${r(alpha)}:${Array.from(xy.subarray(0, count * 4), r).join(',')}`) },
    ring(x, y, radius, tone, width, alpha) { rings.push({ x, y }); calls.push(`r${r(x)},${r(y)},${r(radius)},${tone},${width},${r(alpha)}`) },
  }
  return { sink, calls, rings, lines }
}
const draw = (view: SpiralView = spiralRest(), width = 1000, height = 700) => {
  const model = spiralModel(spiralSubject(input)), stage = spiralStage(width, height, 'wide'), record = recorder()
  renderSpiral(model, view, stage, record.sink, SPIRAL_DETAIL.full)
  renderSpiralPoints(model, view, spiralPositions(model, view, stage), new Map(), null, record.sink, zoneAnchors(model, view, stage))
  return { model, stage, ...record }
}
/** The model as plain data, so a frame can be shown not to have changed it. */
const plain = (model: object) => JSON.stringify(Object.fromEntries(Object.entries(model).map(([key, value]) => [key, ArrayBuffer.isView(value) ? Array.from(value as Float64Array) : value])))
/** Every combination of one study changed from the baseline: the baseline itself, then each candidate alone. */
const oneAtATime = (): SpiralStudies[] => [{ ...SPIRAL_BASELINE }, ...spiralStudyIds.flatMap(key => (SPIRAL_STUDIES[key] as readonly string[]).filter(choice => choice !== SPIRAL_BASELINE[key]).map(choice => ({ ...SPIRAL_BASELINE, [key]: choice }) as SpiralStudies))]
const arrows = (calls: string[]) => calls.filter(call => call.startsWith(`m${TONE.turn},1.8,`)).length / 2

// ── Subject and model ───────────────────────────────────────────────────────────────────────────────────────────

test('the subject states Sami Belina’s domain names, the destinations, the stated relationship and the paths in order; each placement is for navigation and states nothing', () => {
  const subject = spiralSubject(input)
  expect(checkSnapshot(subject)).toEqual([])
  expect(Object.isFrozen(subject) && Object.isFrozen(subject.entities[0])).toBe(true)
  expect(zoneOrder.map(id => zoneNames[id])).toEqual(['What exists', 'How we understand it', 'What else is possible'])
  expect(subject.entities.filter(entity => entity.kind === 'zone').map(entity => [entity.id, entity.signals.label.value, entity.signals.label.evidence])).toEqual(zoneIds.map(id => [`zone-${id}`, zoneNames[id], 'schematic']))
  for (const destination of destinations) {
    const entity = subject.entities.find(item => item.id === destination.id)!
    expect(entity.signals.href.value).toBe(destination.href)
    expect(entity.signals.href.evidence).toBe('schematic')
    expect(entity.signals.place.evidence).toBe('artistic')
    // Where a destination is placed is for finding it (ruled 14 December 2026): a spatial placement that classifies
    // nothing and is never a stated relationship.
    expect(entity.signals.zone.value).toBe(spiralPlacements[destination.id])
    expect(entity.signals.zone.evidence).toBe('hypothetical')
    const place = subject.links.find(link => link.to === destination.id && link.kind === 'places')!
    expect([place.space, place.evidence]).toEqual(['spatial', 'hypothetical'])
    expect(place.rationale).toMatch(/classifies nothing/)
  }
  // Every placement names a real destination, and every destination has one.
  expect(Object.keys(spiralPlacements).sort()).toEqual(destinations.map(destination => destination.id).sort())
  const semantic = statedLinks(subject)
  expect(semantic.filter(link => link.kind === 'contains').map(link => [link.from, link.to])).toEqual(stated.map(link => [link.from, link.to]))
  expect(semantic.filter(link => link.kind === 'includes').map(link => [link.from, link.to])).toEqual(paths.flatMap(path => path.cases.map(item => [path.id, item.slug])))
  expect(semantic.filter(link => link.kind === 'then').map(link => [link.from, link.to])).toEqual(paths.flatMap(path => path.cases.slice(1).map((item, i) => [path.cases[i].slug, item.slug])))
  expect(semantic.every(link => link.evidence === 'schematic')).toBe(true)
})

test('the subject fails closed: no zone name, no zone, an absent relation, three paths, an empty path or a case in two', () => {
  expect(() => spiralSubject({ ...input, zones: { ...zoneNames, possible: '' } })).toThrow(/no name/)
  expect(() => spiralSubject({ ...input, points: [...destinations, { ...destinations[0], id: 'elsewhere', href: '/elsewhere/' }] })).toThrow(/no zone/)
  expect(() => spiralSubject({ ...input, relations: [{ ...stated[0], to: 'nowhere' }] })).toThrow(/outside the spiral/)
  expect(() => spiralSubject({ ...input, paths: [...paths, { id: 'third', label: 'Third', cases: [{ slug: 'x', name: 'X', href: '/x/' }] }] })).toThrow(/two strands/)
  expect(() => spiralSubject({ ...input, paths: [{ id: 'empty', label: 'Empty', cases: [] }] })).toThrow(/no published case/)
  expect(() => spiralSubject({ ...input, paths: [paths[0], { id: 'again', label: 'Again', cases: paths[0].cases.slice(0, 1) }] })).toThrow(/in two paths/)
})

test('each destination sits in the band it is placed in, for navigation; each path rises in its reading order from the bed toward the crown', () => {
  const model = spiralModel(spiralSubject(input))
  for (const point of model.points.filter(item => item.kind === 'destination')) {
    const [from, to] = ZONE_BANDS[point.zone]
    expect(point.h, point.id).toBeGreaterThanOrEqual(from); expect(point.h, point.id).toBeLessThanOrEqual(to)
    expect(point.h).toBeGreaterThanOrEqual(ZONES[point.zone].from); expect(point.h).toBeLessThan(ZONES[point.zone].to)
  }
  for (const path of model.paths) {
    const heights = path.cases.map(slug => model.points.find(point => point.id === slug)!.h)
    expect(heights).toEqual([...heights].sort((a, b) => a - b))
    expect(heights[0]).toBeLessThan(ZONES.exists.to)
  }
})

test('every registered point and zone keeps its identity in every view, lens, form and study: one position each, never dropped', () => {
  const model = spiralModel(spiralSubject(input)), stage = spiralStage(1000, 700, 'wide'), ids = model.points.map(point => point.id).sort()
  const check = (view: SpiralView, what: string) => {
    const positions = spiralPositions(model, view, stage)
    expect(positions.map(position => position.id).sort(), what).toEqual(ids)
    for (const position of positions) expect(Number.isFinite(position.x) && Number.isFinite(position.y), what).toBe(true)
    expect(zoneAnchors(model, view, stage).map(anchor => anchor.id)).toEqual([...zoneIds])
  }
  for (const zone of [null, ...zoneIds]) for (const lens of spiralLenses) for (const shape of [0, 1]) {
    const camera = zoneCamera(zone)
    check({ ...spiralRest(), ...camera, lens, zone, shape, path: paths[0].id }, `${zone} ${lens} ${shape}`)
  }
  for (const studies of oneAtATime()) for (const t of [0, 37.5]) check({ ...spiralRest('cone', studies), t }, `${JSON.stringify(studies)} at ${t}`)
  for (const opening of [.6, 1.6]) check({ ...spiralRest(), lens: 'possibilities', opening }, `opening ${opening}`)
})

test('a frame never touches the subject or the model, is deterministic, and moves with time, the form and every study', () => {
  const subject = spiralSubject(input), before = JSON.stringify(subject), model = spiralModel(subject)
  const held = plain(model)
  const a = draw(), b = draw()
  expect(a.calls).toEqual(b.calls)
  for (const lens of spiralLenses) renderSpiral(model, { ...spiralRest(), lens, t: 12.5, yaw: .8, moving: true, opening: 1.4 }, spiralStage(1000, 700, 'wide'), recorder().sink)
  expect(plain(model)).toBe(held)
  expect(JSON.stringify(subject)).toBe(before)
  expect(draw({ ...spiralRest(), t: 4 }).calls).not.toEqual(a.calls)
  expect(draw(spiralRest('vortex')).calls).not.toEqual(a.calls)
  // Each candidate, alone, changes the frame from the specimen as first built, at rest and in motion.
  const [baseline, ...candidates] = oneAtATime()
  for (const t of [0, 9]) {
    const first = draw({ ...spiralRest('cone', baseline), t }).calls
    for (const studies of candidates) expect(draw({ ...spiralRest('cone', studies), t }).calls, `${JSON.stringify(studies)} at ${t}`).not.toEqual(first)
  }
})

test('each strand runs on its own clock, only ever forward; the shared spin is the first specimen’s; no point reaches the camera', () => {
  const model = spiralModel(spiralSubject(input)), strands = model.strands.length / STRAND_STRIDE, rates = new Set<number>()
  for (let j = 0; j < strands; j++) {
    let previous = strandClock(model, j, 0, 1)
    expect(previous).toBeCloseTo(0, 12)
    // Keep every sample and failure location without recording 67,000 separate Playwright steps.
    for (let t = .05; t < 240; t += .05) {
      const now = strandClock(model, j, t, 1)
      ok(now > previous, `strand ${j} at ${t}: expected ${now} > ${previous}`)
      previous = now
    }
    rates.add(Math.round(strandClock(model, j, 100, 1) * 1000))
    expect(strandClock(model, j, 100, 0)).toBeCloseTo(strandClock(model, 0, 100, 0), 12)
  }
  expect(rates.size).toBeGreaterThan(strands * .8)
  // The near-plane guard: a point at, or behind, the camera still projects to a finite place.
  const project = spiralProjector({ ...spiralRest(), pitch: 0, yaw: 0 }, spiralStage(1000, 700, 'wide')), out = new Float64Array(4)
  for (const z of [-DISTANCE, -DISTANCE - 1, -DISTANCE + 1e-9]) { project(.3, .2, z, out); expect(out.every(Number.isFinite), `${z}`).toBe(true) }
})

test('the lenses: destinations ringed; Trace connections rings the path’s cases and the stated ends; Knowledge marks placements apart', () => {
  const whole = draw()
  expect(whole.rings).toHaveLength(destinations.length)
  expect(arrows(whole.calls)).toBe(0)
  const ends = new Set(stated.flatMap(link => [link.from, link.to]))
  const traced = draw({ ...spiralRest(), lens: 'relationships', path: paths[0].id })
  expect(traced.rings).toHaveLength(paths.reduce((sum, path) => sum + path.cases.length, 0) + ends.size)
  // An arrow is two ember marks at 1.8: its shaft, then its head.
  expect(arrows(traced.calls)).toBe(stated.length)
  const known = draw({ ...spiralRest(), lens: 'knowledge' })
  expect(known.rings).toHaveLength(destinations.length)
  expect(arrows(known.calls)).toBe(stated.length)
  // One dashed steel leader per destination: where it is placed for navigation, drawn unlike anything stated.
  expect(known.calls.filter(call => call.startsWith(`m${TONE.measure},1.1,`))).toHaveLength(destinations.length)
  for (const lens of ['structure', 'conditions', 'time', 'possibilities'] as const) expect(draw({ ...spiralRest(), lens }).calls.filter(call => call.startsWith(`m${TONE.measure},1.1,`)), lens).toHaveLength(0)
})

test('the experiment in form is bounded and compared: it changes the drawing only, outlines the baseline form, and restores exactly', () => {
  const baseline = draw({ ...spiralRest(), lens: 'possibilities' })
  const experiment = draw({ ...spiralRest(), lens: 'possibilities', opening: 1.4 })
  expect(experiment.calls).not.toEqual(baseline.calls)
  // The baseline form's outline: dashed steel rings, only while an experiment in form is shown.
  const ghost = (calls: string[]) => calls.filter(call => call.startsWith(`m${TONE.measure},1.1,`)).length
  expect(ghost(baseline.calls)).toBe(0)
  expect(ghost(experiment.calls)).toBeGreaterThanOrEqual(4)
  // Destinations, cases and stated links are the same objects; only their art places move.
  expect(experiment.model.stated).toEqual(baseline.model.stated)
  expect(experiment.model.points).toEqual(baseline.model.points)
  expect(draw({ ...spiralRest(), lens: 'possibilities', opening: 1 }).calls).toEqual(baseline.calls)
})

test('the palette keeps spectral range: twelve hues varied in lightness and strength, plus silver, a luminous core, steel and one ember', () => {
  const ramp = (from: RGB, to: RGB, n: number) => Array.from({ length: n }, (_, i) => from.map((v, c) => Math.round(v + (to[c] - v) * i / (n - 1))) as RGB)
  const anchors = { spectral: [[40, 60, 120], [60, 140, 180], [120, 190, 160], [200, 190, 120], [230, 150, 110]] as RGB[], silver: ramp([40, 40, 40], [240, 240, 240], 6), cyanotype: ramp([20, 40, 70], [200, 220, 240], 6), ground: [21, 25, 27] as RGB, turn: [234, 107, 63] as RGB }
  const { tones } = spiralPalette(anchors)
  expect(tones).toHaveLength(SPIRAL_TONES)
  const spectrum = tones.slice(0, 12).map(tone => toOklab(tone)), chroma = spectrum.map(([, a, b]) => Math.hypot(a, b)), lightness = spectrum.map(([l]) => l)
  // Not uniformly pastel: some hues are strong, some near white; not one lightness.
  expect(Math.max(...chroma)).toBeGreaterThan(.14)
  expect(Math.min(...chroma)).toBeLessThan(.09)
  expect(Math.max(...lightness) - Math.min(...lightness)).toBeGreaterThan(.2)
  // Hues spread round the wheel, not one family.
  const angles = spectrum.map(([, a, b]) => Math.atan2(b, a))
  expect(Math.max(...angles) - Math.min(...angles)).toBeGreaterThan(Math.PI)
  expect(tones[TONE.turn]).toEqual(anchors.turn)
  expect(tones[TONE.silver]).toEqual(anchors.silver[4]); expect(tones[TONE.core]).toEqual(anchors.silver[5]); expect(tones[TONE.measure]).toEqual(anchors.cyanotype[4])
})

// ── The page ────────────────────────────────────────────────────────────────────────────────────────────────────

const observed = { status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78, windKmh: 14, source: 'https://api.weather.gov/stations/KMSN/observations/latest' }
/** A page on the production build, with the weather route answered locally (never NWS). */
async function open(browser: Browser, options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
  await context.route('**/api/conditions**', request => request.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(observed) }))
  const page = await context.newPage(), errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  return { context, page, errors }
}
const spiral = (page: Page) => page.locator('.pc-spiral')
const live = (page: Page) => expect(spiral(page)).toHaveAttribute('data-mode', 'live')
/**
 * The canvas once the page has settled: a control redraws at once, and React then re-measures the labels after paint
 * and may redraw again. Two animation frames let that land, so a frame is never read between the two.
 */
/**
 * How many pixels two frames differ by. On WebKit the same drawing commands can rasterize a few pixels apart once the
 * canvas has drawn other frames (15 December 2026: identical command streams, 19,731 calls, three pixels apart; the
 * same with the renderer of 5f2e710), so frames are compared by count: the same within SAME pixels, changed beyond it.
 */
const SAME = 32
const apart = (page: Page, a: string, b: string) => page.evaluate(async ([a, b]) => {
  const pixels = async (src: string) => {
    const image = new Image(); image.src = src; await image.decode()
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height
    const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, canvas.width, canvas.height).data
  }
  const [p, q] = [await pixels(a), await pixels(b)]
  if (p.length !== q.length) return Number.POSITIVE_INFINITY
  let n = 0
  for (let i = 0; i < p.length; i += 4) if (p[i] !== q[i] || p[i + 1] !== q[i + 1] || p[i + 2] !== q[i + 2]) n++
  return n
}, [a, b] as const)
const frame = async (page: Page) => {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  return page.locator('.pc-spiral-canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
}
const tool = (page: Page, name: string | RegExp) => page.locator('.pc-spiral-console').getByRole('button', { name, exact: typeof name === 'string' })
const zoneButton = (page: Page, id: (typeof zoneIds)[number]) => page.locator(`.pc-spiral-points [data-point="zone-${id}"]`)
/** Pauses the spiral if it is moving, so its labels hold still to be measured. */
const hold = async (page: Page) => {
  const play = tool(page, /^(Pause|Play)$/)
  if (await play.innerText() === 'Pause') await play.click()
  await expect(play).toHaveText('Play')
  // Two things redraw the figure after it goes live, on their own schedule: the page's request for Madison's weather
  // (answered by the stub in open()), and the labels' re-measurement once the web fonts load. Let both land before any
  // frame is compared, or a frame taken before them differs from every frame after.
  await expect(page.locator('.pc-spiral-weather [role="status"]')).toContainText('NWS observation')
  await page.evaluate(() => document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))))
}
/** The labels shown on the figure, in page coordinates. */
const labels = (page: Page) => page.locator('.pc-spiral-points :is(a, button)').evaluateAll(elements => elements.filter(element => !element.closest('[hidden]')).map(element => {
  const box = element.getBoundingClientRect()
  return { id: (element as HTMLElement).dataset.point!, dock: (element as HTMLElement).dataset.dock ?? null, left: box.left, right: box.right, top: box.top, bottom: box.bottom, height: box.height }
}))
const expectPlaced = async (page: Page, what: string) => {
  const stage = (await page.locator('.pc-spiral-stage').boundingBox())!
  const boxes = await labels(page)
  for (const box of boxes) {
    expect(box.height, `${what}: ${box.id}`).toBeGreaterThanOrEqual(44)
    expect(box.left, `${what}: ${box.id}`).toBeGreaterThanOrEqual(stage.x - .5); expect(box.right, `${what}: ${box.id}`).toBeLessThanOrEqual(stage.x + stage.width + .5)
    expect(box.top, `${what}: ${box.id}`).toBeGreaterThanOrEqual(stage.y - .5); expect(box.bottom, `${what}: ${box.id}`).toBeLessThanOrEqual(stage.y + stage.height + .5)
  }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
    const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
    expect(overlap, `${what}: ${a.id} and ${b.id}`).toBe(false)
  }
  return boxes
}

test('without JavaScript: the band reads complete, the still fits the screen, and the reading alternative lists everything; noindex and off the menu', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport, javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${route}`)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(headline)
      await expect(page.locator('.pc-spiral-actions a')).toHaveText([spiralCopy.actions.work, spiralCopy.actions.contact])
      await expect(spiral(page)).toHaveAttribute('data-mode', 'still')
      const still = page.locator('.pc-spiral-still')
      await expect(still).toBeVisible()
      await expect(still).toHaveAttribute('alt', spiralCopy.still)
      expect(await still.evaluate(image => (image as HTMLImageElement).currentSrc)).toMatch(viewport.width < 640 ? /\/art\/spiral\/portrait\.svg$/ : /\/art\/spiral\/wide\.svg$/)
      await expect(page.locator('canvas')).toHaveCount(0)
      await expect(page.locator('.pc-spiral-console')).toHaveCount(0)
      const reading = page.locator('#spiral-reading')
      // The domains are described, with what height means, and hold no destination (ruled 14 December 2026).
      await expect(reading).toContainText(spiralCopy.reading.altitude)
      for (const id of zoneOrder) {
        const zone = reading.locator(`section[aria-labelledby="pc-spiral-zone-${id}"]`)
        await expect(zone.getByRole('heading')).toHaveText(zoneNames[id])
        await expect(zone.getByRole('link')).toHaveCount(0)
      }
      // The destinations are listed apart, in the site's order, each saying where the figure places it for finding.
      const listed = reading.locator('.pc-spiral-destinations > li')
      expect(await listed.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(destinations.map(destination => destination.href))
      for (const [index, destination] of destinations.entries()) await expect(listed.nth(index)).toContainText(spiralCopy.placed(zoneNames[spiralPlacements[destination.id]]))
      for (const path of paths) {
        const list = reading.locator(`section[aria-labelledby="pc-spiral-path-${path.id}"] ol`)
        expect(await list.getByRole('link').evaluateAll(links => links.map(link => [link.getAttribute('href'), link.textContent]))).toEqual(path.cases.map(item => [item.href, item.name]))
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
  expect(menuDestinations.map(destination => destination.href)).not.toContain(route)
  for (const still of ['wide', 'portrait']) {
    const svg = await readFile(`dist/art/spiral/${still}.svg`, 'utf8')
    expect(svg).toContain(`data-revision="${spiralSubject(input).revision}"`)
    expect(svg.length).toBeLessThan(250_000)
  }
})

test('1440px: the spiral goes live beside the words; its labels are links or zone names of at least 44px, inside the stage and apart', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    // The words sit on the scrim at the left, beside the spiral, not under it.
    const words = (await page.locator('.pc-spiral-copy h1').boundingBox())!
    expect(words.x).toBeGreaterThanOrEqual(16)
    const whole = await expectPlaced(page, 'whole view')
    expect(whole.map(box => box.id).sort()).toEqual([...zoneIds.map(id => `zone-${id}`), ...destinations.map(destination => destination.id)].sort())
    for (const box of whole) expect(box.left, box.id).toBeGreaterThanOrEqual(words.x + words.width)
    // Every zone name stays in reach from every view (a docked row never covers one), and the others dock with an arrow.
    for (const id of zoneIds) {
      await zoneButton(page, id).click({ timeout: 5_000 })
      await expect(zoneButton(page, id)).toHaveAttribute('aria-pressed', 'true')
      await expect(spiral(page)).toHaveAttribute('data-zone', id)
      const boxes = await expectPlaced(page, id)
      expect(boxes).toHaveLength(whole.length)
      if (id !== 'understand') expect(boxes.some(box => box.dock), id).toBe(true)
    }
    await tool(page, spiralCopy.whole).click()
    await expect(spiral(page)).toHaveAttribute('data-zone', 'whole')
    await expect(page.locator('.pc-spiral-weather [role="status"]')).toContainText('Madison')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('375px: the phone composition: the zone names are the way in, and a chosen zone labels its own destinations', async ({ browser }) => {
  const { context, page, errors } = await open(browser, { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true })
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    const stage = (await page.locator('.pc-spiral-stage').boundingBox())!
    expect(stage.height / stage.width).toBeCloseTo(1.5, 1)
    await hold(page)
    expect((await expectPlaced(page, 'whole view')).map(box => box.id)).toEqual(zoneIds.map(id => `zone-${id}`))
    for (const id of zoneIds) {
      await zoneButton(page, id).click({ timeout: 5_000 })
      await expect(zoneButton(page, id)).toHaveAttribute('aria-pressed', 'true')
      const shown = (await expectPlaced(page, id)).map(box => box.id).filter(item => !item.startsWith('zone-'))
      expect(shown.sort(), id).toEqual(destinations.filter(destination => spiralPlacements[destination.id] === id).map(destination => destination.id).sort())
    }
    // Every destination is still one tap away after the figure.
    await expect(page.locator('#spiral-reading').getByRole('link')).toHaveCount(destinations.length + paths.reduce((sum, path) => sum + path.cases.length, 0))
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('Trace connections labels the chosen path’s cases in order; lenses and forms are pressed buttons that redraw; arrow keys turn it', async ({ browser }) => {
  const { context, page } = await open(browser)
  const ends = new Set(stated.flatMap(link => [link.from, link.to]))
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    await tool(page, spiralLensCopy.relationships.label).click()
    await expect(tool(page, spiralLensCopy.relationships.label)).toHaveAttribute('aria-pressed', 'true')
    for (const path of [paths[1], paths[0]]) {
      const before = await frame(page)
      await tool(page, path.label).click()
      await expect(tool(page, path.label)).toHaveAttribute('aria-pressed', 'true')
      const shown = page.locator(`.pc-spiral-points ol[aria-label="${path.label}"]`)
      await expect(shown.getByRole('link').first()).toBeVisible()
      expect(await shown.getByRole('link').evaluateAll(links => links.map(link => [link.getAttribute('href'), link.textContent]))).toEqual(path.cases.map((item, i) => [item.href, `${i + 1}${item.name}`]))
      // Beside the path's cases, only the ends of a stated relationship keep their labels.
      const labelled = (await labels(page)).map(box => box.id).filter(id => destinations.some(destination => destination.id === id))
      expect(labelled.sort()).toEqual([...ends].sort())
      expect(await apart(page, await frame(page), before)).toBeGreaterThan(SAME)
      await expectPlaced(page, path.label)
    }
    for (const lens of ['knowledge', 'possibilities', 'conditions', 'time', 'structure'] as const) {
      const before = await frame(page)
      await tool(page, spiralLensCopy[lens].label).click()
      await expect(tool(page, spiralLensCopy[lens].label)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('.pc-spiral-detail').first()).toHaveText(spiralLensCopy[lens].detail)
      if (lens === 'knowledge' || lens === 'structure') expect(await apart(page, await frame(page), before), lens).toBeGreaterThan(SAME)
    }
    const coned = await frame(page)
    // Form sits with the construction studies, behind one closed disclosure (DEC-15).
    await page.locator('.pc-spiral-studies > summary').click()
    await tool(page, 'Vortex').click()
    await expect(tool(page, 'Vortex')).toHaveAttribute('aria-pressed', 'true')
    expect(await apart(page, await frame(page), coned)).toBeGreaterThan(SAME)
    const turned = await frame(page)
    await page.locator('.pc-spiral-canvas').focus()
    await page.keyboard.press('ArrowRight')
    expect(await apart(page, await frame(page), turned)).toBeGreaterThan(SAME)
  } finally { await context.close() }
})

test('the construction studies switch in place against S1, keep every label, and say what each changes', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  // This test walks every study and captures each frame. Linux WebKit
  // needed 56 s on two cores. Keep the individual interaction deadlines.
  test.setTimeout(100_000)
  const study = (key: keyof typeof spiralStudyCopy, choice: string) => {
    const label = (spiralStudyCopy[key].choices as Record<string, { label: string }>)[choice].label
    return page.locator('.pc-spiral-studies fieldset').filter({ hasText: spiralStudyCopy[key].label }).getByRole('button', { name: SPIRAL_BASELINE[key] === choice ? `${label} ${spiralCopy.studies.baseline}` : label, exact: true })
  }
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    await expect(page.locator('.pc-spiral-studies')).not.toHaveAttribute('open', /.*/)
    await page.locator('.pc-spiral-studies > summary').click()
    for (const key of spiralStudyIds) await expect(study(key, SPIRAL_DEFAULTS[key])).toHaveAttribute('aria-pressed', 'true')
    const candidates = await frame(page), whole = (await labels(page)).length
    await tool(page, spiralCopy.studies.restore).click()
    for (const key of spiralStudyIds) await expect(study(key, SPIRAL_BASELINE[key])).toHaveAttribute('aria-pressed', 'true')
    const first = await frame(page)
    expect(first).not.toBe(candidates)
    for (const key of spiralStudyIds) for (const choice of SPIRAL_STUDIES[key] as readonly string[]) {
      if (choice === SPIRAL_BASELINE[key]) continue
      const before = await frame(page)
      await study(key, choice).click()
      await expect(study(key, choice)).toHaveAttribute('aria-pressed', 'true')
      const copy = spiralStudyCopy[key], said = (copy.choices as Record<string, { label: string; detail: string }>)[choice]
      await expect(page.locator('.pc-spiral-studies .pc-spiral-detail')).toHaveText(spiralCopy.studies.now(copy.code, copy.label, said.label, said.detail))
      expect(await apart(page, await frame(page), before), `${key} ${choice}`).toBeGreaterThan(SAME)
      expect((await labels(page)).length, `${key} ${choice}`).toBe(whole)
      await expectPlaced(page, `${key} ${choice}`)
      await study(key, SPIRAL_BASELINE[key]).click()
    }
    expect(await apart(page, await frame(page), first)).toBeLessThanOrEqual(SAME)
    await tool(page, spiralCopy.studies.candidates).click()
    expect(await apart(page, await frame(page), candidates)).toBeLessThanOrEqual(SAME)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('Explore possibilities: a bounded experiment in form, compared with the baseline form, restored by a button or by leaving the lens', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    await tool(page, spiralLensCopy.possibilities.label).click()
    const baseline = await frame(page), slider = page.locator('.pc-spiral-experiment input[type="range"]'), said = page.locator('.pc-spiral-experiment p')
    await expect(said).toHaveText(spiralCopy.experiment.none)
    await expect(tool(page, spiralCopy.experiment.restore)).toBeDisabled()
    await expect(slider).toHaveAttribute('min', '60'); await expect(slider).toHaveAttribute('max', '160')
    await slider.fill('140')
    await expect(page.locator('.pc-spiral-experiment output')).toHaveText(spiralCopy.experiment.value(140))
    await expect(said).toHaveText(spiralCopy.experiment.shown(140))
    expect(await apart(page, await frame(page), baseline)).toBeGreaterThan(SAME)
    // The links are the same links whatever the experiment.
    await expect(page.locator('.pc-spiral-points a')).toHaveCount(destinations.length + paths.reduce((sum, path) => sum + path.cases.length, 0))
    await tool(page, spiralCopy.experiment.restore).click()
    await expect(said).toHaveText(spiralCopy.experiment.none)
    expect(await apart(page, await frame(page), baseline)).toBeLessThanOrEqual(SAME)
    await slider.fill('70')
    await tool(page, spiralLensCopy.structure.label).click()
    await tool(page, spiralLensCopy.possibilities.label).click()
    await expect(said).toHaveText(spiralCopy.experiment.none)
    expect(await apart(page, await frame(page), baseline)).toBeLessThanOrEqual(SAME)
  } finally { await context.close() }
})

test('Explore conditions: fixtures change one condition at a time and say they are synthetic; Inspect understanding names the evidence', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    const status = page.locator('.pc-spiral-weather [role="status"]')
    await expect(status).toContainText('NWS observation')
    await tool(page, spiralLensCopy.conditions.label).click()
    let before = await frame(page)
    for (const id of ['cold', 'warm', 'humid', 'dry', 'windy', 'neutral'] as const) {
      await tool(page, spiralFixtures[id].label).click()
      await expect(status).toHaveText(spiralCopy.fixtures.status(spiralFixtures[id].label, spiralFixtures[id].detail))
      await expect(status).toContainText('not an observation')
      const now = await frame(page)
      expect(await apart(page, now, before), id).toBeGreaterThan(SAME)
      before = now
    }
    await tool(page, spiralLensCopy.knowledge.label).click()
    await expect(page.locator('.pc-spiral-fixtures')).toHaveCount(0)
    const point = page.locator(`.pc-spiral-points [data-point="${destinations[0].id}"]`)
    // This checks the keyboard path: take the pointer off the figure first. Focus scrolls the page, and a pointer
    // left where the last click landed can end up over a domain label, whose hover then rightly takes the inspector.
    await page.mouse.move(1, 1)
    await point.focus()
    await expect(page.locator('.pc-spiral-evidence li')).toHaveText([...spiralCopy.sources.destination])
    await expect(page.locator('.pc-spiral-inspector')).toContainText(spiralCopy.placed(zoneNames[spiralPlacements[destinations[0].id]]))
  } finally { await context.close() }
})

test('Pause holds the spiral and Play resumes it; with reduced motion nothing loops and a zone still changes the view', async ({ browser }) => {
  {
    const { context, page } = await open(browser)
    try {
      await page.goto(`${origin}${route}`)
      await live(page)
      await hold(page)
      const held = await frame(page); await page.waitForTimeout(400)
      expect(await apart(page, await frame(page), held)).toBeLessThanOrEqual(SAME)
      await tool(page, 'Play').click()
      await expect(tool(page, 'Pause')).toBeVisible()
    } finally { await context.close() }
  }
  const { context, page } = await open(browser, { reducedMotion: 'reduce' })
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await expect(page.locator('.pc-spiral-motion')).toHaveText(spiralCopy.reduced)
    await expect(tool(page, /^(Pause|Play)$/)).toHaveCount(0)
    const first = await frame(page); await page.waitForTimeout(400)
    expect(await apart(page, await frame(page), first)).toBeLessThanOrEqual(SAME)
    await zoneButton(page, 'possible').click()
    expect(await apart(page, await frame(page), first)).toBeGreaterThan(SAME)
  } finally { await context.close() }
})

test('a device too slow to draw the spiral steps it down, then pauses it, and says so; its zones still work', async ({ browser }) => {
  test.setTimeout(75_000)
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await page.evaluate(() => { let skew = 0; const real = performance.now.bind(performance); performance.now = () => real() + (skew += 60) })
    await expect(spiral(page)).toHaveAttribute('data-cause', 'frame-budget', { timeout: 45_000 })
    await expect(tool(page, 'Play')).toBeVisible()
    await expect(page.locator('.pc-spiral-motion')).toHaveText(spiralCopy.slow)
    const before = await frame(page)
    await zoneButton(page, 'exists').click()
    expect(await apart(page, await frame(page), before)).toBeGreaterThan(SAME)
  } finally { await context.close() }
})

test('if the renderer cannot load or draw, the still and the reading alternative stay, and nothing breaks', async ({ browser }) => {
  for (const failure of ['chunk', 'context'] as const) {
    const { context, page, errors } = await open(browser)
    try {
      if (failure === 'chunk') await page.route(/living-spiral-canvas[^/]*\.js$/, request => request.abort())
      else await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext })
      await page.goto(`${origin}${route}`)
      await expect(spiral(page)).toHaveAttribute('data-cause', 'renderer')
      await expect(spiral(page)).toHaveAttribute('data-mode', 'still')
      await expect(page.locator('.pc-spiral-still')).toBeVisible()
      await expect(page.locator('canvas')).toHaveCount(0)
      await expect(page.locator('#spiral-reading').getByRole('link')).toHaveCount(destinations.length + paths.reduce((sum, path) => sum + path.cases.length, 0))
      expect(errors.filter(error => !/Failed to load resource|net::ERR_FAILED|dynamically imported module|Importing a module script failed/.test(error)), failure).toEqual([])
    } finally { await context.close() }
  }
})
