import { expect, test, type Browser, type BrowserContextOptions } from '@playwright/test'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { admitOriginSelection, displayRoles, originSpan, plainText, type OriginSelection } from '../src/construction/origination'
import { caseOrigins, noOrigin, originDisplays, originRegistry, originSelections, originStatements, originationCopy as copy, studySurfaces, treatments } from '../src/content/origination'
import { fieldInvestigations } from '../src/content/question-field'
import { caseNames } from '../src/content/primary-evidence'
import { releaseStore } from '../content/release/cases'

/**
 * I44 (PC-WD-04 Structural Revision v3 §3.3.2, adopted by Sami Belina on 14 December 2026; docs/codex/DEC-14-ORIGINATION.md):
 * editorial origination presentation is admitted independently of origination, provenance, authorship, factual
 * support and release. First the admission, positive and adversarial; then the facts held constant between the
 * treatments; then the pages, against the production build behind the Worker.
 */
const origin = 'http://127.0.0.1:4175'
const approved = releaseStore.entries.filter(entry => entry.editorialState === 'approved').map(entry => ({ id: entry.id, revision: entry.revision, title: entry.title, summary: entry.summary, investigation: entry.investigation }))
const registry = originRegistry(approved)
const claims = originSelections.find(item => item.id === 'case-header:claims-operations')!
const withSource = (selection: OriginSelection, source: Partial<OriginSelection['source']>) => ({ ...selection, source: { ...selection.source, ...source } as OriginSelection['source'] })

// ── The admission ───────────────────────────────────────────────────────────────────────────────────────────────

test('every proposed selection is admitted on a review surface as an attributed proposal, and on a public surface as ordinary text', () => {
  const review = originDisplays(registry, 'review'), published = originDisplays(registry, 'public')
  for (const selection of originSelections) {
    const display = review[selection.id]
    expect(display.kind, selection.id).toBe('review-proposal')
    if (display.kind !== 'review-proposal') continue
    expect(display.attribution, selection.id).toBe('Selection proposed by Claude; not adopted')
    // The words shown are the source's own, without the old accent markup.
    const source = selection.source
    expect(display.text, selection.id).toBe(plainText(source.kind === 'candidate' ? source.text : source.excerpt))
    // Nothing is adopted, so the public projection shows ordinary text everywhere.
    expect(published[selection.id], selection.id).toEqual({ kind: 'ordinary', reason: 'no-authority' })
  }
  // A display can only be one of three kinds, and none says anything about historical origin.
  for (const display of Object.values(review)) for (const key of Object.keys(display)) expect(['kind', 'text', 'sourceRef', 'attribution', 'reason']).toContain(key)
  expect(displayRoles).toContain('editorial-origination')
})

test('admission fails closed: absent, unknown role or context, unknown or stale source, invented words, unauthorized candidate, generated approval', () => {
  expect(admitOriginSelection(null, registry, 'review')).toEqual({ kind: 'ordinary', reason: 'absent' })
  expect(admitOriginSelection({ ...claims, role: 'emphasis' }, registry, 'review').kind).toBe('ordinary')
  expect(admitOriginSelection({ ...claims, context: 'footer' }, registry, 'review')).toEqual({ kind: 'ordinary', reason: 'unknown-context' })
  expect(admitOriginSelection(withSource(claims, { entryId: '00000000-0000-4000-8000-000000000000' }), registry, 'review')).toEqual({ kind: 'ordinary', reason: 'unknown-source' })
  // A stale revision is not the current record: the selection was taken from words that may have changed.
  expect(admitOriginSelection(withSource(claims, { revision: 2 }), registry, 'review')).toEqual({ kind: 'ordinary', reason: 'unknown-source' })
  // Invented first-person words are not in the case, however plausible.
  expect(admitOriginSelection(withSource(claims, { excerpt: 'I always wanted to fix the claims process.' }), registry, 'review')).toEqual({ kind: 'ordinary', reason: 'stale-span' })
  expect(admitOriginSelection(withSource(claims, { field: 'nothing' }), registry, 'review')).toEqual({ kind: 'ordinary', reason: 'unknown-source' })
  const statement = originSelections.find(item => item.id === 'about:storm')!
  expect(admitOriginSelection(withSource(statement, { statementId: 'about.invented' } as never), registry, 'review')).toEqual({ kind: 'ordinary', reason: 'unknown-source' })
  // A candidate (words no record holds) appears only on a review surface, attributed, and never in public.
  const candidate: OriginSelection = { ...claims, source: { kind: 'candidate', text: 'What happens when a claim looks complete too soon?', attribution: 'Candidate by Claude' } }
  expect(admitOriginSelection(candidate, registry, 'review')).toMatchObject({ kind: 'review-proposal', attribution: 'Candidate by Claude', sourceRef: null })
  expect(admitOriginSelection(candidate, registry, 'public')).toEqual({ kind: 'ordinary', reason: 'unauthorized-candidate' })
  expect(admitOriginSelection({ ...candidate, source: { kind: 'candidate', text: 'x', attribution: '' } }, registry, 'review').kind).toBe('ordinary')
  // Generated approval: an authority the registry does not hold admits nothing in public.
  expect(admitOriginSelection({ ...claims, authority: 'approved-by-claude' }, registry, 'public')).toEqual({ kind: 'ordinary', reason: 'no-authority' })
  // Only a decision the registry holds adopts a selection, and even then the source must still be current.
  const adopted = originRegistry(approved, new Set(['owner:probe']))
  expect(admitOriginSelection({ ...claims, authority: 'owner:probe' }, adopted, 'public')).toEqual({ kind: 'origination', text: 'I began without an assignment. I traced recurring exceptions through claim notes', sourceRef: '6c2f9e3e-23c0-4362-ada4-7d18a6ed998a@4#investigation' })
  expect(admitOriginSelection(withSource({ ...claims, authority: 'owner:probe' }, { revision: 2 }), adopted, 'public').kind).toBe('ordinary')
})

