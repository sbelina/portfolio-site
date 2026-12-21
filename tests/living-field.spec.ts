import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkSnapshot, observe, signal, snapshot, statedLinks, type Snapshot } from '../src/construction/system'
import { COMPOSITION, DETAIL, FIELD_SEED, conditionsFrom, destinationPositions, fieldModel, livingFieldSubject, neutralConditions, placeLabels, renderField, renderPoints, restView, stageFor, type FieldSink, type FieldView } from '../src/construction/living-field'
import { fieldCopy, fieldDestinations, fieldLensIds, lensDetail, statedMemberships } from '../src/content/landing-field'
import { atlasDescription, foundationPages, menuDestinations, workCollectionDescription } from '../src/content/site-map'
import { conditionsUrl, describeObservation, parseConditions } from '../src/design/living-field-weather'
import { FIELD_BUDGET, nextStep, overBudget } from '../src/design/living-field-canvas'
import { handleConditions, type ConditionsDeps } from '../worker/conditions'

/**
 * The homepage's living field (PC-EX-01 living-field candidate, integrated 13 December 2026;
 * docs/codex/DEC-13-LIVING-FIELD.md). Pure checks first: the destinations come from the route registry with their ids,
 * the only stated relationship is navigation membership, the subject is an immutable system-language snapshot and the
 * view is ephemeral, the labels never overlap, and the weather route is bounded and private. Then the page itself, at
 * 1440 and 375, against the production build behind the Worker: still and list first, live once loaded; keyboard,
 * touch, pause, suspension, failure, low data, restoration, weather failure and privacy.
 */
const origin = 'http://127.0.0.1:4175'
// The original entrance remains directly exercisable, with its own static fallback.
const entrance = origin + '/system/compositions/living-field/'
const caseCount = 9
const order = ['investigations', 'practice', 'writing', 'observatory', 'about', 'collaborate', 'contact', 'atlas']

// ── Content and identity ─────────────────────────────────────────────────────────────────────────────────────────

test('the destinations are the menu and one section member, with their ids, addresses and approved descriptions', () => {
  const destinations = fieldDestinations(caseCount)
  expect(destinations.map(destination => destination.id)).toEqual(order)
  expect(destinations.slice(0, menuDestinations.length).map(({ id, href, label }) => ({ id, href, label }))).toEqual(menuDestinations.map(({ id, href, label }) => ({ id, href, label })))
  expect(destinations.at(-1)).toMatchObject({ id: 'atlas', href: '/lab/atlas/', label: 'Atlas of Inquiry', experimental: true, description: atlasDescription })
  expect(destinations.filter(destination => destination.experimental).map(destination => destination.id)).toEqual(['observatory', 'atlas'])
  // Each description is the page's own approved search description; nothing is written for the field.
  const described = Object.fromEntries(destinations.map(destination => [destination.id, destination.description]))
  expect(described.investigations).toBe(workCollectionDescription(caseCount))
  expect(described.practice).toBe(foundationPages.practice.description)
  expect(described.collaborate).toBe(foundationPages.work.description)
  expect(described.observatory).toBe(foundationPages.observatory.description)
})

test('only navigation membership is stated, in its direction; everything else in the field is art', () => {
  const destinations = fieldDestinations(caseCount)
  const stated = statedMemberships(destinations)
  expect(stated).toEqual([{ from: 'observatory', to: 'atlas', kind: 'contains', rationale: 'Atlas of Inquiry is one of the Experiments pages.' }])
  const subject = livingFieldSubject(destinations, stated)
  expect(statedLinks(subject).map(({ from, to, kind, evidence }) => ({ from, to, kind, evidence }))).toEqual([{ from: 'observatory', to: 'atlas', kind: 'contains', evidence: 'schematic' }])
  // Every other link is the model's own membership, marked as art; every geometric signal is art.
  expect(subject.links.filter(link => link.space !== 'semantic').every(link => link.space === 'simulated' && link.evidence === 'artistic')).toBe(true)
  for (const entity of subject.entities) for (const [key, value] of Object.entries(entity.signals)) {
    if (entity.kind === 'destination' && key === 'href') expect(value).toMatchObject({ evidence: 'schematic', sources: ['site-map'] })
    else expect(value.evidence, `${entity.id}.${key}`).toBe('artistic')
  }
  // What a reader is told says the same: the stated link by name, the rest as art.
  expect(lensDetail('relationships', stated)).toContain('Atlas of Inquiry is one of the Experiments pages.')
  expect(lensDetail('relationships', stated)).toContain('The curved trajectories are art.')
  expect(lensDetail('relationships', [])).toContain('No relationship between these destinations is stated.')
  expect(fieldCopy.label(destinations.length)).toBe('FIG · Living systems, 8 destinations marked · an expressive model, not data')
  // Fails closed on a destination without a place, or a relationship that leaves the field.
  expect(() => livingFieldSubject([...destinations, { id: 'elsewhere', href: '/elsewhere/' }], stated)).toThrow(/no place in the field/)
  expect(() => livingFieldSubject(destinations, [{ ...stated[0], to: 'elsewhere' }])).toThrow(/outside the field/)
})

