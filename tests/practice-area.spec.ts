import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { caseAreas, demonstratedAreas, methodFamilies, methodHref, workHref } from '../src/content/capabilities'
import { areaStartingPoints } from '../src/content/engagement'
import { caseNames } from '../src/content/primary-evidence'

const origin = 'http://127.0.0.1:4175'
const areas = demonstratedAreas(Object.keys(caseAreas))
const pages = [['/', '.pc-area-list'], ['/work-with-me/', '.pc-entry-points']] as const

test.use({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })

for (const [path, root] of pages) {
  test(`area readings and their evidence survive without scripts on ${path}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } })
    try {
      const page = await context.newPage()
      await page.goto(origin + path)
      if (path === '/') await page.locator('.hire-more > summary').press('Enter')
      const articles = page.locator(root + ' article')
      await expect(articles).toHaveCount(areas.length)
      for (const [index, area] of areas.entries()) {
        const item = articles.nth(index)
        const point = areaStartingPoints[area.id]
        await expect(item.getByRole('heading', { name: area.label, exact: true })).toBeVisible()
        await expect(item.locator('.pc-entry-line')).toHaveText(point.line)
        const example = await item.locator('.pc-area-example').getAttribute('href')
        const slug = area.slugs.find(s => example === `/investigations/${s}/`)
        expect(slug).toBeTruthy()
        await expect(item.getByRole('img')).toHaveAccessibleName(new RegExp('Illustration for ' + caseNames[slug!]))
        await expect(item.locator(`a[href="${workHref(area.id)}"]`)).toBeVisible()
        if (path !== '/') {
          await expect(item).toHaveId(area.id)
          await expect(item.locator('.pc-area-when')).toContainText(point.when)
          for (const id of point.was) await expect(item.locator('#' + id)).toHaveCount(1)
          const links = await item.locator('a[href^="/investigations/"]:not([href*="?"])').evaluateAll(all => all.map(a => a.getAttribute('href')))
          expect(links.sort()).toEqual(area.slugs.map(s => `/investigations/${s}/`).sort())
          if ('alsoShown' in point) await expect(item.getByText(point.alsoShown.label)).toHaveAttribute('href', point.alsoShown.href)
        }
        const summary = item.locator('summary')
        await expect(summary).toContainText(area.label)
        await expect(item.locator('.pc-area-outputs')).toBeHidden()
        await summary.press('Enter')
        await expect(item.locator('.pc-area-outputs li')).toHaveText([...point.receive])
        await expect(item.locator('details p')).toHaveText(area.text)
        const methods = methodFamilies.flatMap(family => family.methods.filter(m => m.slugs.some(s => area.slugs.includes(s))))
        const hrefs = await item.locator('details a').evaluateAll(links => links.map(a => a.getAttribute('href')))
        expect(hrefs.sort()).toEqual(methods.map(m => methodHref(m.id)).sort())
      }
      await expect(articles.locator('details[open]')).toHaveCount(5)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    } finally { await context.close() }
  })

  test(`disclosures stay independent and hold the reading position on ${path}`, async ({ page, browserName }) => {
    await page.goto(origin + path)
    if (path === '/') await page.locator('.hire-more > summary').press('Enter')
    await page.evaluate(() => document.fonts.ready)
    const summaries = page.locator(root + ' summary')
    for (const i of [0, 2, 2, 4]) {
      const control = summaries.nth(i)
      await control.focus()
      await control.evaluate(node => node.scrollIntoView({ block: 'center' }))
      const y = (await control.boundingBox())!.y
      await page.keyboard.press('Space')
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      await expect(control).toBeFocused()
      expect(Math.abs((await control.boundingBox())!.y - y)).toBeLessThanOrEqual(1)
      expect(page.url()).toBe(origin + path)
    }
    await expect(page.locator(root + ' details[open]')).toHaveCount(2)
    if (browserName === 'chromium') {
      const scan = await new AxeBuilder({ page }).include(root).analyze()
      expect(scan.violations).toEqual([])
    }
    for (const width of [320, 768, 1100, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      expect(await page.locator(root).evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
    }
  })
}

for (const [path, root] of pages) {
  test(`returning from a method restores its disclosure and focused link on ${path}`, async ({ page }) => {
    await page.goto(origin + path)
    if (path === '/') await page.locator('.hire-more > summary').press('Enter')
    await page.evaluate(() => document.fonts.ready)
    const item = page.locator(root + ' article').nth(2)
    await item.locator('summary').press('Enter')
    const link = item.locator('details a').first()
    await link.focus()
    await link.evaluate(node => node.scrollIntoView({ block: 'center' }))
    const y = (await link.boundingBox())!.y
    await page.keyboard.press('Enter')
    await page.waitForURL('**/practice/#method-*')
    await page.goBack()
    await expect(item.locator('details')).toHaveAttribute('open', /.*/)
    await expect(link).toBeFocused()
    const position = async () => Math.abs((await link.boundingBox())!.y - y)
    await expect.poll(position).toBeLessThanOrEqual(1)
    if (path === '/') {
      // Reproduce a late header measurement after focus, without a timing bet.
      await page.locator('.pc-header').evaluate(header => {
        header.style.height = `${header.offsetHeight + 44}px`
      })
      await page.evaluate(() => new Promise<void>(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
      await expect.poll(position).toBeLessThanOrEqual(1)
    }
  })
}
