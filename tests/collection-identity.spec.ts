import { expect, test } from '@playwright/test'
import { caseStructures } from '../src/design/CaseStructure'

const site = 'http://127.0.0.1:4175/investigations/'

test('Work follows the record through the full collection and a change of order', async ({ page }) => {
  await page.goto(site)
  const opening = page.locator('.pc-work-opening')
  const subject = opening.locator('[data-subject]')
  const records = new Map<string, string>()
  for (const filter of ['', '?area=technology-assessment']) {
    if (filter) await page.goto(site + filter)
    await expect(opening.getByRole('button', { name: /Next investigation/ })).toBeVisible()
    const count = await page.locator('.reading-cards .pc-thumb').count()
    expect(count).toBeGreaterThan(1)
    for (let i = 0; i < count; i++) {
      const link = opening.locator('a[data-work-id]')
      const id = (await link.getAttribute('data-work-id'))!
      const slug = (await link.getAttribute('href'))!.split('/')[2]
      await expect(subject).toHaveAttribute('data-subject', id)
      await expect(subject).toContainText(caseStructures[slug].name)
      const drawing = await subject.locator(':scope > svg').innerHTML()
      if (filter) expect(drawing).toEqual(records.get(id))
      else records.set(id, drawing)
      await opening.getByRole('button', { name: /Next investigation/ }).press('Enter')
    }
  }
  expect(records.size).toBe(Object.keys(caseStructures).length)
})

test('change the reading without losing the underlying subjects or focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  for (const [slug, selector, count] of [
    ['telematics', '.study-people i', 5],
    ['knowledge-publishing', '.study-tags code', 2],
    ['operational-friction', '.study-entry b, .study-entry em', 5],
    ['knowledge-binder', '.study-sources span', 6],
    ['brand-research', 'svg circle', 3],
    ['accessibility-ai', '.study-aperture span', 2],
  ] as const) {
    await page.goto(site + slug + '/')
    const figure = page.locator('.pc-study')
    const second = figure.getByRole('button').last()
    await expect(second).toBeVisible()
    const marks = figure.locator(selector)
    await expect(marks).toHaveCount(count)
    const original = await marks.elementHandles()
    const content = await marks.allTextContents()
    await second.press('Enter')
    await expect(second).toBeFocused()
    await expect(second).toHaveAttribute('aria-pressed', 'true')
    expect(await marks.allTextContents()).toEqual(content)
    for (const mark of original) expect(await mark.evaluate(el => el.isConnected)).toBe(true)
    if (slug === 'knowledge-binder') await expect(figure.locator('.study-index span')).toHaveCount(9)
    if (slug === 'knowledge-publishing') await expect(figure.locator('small')).toHaveText(['Included','Included'])
    if (slug === 'telematics') await expect(figure.locator('.study-scales [aria-current=true]')).toContainText('NPS')
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth)).toBeTruthy()
  }
})

test('restore only the modeled checkpoint without discarding the file condition', async ({ page }) => {
  await page.goto(site + 'claims-operations/')
  const field = page.locator('.checkpoint')
  await field.locator('[name=checkpoint-problem]').last().check()
  const parent = await field.locator('.checkpoint-result').textContent()
  await field.locator('[name=checkpoint-order]').last().check()
  await expect(field.locator('.checkpoint-result')).not.toHaveText(parent!)
  await field.getByRole('button', { name: 'Restore original order' }).press('Enter')
  await expect(field.locator('.checkpoint-result')).toHaveText(parent!)
  await expect(field.locator('[name=checkpoint-problem]').last()).toBeChecked()
})

test('all six paired studies expose both readings without scripts', async ({ browser }) => {
  const p = await browser.newPage({ javaScriptEnabled: false })
  try {
    for (const slug of ['telematics','knowledge-publishing','knowledge-binder','operational-friction','brand-research','accessibility-ai']) {
      await p.goto(site + slug + '/')
      await expect(p.locator('.pc-study > div > strong')).toHaveCount(2)
      await expect(p.locator('.pc-study button')).toHaveCount(0)
    }
  } finally { await p.close() }
})

test('writing preserves every excerpt and its order without scripts', async ({ browser }) => {
  const { writings } = await import('../src/content/writing')
  const p = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } })
  try {
    await p.goto('http://127.0.0.1:4175/writing/')
    for (const item of writings) {
      const quote = p.locator('#' + item.id + ' blockquote p')
      expect(await quote.textContent()).toBe(item.excerpt)
      await expect(quote).toBeVisible()
      expect(await quote.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
    }
  } finally { await p.close() }
})
