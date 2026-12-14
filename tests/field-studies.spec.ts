import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, statedLinks } from '../src/construction/system'
import { fieldPalette } from '../src/construction/living-field'
import { DOMAINS, PATH_ROUTES, STUDY_DETAIL, STUDY_TONE, STUDY_TONES, domainsSubject, familiesSubject, pathsSubject, renderStudy, renderStudyPoints, studyModel, studyPalette, studyPositions, studyRest, studyStage, studySubject, type StudyInput, type StudySink } from '../src/construction/field-studies'
import { toOklab, type RGB } from '../src/construction/materials'
import { domainNames, domainOrder, studiesCopy, studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { workPaths } from '../src/content/capabilities'
import { caseNames } from '../src/content/primary-evidence'
import { foundationPages, menuDestinations } from '../src/content/site-map'

/**
 * The field studies (13 December 2026; docs/codex/DEC-13-FIELD-STUDIES.md): three construction studies for the living
 * field on a noindex specimens page, for review. Pure checks first: each study's subject is an immutable
 * system-language snapshot that states only what the site's records state (destinations and membership; the curated
 * paths and their order; the owner's three names), everything else is art, and a frame never touches the model. Then
 * the page, against the production build behind the Worker: complete without JavaScript, live once loaded, with the
 * living field's rules (pause, reduced motion, the frame budget, failure).
 */
const origin = 'http://127.0.0.1:4175'
const route = foundationPages.studies.path
const caseCount = 9
const destinations = fieldDestinations(caseCount)
const stated = statedMemberships(destinations)
/** The paths as the build makes them: every case published, each at its collection address. */
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: `/investigations/${slug}/` }))))
const inputs: Record<'families' | 'paths' | 'domains', StudyInput> = { families: { study: 'families', points: destinations, relations: stated }, paths: { study: 'paths', paths }, domains: { study: 'domains', names: domainNames } }

/** A sink that records every call, so a frame can be compared and inspected. */
function recorder() {
  const calls: string[] = [], lines: { tone: number; width: number; count: number }[] = [], rings: { x: number; y: number; r: number }[] = [], discs: number[] = []
  const r = (value: number) => Math.round(value * 100) / 100
  const sink: StudySink = {
    line(xy, count, tone, width, alpha) { lines.push({ tone, width, count }); calls.push(`l${tone},${width},${r(alpha)}:${Array.from(xy.subarray(0, count * 2), r).join(',')}`) },
    dot(x, y, radius, tone, alpha) { calls.push(`d${r(x)},${r(y)},${radius},${tone},${r(alpha)}`) },
    ring(x, y, radius, tone, width, alpha) { rings.push({ x, y, r: radius }); calls.push(`r${r(x)},${r(y)},${radius},${tone},${width},${r(alpha)}`) },
    disc(x, y, radius, tone, fill, stroke, width) { discs.push(tone); calls.push(`c${r(x)},${r(y)},${r(radius)},${tone},${fill},${stroke},${width}`) },
  }
  return { sink, calls, lines, rings, discs }
}
const draw = (input: StudyInput, view = studyRest(input.study === 'families' ? 'structure' : 'all'), width = 960, height = 600) => {
  const model = studyModel(studySubject(input)), stage = studyStage(width, height, input.study), record = recorder()
  renderStudy(model, view, stage, record.sink, STUDY_DETAIL.full)
  renderStudyPoints(model, view, studyPositions(model, view, stage), new Map(), record.sink)
  return { model, stage, ...record }
}

// ── Subjects ────────────────────────────────────────────────────────────────────────────────────────────────────

test('F1 states only what the living field states: the destinations and one membership; every form is art', () => {
  const subject = familiesSubject(destinations, stated)
  expect(checkSnapshot(subject)).toEqual([])
  expect(Object.isFrozen(subject) && Object.isFrozen(subject.entities[0])).toBe(true)
  expect(subject.entities.filter(entity => entity.kind === 'destination').map(entity => [entity.id, entity.signals.href.value])).toEqual(destinations.map(destination => [destination.id, destination.href]))
  expect(statedLinks(subject).map(link => [link.from, link.kind, link.to, link.evidence])).toEqual([['observatory', 'contains', 'atlas', 'schematic']])
  for (const entity of subject.entities) for (const [key, value] of Object.entries(entity.signals)) {
    if (key === 'href') expect(value.evidence).toBe('schematic')
    else expect(value.evidence, `${entity.id}.${key}`).toBe('artistic')
  }
  expect(() => familiesSubject([...destinations, { id: 'elsewhere', href: '/elsewhere/' }], stated)).toThrow(/no place/)
  expect(() => familiesSubject(destinations.slice(0, 3), stated)).toThrow(/outside the study/)
})

