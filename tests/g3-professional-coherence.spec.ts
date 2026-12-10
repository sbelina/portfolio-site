import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { caseAreas, practiceAreas } from '../src/content/capabilities'
import { alongside, careerEras, contributionsByArea } from '../src/content/career'
import { caseLabels } from '../src/content/primary-evidence'

/**
 * Directive v2.1, G3 (professional coherence): one record behind every repetition of a claim, and the career
 * shown two ways, by time and by kind of work, with the same records, words and proof, and only reviewed links.
 */
const origin = 'http://127.0.0.1:4175'
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const records = [...careerEras.flatMap(era => era.parts), alongside]

test('Practice shows Test. Show. Enable. in the Claims case’s own approved words, as the homepage does', async () => {
  const projection = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const claims = projection.entries.find((entry: { slug?: string }) => entry.slug === 'claims-operations').investigation
  const practiceHtml = await html('/practice/'), practice = text(practiceHtml), home = text(await html('/'))
  for (const words of [claims.brief.tension, claims.visual.explanation, claims.brief.result]) {
    expect(practice, words).toContain(text(words))
    expect(home, words).toContain(text(words))
  }
  // The copy this page once kept outlived the case's correction (evidence directive, 9 December).
  expect(practice).not.toMatch(/every quarter|new hires learn|guides and training have been used/)
  // The client hydrates from the same record, embedded as JSON that cannot close its own script element.
  const island = practiceHtml.match(/<script type="application\/json" id="foundation-data">([\s\S]*?)<\/script>/)?.[1]
  expect(island).toBeTruthy()
  expect(island).not.toContain('<')
  expect(JSON.parse(island!).practiceExample.enable).toBe(claims.brief.result)
  // Other foundation pages carry no data of their own.
  expect(await html('/about/')).not.toContain('id="foundation-data"')
})

test('About states the foresight cohort once in the history and once under Recognition, not again in the thread', async () => {
  for (const era of careerEras) for (const part of era.parts) expect(part.text).not.toMatch(/cohort of 12/)
  const about = text(await html('/about/'))
  expect(about.match(/cohort of 12/g)).toHaveLength(2)
})

test('the career by practice area uses only reviewed links, and the same records, words and proof as the thread', () => {
  const areas = contributionsByArea()
  expect(areas.map(area => area.id)).toEqual(practiceAreas.map(area => area.id).filter(id => areas.some(area => area.id === id)))
  for (const area of areas) for (const item of area.items) {
    const record = records.find(entry => entry.id === item.id)
    expect(record, item.id).toBeTruthy()
    // Same words and same proof as the thread.
    expect(item.text).toBe(record!.text)
    expect(item.proof).toEqual(record!.proof)
    // Only reviewed links: the record's own proof, and an area that case demonstrates.
    expect(item.proof.href).toBe(`/investigations/${item.slug}/`)
    expect(caseAreas[item.slug], `${item.id} → ${area.id}`).toContain(area.id)
    expect(item.setting).toBe(caseLabels[item.slug])
    // Proof from a later period never stands as evidence for an earlier stage.
    expect(item.proof.later).toBeUndefined()
  }
  // The later-period proof exists in the thread and is left out here.
  const later = records.filter(record => record.proof && 'later' in record.proof)
  expect(later.map(record => record.id)).toEqual(['accessibility-in-the-build'])
  expect(areas.flatMap(area => area.items).some(item => item.id === 'accessibility-in-the-build')).toBe(false)
  // A contribution without proof on the site has no reviewed area, so it stays in the thread only.
  for (const record of records.filter(entry => !entry.proof)) expect(areas.flatMap(area => area.items).some(item => item.id === record.id)).toBe(false)
  // Record ids are unique, so both views can name the same record.
  expect(new Set(records.map(record => record.id)).size).toBe(records.length)
  // Recurrence is visible: at least one kind of work appears in more than one setting.
  expect(Math.max(...areas.map(area => area.settings.length))).toBeGreaterThanOrEqual(2)
})

test('the view by practice area reads without JavaScript, opens from the keyboard, says recurrence is not transfer, and passes axe', async ({ browser, page }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const plain = await context.newPage()
    await plain.goto(`${origin}/about/`)
    const view = plain.locator('#career-by-area')
    await expect(view).not.toHaveAttribute('open', '')
    await view.locator('summary').click()
    await expect(view).toHaveAttribute('open', '')
    await expect(view).toContainText('a recurrence, not evidence that one led to the other')
    const areas = contributionsByArea()
    await expect(view.getByRole('heading', { level: 3 })).toHaveText(areas.map(area => area.label))
    // Every proof link opens a published case; link text is the thread's proof label.
    const links = await view.locator('a').evaluateAll(anchors => anchors.map(anchor => [anchor.getAttribute('href')!, anchor.textContent!.trim()]))
    expect(links).toHaveLength(areas.reduce((sum, area) => sum + area.items.length, 0))
    for (const [href, label] of links) {
      expect((await plain.request.get(`${origin}${href}`)).status(), href).toBe(200)
      expect(records.some(record => record.proof?.href === href && label.endsWith(record.proof.label)), label).toBe(true)
    }
    // In the thread, the later-period proof says so in words.
    await expect(plain.locator('#contribution-accessibility-in-the-build a')).toHaveText('Later work: AI-assisted development · accessibility evaluation')
    // …and the drawing does not count it as proof of that stage.
    await expect(plain.locator('.pc-career-svg > g').first().locator('.pc-career-proof')).toHaveCount(0)
  } finally { await context.close() }

  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto(`${origin}/about/`)
  const summary = page.locator('#career-by-area > summary')
  await summary.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#career-by-area')).toHaveAttribute('open', '')
  const result = await new AxeBuilder({ page }).include('.pc-career').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  expect(result.violations).toEqual([])
  await page.goto(`${origin}/practice/`)
  await expect(page.locator('.pc-tse')).toBeVisible()
  expect(errors).toEqual([])
})