test('the subject is an immutable snapshot with a content revision; observations make a new revision, never an edit', () => {
  const destinations = fieldDestinations(caseCount), stated = statedMemberships(destinations)
  const subject = livingFieldSubject(destinations, stated)
  expect(checkSnapshot(subject)).toEqual([])
  expect(livingFieldSubject(destinations, stated).revision).toBe(subject.revision)
  expect(subject.entities.filter(entity => entity.kind === 'filament')).toHaveLength(3 * 68)
  expect(Object.isFrozen(subject) && Object.isFrozen(subject.entities) && Object.isFrozen(subject.entities[0].signals)).toBe(true)
  expect(() => { (subject.entities as Snapshot['entities'][number][]).push(subject.entities[0]) }).toThrow()
  // The checks fail closed.
  const tampered = { ...subject, revision: '00000000' }
  expect(checkSnapshot(tampered)).toContain('the revision does not match the content')
  const draft = { id: 'probe', parent: null, branch: 'probe', entities: [{ id: 'a', kind: 'thing', signals: {} }, { id: 'b', kind: 'thing', signals: {} }] }
  expect(() => snapshot({ ...draft, links: [{ id: 'l', from: 'a', to: 'b', kind: 'contains', space: 'semantic', evidence: 'artistic', rationale: 'art' }] })).toThrow(/cannot be artistic/)
  expect(() => snapshot({ ...draft, links: [{ id: 'l', from: 'a', to: 'c', kind: 'contains', space: 'semantic', evidence: 'schematic', rationale: 'x' }] })).toThrow(/does not resolve/)
  expect(() => snapshot({ ...draft, links: [{ id: 'l', from: 'a', to: 'b', kind: 'contains', space: 'semantic', evidence: 'schematic', rationale: ' ' }] })).toThrow(/why it exists/)
  expect(() => snapshot({ ...draft, entities: [...draft.entities, { id: 'a', kind: 'thing', signals: {} }], links: [] })).toThrow(/duplicate entity/)
  expect(() => snapshot({ ...draft, entities: [{ id: 'a', kind: 'thing', signals: { t: signal(1, 'C', 'observed') } }], links: [] })).toThrow(/names its sources/)
  // An observation: a child revision on the same branch; the parent is untouched.
  const reading = observe(subject, 'environment', 'temperature', signal(-3, '°C', 'observed', ['https://api.weather.gov/stations/KMSN/observations/latest']))
  expect(reading.parent).toBe(subject.revision)
  expect(reading.revision).not.toBe(subject.revision)
  expect(subject.entities[0].signals.temperature).toBeUndefined()
  expect(() => observe(subject, 'environment', 'temperature', signal(-3, '°C', 'artistic'))).toThrow()
})

test('the view is ephemeral: drawing frames never touches the model or the subject, and a frame is deterministic', () => {
  const destinations = fieldDestinations(caseCount), stated = statedMemberships(destinations)
  const subject = livingFieldSubject(destinations, stated), model = fieldModel(subject)
  const filaments = model.filaments.slice(), dust = model.dust.slice()
  const stage = stageFor(1440, 960, 'wide', { left: 817, top: 0, right: 1411, bottom: 670 })
  const record = (view: FieldView) => {
    let hash = 0
    const mix = (...values: number[]) => { for (const value of values) hash = Math.imul(hash ^ Math.round(value * 1000), 16777619) >>> 0 }
    const sink: FieldSink = { haze: (x, y, r, tone, a) => mix(1, x, y, r, tone, a), dot: (x, y, r, tone, a) => mix(2, x, y, r, tone, a), line: (xy, n, tone, w, a) => { mix(3, n, tone, w, a); for (let i = 0; i < 2 * n; i++) mix(xy[i]) }, glow: (x, y, on) => mix(4, x, y, on ? 1 : 0) }
    renderField(model, view, stage, sink)
    renderPoints(model, view, destinationPositions(model, view, stage), new Map(), null, sink)
    return hash
  }
  const views: FieldView[] = fieldLensIds.flatMap(lens => [0, 3.7, 41].map(t => ({ ...restView, lens, t, conditions: conditionsFrom({ temperatureC: -3, humidityPercent: 78, windKmh: 14 }) })))
  const first = views.map(record), second = views.map(record)
  expect(second).toEqual(first)
  // Time changes the frame in every lens.
  for (let i = 0; i < first.length; i += 3) expect(new Set(first.slice(i, i + 3)).size).toBe(3)
  expect(model.filaments).toEqual(filaments); expect(model.dust).toEqual(dust)
  expect(Object.isFrozen(restView)).toBe(true)
  expect(model.revision).toBe(subject.revision)
  expect(FIELD_SEED).toBe(7171)
  // Light detail draws less of the same field.
  expect(DETAIL.light.ambient).toBeLessThan(DETAIL.full.ambient)
})

