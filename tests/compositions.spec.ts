import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test'
import { compositionPaths } from '../src/public-routes'
import { plainText } from '../src/construction/origination'
import { originStatements } from '../src/content/origination'
import { checkpointContract } from '../src/content/instruments'
import { releaseStore } from '../content/release/cases'
import { fieldInvestigations, perspectives, plainWords } from '../src/content/question-field'

/**
 * The three integrated composition specimens (PC-WD-04 Creative and Experiential Amendment §20, proposed 15 December
 * 2026, for owner review; docs/codex/DEC-15-CREATIVE-AMENDMENT.md). Each is checked for what it must keep, not for how
 * it looks: the same words, the same model and records, no address indexed, nothing added to the published pages.
 */
const origin = 'http://127.0.0.1:4175'
const observed = { status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78, windKmh: 14, source: 'https://api.weather.gov/stations/KMSN/observations/latest' }
async function open(browser: Browser, options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
  await context.route('**/api/conditions**', request => request.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(observed) }))
  const page = await context.newPage(), errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  return { context, page, errors }
}
const words = (text: string) => text.replace(/\s+/g, ' ').trim()
/** WCAG contrast between an element's computed colour and a computed background colour. */
const contrast = (page: Page, selector: string, groundSelector: string) => page.evaluate(([selector, groundSelector]) => {
  const channel = (value: number) => { const c = value / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 }
  const lum = (css: string) => { const [r, g, b] = css.match(/\d+(\.\d+)?/g)!.map(Number); return .2126 * channel(r) + .7152 * channel(g) + .0722 * channel(b) }
  const fg = lum(getComputedStyle(document.querySelector(selector)!).color), bg = lum(getComputedStyle(document.querySelector(groundSelector)!).backgroundColor)
  return (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05)
}, [selector, groundSelector] as const)

// ── Specimen A: the band composed as a whole ────────────────────────────────────────────────────────────────────

