import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { areaAliases, caseAreas, methodFamilies, practiceAreas, resolveArea } from '../src/content/capabilities'
import { fieldLayout } from '../src/design/RelatedField'

/**
 * Directive PC-2026-12-08, step 4 (discovery, §6): five canonical practice areas replace the eight
 * capabilities, earlier addresses keep working, Work keeps one collection, Practice puts methods
 * first with anchors that link both ways, and the Related Field has no fixed ceiling.
 */
const origin = 'http://127.0.0.1:4175'
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const published = Object.keys(caseAreas)

test('the five practice areas are the directive’s, in its order, and every earlier capability address resolves', () => {
  expect(practiceAreas.map(area => [area.id, area.label])).toEqual([
    ['process-evaluation', 'Process & Program Evaluation'],
    ['technology-assessment', 'Technology & Resource Assessment'],
    ['measurement', 'Human Behavior & Measurement'],
    ['knowledge-systems', 'Information & Knowledge Systems'],
    ['organizational-capacity', 'Organizational & Community Capacity'],
  ])
  // The aliases the directive names.
  const named = { 'organizational-effectiveness': 'process-evaluation', 'service-design': 'process-evaluation', 'research-strategy': 'measurement', 'responsible-ai': 'technology-assessment', 'strategic-innovation': 'organizational-capacity', facilitation: 'organizational-capacity' }
  for (const [legacy, area] of Object.entries(named)) expect(resolveArea(legacy), legacy).toBe(area)
  // Every earlier ID (the eight capabilities and the 4 December taxonomy) lands on a canonical area.
  for (const legacy of Object.keys(areaAliases)) expect(practiceAreas.map(area => area.id), legacy).toContain(resolveArea(legacy))
  for (const area of practiceAreas) expect(resolveArea(area.id)).toBe(area.id)
  expect(resolveArea('not-an-area')).toBeUndefined()
  // Many-to-many: one record per case, each in at least one area, each area shown by at least one case.
  for (const slug of published) expect(caseAreas[slug].length, slug).toBeGreaterThan(0)
  for (const area of practiceAreas) expect(published.some(slug => caseAreas[slug].includes(area.id)), area.id).toBe(true)
})