test('nothing is promoted by its words: no selection, no origination, whatever the text looks like', () => {
  // Every case's ≠ finding, every question, every first sentence: without a selection, admission returns ordinary text.
  for (const entry of approved) for (const text of [entry.title, entry.summary, String((entry.investigation as { relationshipDiscovered?: string })?.relationshipDiscovered ?? '')]) {
    expect(text.length).toBeGreaterThan(0)
    expect(admitOriginSelection(undefined, registry, 'review')).toEqual({ kind: 'ordinary', reason: 'absent' })
  }
  // The only selections are the recorded proposals: one per surface and one per work with an introduction.
  expect(new Set(originSelections.map(item => item.id)).size).toBe(originSelections.length)
  for (const selection of originSelections) expect([selection.role, selection.authority, selection.proposedBy], selection.id).toEqual(['editorial-origination', null, 'claude'])
  // Knowledge publishing has no introduction, and none is invented.
  for (const slug of Object.keys(noOrigin)) expect(originSelections.some(item => item.subject === slug), slug).toBe(false)
  expect(new Set([...caseOrigins.map(item => item.slug), ...Object.keys(noOrigin)])).toEqual(new Set(fieldInvestigations.map(item => item.slug)))
})

test('admission reads only: frozen inputs, unchanged records, and a display that is itself frozen', () => {
  const before = JSON.stringify(releaseStore.entries), selections = JSON.stringify(originSelections), statements = JSON.stringify(originStatements)
  const frozen = (value: unknown): unknown => { if (value && typeof value === 'object' && !Object.isFrozen(value)) { for (const inner of Object.values(value)) frozen(inner); Object.freeze(value) } return value }
  const lockedRegistry = originRegistry(frozen(structuredClone(approved)) as typeof approved)
  for (const selection of originSelections) {
    const display = admitOriginSelection(frozen(structuredClone(selection)) as OriginSelection, lockedRegistry, 'review')
    expect(Object.isFrozen(display)).toBe(true)
    expect(() => { (display as { kind: string }).kind = 'origination' }).toThrow(TypeError)
  }
  expect(JSON.stringify(releaseStore.entries)).toBe(before)
  expect(JSON.stringify(originSelections)).toBe(selections)
  expect(JSON.stringify(originStatements)).toBe(statements)
  expect(originSpan('What are you trying to ==understand==?', 'trying to understand')).toEqual(['What are you ', 'trying to understand', '?'])
  expect(originSpan('Where my work begins', 'not there')).toBeNull()
})

// ── The facts held constant ─────────────────────────────────────────────────────────────────────────────────────