test('labels never overlap and stay inside the field, at 1440 and 375, through a minute of motion and every turn', () => {
  const destinations = fieldDestinations(caseCount), model = fieldModel(livingFieldSubject(destinations, statedMemberships(destinations)))
  // Label boxes as the stylesheet makes them: 44px tall, about 7.5px a character plus the dot and padding.
  const sizes = new Map(destinations.map(destination => [destination.id, { width: Math.round(destination.label.length * 7.5 + 44), height: 44 }]))
  for (const [composition, width, height, region] of [['wide', 1440, 967, { left: 817, top: 0, right: 1411, bottom: 664 }], ['narrow', 375, 450, { left: 0, top: 0, right: 375, bottom: 450 }]] as const) {
    const stage = stageFor(width, height, composition, region)
    const bounds = { left: region.left + 8, top: region.top + 8, right: region.right - 8, bottom: region.bottom - 8 }
    for (let t = 0; t <= 60; t += .5) for (const yaw of [-.08, .9, 2.4]) {
      const view = { ...restView, t, yaw }
      const placed = placeLabels(destinationPositions(model, view, stage), sizes, bounds)
      const boxes = [...placed].map(([id, [x, y]]) => ({ id, x, y, ...sizes.get(id)! }))
      for (const box of boxes) {
        expect(box.x - box.width / 2, `${composition} ${box.id} t=${t}`).toBeGreaterThanOrEqual(bounds.left - .5)
        expect(box.x + box.width / 2, `${composition} ${box.id} t=${t}`).toBeLessThanOrEqual(bounds.right + .5)
        expect(box.y - box.height / 2).toBeGreaterThanOrEqual(bounds.top - .5)
        expect(box.y + box.height / 2).toBeLessThanOrEqual(bounds.bottom + .5)
      }
      for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
        const apart = Math.abs(a.x - b.x) >= (a.width + b.width) / 2 || Math.abs(a.y - b.y) >= (a.height + b.height) / 2
        expect(apart, `${composition} ${a.id} and ${b.id} overlap at t=${t}, yaw=${yaw}`).toBe(true)
      }
    }
  }
  // A held label (pointed at or focused) keeps its place, so the target never moves under the pointer.
  const stage = stageFor(375, 450, 'narrow')
  const held = new Map([['practice', [120, 200] as const]])
  expect(placeLabels(destinationPositions(model, { ...restView, t: 17 }, stage), sizes, { left: 0, top: 0, right: 375, bottom: 450 }, held).get('practice')).toEqual([120, 200])
  expect(COMPOSITION.wide.x).toBeGreaterThan(.5)
})

test('weather is an artistic encoding with bounds; a missing value keeps the field’s own', () => {
  expect(conditionsFrom(null)).toEqual(neutralConditions)
  expect(conditionsFrom({ temperatureC: null, humidityPercent: null, windKmh: null })).toEqual(neutralConditions)
  const cold = conditionsFrom({ temperatureC: -60, humidityPercent: 140, windKmh: 400 })
  expect(cold).toEqual({ temp: 0, humidity: 1, wind: 1.5 })
  expect(conditionsFrom({ temperatureC: 20, humidityPercent: null, windKmh: 0 })).toEqual({ temp: .75, humidity: neutralConditions.humidity, wind: 0 })
})

test('the frame budget steps down in order: fewer pixels, then light detail, then a pause', () => {
  expect(nextStep(1.5, 'full')).toBe('density')
  expect(nextStep(1, 'full')).toBe('detail')
  expect(nextStep(1, 'light')).toBe('pause')
  const full = FIELD_BUDGET.window * FIELD_BUDGET.frameMs
  // A full window is judged by its median.
  expect(overBudget(Array(FIELD_BUDGET.window - 1).fill(20))).toBeNull()
  expect(overBudget(Array(FIELD_BUDGET.window).fill(FIELD_BUDGET.frameMs + 1))).toBe(true)
  expect(overBudget(Array(FIELD_BUDGET.window).fill(16))).toBe(false)
  // A very slow device is judged as soon as a few frames take as long as a full window would.
  expect(overBudget(Array(FIELD_BUDGET.early - 1).fill(full))).toBeNull()
  expect(overBudget(Array(FIELD_BUDGET.early).fill(full / FIELD_BUDGET.early))).toBe(true)
  expect(overBudget(Array(FIELD_BUDGET.early).fill(full / FIELD_BUDGET.early - 1))).toBeNull()
  // One long frame among quick ones is a hiccup, not a slow device: judged early, by the median, and kept.
  expect(overBudget([16, full, 16])).toBe(false)
})

// ── The weather route (worker/conditions.ts) and its client ──────────────────────────────────────────────────────

const observationBody = (overrides: Record<string, unknown> = {}) => ({ properties: {
  timestamp: '2026-12-13T03:53:00+00:00',
  temperature: { unitCode: 'wmoUnit:degC', value: -3.04 }, relativeHumidity: { unitCode: 'wmoUnit:percent', value: 78.31 }, windSpeed: { unitCode: 'wmoUnit:km_h-1', value: 14.04 },
  ...overrides,
} })
/** A stand-in for api.weather.gov: answers by path, records every request, and can be made to fail. */
function upstream(routes: Record<string, { status?: number; body: unknown } | 'timeout'>) {
  const calls: { url: string; headers: Headers }[] = []
  const store = new Map<string, Response>()
  const deps: ConditionsDeps & { calls: typeof calls } = {
    calls,
    now: () => Date.parse('2026-12-13T04:00:00Z'),
    cache: { match: async (key: RequestInfo | URL) => store.get(String(key instanceof Request ? key.url : key))?.clone(), put: async (key: RequestInfo | URL, value: Response) => { store.set(String(key instanceof Request ? key.url : key), value) } } as ConditionsDeps['cache'],
    fetch: (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input), path = url.replace('https://api.weather.gov/', '')
      calls.push({ url, headers: new Headers(init?.headers) })
      const route = routes[path]
      if (route === 'timeout') throw new DOMException('The operation was aborted due to timeout', 'TimeoutError')
      if (!route) return new Response('{}', { status: 404 })
      return new Response(typeof route.body === 'string' ? route.body : JSON.stringify(route.body), { status: route.status ?? 200 })
    }) as typeof fetch,
  }
  return deps
}
const ask = (query: string, deps: ConditionsDeps, method = 'GET') => handleConditions(new Request(`https://producingcuriosity.com/api/conditions${query}`, { method }), deps)

