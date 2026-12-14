import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, proposedLinks, snapshot, statedLinks } from '../src/construction/system'
import { spiralModel, spiralSubject, type SpiralInput } from '../src/construction/living-spiral'
import { SURFACE, anchorFor, fieldModes, fieldScreen, frontOf, meridiansFor, questionFieldModel, questionFieldSubject, renderQuestionField, spreadsFor, type QuestionFieldInput } from '../src/construction/question-field'
import { spiralRest, spiralStage, type SpiralSink } from '../src/construction/living-spiral'
import { fieldInvestigations, plainWords, questionFieldCopy as copy, visitorQuestions, type CaseField } from '../src/content/question-field'
import { spiralPlacements, zoneNames } from '../src/content/living-spiral'
import { caseNames } from '../src/content/primary-evidence'
import { studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { workPaths } from '../src/content/capabilities'
import { foundationPages, menuDestinations } from '../src/content/site-map'
import { releaseStore } from '../content/release/cases'

/**
 * The question field (14 December 2026; Sami Belina's direction of 14 December, docs/codex/DEC-14-EDITORIAL-DECISIONS.md):
 * a comparative construction specimen built on the living spiral, on a noindex page, for review. First the record:
 * every excerpt is the approved case text, verbatim; an original element shows the case's own words; a reconstructed
 * question is marked and rests on cited text; a visitor's question and every link it makes are proposals. Then the
 * construction: proposed links are never stated, the case identities, routes and reading paths are read and never
 * written, heights never change between arrangements, and a perspective moves meridians only. Then the page, against
 * the production build behind the Worker: complete without JavaScript, live once loaded, four arrangements.
 */
const origin = 'http://127.0.0.1:4175'
const route = foundationPages.questions.path
const casePath = (slug: string) => `/investigations/${slug}/`
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: casePath(slug) }))))
const input: QuestionFieldInput = {
  investigations: fieldInvestigations.map(item => ({ ...item, href: casePath(item.slug), name: caseNames[item.slug] })),
  visitors: visitorQuestions,
  paths: paths.map(path => ({ id: path.id, label: path.label, cases: path.cases.map(entry => ({ slug: entry.slug })) })),
}
const destinations = fieldDestinations(9)
const spiralInput: SpiralInput = { points: destinations, placements: spiralPlacements, relations: statedMemberships(destinations), paths, zones: zoneNames }
const spiral = spiralModel(spiralSubject(spiralInput))
const caseText = (slug: string, field: CaseField): string => {
  const entry = releaseStore.entries.find(item => item.slug === slug)!
  if (field === 'title' || field === 'summary') return entry[field]
  let value: unknown = entry.investigation
  for (const key of field.split('.')) value = (value as Record<string, unknown> | undefined)?.[key]
  return value as string
}

// ── The record ──────────────────────────────────────────────────────────────────────────────────────────────────

test('every excerpt is the approved case text, verbatim; an original element shows the case’s own words', () => {
  for (const investigation of fieldInvestigations) {
    const entry = releaseStore.entries.find(item => item.slug === investigation.slug)
    expect(entry?.editorialState, investigation.slug).toBe('approved')
    for (const element of investigation.elements) {
      for (const source of element.sources) expect(caseText(investigation.slug, source.field), `${element.id} ${source.field}`).toContain(source.excerpt)
      if (element.wording === 'case') expect(element.sources.some(source => plainWords(source.excerpt).includes(element.label)), element.id).toBe(true)
    }
    for (const step of investigation.steps) if (step.source) expect(caseText(investigation.slug, step.source.field), `${step.from} → ${step.to}`).toContain(step.source.excerpt)
  }
  for (const question of visitorQuestions) for (const item of question.relevant) expect(caseText(item.slug, item.source.field), `${question.id} ${item.slug}`).toContain(item.source.excerpt)
})

