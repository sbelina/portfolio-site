import { expect, test } from '@playwright/test'

const integratedSlugs = ['claims-operations', 'accessibility-ai', 'civic-service']

const origin = 'http://127.0.0.1:4175'

for (const slug of integratedSlugs) {
  for (const width of [375, 1440]) test(`${slug} at ${width}: evidence stays on the reading path and Return restores focus`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.goto(`${origin}/investigations/${slug}/`)
    const next = page.locator('.pc-int-next-up')
    await page.locator('.reading-contents a[href="#what-changed"]').click()
    await expect(next).toHaveAttribute('href', '#how-i-know')
    await next.press('Enter')
    await expect(page.locator('.pc-int-here')).toHaveText('How I know')
    await expect(page.locator('.reading-contents [aria-current]')).toHaveAttribute('href', '#how-i-know')
    await expect(next).toHaveAttribute('href', '#further')
    expect((await page.locator('#how-i-know').boundingBox())!.y).toBeGreaterThanOrEqual(
      await page.locator('.pc-int-aside').evaluate(node => node.getBoundingClientRect().bottom))
    await page.locator('.pc-int-return').press('Enter')
    await expect(page).toHaveURL(/#what-changed$/)
    await expect(next).toBeFocused()
    await expect(next).toHaveAttribute('href', '#how-i-know')
    expect(await page.locator('.pc-int-claim-text').evaluateAll(items => items.every(item => item.scrollWidth <= item.clientWidth))).toBeTruthy()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.locator('.reading-back a[href="/#selected-work"]').click()
    await page.waitForURL(origin + '/#selected-work', { waitUntil: 'domcontentloaded' })
    await expect(page.locator('#selected-work')).toBeInViewport()
  })
}

test('AI accessibility distinguishes a simulation from participant evidence before opening sources', async ({ page }) => {
  await page.goto(origin + '/investigations/accessibility-ai/')
  const claims = page.locator('.pc-int-claim')
  await expect(claims.locator('summary').getByText('A simulation, not a test with people.')).toBeVisible()
  await claims.first().locator('summary').press('Enter')
  await expect(claims.first().locator('.pc-int-claim-body')).toBeVisible()
})

test('the four homepage investigations lead straight to the inquiry and keep the full case link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 })
  await page.goto(origin + '/#selected-work')
  const cards = page.locator('#selected-work .hire-stories article')
  await expect(cards).toHaveCount(4)
  await page.evaluate(() => document.fonts.ready)
  await expect.poll(async () => page.evaluate(() => document.querySelector('#pc-selected-title')!.getBoundingClientRect().top -
    document.querySelector('.pc-header')!.getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(0)
  await page.getByRole('button', { name: 'Read all four' }).press('Enter')
  for (const card of await cards.all()) {
    await card.locator('summary').press('Enter')
    const full = await card.getByRole('link', { name: /^Read the case study/ }).getAttribute('href')
    await expect(card.getByRole('link', { name: /^Sources and limits/ })).toHaveAttribute('href', full + '#how-i-know')
  }
  await cards.nth(1).getByRole('link', { name: /^Sources and limits/ }).click()
  await expect(page.locator('#how-i-know-title')).toBeInViewport()
  await expect(page.locator('#question summary')).toContainText('What happens when information is sorted differently')
  await expect(page.locator('#question summary')).toContainText('proposed by Claude')
  await page.locator('#question summary').press('Enter')
  await expect(page.locator('#question li a')).toHaveCount(2)
})
