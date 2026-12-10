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

test('the proposals figure switches views by keyboard, and its number stays still', async ({ page }) => {
  await page.goto(`${origin}/investigations/enterprise-ai/`)
  const figure = page.getByRole('region', { name: 'From proposals to problems' })
  await expect(figure.getByRole('list', { name: 'Eight shared challenge areas' })).toBeVisible()
  await figure.getByRole('radio', { name: 'One by one' }).focus()
  await page.keyboard.press('Space')
  await expect(figure.getByRole('img', { name: '38 separate proposals' })).toBeVisible()
  await expect(figure.getByRole('list', { name: 'Eight shared challenge areas' })).toHaveCount(0)
  // A count that ticked from 38 proposals to 8 areas changed units mid-count; the number is now plain text.
  const number = figure.locator('.case-visual-number')
  await expect(number).toHaveText('8')
  expect(await number.evaluate(element => getComputedStyle(element).animationName)).toBe('none')
})

test('the retired count leaves nothing behind in source or output', async () => {
  expect(await readFile('src/design/Interactions.tsx', 'utf8')).not.toMatch(/export function Count\b/)
  expect(await readFile('src/design/motion.css', 'utf8')).not.toMatch(/--pc-count|\.pc-count\b|@keyframes pc-count\b/)
  for (const file of await pages()) expect(await readFile(file, 'utf8'), file).not.toMatch(/class="pc-count"/)
})

test('rights and alt register: every image in the output has alt text, and every sharing image a description', async () => {
  for (const file of await pages()) {
    const html = await readFile(file, 'utf8')
    for (const tag of html.match(/<img\b[^>]*>/g) ?? []) expect(tag, file).toMatch(/\balt="[^"]*"/)
    if (/property="og:image"/.test(html)) expect(html, file).toMatch(/property="og:image:alt" content="[^"]+"/)
  }
})