test('Madison: one observation, normalized and rounded, publicly cacheable, from a generic client', async () => {
  const deps = upstream({ 'stations/KMSN/observations/latest': { body: observationBody() } })
  const response = await ask('?place=madison', deps)
  expect(response.status).toBe(200)
  expect(response.headers.get('Cache-Control')).toBe('public, max-age=300')
  expect(await response.json()).toEqual({ status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78.3, windKmh: 14, source: 'https://api.weather.gov/stations/KMSN/observations/latest' })
  expect(deps.calls.map(call => call.url)).toEqual(['https://api.weather.gov/stations/KMSN/observations/latest'])
  expect(deps.calls[0].headers.get('User-Agent')).toBe('living-field-weather/1.0')
  // The edge cache answers the next visit; NWS is not asked again.
  await ask('?place=madison', deps)
  expect(deps.calls).toHaveLength(1)
  // HEAD answers the same, with no body; other methods are refused.
  const head = await ask('?place=madison', deps, 'HEAD')
  expect(head.status).toBe(200); expect(await head.text()).toBe('')
  for (const method of ['POST', 'PUT', 'DELETE']) expect((await ask('?place=madison', deps, method)).status).toBe(405)
})

test('a value in another unit, or none at all, is null; nothing usable is unavailable; an old reading says so', async () => {
  const fahrenheit = await (await ask('?place=madison', upstream({ 'stations/KMSN/observations/latest': { body: observationBody({ temperature: { unitCode: 'wmoUnit:degF', value: 27 } }) } }))).json()
  expect(fahrenheit).toMatchObject({ status: 'observed', temperatureC: null, humidityPercent: 78.3 })
  const empty = await ask('?place=madison', upstream({ 'stations/KMSN/observations/latest': { body: observationBody({ temperature: { unitCode: 'wmoUnit:degC', value: null }, relativeHumidity: {}, windSpeed: null }) } }))
  expect(empty.status).toBe(503); expect(empty.headers.get('Cache-Control')).toBe('no-store')
  expect(await empty.json()).toEqual({ status: 'unavailable', place: 'Madison' })
  const old = await (await ask('?place=madison', upstream({ 'stations/KMSN/observations/latest': { body: observationBody({ timestamp: '2026-12-12T20:00:00+00:00' }) } }))).json()
  expect(old.stale).toBe(true)
})

test('upstream failures, timeouts and oversized or malformed answers leave the field its own conditions', async () => {
  for (const route of ['timeout', { status: 500, body: {} }, { body: 'not json' }, { body: 'x'.repeat(200_001) }, { body: { properties: { timestamp: 'never' } } }] as const) {
    const response = await ask('?place=madison', upstream({ 'stations/KMSN/observations/latest': route }))
    expect(response.status, JSON.stringify(route).slice(0, 40)).toBe(503)
    expect(await response.json()).toEqual(expect.objectContaining({ status: 'unavailable' }))
  }
})

test('a shared location: exact formats, rounded to about a kilometer, private, never echoed, unsupported outside coverage', async () => {
  const deps = upstream({
    'points/43.07,-89.38': { body: { properties: { observationStations: 'https://api.weather.gov/gridpoints/MKX/37,63/stations' } } },
    'gridpoints/MKX/37,63/stations': { body: { features: [{ properties: { stationIdentifier: 'KMSN' } }] } },
    'stations/KMSN/observations/latest': { body: observationBody() },
  })
  const response = await ask('?lat=43.07&lon=-89.38', deps)
  expect(response.status).toBe(200)
  expect(response.headers.get('Cache-Control')).toBe('private, max-age=300')
  const text = await response.text()
  expect(JSON.parse(text)).toMatchObject({ status: 'observed', place: 'Your area', station: 'KMSN' })
  expect(text).not.toMatch(/43\.07|89\.38/)
  expect(deps.calls.map(call => call.url)).toEqual(['https://api.weather.gov/points/43.07,-89.38', 'https://api.weather.gov/gridpoints/MKX/37,63/stations', 'https://api.weather.gov/stations/KMSN/observations/latest'])
  // More precision than two decimals, out-of-range values, extra or missing parameters: refused, before any request.
  const strict = upstream({})
  for (const query of ['?lat=43.0748&lon=-89.38', '?lat=91&lon=0', '?lat=0&lon=181', '?lat=43.07', '?lat=43.07&lon=-89.38&id=1', '?place=madison&lat=1&lon=1', '?place=elsewhere', '', '?lat=4e1&lon=0']) {
    const refused = await ask(query, strict)
    expect(refused.status, query).toBe(400)
    expect(refused.headers.get('Cache-Control')).toBe('no-store')
  }
  expect(strict.calls).toEqual([])
  // Outside NWS coverage (a 404 for the point), a station list elsewhere, or a malformed station: unsupported, not someone else's weather.
  expect(await (await ask('?lat=48.85&lon=2.35', upstream({}))).json()).toEqual({ status: 'unsupported', place: 'Your area' })
  const elsewhere = upstream({ 'points/40.00,-90.00': { body: { properties: { observationStations: 'https://example.org/stations' } } } })
  expect(await (await ask('?lat=40&lon=-90', elsewhere)).json()).toEqual({ status: 'unsupported', place: 'Your area' })
  expect(elsewhere.calls).toHaveLength(1)
  const malformed = upstream({ 'points/40.00,-90.00': { body: { properties: { observationStations: 'https://api.weather.gov/x/stations' } } }, 'x/stations': { body: { features: [{ properties: { stationIdentifier: '../../evil' } }] } } })
  expect(await (await ask('?lat=40&lon=-90', malformed)).json()).toEqual({ status: 'unsupported', place: 'Your area' })
})

