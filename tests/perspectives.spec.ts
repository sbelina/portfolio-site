import { test, expect } from '@playwright/test'

const route = 'http://127.0.0.1:4175/system/compositions/encounter/'

test('a turn changes the projection and keeps the chain, destinations and headline', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(route)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(page.locator('h1')).toHaveText('I investigate what exists, how we understand it, and what else is possible.')
  await expect(page.locator('.pc-spiral-copy .pc-origin')).toBeVisible()
  const links = page.locator('#spiral-reading a')
  const original = await links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))
  await page.getByRole('button', { name: 'Trace a reading path' }).click()
  await expect(page.locator('.pc-spiral')).toHaveAttribute('data-lens', 'relationships')
  await page.getByRole('button', { name: 'Open into a vortex' }).click()
  await expect(page.locator('.pc-spiral-panel > [role=status]')).toContainText('Vortex')
  expect(await links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))).toEqual(original)
  const turn = page.getByRole('slider', { name: 'Viewing angle' })
  const view = page.locator('#entanglement figure svg')
  const coordinates = () => view.locator('g').evaluateAll(nodes => nodes.map(n => n.getAttribute('transform')))
  const before = await coordinates()
  await turn.press('End')
  await expect(turn).toHaveValue('90')
  await expect(view.locator('text')).toHaveText(['A', 'B', 'C', 'D'])
  await expect(view.locator('line')).toHaveCount(3)
  expect(await coordinates()).not.toEqual(before)
  await turn.press('Home')
  expect(await coordinates()).toEqual(before)
})

test('no script: the same change of angle and the two weightings remain readable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 760 } })
  try {
    const page = await context.newPage()
    await page.goto(route)
    await expect(page.locator('#entanglement input')).toHaveCount(0)
    await page.locator('#entanglement summary').press('Enter')
    await expect(page.locator('#entanglement details')).toContainText('A → B → C → D')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await page.locator('#entanglement a').press('Enter')
    await page.locator('#compare-frames summary').last().press('Enter')
    const result = page.locator('#compare-frames details').last()
    await expect(result).toContainText('Target 0.400 · Fitted 0.305')
    await expect(result).toContainText('Target 0.400 · Fitted 0.280')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  } finally { await context.close() }
})

test('direct entry clears the measured header and both prior evidence bookmarks resolve', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 })
  await page.goto(route + '#entanglement')
  await expect(page.locator('.pc-header')).toHaveAttribute('data-measured', 'true')
  await expect.poll(() => page.evaluate(() => document.querySelector('#crossing-title')!.getBoundingClientRect().top >= document.querySelector('.pc-header')!.getBoundingClientRect().bottom)).toBe(true)
  await page.goto(new URL('/investigations/civic-service/#pc-ba-title', route).href)
  await expect(page.locator('#pc-ba-title')).toBeInViewport()
  await page.goto(new URL('/system/compositions/integrated/claims-operations/', route).href)
  await expect(page.locator('.case-source-mark').first()).toHaveAttribute('href', '/investigations/claims-operations/#how-i-know')
})
