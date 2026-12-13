import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, statedLinks } from '../src/construction/system'
import { toOklab, type RGB } from '../src/construction/materials'
import { SPIRAL_DETAIL, SPIRAL_TONES, TONE, ZONES, ZONE_BANDS, spiralModel, spiralPalette, spiralPositions, spiralRest, spiralStage, spiralSubject, renderSpiral, renderSpiralPoints, zoneAnchors, zoneCamera, zoneIds, type SpiralInput, type SpiralSink, type SpiralView } from '../src/construction/living-spiral'
import { spiralCopy, spiralHeadline, spiralZones, zoneNames, zoneOrder } from '../src/content/living-spiral'
import { studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { workPaths } from '../src/content/capabilities'
import { foundationPages, menuDestinations } from '../src/content/site-map'

/**
 * The living spiral (S1, 13 December 2026; docs/codex/DEC-13-LIVING-SPIRAL.md): the integrated construction specimen
 * for the homepage, on a noindex page, for owner review. Pure checks first: the subject states the owner's three zone
 * names, the destinations and their links, the stated relationship and the curated paths in order; the zone each
 * destination sits in is a proposal (hypothetical), and every form is art. Every registered point keeps its identity
 * in every view. Then the page, against the production build behind the Worker: complete without JavaScript, live
 * once loaded, with its own phone composition and the living field's rules (pause, reduced motion, the frame budget,
 * failure).
 */
const origin = 'http://127.0.0.1:4175'
const route = foundationPages.spiral.path
const caseCount = 9
const destinations = fieldDestinations(caseCount)
const stated = statedMemberships(destinations)
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: `/investigations/${slug}/` }))))
const input: SpiralInput = { points: destinations, placements: spiralZones, relations: stated, paths, zones: zoneNames }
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
  renderSpiralPoints(model, view, spiralPositions(model, view, stage), new Map(), null, record.sink)
  return { model, stage, ...record }
}

// ── Subject and model ───────────────────────────────────────────────────────────────────────────────────────────