test('the browser rounds a location before it leaves, and trusts only a well-formed answer', () => {
  expect(conditionsUrl({ place: 'madison' })).toBe('/api/conditions?place=madison')
  expect(conditionsUrl({ lat: 43.0747612, lon: -89.3837613 })).toBe('/api/conditions?lat=43.07&lon=-89.38')
  expect(conditionsUrl({ lat: -0.004, lon: 0.005 })).toMatch(/^\/api\/conditions\?lat=-?0\.00&lon=0\.01$/)
  const good = { status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78.3, windKmh: 14, source: 'x' }
  const parsed = parseConditions(good)
  expect(parsed).toMatchObject({ status: 'observed', station: 'KMSN', observation: { temperatureC: -3, humidityPercent: 78.3, windKmh: 14 } })
  if (parsed.status === 'observed') expect(describeObservation(parsed)).toBe('Madison · NWS observation, station KMSN, 2026-12-13 03:53 UTC · −3 °C')
  for (const bad of [null, 'observed', {}, { ...good, station: '<b>' }, { ...good, temperatureC: '3' }, { ...good, observedAt: 'soon' }, { ...good, stale: 'no' }, { ...good, windKmh: Number.NaN }]) expect(parseConditions(bad).status).toBe('unavailable')
  expect(parseConditions({ status: 'unsupported' })).toEqual({ status: 'unsupported' })
})

test('the Worker routes /api/conditions: bad questions are refused without reaching NWS', async ({ request }) => {
  expect((await request.get(`${origin}/api/conditions?place=nowhere`)).status()).toBe(400)
  expect((await request.get(`${origin}/api/conditions?lat=1.234&lon=2`)).status()).toBe(400)
  expect((await request.post(`${origin}/api/conditions?place=madison`)).status()).toBe(405)
})

// ── The page ─────────────────────────────────────────────────────────────────────────────────────────────────────

const observed = { status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78, windKmh: 14, source: 'https://api.weather.gov/stations/KMSN/observations/latest' }
/** A page on the production build, with the weather route answered locally (never NWS) and every request recorded. */
async function open(browser: Browser, options: BrowserContextOptions & { weather?: (url: URL) => { status: number; body: unknown } | 'abort' } = {}) {
  const { weather = () => ({ status: 200, body: observed }), ...contextOptions } = options
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...contextOptions })
  const asked: URL[] = [], requests: string[] = [], errors: string[] = []
  await context.route('**/api/conditions**', route => {
    const url = new URL(route.request().url()); asked.push(url)
    const answer = weather(url)
    return answer === 'abort' ? route.abort() : route.fulfill({ status: answer.status, contentType: 'application/json', body: JSON.stringify(answer.body) })
  })
  const page = await context.newPage()
  page.on('request', request => requests.push(request.url()))
  page.on('pageerror', error => errors.push(error.message))
  return { context, page, asked, requests, errors }
}
const field = (page: Page) => page.locator('.pc-living')
const live = (page: Page) => expect(field(page)).toHaveAttribute('data-mode', 'live')
const frame = (page: Page) => page.locator('.pc-living-canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
const labelBoxes = (page: Page) => page.locator('.pc-living-points a').evaluateAll(links => links.map(link => { const box = link.getBoundingClientRect(); return { id: (link as HTMLElement).dataset.point!, left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height } }))
/** Pauses the field if it is moving (a slow engine may already have paused it: the frame budget). */
const hold = async (page: Page) => { const button = page.locator('.pc-living-tools button').first(); if (await button.innerText() === 'Pause') await button.click(); await expect(button).toHaveText('Play') }
const moving = async (page: Page) => (await field(page).getAttribute('data-cause')) !== 'frame-budget' && (await page.locator('.pc-living-tools button').first().innerText()) === 'Pause'

test('without JavaScript: the still and a plain list of the same destinations; no canvas, no console', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page } = await open(browser, { viewport, javaScriptEnabled: false })
    try {
      await page.goto(entrance)
      await expect(field(page)).toHaveAttribute('data-mode', 'still')
      const still = page.locator('.pc-living-still')
      await expect(still).toHaveAttribute('src', '/art/living-field-rest.svg')
      await expect(still).toHaveAttribute('alt', fieldCopy.still)
      const list = page.getByRole('navigation', { name: fieldCopy.destinations })
      expect(await list.getByRole('link').evaluateAll(links => links.map(link => [(link as HTMLElement).dataset.point, link.getAttribute('href')]))).toEqual(fieldDestinations(caseCount).map(destination => [destination.id, destination.href]))
      await expect(list.getByRole('link', { name: 'Atlas of Inquiry — experimental' })).toBeVisible()
      await expect(page.locator('.pc-living-canvas')).toHaveCount(0)
      await expect(page.locator('.pc-living-console')).toHaveCount(0)
      await expect(page.locator('figcaption.pc-living-caption')).toHaveText(fieldCopy.label(8))
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    } finally { await context.close() }
  }
  const still = await readFile('dist/art/living-field-rest.svg', 'utf8')
  const destinations = fieldDestinations(caseCount)
  expect(still).toContain(`data-revision="${livingFieldSubject(destinations, statedMemberships(destinations)).revision}"`)
  expect(still.length).toBeLessThan(400_000)
})