test('provenance, wording and approval are recorded apart; no question claims to be contemporaneous; one work holds several questions at two scopes', () => {
  for (const investigation of fieldInvestigations) {
    // One broadest originating question per work; narrower questions sit within a question of the same work.
    expect(investigation.elements.filter(element => element.role === 'originating' && !element.within), investigation.slug).toHaveLength(1)
    expect(investigation.elements.filter(element => element.kind === 'question').length, investigation.slug).toBeGreaterThan(2)
    for (const element of investigation.elements) {
      if (element.within) expect(investigation.elements.find(other => other.id === element.within)?.kind, element.id).toBe('question')
      if (element.kind !== 'question') {
        expect([element.wording, element.approval, element.provenance, element.scope, element.role], element.id).toEqual(['case', 'case-text', undefined, undefined, undefined])
        continue
      }
      // No source-bearing historical record is available here, so no question may claim to be contemporaneous.
      expect(['retrospective', 'interpretive'], element.id).toContain(element.provenance)
      if (element.provenance === 'retrospective') expect([element.wording, element.approval], element.id).toEqual(['case', 'case-text'])
      // An interpretive question is Claude's, worded as a question, resting on cited case text, and not approved.
      else { expect([element.wording, element.approval], element.id).toEqual(['claude', 'none']); expect(element.label, element.id).toMatch(/\?$/); expect(element.sources.length, element.id).toBeGreaterThan(0) }
      expect(element.scope, element.id).toBeDefined()
      expect(element.domains.length, element.id).toBeGreaterThan(0)
    }
    // A work holds both scopes: a broader intention and at least one narrower question.
    expect(investigation.elements.some(element => element.scope === 'intention'), investigation.slug).toBe(true)
    expect(investigation.elements.some(element => element.scope && element.scope !== 'intention'), investigation.slug).toBe(true)
  }
  for (const question of visitorQuestions) { expect([question.provenance, question.wording, question.approval]).toEqual(['generative', 'claude', 'none']); expect(question.relevant.length).toBeGreaterThan(1) }
})

// ── The construction ────────────────────────────────────────────────────────────────────────────────────────────

test('the subject keeps statement and proposal apart: reconstructed wording, reconstructed steps and every visitor link are proposals, never stated', () => {
  const subject = questionFieldSubject(input)
  expect(checkSnapshot(subject)).toEqual([])
  const stated = statedLinks(subject), proposed = proposedLinks(subject)
  for (const investigation of fieldInvestigations) {
    for (const element of investigation.elements) {
      const membership = subject.links.find(link => link.kind === 'records' && link.to === element.id)!
      expect([membership.space, membership.evidence], element.id).toEqual(element.wording === 'case' ? ['semantic', 'schematic'] : ['proposed', 'hypothetical'])
      // That a narrower question sits within a broader one is Claude's reading: a proposal, never stated.
      if (element.within) expect(subject.links.find(link => link.id === `${element.id}-within-${element.within}`)?.space, element.id).toBe('proposed')
      // The domain an element is placed in is a spatial placement, proposed; it states nothing.
      for (const domain of element.domains) expect(subject.links.find(link => link.id === `zone-${domain}-places-${element.id}`)?.space).toBe('spatial')
    }
    for (const step of investigation.steps) {
      const link = subject.links.find(item => item.id === `${step.from}-then-${step.to}`)!
      expect(link.space, link.id).toBe(step.basis === 'documented' ? 'semantic' : 'proposed')
    }
  }
  expect(proposed.filter(link => link.kind === 'brings forward')).toHaveLength(visitorQuestions.reduce((sum, question) => sum + question.relevant.length, 0))
  expect(stated.some(link => link.kind === 'brings forward')).toBe(false)
  // Between investigations the only stated link is a reading path's own order.
  const investigations = new Set(fieldInvestigations.map(item => item.slug))
  for (const link of stated.filter(item => investigations.has(item.from) && investigations.has(item.to))) expect(link.kind).toBe('next in path')
  // The construction language refuses a proposal presented as an observation.
  expect(() => snapshot({ id: 'probe', parent: null, branch: 'probe', entities: [{ id: 'a', kind: 'x', signals: {} }, { id: 'b', kind: 'x', signals: {} }], links: [{ id: 'p', from: 'a', to: 'b', kind: 'k', space: 'proposed', evidence: 'observed', rationale: 'r' }] })).toThrow(/a proposal is not an observation/)
})

