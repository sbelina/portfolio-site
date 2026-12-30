import { expect, test, type Locator } from '@playwright/test'

const site = 'http://127.0.0.1:4175'
test.use({ reducedMotion: 'no-preference', viewport: { width: 1280, height: 960 } })

// Position the real document. Never drive the animation by writing its inputs.
async function place(figure: Locator, travel: number) {
  await figure.evaluate(async (element, progress) => {
    await document.fonts.ready
    const { top, height } = element.getBoundingClientRect()
    const y = innerHeight * .83 - progress * (innerHeight * .62 + height)
    scrollTo({ top: scrollY + top - y, behavior: 'instant' })
  }, travel)
  await expect.poll(() => figure.evaluate(node => Number(getComputedStyle(node).getPropertyValue('--pc-travel'))))
    .toBeCloseTo(travel, 2)
}

test('Work unwinds its two trust questions while the link, crossing and all 86 paths stay put', async ({ page }) => {
  await page.goto(site + '/investigations/')
  const drawing = page.locator('.decision-link [data-plate="brand-research"]')
  const read = () => drawing.evaluate(node => {
    const paths = node.querySelectorAll('path')
    const pin = node.querySelector('circle')!
    return {
      scale: Number(getComputedStyle(paths[0]).scale.split(' ')[1]),
      offset: getComputedStyle(paths[1]).strokeDashoffset,
      fixed: [paths.length, pin.parentElement!.getAttribute('transform'), node.closest('a')!.href, node.clientHeight],
    }
  })
  await place(drawing, .32)
  const first = await read()
  expect(first.fixed[0]).toBe(86)
  await place(drawing, .68)
  const second = await read()
  expect(second.fixed).toEqual(first.fixed)
  expect(second.scale).toBeGreaterThan(first.scale)
  expect(second.offset).not.toBe(first.offset)
  await place(drawing, .32)
  expect((await read()).scale).toBeCloseTo(first.scale, 2)
})

test('the handoff trace leaves the selected release rule, focus and result alone on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 })
  await page.goto(site + '/practice/')
  const demo = page.locator('.pc-tse')
  const drawing = demo.locator('.pc-tse-svg')
  const strand = drawing.locator('.pc-tse-scene > path').nth(1)
  await demo.locator('input[name=pc-tse-move]').nth(1).check()
  await place(drawing, .46)
  await expect(drawing.locator('[data-scene]')).toHaveAttribute('data-scene', 'record')
  await expect(strand).toHaveCSS('stroke-dasharray', 'none')
  await demo.locator('input[name=pc-tse-move]').last().check()
  const choice = demo.getByRole('radio', { name: 'On verification' })
  await choice.check()
  await choice.focus()
  const trace = () => strand.evaluate(node => getComputedStyle(node).strokeDashoffset)
  await place(drawing, .3)
  const before = await trace()
  const result = await demo.getByRole('status').innerText()
  await place(drawing, .65)
  expect(await trace()).not.toBe(before)
  await expect(demo).toHaveAttribute('data-step', '2')
  await expect(choice).toBeChecked()
  await expect(choice).toBeFocused()
  expect(await demo.getByRole('status').innerText()).toBe(result)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('motion preferences switch a live illustration back to the static original and back again', async ({ page }) => {
  await page.goto(site + '/work-with-me/')
  const drawing = page.locator('[data-practice="measurement"]')
  await place(drawing, .5)
  const turns = () => drawing.locator('g ellipse:first-child').evaluateAll(nodes => nodes.map(n => getComputedStyle(n).rotate))
  const [left, right] = await turns()
  expect(parseFloat(left)).toBeLessThan(0)
  expect(parseFloat(right)).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('[data-scrub]')).toHaveCount(0)
  expect(await turns()).toEqual(['none', 'none'])
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(drawing).toHaveAttribute('data-scrub', '')
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('[data-scrub]')).toHaveCount(0)
  expect(await turns()).toEqual(['none', 'none'])
})

test('without scripting, every investigation keeps its complete drawing and destination', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto(site + '/investigations/')
  await expect(page.locator('.decision-link[href] [data-plate] > svg')).toHaveCount(9)
  await expect(page.locator('[data-scrub]')).toHaveCount(0)
  await expect(page.locator('.decision-link [data-plate="enterprise-ai"] [data-request] path')).toHaveCount(38)
  await page.close()
})

test('the thread follows the selected inquiry, leaves the control in place and respects Read', async ({ page }) => {
  await page.goto(site + '/#selected-work')
  const thread = page.locator('.hire-stories .pc-spiral-thread')
  const active = page.locator('.hire-stories nav [aria-current]')
  await expect(active).toHaveText('Claims')
  await expect(thread).toHaveAttribute('data-fold', 'crossing')
  await place(thread, .32)
  const lead = thread.locator('path').last()
  const initial = await lead.getAttribute('d')
  expect(initial).toMatch(/^M/)
  await place(thread, .67)
  expect(await lead.getAttribute('d')).not.toBe(initial)
  await expect(active).toHaveText('Claims')
  const trust = page.locator('.hire-stories nav a').nth(2)
  await trust.focus()
  const top = (await trust.boundingBox())!.y
  await trust.press('Enter')
  await expect(thread).toHaveAttribute('data-fold', 'pair')
  await expect(trust).toBeFocused()
  expect(Math.abs((await trust.boundingBox())!.y - top)).toBeLessThan(1.1)
  await page.locator('.hire').getByRole('button', { name: 'Pause', exact: true }).click()
  await expect(thread).toBeHidden()
  await page.goto(site + '/?view=read#spiral-reading')
  await expect(page.locator('.pc-spiral-thread')).toHaveCount(0)
})

test('the same thread marks the short read and withdraws with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(site + '/investigations/')
  const trust = page.locator('.work-edition').filter({ has: page.locator('[data-plate="brand-research"]') })
  const seam = trust.locator('.pc-spiral-thread')
  await place(seam, .5)
  await expect(seam).toHaveAttribute('data-fold', 'pair')
  await trust.locator('h2 a').click()
  const rule = page.locator('.pc-short-read-rule .pc-spiral-thread')
  await place(rule, .5)
  await expect(rule).toHaveAttribute('data-fold', 'pair')
  await expect(rule).toHaveAttribute('aria-hidden', 'true')
  await expect(rule).toHaveCSS('pointer-events', 'none')
  await expect(page.locator('#investigation-glance-title')).toHaveAccessibleName('The short read')
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(rule).toBeHidden()
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
})
