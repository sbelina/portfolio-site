import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, proposedLinks, snapshot, statedLinks } from '../src/construction/system'
import { spiralModel, spiralSubject, type SpiralInput } from '../src/construction/living-spiral'
import { DEPTH_RADII, LOCAL_PERSPECTIVE, SURFACE, anchorFor, angleStudies, broughtForward, fieldModes, fieldScreen, frontOf, interrogativeOf, meridiansFor, questionFieldModel, questionFieldSubject, questionRadius, renderQuestionField, scopeViews, spreadsFor, withinClosure, type FieldState, type QuestionFieldInput } from '../src/construction/question-field'
import { spiralRest, spiralStage, type SpiralSink } from '../src/construction/living-spiral'
import { fieldInvestigations, firstFour, perspectives, plainWords, questionFieldCopy as copy, type CaseField } from '../src/content/question-field'
import { spiralPlacements, zoneNames } from '../src/content/living-spiral'
import { caseNames } from '../src/content/primary-evidence'
import { studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { workPaths } from '../src/content/capabilities'
import { foundationPages, menuDestinations } from '../src/content/site-map'
import { releaseStore } from '../content/release/cases'

/**
 * The question field (14 December 2026; Sami Belina's direction and rulings of 14 December,
 * docs/codex/DEC-14-EDITORIAL-DECISIONS.md): a comparative construction specimen built on the living spiral, on a
 * noindex page, for review. First the record: every excerpt is the approved case text, verbatim; an original element
 * shows the case's own words; an interpretation is attributed, rests on cited text and never says who asked; each work
 * is placed by one present anchor, and no question claims to be historical. Then the construction: admission fails
 * closed; scope comes from relationships at any depth; proposals are never stated; projections, angle studies, scope
 * views and perspectives read a frozen model and can make no relationship. Then the page, against the production build
 * behind the Worker: complete without JavaScript, live once loaded, and a visitor's own question kept on the page only.
 */
const origin = 'http://127.0.0.1:4175'
const route = foundationPages.questions.path
const casePath = (slug: string) => `/investigations/${slug}/`
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: casePath(slug) }))))
const input: QuestionFieldInput = {
  investigations: fieldInvestigations.map(item => ({ ...item, href: casePath(item.slug), name: caseNames[item.slug] })),
  visitors: perspectives,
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
const questions = fieldInvestigations.flatMap(item => item.elements.filter(element => element.kind === 'question'))
const sink: SpiralSink = { haze() {}, dot() {}, line() {}, marks() {}, ring() {} }

// ── The record ──────────────────────────────────────────────────────────────────────────────────────────────────

test('every excerpt is the approved case text, verbatim; all nine published investigations; an original element shows the case’s own words', () => {
  expect(fieldInvestigations.map(item => item.slug).sort()).toEqual(releaseStore.entries.filter(entry => entry.editorialState === 'approved').map(entry => entry.slug).sort())
  for (const slug of firstFour) expect(fieldInvestigations.some(item => item.slug === slug), slug).toBe(true)
  for (const investigation of fieldInvestigations) {
    const entry = releaseStore.entries.find(item => item.slug === investigation.slug)
    expect(entry?.editorialState, investigation.slug).toBe('approved')
    for (const element of investigation.elements) {
      for (const source of element.sources) expect(caseText(investigation.slug, source.field), `${element.id} ${source.field}`).toContain(source.excerpt)
      if (element.wording === 'case') expect(element.sources.some(source => plainWords(source.excerpt).includes(element.label)), element.id).toBe(true)
    }
    for (const step of investigation.steps) if (step.source) expect(caseText(investigation.slug, step.source.field), `${step.from} → ${step.to}`).toContain(step.source.excerpt)
  }
  for (const question of perspectives) for (const item of question.relevant) expect(caseText(item.slug, item.source.field), `${question.id} ${item.slug}`).toContain(item.source.excerpt)
})

test('each work is placed by one present anchor; no question is historical; an interpretation is attributed, cited and never says who asked', () => {
  for (const investigation of fieldInvestigations) {
    const placing = investigation.elements.filter(element => element.places)
    expect(placing.map(element => [element.kind, element.role]), investigation.slug).toEqual([['question', 'anchor']])
    expect(investigation.examines.length, investigation.slug).toBeGreaterThan(0)
    for (const element of investigation.elements) {
      for (const id of element.within ?? []) expect(investigation.elements.find(other => other.id === id)?.kind, element.id).toBe('question')
      if (element.kind !== 'question') {
        expect([element.wording, element.approval, element.provenance, element.focus, element.role, element.within, element.places], element.id).toEqual(['case', 'case-text', undefined, undefined, undefined, undefined, undefined])
        continue
      }
      // No source-bearing record made at the time is available here, so no question may claim to be contemporaneous.
      expect(['retrospective', 'interpretive'], element.id).toContain(element.provenance)
      if (element.provenance === 'retrospective') expect([element.wording, element.approval], element.id).toEqual(['case', 'case-text'])
      // An attributed interpretation: Claude's words, a question, resting on cited case text, not approved, and silent on
      // who asked, since an approved passage does not show that anyone asked an inferred question.
      else {
        expect([element.wording, element.approval, element.asker], element.id).toEqual(['claude', 'none', undefined])
        expect(element.label, element.id).toMatch(/\?$/); expect(element.sources.length, element.id).toBeGreaterThan(0)
      }
      expect(element.focus, element.id).toBeDefined()
      expect(element.domains.length, element.id).toBeGreaterThan(0)
    }
  }
  // Scope is contextual: the record holds a question within two inquiries, several broad questions in one work, and depth past two levels.
  expect(questions.some(question => (question.within?.length ?? 0) > 1)).toBe(true)
  expect(fieldInvestigations.some(item => item.elements.filter(element => element.kind === 'question' && !element.within?.length).length > 1)).toBe(true)
  // Perspectives from three sources; one from the work or an interpretation is that question itself, in its own words.
  expect(new Set(perspectives.map(item => item.source))).toEqual(new Set(['work', 'interpretation', 'generative']))
  for (const question of perspectives) {
    expect(question.relevant.length, question.id).toBeGreaterThan(1)
    if (question.source === 'generative') { expect([question.provenance, question.wording, question.approval, question.from]).toEqual(['generative', 'claude', 'none', undefined]); continue }
    const home = fieldInvestigations.find(item => item.slug === question.from!.slug)!.elements.find(element => element.id === question.from!.element)!
    expect([question.label, question.provenance, question.wording, question.approval], question.id).toEqual([home.label, home.provenance, home.wording, home.approval])
    expect(question.source, question.id).toBe(home.provenance === 'retrospective' ? 'work' : 'interpretation')
  }
})

// ── The construction ────────────────────────────────────────────────────────────────────────────────────────────

test('the subject keeps statement and proposal apart: interpretations, nesting, reconstructed steps and every perspective link are proposals', () => {
  const subject = questionFieldSubject(input)
  expect(checkSnapshot(subject)).toEqual([])
  const stated = statedLinks(subject), proposed = proposedLinks(subject)
  for (const investigation of fieldInvestigations) {
    for (const element of investigation.elements) {
      const membership = subject.links.find(link => link.kind === 'records' && link.to === element.id)!
      expect([membership.space, membership.evidence], element.id).toEqual(element.wording === 'case' ? ['semantic', 'schematic'] : ['proposed', 'hypothetical'])
      // That a question sits within another is Claude's reading: a proposal, never stated, one link for each broader question.
      for (const id of element.within ?? []) expect(subject.links.find(link => link.id === `${element.id}-within-${id}`)?.space, element.id).toBe('proposed')
      for (const domain of element.domains) expect(subject.links.find(link => link.id === `zone-${domain}-places-${element.id}`)?.space).toBe('spatial')
    }
    for (const step of investigation.steps) expect(subject.links.find(item => item.id === `${step.from}-then-${step.to}`)!.space).toBe(step.basis === 'documented' ? 'semantic' : 'proposed')
  }
  expect(proposed.filter(link => link.kind === 'brings forward')).toHaveLength(perspectives.reduce((sum, question) => sum + question.relevant.length, 0))
  expect(stated.some(link => link.kind === 'brings forward' || link.kind === 'within')).toBe(false)
  // Between investigations the only stated link is a reading path's own order.
  const investigations = new Set(fieldInvestigations.map(item => item.slug))
  for (const link of stated.filter(item => investigations.has(item.from) && investigations.has(item.to))) expect(link.kind).toBe('next in path')
  expect(() => snapshot({ id: 'probe', parent: null, branch: 'probe', entities: [{ id: 'a', kind: 'x', signals: {} }, { id: 'b', kind: 'x', signals: {} }], links: [{ id: 'p', from: 'a', to: 'b', kind: 'k', space: 'proposed', evidence: 'observed', rationale: 'r' }] })).toThrow(/a proposal is not an observation/)
})

test('admission fails closed: one placing anchor, known domains and ids, provenance that agrees with its words, history only with a record, no circles', () => {
  const one = input.investigations.find(item => item.slug === 'enterprise-ai')!
  const only = (investigation: QuestionFieldInput['investigations'][number]) => ({ ...input, visitors: [], investigations: [investigation] })
  const change = (id: string, patch: object) => only({ ...one, elements: one.elements.map(element => element.id === id ? { ...element, ...patch } : element) })
  const anchor = one.elements.find(element => element.places)!.id, other = one.elements.find(element => element.kind === 'question' && !element.places)!.id
  expect(() => questionFieldSubject(change(anchor, { places: false }))).toThrow(/exactly one anchoring question/)
  expect(() => questionFieldSubject(change(other, { places: true, role: 'anchor' }))).toThrow(/exactly one anchoring question/)
  expect(() => questionFieldSubject(change(anchor, { role: 'later' }))).toThrow(/exactly one anchoring question/)
  expect(() => questionFieldSubject(change(one.elements[0].id, { domains: [] }))).toThrow(/known domain/)
  expect(() => questionFieldSubject(only({ ...one, steps: [...one.steps, { from: 'nothing', to: anchor, basis: 'documented' }] }))).toThrow(/names something absent/)
  expect(() => questionFieldSubject({ ...input, visitors: [{ id: 'x', label: 'x', relevant: [{ slug: 'nowhere', element: 'nothing', why: 'x' }] }] })).toThrow(/names something absent/)
  // Provenance admission: no record made at the time, no contemporaneous question; a later statement or an approval cannot stand in.
  expect(() => questionFieldSubject(change(anchor, { provenance: 'contemporaneous', wording: 'case' }))).toThrow(/historical record made at the time/)
  expect(() => questionFieldSubject(change(anchor, { provenance: 'retrospective', wording: 'claude' }))).toThrow(/does not agree with its provenance/)
  expect(() => questionFieldSubject(change(anchor, { provenance: 'interpretive', wording: 'case' }))).toThrow(/does not agree with its provenance/)
  expect(() => questionFieldSubject(change(anchor, { provenance: undefined }))).toThrow(/states its provenance/)
  // Sami Belina's own formulation is admitted beside an interpretation, only with the record of where she wrote it.
  expect(() => questionFieldSubject(change(other, { wording: 'owner' }))).toThrow(/does not agree with its provenance/)
  const owned = questionFieldSubject(change(other, { wording: 'owner', ownerRecord: 'docs/codex/probe.md#a' }))
  expect(owned.entities.find(entity => entity.id === other)?.signals.label.sources).toEqual(['docs/codex/probe.md#a'])
  expect(owned.links.find(link => link.kind === 'records' && link.to === other)?.space).toBe('proposed')
  // Only a contemporaneous question, with its record, can be a historical originating question; a placement cannot make one.
  expect(() => questionFieldSubject(change(anchor, { historicalOrigin: true }))).toThrow(/historical originating question/)
  const historical = change(anchor, { provenance: 'contemporaneous', wording: 'case', historicalOrigin: true, historicalRecord: { locator: 'private:probe', date: '2024-01-01' } })
  const admitted = questionFieldModel(questionFieldSubject(historical), null)
  expect(admitted.investigations[0].historicalOrigin).toBe(anchor)
  expect(questionFieldModel(questionFieldSubject(only(one)), null).investigations[0].historicalOrigin).toBeNull()
  // Nesting: within other questions of the same work, never within itself or in a circle; only a question nests.
  expect(() => questionFieldSubject(change(one.elements[0].id, { within: [anchor] }))).toThrow(/only a question/)
  expect(() => questionFieldSubject(change(other, { within: [one.elements[0].id] }))).toThrow(/not another question of the same work/)
  expect(() => questionFieldSubject(change(other, { within: [other] }))).toThrow(/not another question of the same work/)
  expect(() => questionFieldSubject(change(anchor, { within: ['enterprise-hold'] }))).toThrow(/sits within itself/)
  // A perspective from the work is one of its questions, in the same words; a visitor's own question never enters the subject.
  expect(() => questionFieldSubject({ ...input, visitors: [{ ...perspectives[0], label: 'something else' }] })).toThrow(/must be one of its questions/)
  expect(() => questionFieldSubject({ ...input, visitors: [{ ...perspectives[2], id: LOCAL_PERSPECTIVE }] })).toThrow(/never part of the subject/)
})

test('scope comes from relationships: depth through the longest chain, a question inside two inquiries, and each scope view drawn from them', () => {
  const model = questionFieldModel(questionFieldSubject(input), spiral)
  const depth = (id: string) => model.parts.find(part => part.element === id)!.depth
  expect([depth('accessibility-intention'), depth('accessibility-checks'), depth('accessibility-states'), depth('accessibility-open')]).toEqual([0, 1, 2, 3])
  expect(model.parts.filter(part => part.kind !== 'question').every(part => part.depth === null)).toBe(true)
  expect(model.within.filter(link => link.from === 'enterprise-open').map(link => link.to).sort()).toEqual(['enterprise-institution', 'enterprise-share'])
  expect([...withinClosure(model, 'enterprise-share')].sort()).toEqual(['enterprise-each', 'enterprise-hold', 'enterprise-open', 'enterprise-share'])
  expect([...withinClosure(model, 'enterprise-institution')].sort()).toEqual(['enterprise-institution', 'enterprise-open'])
  // Size shows depth; the views without size draw every question alike.
  const open = model.parts.find(part => part.element === 'accessibility-open')!, intention = model.parts.find(part => part.element === 'accessibility-intention')!
  expect([questionRadius(intention, 'size'), questionRadius(open, 'size-connection')]).toEqual([DEPTH_RADII[0], DEPTH_RADII[2]])
  for (const scope of ['connection', 'containment', 'emphasis'] as const) expect(questionRadius(intention, scope)).toBe(questionRadius(open, scope))
  // A question about two domains has a part in each, at each domain's height, joined (here, as a fixture).
  const two = { ...input, investigations: input.investigations.map(item => item.slug !== 'accessibility-ai' ? item : { ...item, elements: item.elements.map(element => element.id === 'accessibility-intention' ? { ...element, domains: ['possible', 'understand'] as const } : element) }) }
  expect(questionFieldModel(questionFieldSubject(two), spiral).spans).toEqual([{ investigation: 'accessibility-ai', parts: ['accessibility-intention@possible', 'accessibility-intention@understand'] }])
  expect(model.spans).toEqual([])
})

test('kinds stay distinct: case identities, routes and the reading paths are read, not written; the spiral is untouched; paths traverse in their order', () => {
  const before = JSON.stringify(spiralSubject(spiralInput))
  const model = questionFieldModel(questionFieldSubject(input), spiral)
  expect(JSON.stringify(spiralSubject(spiralInput))).toBe(before)
  for (const investigation of model.investigations) {
    expect(investigation.href).toBe(casePath(investigation.slug))
    expect(releaseStore.entries.some(entry => entry.slug === investigation.slug)).toBe(true)
  }
  for (const path of model.paths) {
    const order = workPaths.find(item => item.id === path.id)!.slugs.filter(slug => fieldInvestigations.some(item => item.slug === slug))
    expect(path.members).toEqual(order)
  }
  // The baseline meridians follow the alphabetical order of the addresses: no ranking, no path, no practice area.
  expect(model.investigations.map(item => item.slug)).toEqual([...model.investigations.map(item => item.slug)].sort())
  const turns = model.investigations.map(item => item.angles.alphabetical)
  expect(turns).toEqual([...turns].sort((a, b) => a - b))
})

test('projection cannot make a relationship, a rank, a cause or a provenance: every arrangement, angle study, scope view and perspective reads only', () => {
  const subject = questionFieldSubject(input), model = questionFieldModel(subject, spiral)
  const before = JSON.stringify(model), links = JSON.stringify(subject.links), heights = JSON.stringify(model.parts.map(part => [part.id, part.h]))
  expect(Object.isFrozen(model) && Object.isFrozen(model.parts) && Object.isFrozen(model.parts[0]) && Object.isFrozen(model.visitors[0].relevant) && Object.isFrozen(model.investigations[0].angles)).toBe(true)
  expect(() => { (model.parts[0] as { h: number }).h = 9 }).toThrow(TypeError)
  expect(() => { (model.steps as unknown as { stated: boolean }[]).push({ stated: true } as never) }).toThrow(TypeError)
  expect(() => { (model.visitors[0].relevant as unknown as { part: string }[])[0].part = 'elsewhere' }).toThrow(TypeError)
  expect(() => { (model.investigations[0].angles as { alphabetical: number }).alphabetical = 0 }).toThrow(TypeError)
  expect(() => { (model.within as unknown as object[]).push({}) }).toThrow(TypeError)
  expect(() => { (subject.links as unknown[]).push({}) }).toThrow(TypeError)
  const local = { label: '<img src=x onerror=alert(1)> what connects these?', works: ['knowledge-binder', 'telematics'] }
  const states: FieldState[] = []
  for (const mode of fieldModes) for (const angle of angleStudies) for (const scope of scopeViews) for (const visitor of [null, LOCAL_PERSPECTIVE, ...model.visitors.map(item => item.id)])
    states.push({ mode, investigation: 'enterprise-ai', visitor, angle, scope, emphasis: 'enterprise-institution', local: visitor === LOCAL_PERSPECTIVE ? local : null })
  for (const state of states) {
    const view = spiralRest(), stage = spiralStage(1000, 700, 'wide'), meridians = meridiansFor(model, state, frontOf(view.yaw)), spreads = spreadsFor(model, state)
    const anchors = new Map(model.investigations.map(item => [item.slug, anchorFor(model, item.slug, state.mode, meridians.get(item.slug), spreads.get(item.slug))]))
    // Projections return numbers only: a bearing, a height, a scale, an offset.
    for (const [slug, anchor] of anchors) { expect(typeof meridians.get(slug)).toBe('number'); expect(Object.values(anchor).every(item => typeof item === 'number')).toBe(true) }
    renderQuestionField(model, view, stage, state, fieldScreen(model, view, stage, anchors, meridians, spreads), anchors, new Map(), null, sink, [10, 10])
    // A perspective brings forward exactly the works it concerns, round the front; the others go behind. Heights never change.
    if (state.mode === 'visitor' && state.visitor) {
      const front = frontOf(view.yaw), forward = new Set(broughtForward(model, state))
      expect(forward.size, String(state.visitor)).toBeGreaterThan(0)
      if (state.visitor === LOCAL_PERSPECTIVE) expect([...forward]).toEqual(local.works)
      for (const investigation of model.investigations) {
        const distance = Math.abs(Math.atan2(Math.sin(meridians.get(investigation.slug)! - front), Math.cos(meridians.get(investigation.slug)! - front)))
        if (forward.has(investigation.slug)) expect(distance, investigation.slug).toBeLessThan(1.4); else expect(distance, investigation.slug).toBeGreaterThan(1.5)
      }
    }
    if (state.mode !== 'reading') for (const investigation of model.investigations) {
      const anchor = anchors.get(investigation.slug)!, placed = model.parts.find(part => part.id === investigation.anchor)!
      expect([anchor.h, anchor.scale]).toEqual([placed.h, SURFACE.scale])
    } else for (const investigation of model.investigations) { const point = spiral.points.find(item => item.id === investigation.slug)!; expect([anchors.get(investigation.slug)!.h, anchors.get(investigation.slug)!.theta]).toEqual([point.h, point.theta]) }
  }
  expect(JSON.stringify(model)).toBe(before)
  expect(JSON.stringify(subject.links)).toBe(links)
  expect(JSON.stringify(model.parts.map(part => [part.id, part.h]))).toBe(heights)
  expect(questionFieldSubject(input).revision).toBe(subject.revision)
})

test('angle studies group by a property of the anchors and nothing else; the interrogative is read mechanically from the words', () => {
  expect([interrogativeOf('Where do the problems surface?'), interrogativeOf('What challenges do the requests share?'), interrogativeOf('Does a report find everything tagged for it?'), interrogativeOf('why participants were leaving'), interrogativeOf('the institution’s question')]).toEqual(['where', 'what', 'whether', 'why', 'unstated'])
  const model = questionFieldModel(questionFieldSubject(input), spiral)
  for (const study of ['interrogative', 'examines'] as const) {
    const key = (item: (typeof model.investigations)[number]) => study === 'interrogative' ? item.interrogative : item.examines!
    const around = [...model.investigations].sort((a, b) => a.angles[study] - b.angles[study])
    // Works sharing the property sit in one unbroken run, and each run's works keep the alphabetical order of their addresses.
    const runs = around.map(key).filter((value, i, all) => i === 0 || value !== all[i - 1])
    expect(new Set(runs).size, study).toBe(runs.length)
    for (const value of new Set(runs)) { const run = around.filter(item => key(item) === value).map(item => item.slug); expect(run).toEqual([...run].sort()) }
    // Each angle is one of the same evenly spaced places; the study moves no work up or down.
    const step = 2 * Math.PI / (model.investigations.length + new Set(runs).size)
    for (const item of model.investigations) expect(Math.abs(((item.angles[study] - .35) / step) - Math.round((item.angles[study] - .35) / step))).toBeLessThan(1e-9)
  }
  expect(model.investigations.find(item => item.slug === 'telematics')!.interrogative).toBe('why')
  expect(model.investigations.filter(item => item.interrogative === 'what').map(item => item.slug)).toEqual(['brand-research', 'enterprise-ai', 'knowledge-binder'])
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
// The static fallback is present while the lazily imported renderer mounts.
const live = (page: Page) => expect(figure(page)).toHaveAttribute('data-mode', 'live', { timeout: 12_000 })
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
const works = async (page: Page) => (await labels(page)).filter(box => !box.id.startsWith('zone-')).map(box => box.id).sort()
async function labelsFit(page: Page, what: string) {
  const stage = (await page.locator('.pc-spiral-stage').boundingBox())!, boxes = await labels(page)
  for (const box of boxes) {
    expect(box.height, `${what} ${box.id}`).toBeGreaterThanOrEqual(44)
    expect(box.left, `${what} ${box.id}`).toBeGreaterThanOrEqual(stage.x - .5); expect(box.right, `${what} ${box.id}`).toBeLessThanOrEqual(stage.x + stage.width + .5)
  }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) expect(Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1, `${what}: ${a.id} and ${b.id}`).toBe(false)
}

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
      for (const investigation of fieldInvestigations) {
        await expect(reading.locator(`a[href="${casePath(investigation.slug)}"]`).first()).toBeVisible()
        const section = reading.locator(`section[aria-labelledby="pc-qf-thread-${investigation.slug}"]`)
        await expect(section.locator(':scope > ol > li')).toHaveCount(investigation.elements.length)
        for (const element of investigation.elements) await expect(section.locator(`#pc-qf-${element.id}`)).toContainText(element.label)
      }
      for (const question of perspectives) await expect(reading).toContainText(question.label)
      for (const source of ['work', 'interpretation', 'generative'] as const) await expect(reading.getByText(copy.source[source], { exact: true })).toHaveCount(perspectives.filter(item => item.source === source).length)
      // Each work's anchor is said to be a present anchor, and its historical originating question unrecorded: a limit of documentation.
      await expect(reading.getByText(copy.historical, { exact: false })).toHaveCount(fieldInvestigations.length)
      await expect(reading.getByText(copy.anchorLine, { exact: false })).toHaveCount(fieldInvestigations.length)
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
    expect(svg.length).toBeLessThan(300_000)
  }
})