for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  test(`${viewport.width}px: live, every label a link of at least 44px, apart from the others and the words, through motion`, async ({ browser }) => {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(entrance)
      await live(page)
      await expect(page.locator('.pc-living-still')).toBeHidden()
      const stage = (await page.locator('.pc-living-stage').boundingBox())!
      const copy = (await page.locator('.pc-hero-copy').boundingBox())!
      const controls = (await page.locator('.pc-living-console').boundingBox())!
      for (let sample = 0; sample < 6; sample++) {
        const boxes = await labelBoxes(page)
        expect(boxes.map(box => box.id)).toEqual(order)
        for (const box of boxes) {
          expect(box.height, box.id).toBeGreaterThanOrEqual(44); expect(box.width, box.id).toBeGreaterThanOrEqual(44)
          expect(box.left, box.id).toBeGreaterThanOrEqual(stage.x - .5); expect(box.right, box.id).toBeLessThanOrEqual(stage.x + stage.width + .5)
          expect(box.top, box.id).toBeGreaterThanOrEqual(stage.y - .5); expect(box.bottom, box.id).toBeLessThanOrEqual(stage.y + stage.height + .5)
          if (viewport.width > 961) {
            expect(box.left, `${box.id} clears the words`).toBeGreaterThanOrEqual(copy.x + copy.width)
            expect(box.bottom, `${box.id} clears the console`).toBeLessThanOrEqual(controls.y)
          }
        }
        for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) {
          const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
          expect(overlap, `${a.id} and ${b.id}, sample ${sample}`).toBe(false)
        }
        await page.waitForTimeout(350)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      // The words keep their place: identity, H1 and the work action in the first screen (390px: professional-alignment.spec.ts).
      if (viewport.width > 961) for (const target of [page.locator('.pc-hero .pc-identity'), page.getByRole('heading', { level: 1 }), page.locator('.pc-hero').getByRole('link', { name: 'See the case studies' })]) {
        const box = (await target.boundingBox())!
        expect(box.y + box.height).toBeLessThanOrEqual(viewport.height)
      }
      expect(errors).toEqual([])
    } finally { await context.close() }
  })
}

test('keyboard: skip past the field, then each destination, the field, and the controls, in reading order', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(entrance)
    await live(page)
    await page.locator('#pc-hero-work a').last().focus()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: fieldCopy.bypass })).toBeFocused()
    for (const id of order) { await page.keyboard.press('Tab'); await expect(page.locator(`[data-point="${id}"]`), id).toBeFocused() }
    await page.keyboard.press('Tab')
    await expect(page.locator('.pc-living-canvas')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Structure' })).toBeFocused()
    // Focusing a destination holds its label still and says what it is.
    const about = page.locator('[data-point="about"]')
    await about.focus()
    const before = await about.boundingBox()
    await page.waitForTimeout(500)
    expect(await about.boundingBox()).toEqual(before)
    await expect(page.locator('.pc-living-inspector')).toContainText('About')
    await expect(page.locator('.pc-living-inspector')).toContainText(foundationPages.about.description)
    await expect(about).toHaveAttribute('aria-describedby', 'pc-living-about-about')
    await expect(page.locator('#pc-living-about-about')).toHaveText(foundationPages.about.description)
    // Arrow keys turn the field and never scroll the page.
    await hold(page)
    const canvas = page.locator('.pc-living-canvas')
    await canvas.focus()
    const still = await frame(page), scroll = await page.evaluate(() => scrollY)
    for (const key of ['ArrowRight', 'ArrowDown']) await page.keyboard.press(key)
    expect(await frame(page)).not.toBe(still)
    expect(await page.evaluate(() => scrollY)).toBe(scroll)
    // Lenses are toggle buttons; the Relationships lens names the one stated relationship.
    await page.getByRole('button', { name: 'Relationships' }).press('Enter')
    await expect(page.getByRole('button', { name: 'Relationships' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: 'Structure' })).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('.pc-living-lens-detail')).toContainText('Atlas of Inquiry is one of the Experiments pages.')
    // The bypass lands on the selected work.
    await page.getByRole('link', { name: fieldCopy.bypass }).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(entrance + '#selected-work')
    // A destination is a real link.
    await page.locator('[data-point="practice"]').focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(`${origin}/practice/`)
  } finally { await context.close() }
})