test('each surface’s published words are the site’s: case fields exactly, and every other heading as the built page prints it', async () => {
  for (const surface of studySurfaces) {
    if (surface.held) {
      const entry = releaseStore.entries.find(item => item.slug === surface.held!.slug)!
      expect(surface.heading, surface.id).toBe(entry.title)
      expect(surface.body, surface.id).toBe(surface.held.body === 'summary' ? entry.summary : (entry.investigation as unknown as Record<string, string>)[surface.held.body])
      if (surface.held.kicker) expect(surface.kicker, surface.id).toBe((entry.investigation as unknown as Record<string, string>).descriptor)
      continue
    }
    // Elsewhere the words must appear on the surface's own built page, with the accent where the site prints it.
    const html = await readFile(`dist${surface.route}index.html`, 'utf8'), text = html.replace(/<[^>]+>/g, '').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&')
    expect(text, surface.id).toContain(plainText(surface.heading))
    const accent = /==(.+?)==/.exec(surface.heading)?.[1]
    if (accent) expect(html, surface.id).toMatch(new RegExp(`class="pc-(accent|turn)"[^>]*>${accent}<`))
  }
  // Every recorded statement is published on its route, word for word.
  for (const [id, statement] of Object.entries(originStatements)) {
    const html = await readFile(`dist${statement.route}index.html`, 'utf8')
    expect(html.replace(/<[^>]+>/g, '').replace(/&#x27;|&#39;/g, '’'), id).toContain(statement.text)
  }
})

// ── The pages ───────────────────────────────────────────────────────────────────────────────────────────────────

/** The same fixed observation the living spiral's tests use: the weather route answered locally (never NWS). */
const observed = { status: 'observed', place: 'Madison', station: 'KMSN', observedAt: '2026-12-13T03:53:00.000Z', stale: false, temperatureC: -3, humidityPercent: 78, windKmh: 14, source: 'https://api.weather.gov/stations/KMSN/observations/latest' }
async function open(browser: Browser, options: BrowserContextOptions = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
  await context.route('**/api/conditions**', request => request.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(observed) }))
  const page = await context.newPage(), errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  return { context, page, errors }
}
const route = '/system/compositions/encounter/'
const words = (text: string) => text.replace(/\s+/g, ' ').trim()

test('without JavaScript: every surface in three treatments with the same words; only proposals carry the origination role; the band is as published', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const { context, page, errors } = await open(browser, { viewport, javaScriptEnabled: false })
    try {
      await page.goto(`${origin}${route}`)
      await page.locator('details:has(> #origination) > summary').click()
      const study = page.locator('#origination')
      await expect(study.locator('.pc-origination-surface')).toHaveCount(studySurfaces.length)
      for (const surface of studySurfaces) {
        const cells = study.locator(`article[aria-labelledby="pc-origination-${surface.id}"] .pc-origination-cell`)
        await expect(cells).toHaveCount(treatments.length)
        const read = async (treatment: string) => words(await cells.locator(`xpath=self::*[@data-treatment="${treatment}"]`).locator('.pc-origin-specimen').innerText())
        const [published, origination, ordinary] = await Promise.all(treatments.map(read))
        // Origination-led and ordinary differ only by the proposal's label; ordinary and published, only by the lead.
        expect(origination.replace(/\s*Proposal · Selection proposed by Claude; not adopted$/i, ''), surface.id).toBe(ordinary)
        const lead = surface.placement === 'lead' ? words(await cells.nth(2).locator('.pc-origin-lead').innerText()) : ''
        expect(words(ordinary.replace(lead, '')).toLowerCase(), surface.id).toBe(published.toLowerCase())
        // Orange in the origination role only in the origination-led cell, and only for the admitted passage.
        await expect(cells.nth(0).locator('.pc-origin'), surface.id).toHaveCount(0)
        await expect(cells.nth(2).locator('.pc-origin'), surface.id).toHaveCount(0)
        await expect(cells.nth(1).locator('.pc-origin'), surface.id).toHaveCount(1)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      // The dedicated spiral keeps the published H1 without the editorial comparison.
      await page.goto(`${origin}/system/living-spiral/`)
      await expect(page.locator('section#origination, .pc-spiral-built, h2#pc-spiral-history, h2#pc-spiral-open')).toHaveCount(0)
      await expect(page.locator('.pc-spiral-bookmark:visible')).toHaveCount(0)
      await expect(page.locator('#pc-spiral-title .pc-accent')).toHaveText('possible')
      await expect(page.locator('.pc-spiral-band .pc-origin')).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(errors).toEqual([])
    } finally { await context.close() }
  }
})