/**
 * The live figure, split so that each test stays well inside the default timeout on every engine: WebKit in CI ran
 * the single earlier test in 29.1s and then timed out at 30s on identical code. No assertion is dropped.
 */
async function openLive(browser: Browser, viewport: { width: number; height: number }) {
  const opened = await open(browser, { viewport })
  await opened.page.goto(`${origin}${route}`)
  await live(opened.page)
  await hold(opened.page)
  return opened
}
test('the reordered paths leave room for all nine work labels and all three domains across narrow layouts', async ({ browser }) => {
  const { context, page } = await open(browser, { viewport: { width: 320, height: 700 }, reducedMotion: 'reduce' })
  try {
    await page.goto(origin + route)
    await live(page)
    await button(page, /^Reading order/).click()
    for (const width of [320, 360, 375, 390, 412, 430, 640, 660, 768]) {
      await page.setViewportSize({ width, height: 700 })
      await expect.poll(async () => (await labels(page)).length).toBe(12)
      await expect(async () => {
        await labelsFit(page, 'reading at ' + width)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      }).toPass({ timeout: 4000 })
    }
  } finally { await context.close() }
})

for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  test(`live at ${viewport.width}: four arrangements as pressed buttons that redraw over nine works; labels of at least 44px, inside the stage and apart; a thread numbers its elements`, async ({ browser }) => {
    const { context, page, errors } = await openLive(browser, viewport)
    try {
      const frames = new Set<string>()
      for (const mode of fieldModes) {
        await button(page, new RegExp(`^${copy.modes[mode].label}`)).click()
        await expect(button(page, new RegExp(`^${copy.modes[mode].label}`))).toHaveAttribute('aria-pressed', 'true')
        await expect(figure(page)).toHaveAttribute('data-arrangement', mode)
        await expect(page.locator('.pc-spiral-detail')).toHaveText(copy.modes[mode].detail)
        frames.add(await frame(page))
        await labelsFit(page, mode)
        if (mode === 'reading' || mode === 'question') expect(await works(page)).toEqual(fieldInvestigations.map(item => item.slug).sort())
        if (mode === 'thread') {
          const followed = fieldInvestigations.find(item => item.slug === 'accessibility-ai')!
          await button(page, caseNames[followed.slug]).click()
          await expect(page.locator('.pc-qf-thread > li')).toHaveCount(followed.elements.length)
          expect(await works(page)).toEqual([followed.slug])
          await expect(page.locator('.pc-qf-step:visible')).toHaveCount(followed.elements.reduce((sum, element) => sum + element.domains.length, 0))
        }
        if (mode === 'visitor') {
          const question = perspectives.find(item => item.id === 'measure-misses')!
          await button(page, new RegExp(question.label.replace('?', '\\?'))).click()
          await expect(page.locator('.pc-qf-visitor')).toContainText(question.label)
          await expect(page.locator('.pc-qf-visitor')).toContainText(copy.source.generative)
          expect(await works(page)).toEqual([...new Set(question.relevant.map(item => item.slug))].sort())
          await labelsFit(page, 'visitor')
        }
      }
      expect(frames.size).toBe(fieldModes.length)
      // The links are real: native navigation to the case study.
      await button(page, new RegExp(`^${copy.modes.question.label}`)).click()
      await expect(page.locator(`.pc-spiral-points a[href="${casePath('claims-operations')}"]`)).toHaveText(caseNames['claims-operations'])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  })

  test(`live at ${viewport.width}: each scope view redraws one followed work; emphasis offers its questions; labels still fit`, async ({ browser }) => {
    const { context, page, errors } = await openLive(browser, viewport)
    try {
      const followed = fieldInvestigations.find(item => item.slug === 'enterprise-ai')!
      await button(page, new RegExp(`^${copy.modes.thread.label}`)).click()
      await button(page, caseNames[followed.slug]).click()
      const scoped = new Set<string>()
      for (const scope of scopeViews) { await button(page, copy.scopes[scope].label).click(); await expect(figure(page)).toHaveAttribute('data-scope', scope); scoped.add(await frame(page)) }
      expect(scoped.size).toBe(scopeViews.length)
      const emphasize = page.locator('.pc-spiral-console fieldset', { hasText: copy.emphasisLegend }).getByRole('button')
      await expect(emphasize).toHaveCount(followed.elements.filter(element => element.kind === 'question').length)
      const before = await frame(page)
      await emphasize.last().click()
      expect(await frame(page)).not.toBe(before)
      await labelsFit(page, 'thread, emphasis')
      expect(errors).toEqual([])
    } finally { await context.close() }
  })

  test(`live at ${viewport.width}: each angle study redraws with labels apart; the first four, as reviewed, are one choice away`, async ({ browser }) => {
    const { context, page, errors } = await openLive(browser, viewport)
    try {
      await button(page, new RegExp(`^${copy.modes.question.label}`)).click()
      const angled = new Set<string>()
      for (const angle of angleStudies) { await button(page, copy.angles[angle].label).click(); await expect(figure(page)).toHaveAttribute('data-angle', angle); await page.waitForTimeout(150); angled.add(await frame(page)); await labelsFit(page, `angle ${angle}`) }
      expect(angled.size).toBe(angleStudies.length)
      await button(page, copy.sets.four).click()
      await expect(figure(page)).toHaveAttribute('data-set', 'four')
      expect(await works(page)).toEqual([...firstFour].sort())
      await labelsFit(page, 'four')
      await button(page, copy.sets.nine).click()
      await expect(figure(page)).toHaveAttribute('data-set', 'nine')
      expect(await works(page)).toEqual(fieldInvestigations.map(item => item.slug).sort())
      expect(errors).toEqual([])
    } finally { await context.close() }
  })
}