test('the subject fails closed: no originating question, no domain, a step or a visitor’s link naming something absent', () => {
  const one = input.investigations[0]
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, elements: one.elements.map(element => ({ ...element, role: element.role === 'originating' ? 'subsequent' as const : element.role })) }] })).toThrow(/no originating question/)
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, elements: one.elements.map((element, i) => i ? element : { ...element, domains: [] }) }] })).toThrow(/known domain/)
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, steps: [...one.steps, { from: 'nothing', to: one.elements[0].id, basis: 'documented' }] }] })).toThrow(/names something absent/)
  expect(() => questionFieldSubject({ ...input, visitors: [{ id: 'x', label: 'x', relevant: [{ slug: 'nowhere', element: 'nothing', why: 'x' }] }] })).toThrow(/names something absent/)
  // Provenance admission: no historical record, no contemporaneous question; an approval or a later statement cannot stand in.
  const question = one.elements.findIndex(element => element.kind === 'question')
  const withQuestion = (change: object) => ({ ...input, visitors: [], investigations: [{ ...one, elements: one.elements.map((element, i) => i === question ? { ...element, ...change } : element) }] })
  expect(() => questionFieldSubject(withQuestion({ provenance: 'contemporaneous', wording: 'case' }))).toThrow(/historical record made at the time/)
  expect(() => questionFieldSubject(withQuestion({ provenance: 'retrospective', wording: 'claude' }))).toThrow(/does not agree with its provenance/)
  expect(() => questionFieldSubject(withQuestion({ provenance: 'interpretive', wording: 'case' }))).toThrow(/does not agree with its provenance/)
  expect(() => questionFieldSubject(withQuestion({ provenance: undefined }))).toThrow(/states its provenance/)
  // With a record made at the time, a contemporaneous question is admitted, and the record is its source.
  const admitted = questionFieldSubject(withQuestion({ provenance: 'contemporaneous', wording: 'case', historicalRecord: { locator: 'private:probe', date: '2024-01-01' } }))
  expect(admitted.entities.find(entity => entity.id === one.elements[question].id)?.signals.provenance.sources).toEqual(['private:probe'])
  // Only a question has a provenance or a scope; a narrower question sits within a question of the same work; one broadest origin.
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, elements: one.elements.map((element, i) => i ? element : { ...element, scope: 'intention' as const }) }] })).toThrow(/only a question/)
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, elements: one.elements.map(element => element.within ? { ...element, within: one.elements[0].id } : element) }] })).toThrow(/not a question of the same work/)
  expect(() => questionFieldSubject({ ...input, investigations: [{ ...one, elements: one.elements.map(element => element.within ? { ...element, within: undefined, role: 'originating' as const } : element) }] })).toThrow(/exactly one broadest originating question/)
})

test('kinds stay distinct: case identities, routes and the reading paths are read, not written; the spiral is untouched; paths traverse in their order', () => {
  const before = JSON.stringify(spiralSubject(spiralInput))
  const model = questionFieldModel(questionFieldSubject(input), spiral)
  expect(JSON.stringify(spiralSubject(spiralInput))).toBe(before)
  for (const investigation of model.investigations) {
    expect(investigation.href).toBe(casePath(investigation.slug))
    expect(releaseStore.entries.some(entry => entry.slug === investigation.slug)).toBe(true)
  }
  // Each path keeps its order among the cases shown; the question field adds no case to a path and moves none.
  for (const path of model.paths) {
    const order = workPaths.find(item => item.id === path.id)!.slugs.filter(slug => fieldInvestigations.some(item => item.slug === slug))
    expect(path.members).toEqual(order)
  }
  // Meridians follow the alphabetical order of the addresses: no ranking, no path, no practice area.
  expect(model.investigations.map(item => item.slug)).toEqual([...model.investigations.map(item => item.slug)].sort())
})

