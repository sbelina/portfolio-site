import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { careerEras, careerRecords, moves } from '../src/content/career'

const origin = 'http://127.0.0.1:4175'
const newestFirst = [...careerEras].reverse()

test('the thread changes axis without gaps or reordering, with each practice derived from its own period', async ({ page }) => {
  await page.goto(origin)
  const list = page.locator('.pc-career-brief-list')
  for (const era of newestFirst) {
    const row = list.locator(`[data-era="${era.id}"]`)
    const present = moves.filter(({ move }) => careerRecords.some(r => era.contexts.includes(r.context) && r.move === move))
    await expect(row.locator('.pc-era-moves li')).toHaveText(present.map(m => m.move))
    await expect(row.locator('h3 a')).toHaveAttribute('href', '/about/#career-era-' + era.id)
    await expect(row.locator('.pc-era-insight p')).toHaveText(era.turn)
  }
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    await page.evaluate(() => document.fonts.ready)
    const boxes = await list.locator('.pc-era-thread').evaluateAll(els => els.map(el => el.getBoundingClientRect().toJSON()))
    expect(boxes).toHaveLength(newestFirst.length)
    for (const [i, next] of boxes.slice(1).entries()) {
      const prev = boxes[i]
      expect(Math.abs(width < 944 ? next.top - prev.bottom : next.left - prev.right)).toBeLessThan(1)
      expect(Math.abs(width < 944 ? next.left - prev.left : next.top - prev.top)).toBeLessThan(1)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
  }
})

test('each period lands on its dated evidence, with the same attributed contributions in both views', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const era of newestFirst) {
    await page.goto(origin)
    await page.locator('.hire-more > summary').press('Enter')
    await page.locator(`[data-era="${era.id}"] h3 a`).press('Enter')
    const target = page.locator('#career-era-' + era.id)
    await expect(target).toBeFocused()
    await expect(target.locator('.pc-kicker')).toBeInViewport()
    await expect(target.locator('.pc-kicker')).toHaveText(era.years)
    const ids = await target.locator('[data-record]').evaluateAll(els => els.map(el => el.getAttribute('data-record')))
    expect(ids.sort()).toEqual(careerRecords.filter(r => era.contexts.includes(r.context)).map(r => r.id).sort())
  }
  for (const name of ['By time', 'By method']) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(page.locator('.pc-record-use')).toHaveCount(3)
    await expect(page.locator('[data-record="claims-guide"] .pc-record-use')).toHaveText('Four offices used the guide for more than two years')
    await expect(page.locator('[data-record="storm-workflow"] .pc-record-use')).toHaveText(/^by my account,/)
  }
})

test('the overview and paired Practice stages retain accessible reading paths', async ({ page }) => {
  for (const [path, section] of [['/', '.pc-career-brief'], ['/practice/', '[aria-labelledby="practice-outputs-title"]']]) {
    await page.goto(origin + path)
    if (path === '/') await page.locator('.hire-more > summary').press('Enter')
    await expect(page.locator(section)).toBeVisible()
    const result = await new AxeBuilder({ page }).include(section).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
    expect(result.violations).toEqual([])
  }
})
