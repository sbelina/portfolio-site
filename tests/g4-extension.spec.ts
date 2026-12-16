import { expect, test } from '@playwright/test'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

/**
 * Directive v2.1, G4 (extension): each remaining surface uses a representation suited to its own evidence, invents
 * no weights, and keeps only motion that carries meaning. Plus the rights and alt register the gate asks for.
 */
const origin = 'http://127.0.0.1:4175'
const pages = async (dir = 'dist'): Promise<string[]> => (await Promise.all((await readdir(dir, { withFileTypes: true })).map(entry => {
  const full = path.join(dir, entry.name)
  return entry.isDirectory() ? pages(full) : Promise.resolve(entry.name.endsWith('.html') ? [full] : [])
}))).flat()

test('the proposals figure draws 38 proposals and 8 alike areas, with no invented group sizes, readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/investigations/enterprise-ai/`)
    const figure = page.getByRole('region', { name: 'From proposals to problems' })
    await expect(figure.getByRole('img', { name: '38 separate proposals' }).locator('.case-dot')).toHaveCount(38)
    const areas = figure.getByRole('list', { name: 'Eight shared challenge areas' })
    await expect(areas.getByRole('listitem')).toHaveText(Array.from({ length: 8 }, (_, index) => `Challenge area ${index + 1}`))
    // Nothing inside an area can be counted: the record does not say how many proposals each holds.
    await expect(areas.locator('.case-dot, svg, [style*="width"]')).toHaveCount(0)
    const sizes = await areas.getByRole('listitem').evaluateAll(items => items.map(item => Math.round(item.getBoundingClientRect().height)))
    expect(new Set(sizes).size, `area heights ${sizes}`).toBe(1)
    await expect(figure.locator('.case-visual-caption')).toContainText('how many proposals each area holds, and the areas’ names, are not published')
    await expect(figure.locator('.case-visual-count')).toHaveText('8 challenge areas, from 38 proposals')
  } finally { await context.close() }
})

test('the proposals figure switches views by keyboard, says so in one line, and its number is plain text', async ({ page }) => {
  await page.goto(`${origin}/investigations/enterprise-ai/`)
  const figure = page.getByRole('region', { name: 'From proposals to problems' })
  await expect(figure.getByRole('list', { name: 'Eight shared challenge areas' })).toBeVisible()
  const status = figure.locator('[aria-live="polite"]')
  // Nothing is announced on arrival; a change of view is announced as one sentence, not as eight list items.
  await expect(status).toHaveText('')
  await figure.getByRole('radio', { name: 'One by one' }).focus()
  await page.keyboard.press('Space')
  await expect(figure.getByRole('img', { name: '38 separate proposals' })).toBeVisible()
  await expect(figure.getByRole('list', { name: 'Eight shared challenge areas' })).toHaveCount(0)
  await expect(status).toHaveText('Showing 38 separate proposals.')
  await expect(status.locator('li, [role="img"]')).toHaveCount(0)
  // A count that ticked from 38 proposals to 8 areas changed units mid-count; nothing on the page counts now.
  await expect(page.locator('.pc-count, [data-count]')).toHaveCount(0)
  await expect(figure.locator('.case-visual-number')).toHaveText('8')
})