test('heights never change between arrangements; a perspective moves meridians only; the baseline is the spiral’s own reading-order place', () => {
  const model = questionFieldModel(questionFieldSubject(input), spiral)
  const heights = JSON.stringify(model.parts.map(part => [part.id, part.h]))
  for (const mode of fieldModes) for (const visitor of [null, ...visitorQuestions.map(item => item.id)]) {
    const state = { mode, investigation: model.investigations[1].slug, visitor }
    const meridians = meridiansFor(model, state, frontOf(-.1)), spreads = spreadsFor(model, state)
    expect(JSON.stringify(model.parts.map(part => [part.id, part.h]))).toBe(heights)
    for (const investigation of model.investigations) {
      const anchor = anchorFor(model, investigation.slug, mode, meridians.get(investigation.slug), spreads.get(investigation.slug))
      const origin = model.parts.find(part => part.id === investigation.origin)!
      if (mode === 'reading') { const point = spiral.points.find(item => item.id === investigation.slug)!; expect([anchor.h, anchor.theta]).toEqual([point.h, point.theta]) }
      else expect([anchor.h, anchor.scale]).toEqual([origin.h, SURFACE.scale])
    }
    // A visitor's question brings forward exactly the investigations it concerns, round the front; the others go behind.
    if (mode === 'visitor' && visitor) {
      const front = frontOf(-.1), forward = new Set(model.visitors.find(item => item.id === visitor)!.relevant.map(item => item.investigation))
      for (const investigation of model.investigations) {
        const distance = Math.abs(Math.atan2(Math.sin(meridians.get(investigation.slug)! - front), Math.cos(meridians.get(investigation.slug)! - front)))
        if (forward.has(investigation.slug)) expect(distance, investigation.slug).toBeLessThan(1.2); else expect(distance, investigation.slug).toBeGreaterThan(1.9)
      }
    }
  }
  // A question about two domains has a part in each, at each domain's height, joined (here, as a fixture).
  const two = { ...input, investigations: input.investigations.map(item => item.slug !== 'accessibility-ai' ? item : { ...item, elements: item.elements.map(element => element.id === 'accessibility-intention' ? { ...element, domains: ['possible', 'understand'] as const } : element) }) }
  expect(questionFieldModel(questionFieldSubject(two), spiral).spans).toEqual([{ investigation: 'accessibility-ai', parts: ['accessibility-intention@possible', 'accessibility-intention@understand'] }])
  expect(model.spans).toEqual([])
})

test('a visitor’s perspective is read-only: the model is frozen, and choosing, framing and drawing change no record, question, status or relationship', () => {
  const subject = questionFieldSubject(input), model = questionFieldModel(subject, spiral)
  const before = JSON.stringify(model), revision = subject.revision
  // Adversarial: a write into the model, a part, a step or a visitor's links is refused at run time.
  expect(Object.isFrozen(model) && Object.isFrozen(model.parts) && Object.isFrozen(model.parts[0]) && Object.isFrozen(model.visitors[0].relevant)).toBe(true)
  expect(() => { (model.parts[0] as { h: number }).h = 9 }).toThrow(TypeError)
  expect(() => { (model.steps as unknown as { stated: boolean }[]).push({ stated: true } as never) }).toThrow(TypeError)
  expect(() => { (model.visitors[0].relevant as unknown as { part: string }[])[0].part = 'elsewhere' }).toThrow(TypeError)
  expect(() => { (subject.links as unknown[]).push({}) }).toThrow(TypeError)
  // Every perspective, frame and draw reads only.
  const sink: SpiralSink = { haze() {}, dot() {}, line() {}, marks() {}, ring() {} }
  for (const mode of fieldModes) for (const visitor of [null, ...model.visitors.map(item => item.id)]) {
    const state = { mode, investigation: model.investigations[2].slug, visitor }, view = spiralRest(), stage = spiralStage(1000, 700, 'wide')
    const meridians = meridiansFor(model, state, frontOf(view.yaw)), spreads = spreadsFor(model, state)
    const anchors = new Map(model.investigations.map(item => [item.slug, anchorFor(model, item.slug, mode, meridians.get(item.slug), spreads.get(item.slug))]))
    renderQuestionField(model, view, stage, state, fieldScreen(model, view, stage, anchors, meridians, spreads), anchors, new Map(), null, sink, [10, 10])
  }
  expect(JSON.stringify(model)).toBe(before)
  expect(questionFieldSubject(input).revision).toBe(revision)
})