test('live: the band shows each treatment of the hero; the ground switches; the origination role keeps its contrast on paper and graphite', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    await page.goto(`${origin}${route}`)
    // The controls are below the band. Let the header compact before WebKit hit-tests the click.
    await expect(page.locator('.pc-spiral-canvas')).toBeVisible()
    await page.evaluate(async () => { await document.fonts.ready })
    await page.locator('details:has(> #origination) > summary').click()
    const controls = page.locator('.pc-origination-controls')
    const phrase = controls.getByRole('button', { name: copy.heroOptions['origination-span'] })
    await phrase.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await phrase.click()
    await expect(phrase).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#pc-spiral-title .pc-origin')).toHaveText('what else is possible')
    await expect(page.locator('#pc-spiral-title')).toHaveText('I investigate what exists to discover what else is possible.')
    await controls.getByRole('button', { name: copy.heroOptions['origination-lead'] }).click()
    await expect(page.locator('.pc-spiral-copy .pc-origin-lead .pc-origin')).toHaveText('My work begins where existing explanations become insufficient.')
    await expect(page.locator('#pc-spiral-title .pc-origin, #pc-spiral-title .pc-accent')).toHaveCount(0)
    await controls.getByRole('button', { name: copy.heroOptions.ordinary }).click()
    await expect(page.locator('.pc-spiral-band .pc-origin, #pc-spiral-title .pc-accent')).toHaveCount(0)
    await controls.getByRole('button', { name: copy.heroOptions.published }).click()
    await expect(page.locator('#pc-spiral-title .pc-accent')).toHaveText('possible')
    for (const [ground, surface] of [['graphite', 'observatory'], ['paper', null]] as const) {
      await controls.getByRole('button', { name: copy.grounds[ground] }).click()
      const cells = page.locator('.pc-origination-cell')
      expect(await cells.evaluateAll((items, expected) => items.every(item => item.getAttribute('data-surface') === expected), surface)).toBe(true)
      // WCAG 2.2 AA for text: the computed colour of every origination passage against its cell's computed ground.
      const ratios = await page.locator('.pc-origination-cell .pc-origin').evaluateAll(items => items.map(item => {
        const channel = (value: number) => { const c = value / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 }
        const lum = (css: string) => { const [r, g, b] = css.match(/\d+(\.\d+)?/g)!.map(Number); return .2126 * channel(r) + .7152 * channel(g) + .0722 * channel(b) }
        const fg = lum(getComputedStyle(item).color), bg = lum(getComputedStyle(item.closest('.pc-origination-cell')!).backgroundColor), [hi, lo] = [Math.max(fg, bg), Math.min(fg, bg)]
        return (hi + .05) / (lo + .05)
      }))
      expect(ratios.length).toBe(studySurfaces.length)
      for (const ratio of ratios) expect(ratio, ground).toBeGreaterThanOrEqual(4.5)
    }
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('the question field’s inspector introduces the followed work with its case’s words, marked as a proposal; a work with none says why', async ({ browser }) => {
  const { context, page, errors } = await open(browser)
  try {
    await page.goto(`${origin}/system/question-field/`)
    await expect(page.locator('.pc-qf')).toHaveAttribute('data-mode', 'live')
    const console = page.locator('.pc-spiral-console')
    const follow = console.getByRole('button', { name: /^One investigation/ })
    await follow.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await follow.click()
    await console.getByRole('button', { name: caseNames['enterprise-ai'], exact: true }).click()
    await expect(page.locator('.pc-spiral-inspector .pc-qf-origin .pc-origin')).toHaveText('Nearly forty AI requests arrived without a shared way to compare them.')
    await expect(page.locator('.pc-spiral-inspector .pc-qf-origin')).toContainText('Selection proposed by Claude; not adopted')
    await console.getByRole('button', { name: caseNames['knowledge-publishing'], exact: true }).click()
    await expect(page.locator('.pc-spiral-inspector .pc-qf-origin')).toHaveCount(0)
    await expect(page.locator('.pc-spiral-inspector')).toContainText(noOrigin['knowledge-publishing'])
    // The reading list carries the same introductions, without JavaScript.
    for (const item of caseOrigins) await expect(page.locator(`section[aria-labelledby="pc-qf-thread-${item.slug}"] .pc-qf-origin .pc-origin`)).toHaveText(plainText(item.excerpt))
    expect(errors).toEqual([])
  } finally { await context.close() }
})

test('only the C3 entrance and review studies can show the proposed origination, and every study link is a registered page', async () => {
  const pages: string[] = []
  const walk = async (dir: string) => { for (const entry of await readdir(dir, { withFileTypes: true })) { const full = path.join(dir, entry.name); if (entry.isDirectory()) await walk(full); else if (entry.name.endsWith('.html')) pages.push(full) } }
  await walk('dist')
  for (const file of pages) {
    const html = await readFile(file, 'utf8'), route = '/' + path.relative('dist', file).replace(/index\.html$/, '')
    if (/class="[^"]*\bpc-origin\b/.test(html)) expect(['/', '/system/living-spiral/', '/system/question-field/', '/system/compositions/encounter/'], route).toContain(route)
  }
  for (const surface of studySurfaces) await expect(readFile(`dist${surface.route}index.html`, 'utf8')).resolves.toContain('<html')
})