test('the case-header structures draw no invented sample or group sizes, in the header and the gallery thumbnails', async ({ page }) => {
  // Enterprise AI's drawing is its case header and its card on Work (the homepage does not feature it).
  for (const url of ['/investigations/enterprise-ai/', '/investigations/']) {
    await page.goto(`${origin}${url}`)
    const drawing = page.locator('svg:has([data-area])').first()
    // Thirty-eight proposals and eight alike areas, as recorded; no proposal is joined to an area, none is singled out.
    await expect(drawing.locator('[data-proposal]'), url).toHaveCount(38)
    await expect(drawing.locator('[data-area]'), url).toHaveCount(8)
    expect(new Set(await drawing.locator('[data-area]').evaluateAll(areas => areas.map(area => area.getAttribute('r')))).size, url).toBe(1)
    await expect(drawing.locator('.pc-legend-turn, .pc-legend-thread[stroke-dasharray]'), url).toHaveCount(0)
    await expect(drawing.locator('path.pc-legend-thread'), url).toHaveCount(1)
  }
  // Trust: two separate scales and no plotted points (the case publishes no individual responses), in its header,
  // on Work and on the homepage, which features it.
  await page.goto(`${origin}/investigations/brand-research/`)
  await expect(page.locator('.investigation-visual')).toContainText('Two separate scales')
  await expect(page.locator('svg.investigation-visual__structure path')).not.toHaveCount(0)
  await expect(page.locator('svg.investigation-visual__structure circle')).toHaveCount(0)
  for (const url of ['/investigations/', '/']) {
    await page.goto(`${origin}${url}`)
    const thumb = page.locator('.pc-thumb').filter({ hasText: 'Two separate scales' })
    await expect(thumb, url).toHaveCount(1)
    await expect(thumb.locator('svg path'), url).not.toHaveCount(0)
    await expect(thumb.locator('svg circle'), url).toHaveCount(0)
  }
  await page.goto(`${origin}/investigations/telematics/`)
  await expect(page.locator('.investigation-visual')).toContainText('measure different things')
  await expect(page.locator('.investigation-visual')).not.toContainText('unconnected')
})

test('the retired count leaves nothing behind in source or output', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'reads files only; one engine is enough')
  expect(await readFile('src/design/Interactions.tsx', 'utf8')).not.toMatch(/export function Count\b/)
  // `.pc-count-notice` (the analytics notice) is a different class; only `.pc-count` itself is retired.
  expect(await readFile('src/design/motion.css', 'utf8')).not.toMatch(/--pc-count|\.pc-count(?![-\w])|@keyframes pc-count\b/)
  for (const file of await pages()) expect(await readFile(file, 'utf8'), file).not.toMatch(/class="pc-count"/)
})

test('rights and alt register: every image is first-party with real alt text, and every sharing image is described', async ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'reads files only; one engine is enough')
  const sources = new Set<string>()
  for (const file of await pages()) {
    const html = await readFile(file, 'utf8')
    for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
      const source = tag.match(/\bsrc="([^"]+)"/)?.[1] ?? ''
      // Every image is served from this site's own files (no hotlinked or third-party images) …
      expect(source, `${file}: ${tag}`).toMatch(/^\/(?!\/)/)
      await readFile(path.join('dist', source.split(/[?#]/)[0]))
      // … and carries a description, unless it is explicitly hidden as decoration.
      if (!/\baria-hidden="true"|\brole="presentation"/.test(tag)) expect(tag, file).toMatch(/\balt="[^"]+"/)
      sources.add(source)
    }
    // A picture's alternative sources (the spiral's portrait still) are page images too: first-party and on file.
    for (const tag of html.match(/<source\b[^>]*>/g) ?? []) {
      const source = tag.match(/\bsrcset="([^"\s]+)"/i)?.[1]
      if (!source) continue
      expect(source, `${file}: ${tag}`).toMatch(/^\/(?!\/)/)
      await readFile(path.join('dist', source.split(/[?#]/)[0]))
      sources.add(source)
    }
    if (/property="og:image"/.test(html)) {
      expect(html, file).toMatch(/property="og:image:alt" content="[^"]+"/)
      const image = html.match(/property="og:image" content="https:\/\/producingcuriosity\.com(\/[^"]+)"/)?.[1]
      expect(image, `${file}: the sharing image is first-party`).toBeTruthy()
      await readFile(path.join('dist', image!))
    }
  }
  // The register (DEC-09, updated in DEC-13, the field studies record and the living spiral record, which also
  // registers the question field's stills) lists these page images; a new one needs its own source, rights and alt record.
  expect([...sources].sort()).toEqual(['/art/living-field-rest.svg', '/art/questions/portrait.svg', '/art/questions/wide.svg', '/art/spiral/portrait.svg', '/art/spiral/wide.svg', '/art/studies/domains.svg', '/art/studies/families.svg', '/art/studies/paths.svg'])
})
