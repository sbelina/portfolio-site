import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { caseAreas, practiceAreas } from '../src/content/capabilities'
import { alongside, careerEras, contributionsByArea, isLater } from '../src/content/career'
import { escapeJson } from '../scripts/json-island'

/**
 * Directive v2.1, G3 (professional coherence): one record behind every repetition of a claim, and the career
 * shown two ways, by time and by kind of work, with the same records, words and proof, and only reviewed links.
 */
const origin = 'http://127.0.0.1:4175'
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const records = [...careerEras.flatMap(era => era.parts.map(part => ({ ...part, context: `${era.sector}, ${era.years}` }))), { ...alongside, context: `${alongside.sector}, ${alongside.years}` }]
const slugOf = (href?: string) => href?.match(/^\/investigations\/([^/]+)\/$/)?.[1]

/**
 * The practice areas of each contribution, as proposed for owner review in the G3 record. Changing one is an
 * editorial decision, so it changes this list too, on purpose.
 */
const reviewedAreas = {
  'tag-audit': ['knowledge-systems'],
  'representation-audit': ['measurement'],
  'claims-verification': ['process-evaluation'],
  'operational-automation': ['technology-assessment'],
  'administrators-binder': ['knowledge-systems'],
  'trust-survey': ['measurement'],
  'usability-recovery': ['measurement'],
  'ai-proposal-synthesis': ['organizational-capacity'],
  'ai-development-experiment': ['technology-assessment'],
  'vote-huntsville': ['organizational-capacity'],
}

test('Practice shows Test. Show. Enable. in the Claims case’s own approved words, as the homepage does', async () => {
  const projection = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const claims = projection.entries.find((entry: { slug?: string }) => entry.slug === 'claims-operations').investigation
  const practiceHtml = await html('/practice/'), practice = text(practiceHtml), home = text(await html('/'))
  const words = [claims.brief.tension, claims.visual.explanation, claims.brief.result]
  for (const line of words) {
    expect(practice, line).toContain(text(line))
    expect(home, line).toContain(text(line))
  }
  // The copy this page once kept outlived the case's correction (evidence directive, 9 December)…
  expect(practice).not.toMatch(/every quarter|new hires learn|guides and training have been used/)
  // …and the page's source keeps no copy of the record's words, so a later correction cannot leave one behind.
  const source = await readFile('src/design/FoundationPage.tsx', 'utf8')
  for (const line of words) expect(source, line).not.toContain(line.slice(0, 40))
  // The client hydrates from the same record, embedded as JSON.
  const island = practiceHtml.match(/<script type="application\/json" id="foundation-data">([\s\S]*?)<\/script>/)?.[1]
  expect(JSON.parse(island!).practiceExample.enable).toBe(claims.brief.result)
  // Other foundation pages carry no data of their own.
  expect(await html('/about/')).not.toContain('id="foundation-data"')
})

test('a JSON island cannot close its own script element, whatever the copy says', () => {
  const hostile = { line: 'A </script><script>alert(1)</script> and <!-- a comment', separators: 'a\u2028b\u2029c' }
  const island = escapeJson(hostile)
  expect(island).not.toContain('<')
  expect(island).not.toMatch(/[\u2028\u2029]/)
  expect(JSON.parse(island)).toEqual(hostile)
})

test('About states the foresight cohort once in the history and once under Recognition, not again in the thread', async () => {
  for (const era of careerEras) for (const part of era.parts) expect(part.text).not.toMatch(/cohort of 12/)
  const about = text(await html('/about/'))
  expect(about.match(/cohort of 12/g)).toHaveLength(2)
})

test('the career, Practice, the case roles and search say what the case records say', async () => {
  const about = text(await html('/about/')), practice = text(await html('/practice/'))
  const telematics = await html('/investigations/telematics/')
  // Management chose to move the check; the record says I built the evidence and made the case.
  expect(about).not.toContain('moved where verification happens')
  expect(about).toContain('built the evidence and made the case for verifying before payment, which leadership chose')
  // Two adoption scopes, never merged.
  expect(about).toContain('four peers adopted the purchasing workflow, and they, a supervisor and a manager adopted the text shortcuts')
  // The audio was unreliable, not absent; search titles and descriptions included.
  expect(about).not.toMatch(/audio failed|without audio/)
  expect(telematics).not.toMatch(/audio failed|without audio/)
  // One guide, in all four offices; the reach of one resource is never given to another.
  expect(practice).not.toMatch(/guides built|in use statewide/)
  expect(practice).toContain('the guide built from administrators’ knowledge, still shared across all four offices')
  // The claims processors built the guide from administrators' knowledge.
  const roles = await readFile('src/content/case-roles.ts', 'utf8')
  expect(roles).not.toContain('built the paperwork guide collectively.')
  expect(roles).toContain('The claims processors built the paperwork guide from it, collectively.')
})