test('touch at 375px: a tap on a label goes there; the field turns sideways and lets the page scroll vertically', async ({ browser }) => {
  const { context, page } = await open(browser, { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true })
  try {
    await page.goto(entrance)
    await live(page)
    const canvas = page.locator('.pc-living-canvas')
    expect(await canvas.evaluate(element => getComputedStyle(element).touchAction)).toBe('pan-y')
    await canvas.scrollIntoViewIfNeeded()
    await hold(page)
    const box = (await canvas.boundingBox())!, before = await frame(page)
    await canvas.evaluate((element, { x, y }) => {
      const at = (type: string, dx: number) => element.dispatchEvent(new PointerEvent(type, { pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x + dx, clientY: y, bubbles: true }))
      at('pointerdown', 0); at('pointermove', 40); at('pointermove', 90); at('pointerup', 90)
    }, { x: box.x + 30, y: box.y + box.height - 20 })
    expect(await frame(page)).not.toBe(before)
    await page.locator('[data-point="writing"]').tap()
    await expect(page).toHaveURL(`${origin}/writing/`)
  } finally { await context.close() }
})

test('Pause holds the frame and Play resumes; off screen and in a hidden tab nothing is drawn', async ({ browser }) => {
  const { context, page } = await open(browser)
  try {
    await page.goto(entrance)
    await live(page)
    const pause = page.locator('.pc-living-tools button').first()
    if (await moving(page)) {
      const a = await frame(page)
      // The renderer may exhaust its frame budget between the two samples
      // on a slow host. A still frame is valid only with the public pause
      // state and its explanation. A frozen field claiming to play must fail.
      await expect.poll(async () => {
        if (await frame(page) !== a) return true
        return await field(page).getAttribute('data-cause') === 'frame-budget'
          && await pause.innerText() === 'Play'
          && await page.locator('.pc-living-motion').innerText() === fieldCopy.slow
      }, { message: 'render another frame or surface the frame-budget pause' }).toBe(true)
    }
    await hold(page)
    const held = await frame(page); await page.waitForTimeout(400)
    expect(await frame(page)).toBe(held)
    await pause.click()
    await expect(pause).toHaveText('Pause')
    // Scrolled away, the loop stops; the last frame stays.
    await page.locator('#selected-work').scrollIntoViewIfNeeded()
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(200)
    const away = await frame(page); await page.waitForTimeout(400)
    expect(await frame(page), 'off screen').toBe(away)
    await page.evaluate(() => scrollTo(0, 0))
    // Hidden tab: the same.
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')) })
    await page.waitForTimeout(150)
    const hidden = await frame(page); await page.waitForTimeout(400)
    expect(await frame(page), 'hidden tab').toBe(hidden)
  } finally { await context.close() }
})

test('with reduced motion the field never loops: one complete frame, redrawn only by a control', async ({ browser }) => {
  const { context, page } = await open(browser, { reducedMotion: 'reduce' })
  try {
    await page.goto(entrance)
    await live(page)
    await expect(page.getByRole('button', { name: /^(Play|Pause)$/ })).toHaveCount(0)
    await expect(page.locator('.pc-living-motion')).toHaveText(fieldCopy.reduced)
    // The fixed weather response and final font metrics can each legitimately redraw a still.
    // Compare two frames under the same conditions, with both inputs settled.
    await expect(page.locator('.pc-living-weather [role="status"]')).toContainText('station KMSN')
    await page.evaluate(async () => { await document.fonts.ready })
    const edge = await page.locator('canvas.pc-living-canvas').evaluate((canvas: HTMLCanvasElement) =>
      canvas.getContext('2d')!.getImageData(canvas.width - 1, canvas.height - 1, 1, 1).data[3])
    expect(edge).toBe(255)
    const first = await frame(page); await page.waitForTimeout(400)
    expect(await frame(page)).toBe(first)
    await page.getByRole('button', { name: 'Rotate the view' }).click()
    const turned = await frame(page)
    expect(turned).not.toBe(first)
    await page.waitForTimeout(400)
    expect(await frame(page)).toBe(turned)
  } finally { await context.close() }
})

test('a device too slow to draw it steps down, then pauses, and says so; every control still works', async ({ browser }) => {
  // Each step is judged on real frames (about eight with early judgment), and headless WebKit, at a pixel ratio of 2,
  // paints this canvas in software at one or two frames a second: allow it the time, not fewer frames.
  test.setTimeout(75_000)
  const { context, page } = await open(browser)
  try {
    await page.goto(entrance)
    await live(page)
    // From here every clock reading is 60ms after the last: each frame looks slow, whatever this machine is.
    await page.evaluate(() => { let skew = 0; const real = performance.now.bind(performance); performance.now = () => real() + (skew += 60) })
    await expect(field(page)).toHaveAttribute('data-cause', 'frame-budget', { timeout: 45_000 })
    await expect(page.locator('.pc-living-tools button').first()).toHaveText('Play')
    await expect(page.locator('.pc-living-tools select')).toHaveValue('light')
    await expect(page.locator('.pc-living-motion')).toHaveText(fieldCopy.slow)
    await expect(field(page)).toHaveAttribute('data-mode', 'live')
    const before = await frame(page)
    await page.getByRole('button', { name: 'Rotate the view' }).click()
    expect(await frame(page)).not.toBe(before)
  } finally { await context.close() }
})