// ── The page ────────────────────────────────────────────────────────────────────────────────────────────────────

async function open(browser: Browser, options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
  const page = await context.newPage(), errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  return { context, page, errors }
}
const figure = (page: Page) => page.locator('.pc-qf')
const live = (page: Page) => expect(figure(page)).toHaveAttribute('data-mode', 'live')
const frame = (page: Page) => page.locator('.pc-spiral-canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
const button = (page: Page, name: string | RegExp) => page.locator('.pc-spiral-console').getByRole('button', { name, exact: typeof name === 'string' })
const hold = async (page: Page) => {
  const play = button(page, /^(Pause motion|Play motion)$/)
  if (await play.innerText() === copy.pause) await play.click()
  await expect(play).toHaveText(copy.play)
}
/** The interactive labels on the figure (links and zone names), in page coordinates. */
const labels = (page: Page) => page.locator('.pc-spiral-points :is(a, button)').evaluateAll(elements => elements.filter(element => !element.closest('[hidden]')).map(element => {
  const box = element.getBoundingClientRect()
  return { id: (element as HTMLElement).dataset.point!, left: box.left, right: box.right, top: box.top, bottom: box.bottom, height: box.height }
}))

test('without JavaScript: the still and the list say everything, with every link; noindex, off the menu, linked from the spiral', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport, javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${route}`)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(plainWords(copy.title))
      await expect(figure(page)).toHaveAttribute('data-mode', 'still')
      const still = page.locator('.pc-spiral-still')
      await expect(still).toHaveAttribute('alt', copy.still)
      expect(await still.evaluate(image => (image as HTMLImageElement).currentSrc)).toMatch(viewport.width < 640 ? /\/art\/questions\/portrait\.svg$/ : /\/art\/questions\/wide\.svg$/)
      await expect(page.locator('canvas')).toHaveCount(0)
      const reading = page.locator('#question-reading')
      // Every investigation links to its case study, its published representation; every element is listed with its words.
      for (const investigation of fieldInvestigations) {
        await expect(reading.locator(`a[href="${casePath(investigation.slug)}"]`).first()).toBeVisible()
        const section = reading.locator(`section[aria-labelledby="pc-qf-thread-${investigation.slug}"]`)
        await expect(section.locator(':scope > ol > li')).toHaveCount(investigation.elements.length)
        for (const element of investigation.elements) await expect(section.locator(`#pc-qf-${element.id}`)).toContainText(element.label)
      }
      for (const question of visitorQuestions) await expect(reading).toContainText(question.label)
      await expect(reading.getByText(copy.generative, { exact: true })).toHaveCount(visitorQuestions.length)
      // Each broadest originating question says that its first articulation is not recorded: a limit of documentation.
      await expect(reading.getByText(copy.historical, { exact: false })).toHaveCount(fieldInvestigations.length)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
  expect(menuDestinations.map(destination => destination.href)).not.toContain(route)
  const spiralPage = await readFile(`dist${foundationPages.spiral.path}index.html`, 'utf8')
  expect(spiralPage).toContain(`href="${route}"`)
  for (const still of ['wide', 'portrait']) {
    const svg = await readFile(`dist/art/questions/${still}.svg`, 'utf8')
    expect(svg).toContain(`data-revision="${spiral.revision}"`)
    expect(svg.length).toBeLessThan(250_000)
  }
})