test('F2 states each curated path’s cases in its order, by their approved names; where a path runs is art', () => {
  expect(paths.map(path => [path.id, path.label, path.cases.map(item => item.slug)])).toEqual(workPaths.map(path => [path.id, path.label, [...path.slugs]]))
  for (const path of paths) for (const item of path.cases) expect(item.name).toBe(caseNames[item.slug])
  const subject = pathsSubject(paths)
  expect(checkSnapshot(subject)).toEqual([])
  const includes = statedLinks(subject).filter(link => link.kind === 'includes'), then = statedLinks(subject).filter(link => link.kind === 'then')
  expect(includes.map(link => [link.from, link.to])).toEqual(paths.flatMap(path => path.cases.map(item => [path.id, item.slug])))
  expect(then.map(link => [link.from, link.to])).toEqual(paths.flatMap(path => path.cases.slice(1).map((item, i) => [path.cases[i].slug, item.slug])))
  // No stated link joins the two paths: they cross in the picture, never in the record.
  const member = new Map(paths.flatMap(path => path.cases.map(item => [item.slug, path.id] as const)))
  for (const link of then) expect(member.get(link.from)).toBe(member.get(link.to))
  for (const entity of subject.entities.filter(entity => entity.kind === 'path')) expect(entity.signals.route.evidence).toBe('artistic')
  expect(() => pathsSubject([...paths, ...paths].slice(0, PATH_ROUTES.length + 1))).toThrow(/routes for/)
  expect(() => pathsSubject([{ id: 'empty', label: 'Empty', cases: [] }])).toThrow(/no published case/)
  expect(() => pathsSubject([paths[0], { id: 'again', label: 'Again', cases: paths[0].cases.slice(0, 1) }])).toThrow(/in two paths/)
  // A build with only some cases published keeps only those, in path order.
  expect(studyPaths([{ slug: 'civic-service', path: '/investigations/civic-service/' }, { slug: 'claims-operations', path: '/investigations/claims-operations/' }]).map(path => path.cases.map(item => item.slug))).toEqual([['civic-service'], ['claims-operations']])
})

test('F3 states Sami Belina’s three names and nothing else; the path’s passage through every domain is diagram, its course art, and it names no case', () => {
  const subject = domainsSubject(domainNames)
  expect(checkSnapshot(subject)).toEqual([])
  expect(domainOrder.map(id => domainNames[id])).toEqual(['What exists', 'How we understand it', 'What else is possible'])
  expect(subject.entities.filter(entity => entity.kind === 'domain').map(entity => [entity.id, entity.signals.label.value, entity.signals.label.evidence])).toEqual(DOMAINS.map(domain => [`domain-${domain.id}`, domainNames[domain.id], 'schematic']))
  expect(statedLinks(subject)).toEqual([])
  // Classified by element (ruled 14 December 2026): the crossings are diagram, never a stated relationship; the course is art.
  expect(subject.links.map(link => [link.to, link.kind, link.space, link.evidence])).toEqual(DOMAINS.map(domain => [`domain-${domain.id}`, 'crosses', 'spatial', 'schematic']))
  expect(subject.entities.find(entity => entity.id === 'inquiry')!.signals.route.evidence).toBe('artistic')
  expect(() => domainsSubject({ ...domainNames, possible: '' })).toThrow(/no name/)
})

test('a frame never touches the subject or the model, is deterministic, and moves with time (F1, F2) or holds its form (F3)', () => {
  for (const input of Object.values(inputs)) {
    const subject = studySubject(input), before = JSON.stringify(subject), model = studyModel(subject), snapshotOfModel = JSON.stringify({ ...model, fibers: Array.from(model.fibers), ambient: Array.from(model.ambient) })
    const a = draw(input), b = draw(input)
    expect(a.calls, input.study).toEqual(b.calls)
    expect(JSON.stringify(subject)).toBe(before)
    renderStudy(model, { ...studyRest(), t: 12.5, yaw: .8, moving: true }, studyStage(960, 600, input.study), recorder().sink)
    expect(JSON.stringify({ ...model, fibers: Array.from(model.fibers), ambient: Array.from(model.ambient) })).toBe(snapshotOfModel)
    const later = draw(input, { ...studyRest(input.study === 'families' ? 'structure' : 'all'), t: 4 })
    expect(later.calls, `${input.study} moves`).not.toEqual(a.calls)
  }
})