test('a visitor’s own question stays on the page: shown as text, brings forward only the chosen works, and is never stored, counted or sent', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    await live(page)
    await hold(page)
    await button(page, new RegExp(`^${copy.modes.visitor.label}`)).click()
    const apply = button(page, copy.local.apply)
    await expect(apply).toBeDisabled()
    const storage = await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])
    const requests: string[] = []
    page.on('request', request => requests.push(request.url()))
    const words = '<img src=x onerror="window.__pwned=1"> What connects onboarding and reporting?'
    await page.getByLabel(copy.local.label).fill(words)
    for (const slug of ['knowledge-binder', 'knowledge-publishing']) await page.locator('.pc-qf-works').getByLabel(caseNames[slug]).check()
    await apply.click()
    await expect(page.locator('.pc-qf-visitor')).toContainText(copy.source.yours)
    await expect(page.locator('.pc-qf-visitor')).toContainText(words)
    await expect(page.locator('.pc-qf-visitor img, .pc-spiral-inspector img')).toHaveCount(0)
    expect(await page.evaluate(() => (window as unknown as { __pwned?: number }).__pwned)).toBeUndefined()
    expect(await works(page)).toEqual(['knowledge-binder', 'knowledge-publishing'])
    await expect(page.locator('.pc-spiral-inspector')).toContainText(copy.local.chosen)
    await labelsFit(page, 'your question')
    // Nothing leaves the page and nothing is kept: no request, no storage, no cookie.
    await page.waitForTimeout(400)
    expect(requests).toEqual([])
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual(storage)
    expect(await page.content()).not.toContain('What connects onboarding and reporting?</script>')
    // Reloading clears it.
    await page.reload()
    await live(page)
    await button(page, new RegExp(`^${copy.modes.visitor.label}`)).click()
    await expect(page.locator('.pc-qf-visitor')).not.toContainText(words)
    await expect(page.getByLabel(copy.local.label)).toHaveValue('')
    expect(errors).toEqual([])
  } finally { await context.close() }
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
