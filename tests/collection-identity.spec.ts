import { expect, test } from '@playwright/test'
import { caseStructures } from '../src/design/CaseStructure'

const site = 'http://127.0.0.1:4175/investigations/'

test('Work follows the record through the full collection and a change of order', async ({ page }) => {
  await page.goto(site)
  const records = new Map<string, string>()
  for (const filter of ['', '?area=technology-assessment']) {
    if (filter) await page.goto(site + filter)
    const cards = page.locator('.reading-cards > .work-edition')
    await expect(cards).toHaveCount(filter ? 4 : 9)
    for (const card of await cards.all()) {
      const plate = card.locator('.inquiry-plate')
      const slug = (await plate.getAttribute('data-plate'))!
      await expect(card.locator('h2 a')).toHaveAttribute('href', '/investigations/' + slug + '/')
      expect(caseStructures[slug]).toBeDefined()
      const drawing = await plate.locator('svg').first().innerHTML()
      if (filter) expect(drawing).toEqual(records.get(slug))
      else records.set(slug, drawing)
    }
  }
  expect(records.size).toBe(Object.keys(caseStructures).length)
})

test('change the reading without losing the underlying subjects or focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  for (const [slug, selector, count] of [
    ['telematics', '[data-plate] circle[data-participant]', 5],
    ['knowledge-publishing', '.study-tags code', 2],
    ['operational-friction', '[data-plate] rect[data-field="security"], [data-plate] circle[data-field="choice"]', 5],
    ['knowledge-binder', '.study-sources span', 6],
    ['brand-research', '.trust-map > circle', 4],
    ['accessibility-ai', '.review-scope span', 2],
  ] as const) {
    await page.goto(site + slug + '/')
    const figure = page.locator('.pc-study')
    const second = slug === 'brand-research' ? figure.getByLabel('Strong', {exact:true}) : figure.getByRole('button').last()
    await expect(second).toBeVisible()
    const marks = figure.locator(selector)
    await expect(marks).toHaveCount(count)
    const original = await marks.elementHandles()
    const content = await marks.allTextContents()
    if (slug === 'brand-research') {
      // The four possible answer pairs stay fixed. The selected crossing
      // moves up in the same agreement column when influence changes.
      const positions = () => marks.evaluateAll(nodes => nodes.map(n => [
        n.getAttribute('cx'), n.getAttribute('cy'),
      ]))
      const grid = await positions()
      const selection = figure.locator('.trust-map g:has(> circle)')
      const crossing = () => selection.evaluate(g => {
        const { e, f } = (g as SVGGElement).getCTM()!
        return { x: e, y: f }
      })
      const before = await crossing()
      await second.press('Space')
      await expect(second).toBeChecked()
      await expect(figure.getByLabel('Agree', { exact: true })).toBeChecked()
      expect(await positions()).toEqual(grid)
      const after = await crossing()
      expect(after.x).toBeCloseTo(before.x, 2)
      expect(after.y).toBeLessThan(before.y)
    } else {
      await second.press('Enter')
      await expect(second).toHaveAttribute('aria-pressed', 'true')
    }
    await expect(second).toBeFocused()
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
      if (slug === 'brand-research') {
        await expect(p.locator('.case-visual-card')).toHaveCount(2)
        await expect(p.locator('.response-table tbody tr')).toHaveCount(4)
      } else await expect(p.locator('.pc-study > div > strong')).toHaveCount(2)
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