test('if the renderer cannot load or draw, the still and the list stay, and nothing breaks', async ({ browser }) => {
  for (const failure of ['chunk', 'context'] as const) {
    const { context, page, errors } = await open(browser)
    try {
      if (failure === 'chunk') await page.route(/living-field-canvas[^/]*\.js$/, route => route.abort())
      else await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext })
      await page.goto(entrance)
      await expect(field(page)).toHaveAttribute('data-cause', 'renderer')
      await expect(field(page)).toHaveAttribute('data-mode', 'still')
      await expect(page.locator('.pc-living-still')).toBeVisible()
      await expect(page.getByRole('navigation', { name: fieldCopy.destinations }).getByRole('link')).toHaveCount(order.length)
      await expect(page.locator('.pc-living-canvas')).toHaveCount(0)
      await expect(page.locator('.pc-living-console')).toHaveCount(0)
      expect(errors, failure).toEqual([])
    } finally { await context.close() }
  }
})

test('weather: one same-origin request for Madison; failures fall back; low data asks for nothing', async ({ browser }) => {
  {
    const { context, page, asked, requests } = await open(browser)
    try {
      await page.goto(entrance)
      await live(page)
      await expect(page.locator('.pc-living-weather [role="status"]')).toHaveText('Madison · NWS observation, station KMSN, 2026-12-13 03:53 UTC · −3 °C')
      expect(asked.map(url => url.search)).toEqual(['?place=madison'])
      // Every request the homepage makes stays on this site.
      expect(requests.filter(url => !url.startsWith(origin) && !url.startsWith('data:'))).toEqual([])
    } finally { await context.close() }
  }
  for (const failure of [{ status: 503, body: { status: 'unavailable' } }, 'abort', { status: 200, body: { status: 'observed', station: 'nonsense' } }] as const) {
    const { context, page } = await open(browser, { weather: () => failure })
    try {
      await page.goto(entrance)
      await live(page)
      await expect(page.locator('.pc-living-weather [role="status"]')).toHaveText(fieldCopy.weather.fallback)
    } finally { await context.close() }
  }
  {
    const { context, page, asked } = await open(browser)
    try {
      await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { configurable: true, get: () => ({ saveData: true }) }))
      await page.goto(entrance)
      await live(page)
      await page.waitForTimeout(500)
      expect(asked).toEqual([])
      await expect(page.locator('.pc-living-weather [role="status"]')).toHaveText(fieldCopy.weather.idle)
    } finally { await context.close() }
  }
})

test('a shared location is rounded before it leaves, used for one request, and nothing is stored', async ({ browser, browserName }) => {
  const { context, page, asked } = await open(browser, { permissions: ['geolocation'], geolocation: { latitude: 43.0747612, longitude: -89.3837613 }, weather: url => url.searchParams.has('lat') ? { status: 200, body: { status: 'unsupported', place: 'Your area' } } : { status: 200, body: observed } })
  try {
    await page.goto(entrance)
    await live(page)
    await page.getByRole('button', { name: fieldCopy.weather.local }).click()
    await expect(page.locator('.pc-living-weather [role="status"]')).toHaveText(fieldCopy.weather.unsupported)
    const local = asked.filter(url => url.searchParams.has('lat'))
    expect(local.map(url => url.search)).toEqual(['?lat=43.07&lon=-89.38'])
    expect(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length])).toEqual(['', 0, 0])
    await expect(page.locator('.pc-living-note')).toHaveText(fieldCopy.weather.note)
  } finally { await context.close() }
  // A refused permission is simulated reliably only in Chromium.
  if (browserName !== 'chromium') return
  const refused = await open(browser)
  try {
    await refused.page.goto(entrance)
    await live(refused.page)
    await refused.page.getByRole('button', { name: fieldCopy.weather.local }).click()
    await expect(refused.page.locator('.pc-living-weather [role="status"]')).not.toHaveText(fieldCopy.weather.waiting, { timeout: 10_000 })
    expect(refused.asked.some(url => url.searchParams.has('lat'))).toBe(false)
  } finally { await refused.context.close() }
})

test('restoration: Back returns to a live field, labels placed, at the same scroll position', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    await page.goto(entrance)
    await live(page)
    await page.evaluate(() => scrollTo(0, 260))
    await page.waitForTimeout(150)
    await page.locator('[data-point="contact"]').click()
    await expect(page).toHaveURL(`${origin}/contact/`)
    await page.goBack()
    await live(page)
    await expect(page.locator('.pc-living-canvas')).toHaveCount(1)
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200)
    const boxes = await labelBoxes(page)
    expect(new Set(boxes.map(box => `${Math.round(box.left)},${Math.round(box.top)}`)).size).toBe(order.length)
    expect(errors).toEqual([])
  } finally { await context.close() }
})
