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

test('the eight task readings trace all 38 invented examples with their qualification, without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto(origin + '/investigations/enterprise-ai/')
    await expect(page.locator('#proposals-title + p')).toContainText('The names, wording, membership and sizes below are invented.')
    const groups = page.locator('.case-interpretations details')
    await expect(groups).toHaveCount(8)
    const terms: string[] = []
    for (const group of await groups.all()) {
      await group.locator('summary').press('Enter')
      await expect(group.locator('p strong')).toContainText(/Would .+ belong/)
      await expect(group.locator('ul')).toBeVisible()
      terms.push(...await group.locator('li strong').allTextContents())
    }
    expect(terms).toHaveLength(38)
    expect(new Set(terms).size).toBe(38)
  } finally { await context.close() }
})

test('keyboard synthesis announces the change while retaining the recorded units', async ({page}) => {
  await page.goto(origin + '/investigations/enterprise-ai/')
  const instrument = page.locator('.pc-instrument')
  await expect(instrument.locator('#words button:visible')).toHaveCount(38)
  await instrument.locator('#words button').filter({hasText:'Directory'}).press('Enter')
  await expect(instrument.locator('#status')).toContainText('Directory')
  await instrument.locator('#next').press('Enter')
  await instrument.locator('#alternate').press('Space')
  await expect(instrument.locator('#status')).toContainText('glossary')
  await instrument.locator('#next').press('Enter')
  await expect(instrument.locator('#verbs button:visible')).toHaveCount(8)
  await expect(instrument.locator('#status')).toContainText('Eight illustrative challenges')
  await expect(instrument.locator('#status li, #status img, .pc-count')).toHaveCount(0)
})

test('the illustrated links and curves stay distinct from measurements in each compact reading', async ({page}) => {
  await page.goto(origin + '/investigations/')
  const proposals = page.locator('.work-edition [data-plate="enterprise-ai"]')
  await expect(proposals).toContainText('group sizes and connections here are illustrative')
  await expect(proposals.locator('ellipse[rx="12"]')).toHaveCount(38)
  await expect(proposals.locator('path')).toHaveCount(38)
  await expect(proposals.locator('circle[r="16"]')).toHaveCount(8)
  await expect(page.locator('[data-plate="telematics"]')).toContainText('do not encode scores')
  const readings = page.locator('[data-plate="telematics"] p')
  await expect(readings).toContainText('SUS ≈ 70, 0 to 100')
  await expect(readings).toContainText('NPS ≈ −20, −100 to 100')
  for (const path of ['/investigations/', '/#inquiry-brand-research']) {
    await page.goto(origin + path)
    const plate = page.locator('[data-plate="brand-research"]')
    await expect(plate).toContainText('not survey results')
    await expect(plate.locator('path')).toHaveCount(86)
  }
  await page.goto(origin + '/investigations/brand-research/')
  await expect(page.locator('.pc-study')).toContainText('Neither answer establishes a cause or represents a respondent')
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
  expect([...sources].sort()).toEqual(['/art/living-field-rest.svg', '/art/questions/portrait.svg', '/art/questions/wide.svg', '/art/spiral/inquiry.svg', '/art/spiral/portrait.svg', '/art/spiral/wide.svg', '/art/studies/domains.svg', '/art/studies/families.svg', '/art/studies/paths.svg'])
})