test('Specimen A: every composition keeps the H1’s words; equal weight singles out no dimension; optical keeps text contrast; neutral labels are not orange', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 320, height: 640 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}/system/living-spiral/`)
      await expect(page.locator('.pc-spiral')).toHaveAttribute('data-mode', 'live')
      const band = page.locator('.pc-spiral-band'), h1 = page.locator('#pc-spiral-title'), controls = page.locator('.pc-composition')
      const headline = plainText(originStatements['spiral.headline'].text)
      // Disclosure in stages (DEC-15): three whole compositions in view; single properties and construction on request.
      await expect(controls.locator('button:visible')).toHaveCount(3)
      await expect(page.locator('.pc-composition-more')).not.toHaveAttribute('open', /.*/)
      await expect(page.locator('.pc-spiral-studies')).not.toHaveAttribute('open', /.*/)
      for (const preset of ['As built', 'Proposed, introduction in ink', 'Proposed, introduction in orange']) {
        await controls.getByRole('button', { name: preset, exact: true }).click()
        expect(words(await h1.innerText())).toBe(headline)
      }
      // The proposed composition: two phrases set alike, nothing in orange in the H1.
      await controls.getByRole('button', { name: 'Proposed, introduction in ink', exact: true }).click()
      await expect(band).toHaveAttribute('data-material', 'optical')
      await expect(h1.locator('.pc-dimension')).toHaveText(['what exists', 'what else is possible'])
      await expect(h1.locator('.pc-accent, .pc-origin')).toHaveCount(0)
      const weights = await h1.locator('.pc-dimension').evaluateAll(items => items.map(item => getComputedStyle(item).fontWeight))
      expect(new Set(weights).size).toBe(1)
      // The introduction is an exact published statement, in ink here and in orange in the other preset.
      await expect(page.locator('.pc-spiral-copy .pc-origin-lead')).toHaveText('My work begins where existing explanations become insufficient.')
      await expect(page.locator('.pc-spiral-copy .pc-origin-lead .pc-origin')).toHaveCount(0)
      // Optical: the band's ground is the registered ramp anchor, and its text keeps AA contrast on it.
      const ground = await band.evaluate(element => getComputedStyle(element).backgroundColor)
      expect(ground).toBe(await page.evaluate(() => { const probe = document.createElement('span'); probe.style.color = 'var(--ramp-spectral-0)'; document.querySelector('.pc-site')!.append(probe); const value = getComputedStyle(probe).color; probe.remove(); return value }))
      for (const selector of ['#pc-spiral-title', '.pc-spiral-copy .pc-origin-lead', '.pc-identity--neutral']) expect(await contrast(page, selector, '.pc-spiral-band'), selector).toBeGreaterThanOrEqual(4.5)
      // Neutral labels: the identity line is grey, not orange.
      const identity = await page.locator('.pc-identity--neutral').evaluate(element => getComputedStyle(element).color)
      const signal = await band.evaluate(element => { const probe = document.createElement('span'); probe.style.color = 'var(--signal)'; element.append(probe); const value = getComputedStyle(probe).color; probe.remove(); return value })
      expect(identity).not.toBe(signal)
      // The orange preset differs only in the introduction, which is then the admitted origination passage.
      await controls.getByRole('button', { name: 'Proposed, introduction in orange', exact: true }).click()
      await expect(page.locator('.pc-spiral-copy .pc-origin-lead .pc-origin')).toHaveText('My work begins where existing explanations become insufficient.')
      expect(await contrast(page, '.pc-spiral-copy .pc-origin-lead .pc-origin', '.pc-spiral-band')).toBeGreaterThanOrEqual(4.5)
      await expect(page.locator('.pc-composition-changed')).toContainText('4 properties changed together')
      // Back to as built: the published H1, its accent, the instrument material.
      await controls.getByRole('button', { name: 'As built', exact: true }).click()
      await expect(h1.locator('.pc-accent')).toHaveText('possible')
      await expect(band).toHaveAttribute('data-material', 'instrument')
      await expect(page.locator('.pc-composition-changed')).toHaveText('As built: nothing is changed.')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('Specimen A: without JavaScript the band is as built and the controls say so', async ({ browser }) => {
  const { context, page } = await open(browser, { javaScriptEnabled: false })
  try {
    await page.goto(`${origin}/system/living-spiral/`)
    await expect(page.locator('.pc-spiral-band')).toHaveAttribute('data-material', 'instrument')
    await expect(page.locator('#pc-spiral-title .pc-accent')).toHaveText('possible')
    await expect(page.locator('.pc-composition')).toContainText('Without it, the band is shown as built.')
  } finally { await context.close() }
})

// ── Specimen B: the Claims case composed around its distinction ─────────────────────────────────────────────────

const claims = releaseStore.entries.find(entry => entry.slug === 'claims-operations')!

test('Specimen B: noindex; the same approved words as the published case; the instrument states its contract; the limits sit beside what changed; the case page is unchanged', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    const response = await page.goto(`${origin}${compositionPaths.claims}`)
    expect(response?.status()).toBe(200)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await expect(page.locator('.reading-specimen-notice')).toContainText(`revision ${claims.revision}`)
    // The distinction leads its passage; together the two paragraphs are the approved passage, word for word.
    const center = page.locator('#how-i-knew .investigation-center')
    await expect(center).toHaveCount(1)
    // Verify the two representations independently. A DOM text dump includes both.
    await expect(center.locator('.investigation-center-sign')).toHaveAttribute('aria-hidden', 'true')
    await expect(center.locator('.pc-sr-only')).toHaveText('is not')
    const visible = await center.evaluate(element => {
      const copy = element.cloneNode(true) as HTMLElement
      copy.querySelector('.pc-sr-only')?.remove()
      return copy.textContent
    })
    const passage = words(`${visible} ${await center.locator('xpath=../following-sibling::p[1]').textContent()}`)
    expect(passage).toBe(words(plainText(claims.investigation!.relationshipDiscovered!)))
    // The narrowed accent: only the sign keeps it.
    await expect(center.locator('.investigation-center-sign')).toHaveText('≠')
    await expect(center.locator('.pc-turn, .pc-accent')).toHaveCount(0)
    // One field, in order: the lenses, then the instrument with its contract and a labelled result.
    const field = page.locator('.investigation-instruments')
    await expect(field.locator('.investigation-rail')).toHaveCount(2)
    await expect(field.locator('#lenses')).toHaveCount(1)
    await expect(field.locator('.checkpoint .checkpoint-result')).toContainText('In this conceptual model:')
    await expect(field.locator('.checkpoint-result[data-good]')).toHaveCount(0)
    await field.getByText(checkpointContract.title).click()
    await expect(field.locator('.checkpoint-contract dt')).toHaveText(checkpointContract.rows.map(([term]) => term))
    // The decision's own "Not established" limits, beside what changed, in its words.
    const unproven = claims.investigation!.decision!.implications.filter(item => item.kind === 'unproven')
    await expect(page.locator('#what-changed .investigation-margin p')).toHaveText(unproven.map(item => `Not established ${plainText(item.text)}`))
    // Neither rework figure, and no comparison between them, anywhere on the specimen.
    expect(await page.locator('main').innerText()).not.toMatch(/18\s?%|7\.6\s?%|\d\s*%?\s*→\s*~?\d/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    // The published case carries none of the specimen's composition.
    await page.goto(`${origin}/investigations/claims-operations/`)
    await expect(page.locator('.investigation-center, .investigation-instruments, .investigation-margin, .checkpoint-contract, .reading-specimen-notice')).toHaveCount(0)
    await expect(page.locator('.checkpoint-result[data-good]')).toHaveCount(1)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('Specimen B: at 320px the distinction reflows without breaking a word, and without JavaScript the instrument shows both orders with its contract', async ({ browser }) => {
  const { context, page } = await open(browser, { viewport: { width: 320, height: 640 }, javaScriptEnabled: false })
  try {
    await page.goto(`${origin}${compositionPaths.claims}`)
    const center = page.locator('.investigation-center')
    // Each word sits whole on one line: no line box starts or ends inside a word.
    const broken = await center.evaluate(element => {
      const range = document.createRange(), text = element.textContent ?? '', tops = new Map<number, string>()
      const node = [...element.childNodes].flatMap(child => child.nodeType === 3 ? [child] : [...child.childNodes]).filter(child => child.nodeType === 3)
      let brokenWord = false
      for (const textNode of node) {
        const value = textNode.textContent ?? ''
        for (const match of value.matchAll(/\S+/g)) {
          range.setStart(textNode, match.index!); range.setEnd(textNode, match.index! + match[0].length)
          if (range.getClientRects().length > 1) brokenWord = true
        }
      }
      return brokenWord || !text
    })
    expect(broken).toBe(false)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await expect(page.locator('.checkpoint-static .checkpoint-result')).toHaveCount(2)
    await expect(page.locator('.checkpoint-contract')).toHaveCount(1)
  } finally { await context.close() }
})

// ── Specimen C: the Atlas, developed optically ──────────────────────────────────────────────────────────────────

test('Specimen C: noindex; the same cases, relationships and layout as the published Atlas; the art layer and route marks add no relationship', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    const marks = async () => ({
      nodes: await page.locator('[data-map-node]').evaluateAll(items => items.map(item => [item.getAttribute('data-map-node'), item.querySelector('circle:not([class])')?.getAttribute('cx'), item.querySelector('circle:not([class])')?.getAttribute('cy')])),
      edges: await page.locator('[data-map-edge]').evaluateAll(items => items.map(item => item.getAttribute('data-map-edge'))),
      digest: await page.locator('svg[data-layout-digest]').getAttribute('data-layout-digest'),
    })
    await page.goto(`${origin}/lab/atlas/`)
    const published = await marks()
    await page.goto(`${origin}${compositionPaths.atlas}`)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    expect(await marks()).toEqual(published)
    // Every case is drawn the same size; the art layer holds paths only and is hidden from assistive technology.
    const radii = await page.locator('[data-map-node]').evaluateAll(items => items.map(item => [...item.querySelectorAll('circle')].map(circle => circle.getAttribute('r')).join(',')))
    expect(new Set(radii).size).toBe(1)
    const art = page.locator('.atlas-art')
    await expect(art).toHaveAttribute('aria-hidden', 'true')
    expect(await art.locator(':not(path)').count()).toBe(0)
    // Route marks: none until a route is chosen; then only that route's order, and no lines.
    await expect(page.locator('.atlas-route-marks').first()).toBeHidden()
    await page.locator('label[for="atlas-route-1"]').click()
    await expect(page.locator('.atlas-route-marks[data-route="1"]')).toBeVisible()
    await expect(page.locator('.atlas-route-marks[data-route="0"]')).toBeHidden()
    expect(await page.locator('.atlas-route-marks line, .atlas-route-marks path').count()).toBe(0)
    // The art layer switches off; the cases stay where they are, and the tag filter still works on its own.
    await page.locator('label[for="atlas-art"]').click()
    await expect(art).toBeHidden()
    await expect(page.locator('[data-map-node]').first()).toBeVisible()
    await page.locator('label[for="atlas-art"]').click()
    await expect(page.locator('[data-map-node][data-visible-in-filter="false"]').first()).toBeVisible()
    await page.locator('label[for="atlas-tag-filter"]').click()
    await expect(page.locator('[data-map-node][data-visible-in-filter="false"]').first()).toBeHidden()
    // Relationship colours carry a legend for every drawn type, and keep 3:1 against the ground.
    await expect(page.locator('.atlas-legend-swatch')).toHaveCount(new Set(await page.locator('[data-map-edge]').evaluateAll(items => items.map(item => item.getAttribute('data-type')))).size)
    const ratios = await page.locator('[data-map-edge]').evaluateAll(items => items.map(item => {
      const channel = (value: number) => { const c = value / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 }
      const lum = (css: string) => { const [r, g, b] = css.match(/\d+(\.\d+)?/g)!.map(Number); return .2126 * channel(r) + .7152 * channel(g) + .0722 * channel(b) }
      const fg = lum(getComputedStyle(item).stroke), bg = lum(getComputedStyle(item.closest('svg')!).backgroundColor)
      return (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05)
    }))
    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(3)
    expect(errors).toEqual([])
  } finally { await context.close() }
})

// ── The figure note: a legend behind an asterisk on the figure's corner (Sami Belina, 15 December 2026) ────────────

test('figure note: closed by default; its asterisk sits on the graphic’s bottom-right corner; Enter opens the legend beneath the graphic; the published pages keep theirs open', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    for (const [url, graphic] of [[compositionPaths.atlas, '.atlas-figure svg'], [compositionPaths.claims, '.pc-dial-stage']] as const) {
      await page.goto(`${origin}${url}`)
      const note = page.locator('.pc-figure-note').first()
      await expect(note).not.toHaveAttribute('open', /.*/)
      await expect(note.locator('summary')).toHaveAccessibleName(/Legend and/)
      await note.locator('summary').scrollIntoViewIfNeeded()
      const [box, mark] = [await page.locator(graphic).boundingBox(), await note.locator('.pc-figure-note-mark').boundingBox()]
      // Inside the graphic, in its bottom-right corner, at least 44px square.
      expect(mark!.x + mark!.width, url).toBeLessThanOrEqual(box!.x + box!.width)
      expect(mark!.x + mark!.width, url).toBeGreaterThan(box!.x + box!.width - 80)
      expect(mark!.y + mark!.height, url).toBeLessThanOrEqual(box!.y + box!.height + 1)
      expect(mark!.y + mark!.height, url).toBeGreaterThan(box!.y + box!.height - 80)
      expect(Math.min(mark!.width, mark!.height), url).toBeGreaterThanOrEqual(44)
      await expect(note.locator('.pc-figure-note-body')).toBeHidden()
      await note.locator('summary').focus()
      await page.keyboard.press('Enter')
      await expect(note).toHaveAttribute('open', '')
      const body = await note.locator('.pc-figure-note-body').boundingBox()
      expect(body!.y, url).toBeGreaterThanOrEqual(box!.y + box!.height - 1)
    }
    // The Atlas's legend and caveat, and the dial's legend and FIG line, are inside the notes on the specimens only.
    await expect(page.locator('.pc-figure-note .pc-dial-caption')).toHaveCount(1)
    for (const url of ['/lab/atlas/', '/investigations/claims-operations/']) {
      await page.goto(`${origin}${url}`)
      await expect(page.locator('.pc-figure-note')).toHaveCount(0)
    }
    expect(errors).toEqual([])
  } finally { await context.close() }
})

// ── Specimen B's visuals (Sami Belina, 15 December 2026: a blueprint visual, and visuals connected to the text) ───────

test('Specimen B: the blueprint is drawn from the release, one mark per cell, turned on a phone; the fork and the pinned thread follow the records; the case page is unchanged', async ({ browser }) => {
  const blueprint = claims.investigation!.blueprint!, decision = claims.investigation!.decision!
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${compositionPaths.claims}`)
      const variant = viewport.width > 640 ? '.bp-map--wide' : '.bp-map--narrow'
      for (const view of blueprint.views) {
        const drawing = page.locator(`.bp-view[data-view="${view.id}"] ${variant}`)
        await expect(drawing).toBeVisible()
        // One mark per documented cell, of the cell's own kind; nothing counted or added.
        const cells = view.stages.flatMap(stage => stage.cells)
        await expect(drawing.locator('.bp-node')).toHaveCount(cells.length)
        await expect(drawing.locator('.bp-node--failure')).toHaveCount(cells.filter(cell => cell.mark === 'failure').length)
        await expect(drawing.locator('.bp-node--change')).toHaveCount(cells.filter(cell => cell.mark === 'change').length)
        await expect(drawing.locator('.bp-stage')).toHaveCount(view.stages.length)
        const titles = await drawing.locator('.bp-node title').allTextContents()
        for (const cell of cells) expect(titles.some(title => title.endsWith(cell.text)), cell.text).toBe(true)
      }
      // The table keeps every cell, behind its disclosure; the key and provenance sit in the figure note.
      await expect(page.locator('.blueprint-cells')).not.toHaveAttribute('open', /.*/)
      await expect(page.locator('.bp-figure .pc-figure-note-body')).toContainText(blueprint.provenance)
      // The decision as a fork, numbered as its options.
      await expect(page.locator('.bp-fork [data-status]')).toHaveCount(decision.alternatives.length)
      expect(await page.locator('.bp-fork [data-status]').evaluateAll(items => items.map(item => item.getAttribute('data-status')))).toEqual(decision.alternatives.map(item => item.status))
      // The pinned panel's process thread, one per state.
      await expect(page.locator('.pc-pin-figure')).toHaveCount(2)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
  const { context, page } = await open(browser)
  try {
    await page.goto(`${origin}/investigations/claims-operations/`)
    await expect(page.locator('.bp-figure, .bp-fork, .pc-pin-figure, .blueprint-cells')).toHaveCount(0)
    // The published page keeps the full blueprint one disclosure away, for further investigation (owner, 15 December).
    const blueprintLayer = page.locator('summary', { hasText: 'Service blueprint: before and after' })
    if (await blueprintLayer.count()) await blueprintLayer.click()
    await expect(page.locator('.blueprint table').first()).toBeVisible()
  } finally { await context.close() }
})