test('the registered points are ringed in ember on their form or path; F2’s cases sit in path order; F3 marks the overlap', () => {
  const families = draw(inputs.families)
  expect(families.rings).toHaveLength(destinations.length)
  for (const ring of families.rings) { expect(ring.x).toBeGreaterThan(0); expect(ring.x).toBeLessThan(960); expect(ring.y).toBeGreaterThan(0); expect(ring.y).toBeLessThan(600) }
  // Relationships draws the one stated arrow; Structure does not.
  const ember = (lines: { tone: number; width: number }[]) => lines.filter(line => line.tone === STUDY_TONE.turn && line.width === 1.8).length
  expect(ember(families.lines)).toBe(0)
  expect(ember(draw(inputs.families, studyRest('relationships')).lines)).toBe(3)
  const pathed = draw(inputs.paths), model = pathed.model
  expect(pathed.rings).toHaveLength(paths.reduce((sum, path) => sum + path.cases.length, 0))
  for (const path of model.paths) {
    const at = model.points.filter(point => point.path === path.id).map(point => point.at)
    expect(at).toEqual([...at].sort((x, y) => x - y))
  }
  // Two thick trajectories, each with its arrowhead.
  expect(pathed.lines.filter(line => line.tone === STUDY_TONE.turn && line.width === 2.4 && line.count > 100)).toHaveLength(paths.length)
  const domains = draw(inputs.domains)
  expect(domains.rings).toHaveLength(0)
  expect(domains.discs.filter(tone => tone === STUDY_TONE.turn)).toHaveLength(1)
  expect(domains.discs.filter(tone => tone !== STUDY_TONE.turn).sort()).toEqual([STUDY_TONE.exists, STUDY_TONE.understand, STUDY_TONE.possible].sort())
})

test('the palette is the living field’s hues plus the studies’ roles; the domains stay muted so the ember path leads', () => {
  const anchors = { spectral: [[40, 60, 120], [60, 140, 180], [120, 190, 160], [200, 190, 120], [230, 150, 110]] as RGB[], silver: [[40, 40, 40], [80, 80, 80], [120, 120, 120], [160, 160, 160], [200, 200, 200], [240, 240, 240]] as RGB[], ground: [21, 25, 27] as RGB, turn: [234, 107, 63] as RGB }
  const tones = studyPalette(anchors)
  expect(tones).toHaveLength(STUDY_TONES)
  expect(tones.slice(0, 9)).toEqual(fieldPalette(anchors).tones.slice(0, 9))
  expect(tones[STUDY_TONE.turn]).toEqual(anchors.turn)
  for (const tone of [STUDY_TONE.exists, STUDY_TONE.understand, STUDY_TONE.possible]) {
    const [, a, b] = toOklab(tones[tone])
    expect(Math.hypot(a, b)).toBeLessThan(.07)
    expect(Math.hypot(a, b)).toBeLessThan(Math.hypot(...toOklab(anchors.turn).slice(1) as [number, number]) / 2)
  }
})

// ── The page ────────────────────────────────────────────────────────────────────────────────────────────────────