test('an earlier filter address keeps working and is rewritten to the canonical one', async ({ page }) => {
  await page.goto(`${origin}/investigations/?capability=responsible-ai`)
  await expect(page).toHaveURL(/\/investigations\/\?area=technology-assessment$/)
  const filter = page.locator('details.reading-filter')
  await expect(filter.getByRole('button', { name: /Technology & Resource Assessment/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.reading-cards > li')).toHaveCount(published.filter(slug => caseAreas[slug].includes('technology-assessment')).length)
  await page.goto(`${origin}/investigations/?area=strategic-innovation`)
  await expect(page).toHaveURL(/\?area=organizational-capacity$/)
  // An unknown area shows every case rather than an empty page.
  await page.goto(`${origin}/investigations/?area=unknown`)
  await expect(page.locator('.reading-cards > li')).toHaveCount(published.length)
})

test('one collection and one area list: no second capability list on Work, About or the homepage', async () => {
  const work = await html('/investigations/')
  expect(work.match(/class="reading-cards"/g)).toHaveLength(1)
  expect(work).not.toMatch(/by capability/i)
  for (const slug of published) expect(work.match(new RegExp(`href="/investigations/${slug}/"`, 'g'))?.length, slug).toBeGreaterThanOrEqual(1)
  const home = await html('/')
  expect(home.match(/class="pc-area-list[^"]*"/g)).toHaveLength(1)
  // The two curated paths (9 December) are reading orders, not a second classification: their own list.
  expect(home.match(/class="pc-path-list"/g)).toHaveLength(1)
  expect(home).not.toContain('?capability=')
  const about = await html('/about/')
  expect(about).not.toContain('Five overlapping capabilities')
  expect(about).toContain('href="/practice/#agenda-title"')
  // Earlier section anchors still land where their content went.
  expect(home).toContain('id="pc-capabilities-title"')
  expect(about).toContain('id="about-capabilities-title"')
  expect(work).toContain('id="reading-by-capability-title"')
  const engagement = await html('/work-with-me/')
  for (const area of practiceAreas) expect(engagement).toContain(`id="${area.id}"`)
})

test('Practice puts methods and outputs first, then the principle opening the philosophical section', async () => {
  const practice = await html('/practice/')
  const at = (marker: string) => { const index = practice.indexOf(marker); expect(index, marker).toBeGreaterThan(0); return index }
  expect(at('id="practice-outputs-title"')).toBeLessThan(at('id="methods-title"'))
  expect(at('id="methods-title"')).toBeLessThan(at('id="practice-philosophy-title"'))
  expect(at('id="practice-philosophy-title"')).toBeLessThan(at('id="agenda-title"'))
  const philosophy = practice.slice(practice.lastIndexOf('<section', at('id="practice-philosophy-title"')), at('id="practice-philosophy-title"'))
  expect(philosophy).toContain('pc-principle')
})

test('method anchors and case pages link both ways', async () => {
  const practice = await html('/practice/')
  for (const family of methodFamilies) for (const method of family.methods) {
    expect(practice, method.id).toContain(`id="method-${method.id}"`)
    for (const slug of method.slugs) expect(await html(`/investigations/${slug}/`), `${slug} → ${method.id}`).toContain(`href="/practice/#method-${method.id}"`)
  }
  for (const slug of published) {
    const page = await html(`/investigations/${slug}/`)
    for (const [, id] of page.matchAll(/href="\/practice\/#method-([a-z-]+)"/g)) expect(practice, `${slug} links to ${id}`).toContain(`id="method-${id}"`)
    // Practice areas link back to the filtered collection.
    for (const area of caseAreas[slug]) expect(page, `${slug} → ${area}`).toContain(`href="/investigations/?area=${area}"`)
  }
})

test('each case’s opening block says how it is known, and the link lands on its section', async () => {
  for (const slug of published) {
    const page = await html(`/investigations/${slug}/`)
    const scope = page.indexOf('class="reading-scope"')
    expect(scope, slug).toBeGreaterThan(0)
    expect(scope, `${slug}: before the narrative`).toBeLessThan(page.indexOf('In this reading'))
    const block = page.slice(scope, page.indexOf('</dl>', scope))
    expect(block, slug).toContain('href="#how-i-know"')
    expect(page, slug).toContain('id="how-i-know"')
  }
})

test('the Related Field has a point for every case, with no fixed ceiling', async () => {
  const home = await html('/')
  const field = home.slice(home.indexOf('class="pc-pattern-pairs"'), home.indexOf('</ul>', home.indexOf('class="pc-pattern-pairs"')))
  expect(new Set([...field.matchAll(/href="\/investigations\/([a-z-]+)\/"/g)].map(match => match[1]))).toEqual(new Set(published))
  for (const count of [1, 9, 10, 13, 20, 31]) {
    const { spots, height } = fieldLayout(count)
    expect(spots, `${count} cases`).toHaveLength(count)
    expect(new Set(spots.map(spot => spot.join(','))).size, `${count} distinct points`).toBe(count)
    for (const [x, y] of spots) {
      expect(x).toBeGreaterThanOrEqual(60); expect(x).toBeLessThanOrEqual(740)
      expect(y).toBeGreaterThanOrEqual(40); expect(y).toBeLessThanOrEqual(height - 30)
    }
  }
  expect(fieldLayout(20).height).toBeGreaterThan(fieldLayout(13).height)
})

test('the Related Field shows every point at phone width, and its text list stays one disclosure away', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/`)
    // The field is folded under the practice and independent inquiry (owner, 9 December).
    await page.locator('#pattern-fold > summary').click()
    const points = page.locator('.pc-field-points button')
    await expect(points).toHaveCount(published.length)
    const stage = await page.locator('.pc-field-stage').boundingBox()
    for (const point of await points.all()) {
      const box = await point.boundingBox()
      expect(box!.x).toBeGreaterThanOrEqual(stage!.x - 1)
      expect(box!.x + box!.width).toBeLessThanOrEqual(stage!.x + stage!.width + 1)
    }
    await page.getByText('Read them all as text').click()
    await expect(page.locator('.pc-pattern-pairs > li')).toHaveCount(published.length)
  } finally { await context.close() }
})

test('link labels say where they go: no “learn more”, “click here” or bare “explore”', async () => {
  const vague = /^(learn more|read more|click here|here|more|see more|explore|details|link)$/i
  for (const route of ['/', '/investigations/', '/practice/', '/about/', '/work-with-me/', '/contact/', '/patterns/', '/writing/', '/lab/', ...published.map(slug => `/investigations/${slug}/`)]) {
    const page = (await html(route)).replace(/<script[\s\S]*?<\/script>/g, '')
    for (const [link, inner] of page.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)) {
      const label = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      if (label === 'Explore') expect(link).toContain('href="/lab/"')
      else expect(label, `${route}: “${label}”`).not.toMatch(vague)
    }
  }
})

test('phone menu keeps the hiring routes together and Writing remains in the footer', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/`)
    const nav = page.getByRole('navigation', { name: 'Primary navigation', exact: true })
    const menu = nav.getByRole('button', { name: 'Menu' })
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await menu.press('Enter')
    await expect(nav.getByRole('link')).toHaveCount(6)
    await expect(page.locator('.hire-footer').getByRole('link', { name: 'Writing', exact: true })).toHaveAttribute('href', '/writing/')
    await nav.getByRole('link').first().press('Escape')
    await expect(menu).toBeFocused()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  } finally { await context.close() }
})
