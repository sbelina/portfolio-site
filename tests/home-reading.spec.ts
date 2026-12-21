import { expect, test } from '@playwright/test'

const home = 'http://127.0.0.1:4175/'
const optional = /living-spiral-canvas|\/api\/conditions/

test('direct Read skips the live resources and retains proof across inquiry links and reload', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => { if (optional.test(request.url())) requests.push(request.url()) })
  await page.goto(home + '#spiral-reading')
  const reading = page.locator('#spiral-reading')
  await expect(reading).toBeFocused()
  await expect(reading).toBeInViewport()
  await expect(page.locator('.pc-spiral-stage')).toHaveCount(0)
  await expect(page.locator('#employment-evidence a')).toHaveCount(2)
  await expect(page.locator('#spiral-reading h4')).toContainText(['What exists', 'How we understand it', 'What else is possible'])
  await page.locator('.hire-stories nav a').nth(1).press('Enter')
  await expect(page).toHaveURL(/\?view=read#spiral-reading/)
  await page.reload()
  await expect(page.locator('.hire-field a', { hasText: 'Explore the spiral' })).toBeVisible()
  expect(requests).toEqual([])
  await page.getByRole('link', { name: 'Explore the spiral', exact: true }).press('Enter')
  await expect(page.locator('.pc-spiral-canvas')).toBeVisible()
  await expect.poll(() => requests.some(url => url.includes('living-spiral-canvas'))).toBe(true)
  expect(requests.some(url => url.includes('/api/conditions'))).toBe(false)
  await page.getByRole('button', { name: 'Perspective' }).press('Enter')
  await page.getByRole('button', { name: 'Conditions' }).press('Enter')
  await expect.poll(() => requests.some(url => url.includes('/api/conditions'))).toBe(true)
})

test('leaving the live field restores keyboard reading, Back and Forward at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 })
  await page.goto(home)
  const canvas = page.locator('.pc-spiral-canvas')
  await expect(canvas).toBeVisible()
  await page.getByRole('link', { name: 'Read without the spiral', exact: true }).press('Enter')
  await expect(canvas).toHaveCount(0)
  await expect(page.locator('#spiral-reading')).toBeFocused()
  await page.goBack()
  await expect(canvas).toBeVisible()
  await expect(page.getByRole('link', { name: 'Read without the spiral', exact: true })).toBeFocused()
  await page.goForward()
  await expect(canvas).toHaveCount(0)
  await expect(page.locator('#spiral-reading')).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
})

test('without script the same reading and case links remain in the native disclosure', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  try {
    await page.goto(home + '?view=read#spiral-reading')
    const disclosure = page.locator('.pc-home-reading')
    if (!await disclosure.evaluate(el => el.hasAttribute('open'))) await disclosure.locator('summary').press('Enter')
    await expect(page.locator('#spiral-reading')).toBeVisible()
    await expect(page.locator('#employment-evidence a')).toHaveCount(2)
    await expect(page.locator('#spiral-reading a[href="/investigations/"]')).toBeVisible()
  } finally { await page.close() }
})

test('a delayed synthetic location cannot start a request after entering Read', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'geolocation', { value: {
      getCurrentPosition(success: PositionCallback) {
        window.addEventListener('synthetic-location', () => {
          success({ coords: { latitude: 0, longitude: 0 } } as GeolocationPosition)
        }, { once: true })
      },
    } })
  })
  await page.route('**/api/conditions*', route => route.fulfill({ json: { status: 'unavailable' } }))
  await page.goto(home)
  await page.getByRole('button', { name: 'Perspective' }).press('Enter')
  await page.getByRole('button', { name: 'Conditions' }).press('Enter')
  await page.getByRole('button', { name: 'Use my location' }).press('Enter')
  await expect(page.getByText('Waiting for location permission')).toBeVisible()
  await page.getByRole('link', { name: 'Read without the spiral', exact: true }).press('Enter')
  await expect(page.locator('#spiral-reading')).toBeFocused()
  const requests = await page.evaluate(() => {
    const calls: string[] = []
    const fetch = window.fetch
    window.fetch = (...args) => { calls.push(String(args[0])); return fetch(...args) }
    window.dispatchEvent(new Event('synthetic-location'))
    window.fetch = fetch
    return calls
  })
  expect(requests).toEqual([])
})

test('forward retries deferred reading focus once and respects a new keyboard destination', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 })
  for (const move of [false, true]) {
    await page.goto(home)
    const canvas = page.locator('.pc-spiral-canvas')
    const trigger = page.getByRole('link', { name: 'Read without the spiral', exact: true })
    const target = page.locator('#spiral-reading')
    await expect(canvas).toBeVisible()
    await trigger.press('Enter')
    await expect(target).toBeFocused()
    await page.goBack()
    await expect(canvas).toBeVisible()
    await expect(trigger).toBeFocused()
    // Emulate the browser deferring one focus request for newly disclosed
    // content. On the second pass a reader moves away before the retry.
    await target.evaluate((node, move) => {
      const el = node as HTMLElement
      const focus = el.focus.bind(el)
      el.focus = () => {
        el.focus = focus
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
        if (move) document.querySelector<HTMLAnchorElement>('#pc-hero-work a[href="/resume/"]')!.focus()
      }
    }, move)
    await page.goForward()
    await expect(canvas).toHaveCount(0)
    const destination = move ? page.locator('#pc-hero-work a[href="/resume/"]') : target
    await expect(destination).toBeFocused()
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    await expect(destination).toBeFocused()
  }
})