test('live: four arrangements as pressed buttons that redraw; links and zone names of at least 44px, inside the stage and apart; a thread numbers its elements', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${route}`)
      await live(page)
      await hold(page)
      const stage = (await page.locator('.pc-spiral-stage').boundingBox())!
      const frames = new Set<string>()
      for (const mode of fieldModes) {
        await button(page, new RegExp(`^${copy.modes[mode].label}`)).click()
        await expect(button(page, new RegExp(`^${copy.modes[mode].label}`))).toHaveAttribute('aria-pressed', 'true')
        await expect(figure(page)).toHaveAttribute('data-arrangement', mode)
        await expect(page.locator('.pc-spiral-detail')).toHaveText(copy.modes[mode].detail)
        frames.add(await frame(page))
        const boxes = await labels(page)
        for (const box of boxes) {
          expect(box.height, `${mode} ${box.id}`).toBeGreaterThanOrEqual(44)
          expect(box.left, `${mode} ${box.id}`).toBeGreaterThanOrEqual(stage.x - .5); expect(box.right, `${mode} ${box.id}`).toBeLessThanOrEqual(stage.x + stage.width + .5)
        }
        for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) expect(Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1, `${mode}: ${a.id} and ${b.id}`).toBe(false)
        if (mode === 'thread') {
          // The followed investigation's elements are numbered on the figure as in the list; the others leave the figure.
          const followed = fieldInvestigations.find(item => item.slug === 'accessibility-ai') ?? fieldInvestigations[0]
          await button(page, caseNames[followed.slug]).click()
          await expect(page.locator('.pc-qf-thread > li')).toHaveCount(followed.elements.length)
          expect((await labels(page)).filter(box => !box.id.startsWith('zone-')).map(box => box.id)).toEqual([followed.slug])
          await expect(page.locator('.pc-qf-step:visible')).toHaveCount(followed.elements.reduce((sum, element) => sum + element.domains.length, 0))
        }
        if (mode === 'visitor') {
          const question = visitorQuestions[1]
          await button(page, question.label).click()
          await expect(page.locator('.pc-qf-visitor')).toContainText(question.label)
          await expect(page.locator('.pc-qf-visitor')).toContainText(copy.generative)
          expect((await labels(page)).filter(box => !box.id.startsWith('zone-')).map(box => box.id).sort()).toEqual([...new Set(question.relevant.map(item => item.slug))].sort())
        }
      }
      expect(frames.size).toBe(fieldModes.length)
      // The links are real: native navigation to the case study.
      await button(page, new RegExp(`^${copy.modes.question.label}`)).click()
      await expect(page.locator(`.pc-spiral-points a[href="${casePath('claims-operations')}"]`)).toHaveText(caseNames['claims-operations'])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('with reduced motion nothing loops and every arrangement still changes; if the renderer cannot load, the still and the list stay', async ({ browser }) => {
  {
    const { context, page } = await open(browser, { reducedMotion: 'reduce' })
    try {
      await page.goto(`${origin}${route}`)
      await live(page)
      await expect(page.locator('.pc-spiral-motion')).toHaveText(copy.reduced)
      await expect(button(page, /^(Pause motion|Play motion)$/)).toHaveCount(0)
      const first = await frame(page); await page.waitForTimeout(400)
      expect(await frame(page)).toBe(first)
      await button(page, new RegExp(`^${copy.modes.thread.label}`)).click()
      expect(await frame(page)).not.toBe(first)
    } finally { await context.close() }
  }
  const { context, page, errors } = await open(browser)
  try {
    await page.route(/question-field-(?!modes)[^/]*\.js$/, request => request.abort())
    await page.goto(`${origin}${route}`)
    await expect(figure(page)).toHaveAttribute('data-cause', 'renderer')
    await expect(figure(page)).toHaveAttribute('data-mode', 'still')
    await expect(page.locator('.pc-spiral-still')).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.locator('#question-reading a[href^="/investigations/"]').first()).toBeVisible()
    expect(errors.filter(error => !/Failed to load resource|net::ERR_FAILED|dynamically imported module|Importing a module script failed/.test(error))).toEqual([])
  } finally { await context.close() }
})