// ── Intentional revelation (Sami Belina, 15 December 2026; DEC-16) ────────────────────────────────────────────────

test('revelation specimens: noindex; every layer in the page without JavaScript; each layer says what it holds; nothing beyond the records', async ({ browser }) => {
  const path = '/system/compositions/intentional-revelation/'
  {
    const { context, page } = await open(browser, { javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${path}`)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      // R1: four nested layers, closed, each summary naming what it holds; R2: every element lit; R3: every question with its works.
      await expect(page.locator('.pc-rv-layer')).toHaveCount(4)
      await expect(page.locator('.pc-rv-layer[open]')).toHaveCount(0)
      for (const summary of await page.locator('.pc-rv-layer > summary .pc-rv-inside').allTextContents()) expect(summary.trim().length).toBeGreaterThan(0)
      const claims = fieldInvestigations.find(item => item.slug === 'claims-operations')!
      await expect(page.locator('.pc-rv-node')).toHaveCount(claims.elements.length)
      await expect(page.locator('.pc-rv-node[data-lit]')).toHaveCount(claims.elements.length)
      await expect(page.locator('section[aria-labelledby="pc-rv-r3"] .pc-rv-lead')).toHaveCount(3)
      // Every element shown is the record's own label, and every interpretive question carries its attribution.
      // A ≠ is printed with its spoken form (“is not”) beside it, for screen readers; read the pair as the sign.
      const lines = (await page.locator('.pc-rv-passages > li').allTextContents()).map(line => line.replace(/≠\s*is not/g, '≠'))
      claims.elements.forEach((element, n) => {
        expect(lines[n]).toContain(plainWords(element.label))
        if (element.provenance === 'interpretive') expect(lines[n]).toContain('Claude’s words')
      })
    } finally { await context.close() }
  }
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${path}`)
      // R1 by keyboard: each Enter opens one more layer, and the gauge says how deep.
      const layers = page.locator('.pc-rv-layer')
      for (let n = 0; n < 4; n++) {
        // A layer's summary becomes focusable once the layer around it has opened; wait for it, as a reader would.
        const summary = layers.nth(n).locator('> summary')
        await expect(summary).toBeVisible()
        await summary.focus()
        await expect(summary).toBeFocused()
        await page.keyboard.press('Enter')
        await expect(layers.nth(n)).toHaveJSProperty('open', true)
        await expect(layers.nth(n).locator('> summary .pc-rv-depth')).toHaveAttribute('aria-label', `Depth ${n + 1} of 4`)
      }
      // R3: nothing is offered but three questions until one is chosen; then only the works it concerns come forward.
      const r3 = page.locator('section[aria-labelledby="pc-rv-r3"]')
      await expect(r3.locator('.pc-rv-works li')).toHaveCount(0)
      await r3.getByRole('button', { name: 'What can a measure miss?' }).click()
      const relevant = perspectives.find(item => item.id === 'measure-misses')!.relevant
      await expect(r3.locator('.pc-rv-works li')).toHaveCount(relevant.length)
      await expect(r3.locator('.pc-rv-arm')).toHaveCount(relevant.length)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('revelation R4: an authored foreground; three sibling layers, closed, each naming what it holds; opened in any order; the evidence layer keeps every released statement with its limit', async ({ browser }) => {
  const path = '/system/compositions/intentional-revelation/'
  const released = claims.investigation!.statements
  {
    const { context, page } = await open(browser, { javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${path}`)
      const r4 = page.locator('section[aria-labelledby="pc-rv-r4"]')
      // The foreground is the case's own approved summary; nothing beneath it is open, and nothing is nested in anything else.
      await expect(r4.locator('.pc-rv-foreground')).toContainText(words(plainText(claims.summary)))
      await expect(r4.locator('.pc-rv-access-layer')).toHaveCount(3)
      await expect(r4.locator('.pc-rv-access-layer[open]')).toHaveCount(0)
      await expect(r4.locator('.pc-rv-access-layer .pc-rv-access-layer')).toHaveCount(0)
      for (const summary of await r4.locator('.pc-rv-access-layer > summary .pc-rv-inside').allTextContents()) expect(summary.trim().length).toBeGreaterThan(0)
      // Every released statement is in the evidence layer, in the release's order, with its own limitation beside it.
      const items = r4.locator('.pc-rv-access-layer').nth(1).locator('ul').first().locator('> li')
      await expect(items).toHaveCount(released.length)
      for (const [n, statement] of released.entries()) {
        await expect(items.nth(n).locator('.pc-rv-limit')).toHaveText(`Limit: ${statement.limitation}`)
        expect(words(await items.nth(n).textContent() ?? '')).toContain(words(plainText(statement.text)))
      }
      await expect(r4.locator('.pc-rv-orbits')).toHaveAttribute('aria-label', 'Layers opened so far: 0 of 3.')
    } finally { await context.close() }
  }
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${path}`)
      const r4 = page.locator('section[aria-labelledby="pc-rv-r4"]')
      const layers = r4.locator('.pc-rv-access-layer')
      // Relationships first, then Inquiry, by keyboard: no layer waits for another, and the orbits name what has been opened.
      for (const [n, expected] of [[2, '1 of 3 (Relationships)'], [0, '2 of 3 (Inquiry, Relationships)']] as const) {
        const summary = layers.nth(n).locator('> summary')
        await summary.focus()
        await expect(summary).toBeFocused()
        await page.keyboard.press('Enter')
        await expect(layers.nth(n)).toHaveJSProperty('open', true)
        await expect(r4.locator('.pc-rv-orbits')).toHaveAttribute('aria-label', `Layers opened so far: ${expected}.`)
      }
      await expect(layers.nth(1)).toHaveJSProperty('open', false)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('integrated composition: noindex; the approved case and the question field’s records, composed; evidence at every claim; the order of work turns at the change; nothing beyond the records', async ({ browser }) => {
  const statements = claims.investigation!.statements
  const record = fieldInvestigations.find(item => item.slug === 'claims-operations')!
  {
    const { context, page } = await open(browser, { javaScriptEnabled: false })
    try {
      const response = await page.goto(`${origin}${compositionPaths.integrated}`)
      expect(response?.status()).toBe(200)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
      // The encounter is the approved title and summary; the summary's outcome claim carries its qualifier beside it.
      await expect(page.locator('.pc-int-summary')).toHaveText(words(plainText(claims.summary)))
      const headline = claims.investigation!.figures!.find(figure => figure.headline)!
      await expect(page.locator('.pc-int-encounter .pc-int-claim-body')).toContainText(headline.qualifier)
      // Every released statement sits under the passage it supports, with its own limit; none is left out or added.
      const passages = page.locator('.pc-int-passage .pc-int-claim')
      await expect(passages).toHaveCount(statements.length)
      for (const statement of statements) {
        const claim = page.locator(`#pc-int-${statement.section} .pc-int-claim`).filter({ hasText: plainText(statement.text).slice(0, 40) })
        await expect(claim).toHaveCount(1)
        await expect(claim.locator('.pc-int-claim-body')).toContainText(statement.limitation)
      }
      // The limits of the outcome stay visible beside it; the question opens exactly the works the record names.
      for (const item of claims.investigation!.decision!.implications.filter(item => item.kind === 'unproven')) await expect(page.locator('.pc-int-margin')).toContainText(plainText(item.text))
      await expect(page.locator('#question li')).toHaveCount(2)
      await expect(page.locator('.pc-int-thread li')).toHaveCount(record.elements.length)
      await expect(page.locator('.pc-int-order')).toHaveAttribute('data-state', 'resting')
      expect(await page.locator('.pc-int-passage[data-reached]').count()).toBe(await page.locator('.pc-int-passage').count())
    } finally { await context.close() }
  }
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}${compositionPaths.integrated}`)
      const figure = page.locator('.pc-int-order')
      await expect(figure).toHaveAttribute('data-state', 'before')
      await page.locator('#what-changed').scrollIntoViewIfNeeded()
      await expect(figure).toHaveAttribute('data-state', 'after')
      // The invitation opens the question where it lives; it brings forward the other investigations it concerns.
      await page.evaluate(() => scrollTo(0, 0))
      await page.getByRole('link', { name: /Follow the question it opens/ }).click()
      await expect(page.locator('#question')).toHaveJSProperty('open', true)
      await expect(page.locator('#question li a')).toHaveCount(2)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('published integrated readings: each investigation in its own character; Vote Huntsville culminates around residents’ questions; editorial governance is in the reading', async ({ browser }) => {
  // Seven navigations across three isolated contexts exceeded the shared
  // 30-second budget on WebKit. Keep each individual assertion deadline.
  test.setTimeout(75_000)
  const civic = releaseStore.entries.find(entry => entry.slug === 'civic-service')!
  const rows = civic.investigation!.artifacts!.find(item => item.id === 'barriers')!.table!.rows
  {
    const { context, page } = await open(browser, { javaScriptEnabled: false })
    try {
      // Without JavaScript each figure rests at its result, and the culmination rests rearranged, every row complete.
      await page.goto(`${origin}/investigations/claims-operations/`)
      await expect(page.locator('.pc-int-order')).toHaveAttribute('data-state', 'resting')
      await expect(page.locator('.pc-int-order-loop text')).toHaveText('Rework')
      await page.goto(`${origin}/investigations/accessibility-ai/`)
      await expect(page.locator('.pc-int-boundary')).toHaveAttribute('data-state', 'resting')
      await expect(page.locator('.pc-int-boundary-lead')).toHaveText('human in the lead')
      await page.goto(`${origin}/investigations/civic-service/`)
      const residents = page.locator('.pc-int-residents')
      await expect(residents).toHaveAttribute('data-arrangement', 'questions')
      await expect(residents.locator('li')).toHaveCount(rows.length)
      // The no-script journey pairs each documented barrier with a distinct
      // editorial question. Preserve the exact response and qualification.
      const questions = [
        'Where do I start?', 'Where do I apply?', 'How can I vote absentee?',
        'Where can I learn about candidates?', 'How can I get there?', 'Who can help me apply?',
      ]
      expect(rows).toHaveLength(questions.length)
      for (const [n, [barrier, response, record]] of rows.entries()) {
        const item = residents.locator('li').nth(n)
        await expect(item.locator('.pc-int-residents-barrier')).toHaveText(barrier)
        await expect(item.locator('.resident-question')).toHaveText(questions[n])
        await expect(item.locator('.pc-int-residents-response')).toHaveText(questions[n] + response)
        await expect(item.locator('.pc-int-residents-record')).toHaveText(record)
        await expect(item).toHaveText(barrier + questions[n] + response + record)
      }
      // Editorial governance: what is approved, what is Claude's, and how it is published, in the reading itself.
      const governance = page.locator('.pc-int-governance')
      await expect(governance).toContainText(`revision ${civic.revision}`)
      await expect(governance).toContainText('published only when Sami Belina approves it')
    } finally { await context.close() }
  }
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport })
    try {
      await page.goto(`${origin}/investigations/civic-service/`)
      const residents = page.locator('.pc-int-residents'), figure = page.locator('.pc-int-convergence')
      // Before the reading arrives: one question branching to several offices, the table scattered.
      await expect(figure).toHaveAttribute('data-state', 'before')
      await expect(residents).toHaveAttribute('data-arrangement', 'office')
      await residents.scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 200)
      await expect(residents).toHaveAttribute('data-arrangement', 'questions')
      await expect(figure).toHaveAttribute('data-state', 'after')
      // Either arrangement can be chosen again, by keyboard.
      const office = residents.getByRole('button', { name: 'Organized by office' })
      await office.focus(); await page.keyboard.press('Enter')
      await expect(residents).toHaveAttribute('data-arrangement', 'office')
      await expect(office).toHaveAttribute('aria-pressed', 'true')
      await page.goto(`${origin}/investigations/accessibility-ai/`)
      await expect(page.locator('.pc-int-boundary')).toHaveAttribute('data-state', 'inside')
      await page.locator('#what-i-did').scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 300)
      await expect(page.locator('.pc-int-boundary')).toHaveAttribute('data-state', 'lead')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})