test('the subject states the owner’s zone names, the destinations, the stated relationship and the paths in order; each zone is a proposal', () => {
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
    // Which zone a destination belongs in is the owner's call: until then the placement states nothing.
    expect(entity.signals.zone.value).toBe(spiralZones[destination.id])
    expect(entity.signals.zone.evidence).toBe('hypothetical')
    const place = subject.links.find(link => link.to === destination.id && link.kind === 'places')!
    expect([place.space, place.evidence]).toEqual(['spatial', 'hypothetical'])
  }
  // Every proposed placement names a real destination, and every destination has one.
  expect(Object.keys(spiralZones).sort()).toEqual(destinations.map(destination => destination.id).sort())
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

test('each destination sits in its proposed zone’s band; each path rises in its order from the bed toward the crown', () => {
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

test('every registered point and zone keeps its identity in every view, lens and form: one position each, never dropped', () => {
  const model = spiralModel(spiralSubject(input)), stage = spiralStage(1000, 700, 'wide'), ids = model.points.map(point => point.id).sort()
  for (const zone of [null, ...zoneIds]) for (const lens of ['structure', 'paths', 'relationships', 'conditions', 'time'] as const) for (const shape of [0, 1]) {
    const camera = zoneCamera(zone), view: SpiralView = { ...spiralRest(), ...camera, lens, zone, shape, path: paths[0].id }
    const positions = spiralPositions(model, view, stage)
    expect(positions.map(position => position.id).sort(), `${zone} ${lens} ${shape}`).toEqual(ids)
    for (const position of positions) expect(Number.isFinite(position.x) && Number.isFinite(position.y)).toBe(true)
    expect(zoneAnchors(model, view, stage).map(anchor => anchor.id)).toEqual([...zoneIds])
  }
})

test('a frame never touches the subject or the model, is deterministic, and moves with time and with the form', () => {
  const subject = spiralSubject(input), before = JSON.stringify(subject), model = spiralModel(subject)
  const copy = (m: typeof model) => JSON.stringify({ ...m, strands: Array.from(m.strands), bed: Array.from(m.bed), risers: Array.from(m.risers), emission: Array.from(m.emission), filaments: Array.from(m.filaments), ambient: Array.from(m.ambient), lattice: Array.from(m.lattice) })
  const held = copy(model)
  const a = draw(), b = draw()
  expect(a.calls).toEqual(b.calls)
  renderSpiral(model, { ...spiralRest(), t: 12.5, yaw: .8, moving: true }, spiralStage(1000, 700, 'wide'), recorder().sink)
  expect(copy(model)).toBe(held)
  expect(JSON.stringify(subject)).toBe(before)
  expect(draw({ ...spiralRest(), t: 4 }).calls).not.toEqual(a.calls)
  expect(draw(spiralRest('vortex')).calls).not.toEqual(a.calls)
})

test('the destinations are ringed in every lens but Paths, where the chosen path’s cases are; Relationships draws the stated arrow', () => {
  const whole = draw()
  expect(whole.rings).toHaveLength(destinations.length)
  const pathed = draw({ ...spiralRest(), lens: 'paths', path: paths[0].id })
  expect(pathed.rings).toHaveLength(paths.reduce((sum, path) => sum + path.cases.length, 0))
  // An arrow is two ember marks at 1.8: its shaft, then its head.
  const arrows = (calls: string[]) => calls.filter(call => call.startsWith(`m${TONE.turn},1.8,`)).length / 2
  expect(arrows(whole.calls)).toBe(0)
  expect(arrows(draw({ ...spiralRest(), lens: 'relationships' }).calls)).toBe(stated.length)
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
const frame = (page: Page) => page.locator('.pc-spiral-canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
const tool = (page: Page, name: string | RegExp) => page.locator('.pc-spiral-console').getByRole('button', { name, exact: typeof name === 'string' })
const zoneButton = (page: Page, id: (typeof zoneIds)[number]) => page.locator(`.pc-spiral-points [data-point="zone-${id}"]`)
/** Pauses the spiral if it is moving, so its labels hold still to be measured. */
const hold = async (page: Page) => {
  const play = tool(page, /^(Pause|Play)$/)
  if (await play.innerText() === 'Pause') await play.click()
  await expect(play).toHaveText('Play')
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
      for (const id of zoneOrder) {
        const zone = reading.locator(`section[aria-labelledby="pc-spiral-zone-${id}"]`)
        await expect(zone.getByRole('heading')).toHaveText(zoneNames[id])
        expect(await zone.getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(destinations.filter(destination => spiralZones[destination.id] === id).map(destination => destination.href))
      }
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
      expect(shown.sort(), id).toEqual(destinations.filter(destination => spiralZones[destination.id] === id).map(destination => destination.id).sort())
    }
    // Every destination is still one tap away after the figure.
    await expect(page.locator('#spiral-reading').getByRole('link')).toHaveCount(destinations.length + paths.reduce((sum, path) => sum + path.cases.length, 0))
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('the Paths lens labels the chosen path’s cases in order; lenses and forms are pressed buttons that redraw; arrow keys turn it', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    await tool(page, 'Paths').click()
    await expect(tool(page, 'Paths')).toHaveAttribute('aria-pressed', 'true')
    for (const path of [paths[1], paths[0]]) {
      const before = await frame(page)
      await tool(page, path.label).click()
      await expect(tool(page, path.label)).toHaveAttribute('aria-pressed', 'true')
      const shown = page.locator(`.pc-spiral-points ol[aria-label="${path.label}"]`)
      await expect(shown.getByRole('link').first()).toBeVisible()
      expect(await shown.getByRole('link').evaluateAll(links => links.map(link => [link.getAttribute('href'), link.textContent]))).toEqual(path.cases.map((item, i) => [item.href, `${i + 1}${item.name}`]))
      await expect(page.locator('.pc-spiral-points ul:not([hidden])')).toHaveCount(0)
      expect(await frame(page)).not.toBe(before)
      await expectPlaced(page, path.label)
    }
    for (const lens of ['Relationships', 'Conditions', 'Time', 'Structure']) {
      const before = await frame(page)
      await tool(page, lens).click()
      await expect(tool(page, lens)).toHaveAttribute('aria-pressed', 'true')
      if (lens !== 'Conditions' && lens !== 'Time') expect(await frame(page), lens).not.toBe(before)
    }
    const coned = await frame(page)
    await tool(page, 'Vortex').click()
    await expect(tool(page, 'Vortex')).toHaveAttribute('aria-pressed', 'true')
    expect(await frame(page)).not.toBe(coned)
    const turned = await frame(page)
    await page.locator('.pc-spiral-canvas').focus()
    await page.keyboard.press('ArrowRight')
    expect(await frame(page)).not.toBe(turned)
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
      expect(await frame(page)).toBe(held)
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
    expect(await frame(page)).toBe(first)
    await zoneButton(page, 'possible').click()
    expect(await frame(page)).not.toBe(first)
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
    expect(await frame(page)).not.toBe(before)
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