async function open(browser: Browser, options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
  const page = await context.newPage(), errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  return { context, page, errors }
}
const figure = (page: Page, id: string) => page.locator(`.pc-study[data-study="${id}"]`)
const canvasFrame = (page: Page, id: string) => figure(page, id).locator('canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
const toolButton = (page: Page, id: string, name: string | RegExp) => figure(page, id).locator('.pc-study-tools').getByRole('button', { name, exact: typeof name === 'string' })
const hold = async (page: Page, id: string) => {
  await figure(page, id).scrollIntoViewIfNeeded()
  const play = toolButton(page, id, /^(Pause|Play)$/)
  if (await play.innerText() === 'Pause') await play.click()
  await expect(play).toHaveText('Play')
}

test('without JavaScript: each study is its still and a plain list; no canvas and no controls; noindex and off the menu', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport, javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${route}`)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Field studies')
      for (const id of ['families', 'paths', 'domains'] as const) {
        await expect(figure(page, id)).toHaveAttribute('data-mode', 'still')
        const still = figure(page, id).locator('.pc-study-still')
        await expect(still).toHaveAttribute('src', `/art/studies/${id}.svg`)
        await expect(still).toHaveAttribute('alt', studiesCopy.studies[id].still)
        await expect(still).toBeVisible()
        await expect(figure(page, id).locator('.pc-study-label')).toHaveText(studiesCopy.studies[id].label)
      }
      const f1 = page.getByRole('navigation', { name: studiesCopy.studies.families.list })
      expect(await f1.getByRole('link').evaluateAll(links => links.map(link => [(link as HTMLElement).dataset.point, link.getAttribute('href')]))).toEqual(destinations.map(destination => [destination.id, destination.href]))
      const f2 = page.getByRole('navigation', { name: studiesCopy.studies.paths.list })
      for (const path of paths) {
        const list = f2.locator('.pc-study-group').filter({ hasText: path.label }).locator('ol')
        expect(await list.getByRole('link').evaluateAll(links => links.map(link => [link.getAttribute('href'), link.textContent]))).toEqual(path.cases.map((item, i) => [item.href, `${i + 1}${item.name}`]))
      }
      await expect(figure(page, 'domains').locator('.pc-study-tag')).toHaveText(domainOrder.map(id => domainNames[id]))
      await expect(page.locator('canvas')).toHaveCount(0)
      await expect(page.locator('.pc-study-tools')).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
  // The menu does not list it.
  expect(menuDestinations.map(destination => destination.href)).not.toContain(route)
  for (const id of ['families', 'paths', 'domains'] as const) {
    const svg = await readFile(`dist/art/studies/${id}.svg`, 'utf8')
    expect(svg).toContain(`data-revision="${studySubject(inputs[id]).revision}"`)
    expect(svg.length).toBeLessThan(250_000)
  }
})

for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  test(`${viewport.width}px: every study goes live; its labels are links or names of at least 44px, inside the figure and apart`, async ({ browser }) => {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${route}`)
      for (const id of ['families', 'paths', 'domains'] as const) {
        await figure(page, id).scrollIntoViewIfNeeded()
        await expect(figure(page, id)).toHaveAttribute('data-mode', 'live')
        await hold(page, id)
        const onFigure = viewport.width >= 640 || id !== 'paths'
        await expect(figure(page, id)).toHaveAttribute('data-labels', onFigure ? 'on' : 'off')
        const frame = (await figure(page, id).locator('.pc-study-frame').boundingBox())!
        const labels = figure(page, id).locator(id === 'domains' ? '.pc-study-tag' : '.pc-study-points a')
        const boxes = await labels.evaluateAll(elements => elements.map(element => { const box = element.getBoundingClientRect(); return { id: (element as HTMLElement).dataset.point!, left: box.left, right: box.right, top: box.top + scrollY, bottom: box.bottom + scrollY, height: box.height } }))
        const top = frame.y + await page.evaluate(() => scrollY)
        for (const box of boxes) {
          if (id !== 'domains') expect(box.height, box.id).toBeGreaterThanOrEqual(44)
          if (!onFigure) { expect(box.top, `${box.id} is listed under the figure`).toBeGreaterThanOrEqual(top + frame.height); continue }
          expect(box.left, box.id).toBeGreaterThanOrEqual(frame.x - .5); expect(box.right, box.id).toBeLessThanOrEqual(frame.x + frame.width + .5)
          expect(box.top, box.id).toBeGreaterThanOrEqual(top - .5); expect(box.bottom, box.id).toBeLessThanOrEqual(top + frame.height + .5)
        }
        if (onFigure) for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
          const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
          expect(overlap, `${id}: ${a.id} and ${b.id}`).toBe(false)
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  })
}

test('each choice is a pressed button that redraws its figure; the families turn by keyboard, the domains do not', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    for (const [id, choices] of [['families', ['Relationships', 'Structure']], ['paths', [paths[1].label, paths[0].label, 'Both paths']], ['domains', domainOrder.map(name => domainNames[name]).concat('All three')]] as const) {
      await figure(page, id).scrollIntoViewIfNeeded()
      await expect(figure(page, id)).toHaveAttribute('data-mode', 'live')
      await hold(page, id)
      for (const choice of choices) {
        const before = await canvasFrame(page, id)
        await toolButton(page, id, choice).click()
        await expect(toolButton(page, id, choice)).toHaveAttribute('aria-pressed', 'true')
        expect(await canvasFrame(page, id), `${id}: ${choice}`).not.toBe(before)
      }
    }
    const turned = await canvasFrame(page, 'families')
    await figure(page, 'families').locator('canvas').focus()
    await page.keyboard.press('ArrowRight')
    expect(await canvasFrame(page, 'families')).not.toBe(turned)
    await expect(figure(page, 'domains').locator('canvas')).not.toHaveAttribute('tabindex')
    await expect(toolButton(page, 'domains', 'Reset view')).toHaveCount(0)
  } finally { await context.close() }
})