test('the career by practice area uses each contribution’s own reviewed areas, and the same records, words and proof as the thread', () => {
  const areas = contributionsByArea()
  expect(areas.map(area => area.id)).toEqual(practiceAreas.map(area => area.id).filter(id => areas.some(area => area.id === id)))
  // The classification is the reviewed one, and never wider than what the linked case shows.
  expect(Object.fromEntries(records.filter(record => record.areas).map(record => [record.id, record.areas]))).toEqual(reviewedAreas)
  for (const record of records.filter(entry => entry.areas)) {
    expect(record.proof && !isLater(record.proof), `${record.id} has proof from its own period`).toBe(true)
    for (const area of record.areas!) expect(caseAreas[slugOf(record.proof!.href)!], `${record.id} → ${area}`).toContain(area)
  }
  for (const area of areas) {
    for (const item of area.items) {
      const record = records.find(entry => entry.id === item.id)!
      expect(record, item.id).toBeTruthy()
      // Same words, same proof, and the period it belongs to.
      expect(item.text).toBe(record.text)
      expect(item.proof).toEqual(record.proof)
      expect(item.context).toBe(record.context)
      expect(record.areas).toContain(area.id)
      expect(isLater(item.proof)).toBe(false)
    }
    // A context is a period of the career, never a case label: several cases from one employer are one context.
    expect(area.contexts).toEqual([...new Set(area.items.map(item => item.context))])
  }
  expect(Object.fromEntries(areas.map(area => [area.id, area.contexts]))).toEqual({
    'process-evaluation': ['auto insurance, 2022–2026'],
    'technology-assessment': ['auto insurance, 2022–2026'],
    measurement: ['auto insurance, 2022–2026', 'consumer technology, 2019–2022'],
    'knowledge-systems': ['auto insurance, 2022–2026', 'consumer technology, 2019–2022'],
    'organizational-capacity': ['auto insurance, 2022–2026', 'volunteer civic information, 2020'],
  })
  // The later-period proof exists in the thread and is left out here.
  expect(records.filter(record => isLater(record.proof)).map(record => record.id)).toEqual(['accessibility-in-the-build'])
  const listed = areas.flatMap(area => area.items).map(item => item.id)
  expect(listed).not.toContain('accessibility-in-the-build')
  // A contribution without proof on the site has no area, so it stays in the thread only.
  for (const record of records.filter(entry => !entry.proof)) expect(listed).not.toContain(record.id)
  // Record ids are unique, so both views can name the same record.
  expect(new Set(records.map(record => record.id)).size).toBe(records.length)
})

test('the view by practice area reads without JavaScript, opens from the keyboard, says recurrence is not transfer, and passes axe', async ({ browser, page }) => {
  const areas = contributionsByArea()
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const plain = await context.newPage()
    await plain.goto(`${origin}/about/`)
    const view = plain.locator('#career-by-area')
    await expect(view).not.toHaveAttribute('open', '')
    await view.locator('summary').click()
    await expect(view).toHaveAttribute('open', '')
    await expect(view).toContainText('a recurrence, not evidence that one led to the other')
    // One heading names the view; the areas sit a level below it, and add no landmarks.
    await expect(view.getByRole('heading', { level: 3 })).toHaveText(['The same work, by practice area'])
    await expect(view.getByRole('heading', { level: 4 })).toHaveText(areas.map(area => area.label))
    await expect(view.locator('section, [role="region"]')).toHaveCount(0)
    await expect(view.locator('.pc-career-area-contexts')).toHaveText(areas.map(area => `${area.contexts.length === 1 ? 'One context' : `${area.contexts.length} contexts`}: ${area.contexts.join(' · ')}`))
    // Both views carry the same record ids, and each proof link opens a published case, named as the thread names
    // that record's link (matched by record: one case can be linked from two stages, once as later work).
    const items = areas.flatMap(area => area.items)
    await expect(view.locator('a')).toHaveCount(items.length)
    for (const item of items) {
      const thread = plain.locator(`.pc-career-static [data-record="${item.id}"], .pc-career-alongside[data-record="${item.id}"]`)
      await expect(thread, item.id).toHaveCount(1)
      const grouped = view.locator(`[data-record="${item.id}"] a`)
      await expect(grouped, item.id).toHaveCount(areas.filter(area => area.items.some(entry => entry.id === item.id)).length)
      await expect(grouped.first(), item.id).toHaveAttribute('href', item.proof.href)
      await expect(grouped.first(), item.id).toHaveText((await thread.locator('a').textContent())!.trim())
      expect((await plain.request.get(`${origin}${item.proof.href}`)).status(), item.proof.href).toBe(200)
    }
    // In the thread, the later-period proof says so in words…
    await expect(plain.locator('[data-record="accessibility-in-the-build"] a')).toHaveText('Later work: AI-assisted development · accessibility evaluation')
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