test('Pause holds a study and Play resumes it; with reduced motion nothing loops and a choice still redraws', async ({ browser }) => {
  {
    const { context, page } = await open(browser)
    try {
      await page.goto(`${origin}${route}`)
      await figure(page, 'families').scrollIntoViewIfNeeded()
      await expect(figure(page, 'families')).toHaveAttribute('data-mode', 'live')
      await hold(page, 'families')
      const held = await canvasFrame(page, 'families'); await page.waitForTimeout(400)
      expect(await canvasFrame(page, 'families')).toBe(held)
      await toolButton(page, 'families', 'Play').click()
      await expect(toolButton(page, 'families', 'Pause')).toBeVisible()
    } finally { await context.close() }
  }
  const { context, page } = await open(browser, { reducedMotion: 'reduce' })
  try {
    await page.goto(`${origin}${route}`)
    await figure(page, 'domains').scrollIntoViewIfNeeded()
    await expect(figure(page, 'domains')).toHaveAttribute('data-mode', 'live')
    await expect(figure(page, 'domains').locator('.pc-study-motion')).toHaveText(studiesCopy.reduced)
    await expect(toolButton(page, 'domains', /^(Pause|Play)$/)).toHaveCount(0)
    const first = await canvasFrame(page, 'domains'); await page.waitForTimeout(400)
    expect(await canvasFrame(page, 'domains')).toBe(first)
    await toolButton(page, 'domains', domainNames.exists).click()
    expect(await canvasFrame(page, 'domains')).not.toBe(first)
  } finally { await context.close() }
})

test('a device too slow to draw a study steps it down, then pauses it, and says so; its choices still work', async ({ browser }) => {
  // As for the living field: each step is judged on real frames, and headless WebKit at a pixel ratio of 2 paints a
  // canvas in software at a frame or two a second, so allow the time.
  test.setTimeout(75_000)
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await figure(page, 'families').scrollIntoViewIfNeeded()
    await expect(figure(page, 'families')).toHaveAttribute('data-mode', 'live')
    await page.evaluate(() => { let skew = 0; const real = performance.now.bind(performance); performance.now = () => real() + (skew += 60) })
    await expect(figure(page, 'families')).toHaveAttribute('data-cause', 'frame-budget', { timeout: 45_000 })
    await expect(toolButton(page, 'families', 'Play')).toBeVisible()
    await expect(figure(page, 'families').locator('.pc-study-motion')).toHaveText(studiesCopy.slow)
    const before = await canvasFrame(page, 'families')
    await toolButton(page, 'families', 'Relationships').click()
    expect(await canvasFrame(page, 'families')).not.toBe(before)
  } finally { await context.close() }
})

test('if the renderer cannot load or draw, every study keeps its still and its list, and nothing breaks', async ({ browser }) => {
  for (const failure of ['chunk', 'context'] as const) {
    const { context, page, errors } = await open(browser)
    try {
      if (failure === 'chunk') await page.route(/field-studies-canvas[^/]*\.js$/, request => request.abort())
      else await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext })
      await page.goto(`${origin}${route}`)
      for (const id of ['families', 'paths', 'domains'] as const) {
        await expect(figure(page, id)).toHaveAttribute('data-cause', 'renderer')
        await expect(figure(page, id)).toHaveAttribute('data-mode', 'still')
        await expect(figure(page, id).locator('.pc-study-still')).toBeVisible()
      }
      await expect(page.locator('canvas')).toHaveCount(0)
      await expect(page.getByRole('navigation', { name: studiesCopy.studies.families.list }).getByRole('link')).toHaveCount(destinations.length)
      expect(errors.filter(error => !/Failed to load resource|net::ERR_FAILED|dynamically imported module|Importing a module script failed/.test(error)), failure).toEqual([])
    } finally { await context.close() }
  }
})
