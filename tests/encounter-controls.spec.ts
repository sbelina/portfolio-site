import { expect, test } from '@playwright/test'
import { foundationPages } from '../src/content/site-map'

const home = 'http://127.0.0.1:4175/'
test.use({ reducedMotion: 'reduce' })

for (const [width, height] of [[1440, 960], [768, 1024], [390, 844], [320, 568]]) {
  test(`Perspective at ${width}: open in place, follow either path, change form and return`, async ({ page }) => {
    test.setTimeout(75_000)
    await page.setViewportSize({ width, height })
    await page.route('**/api/conditions*', route => route.fulfill({ json: { status: 'unavailable' } }))
    await page.goto(home)
    const trigger = page.locator('.pc-perspective-trigger')
    const panel = page.locator('#spiral-perspectives')
    const view = (id: string) => panel.locator(`[data-view="${id}"]`)
    const drawing = page.locator('.pc-spiral-canvas')
    await expect(drawing).toBeVisible()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(panel).toBeHidden()
    await expect(page.locator('#spiral-construction, .pc-spiral-inspector')).toHaveCount(0)
    await expect(page.locator('#employment-evidence a')).toHaveCount(2)
    await page.evaluate(() => document.fonts.ready)
    const original = await drawing.elementHandle()
    const frame = () => drawing.evaluate(element => {
      const rect = element.getBoundingClientRect()
      return [rect.left, rect.top + scrollY, rect.width, rect.height].map(Math.round)
    })
    await trigger.scrollIntoViewIfNeeded()
    const initial = await frame()
    await trigger.click()
    await expect(panel).toBeVisible()
    await expect(panel.locator('[data-view]')).toHaveCount(6)
    expect(await frame()).toEqual(initial)
    await expect(panel.locator('.pc-spiral-weather')).toBeHidden()
    await view('relationships').click()
    for (const button of await panel.locator('fieldset:not(#spiral-views) button').all()) {
      await button.click()
      const links = page.locator('.pc-spiral-points ol:not([hidden]) a')
      await expect(links.first()).toBeVisible()
      await expect.poll(() => links.evaluateAll(items => {
        const frame = items[0].closest('.pc-spiral-stage')!.getBoundingClientRect()
        const boxes = items.map(item => item.getBoundingClientRect())
        return boxes.every((a, i) => a.left >= frame.left && a.right <= frame.right &&
          a.top >= frame.top && a.bottom <= frame.bottom && a.height >= 44 &&
          boxes.slice(i + 1).every(b => b.left >= a.right || b.right <= a.left || b.top >= a.bottom || b.bottom <= a.top))
      })).toBe(true)
    }
    await view('possibilities').click()
    const slider = panel.getByRole('slider')
    await slider.press('End')
    await expect(slider).not.toHaveValue('100')
    await panel.getByRole('button', { name: 'Open into a vortex' }).click()
    await panel.getByRole('button', { name: 'Return to the cone' }).click()
    await slider.press('Escape')
    await expect(trigger).toBeFocused()
    await expect(panel).toBeHidden()
    await trigger.press('Enter')
    await expect(slider).not.toHaveValue('100')
    await panel.getByRole('button', { name: 'Restore baseline' }).click()
    await expect(slider).toHaveValue('100')
    await view('structure').click()
    await trigger.click()
    await page.evaluate(() => scrollTo(0, 0))
    await expect.poll(frame).toEqual(initial)
    expect(await original!.evaluate(element => element.isConnected)).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}

test('Conditions distinguishes source and fixture and ignores a superseded location prompt', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'geolocation', { value: {
      getCurrentPosition(success: PositionCallback) {
        window.addEventListener('allow-location', () => success({ coords: { latitude: 0, longitude: 0 } } as GeolocationPosition))
      },
    } })
  })
  await page.route('**/api/conditions*', route => route.fulfill({ json: {
    status: 'observed', place: 'Madison', station: 'TEST', observedAt: '2026-01-01T12:00:00Z',
    stale: true, temperatureC: 12, windKmh: null, humidityPercent: null,
  } }))
  await page.goto(home)
  const local = page.getByRole('button', { name: 'Use my location' })
  await page.locator('.pc-perspective-trigger').click()
  await expect(local).toBeHidden()
  await page.locator('[data-view=conditions]').click()
  const source = page.locator('.pc-spiral-weather [role=status]')
  await expect(source).toContainText('NWS older observation, station TEST')
  await expect(local).toHaveAccessibleDescription(/rounded.*edge cache/)
  await local.click()
  await expect(source).toContainText('Waiting for location permission')
  await page.locator('.pc-spiral-fixtures button').last().click()
  await expect(source).toContainText('Synthetic fixture')
  expect(await page.evaluate(() => {
    let requested = false
    window.fetch = () => { requested = true; return Promise.resolve(new Response()) }
    window.dispatchEvent(new Event('allow-location'))
    return requested
  })).toBe(false)
  await page.locator('[data-view=time]').click()
  await expect(local).toBeHidden()
})

test('the Experiments route opens the shared studies and returns to the entrance', async ({ page }) => {
  await page.route('**/api/conditions*', route => route.fulfill({ json: { status: 'unavailable' } }))
  await page.goto(home + 'lab/')
  await page.getByRole('link', { name: 'Study the spiral' }).click()
  await expect(page).toHaveURL(home.slice(0, -1) + foundationPages.spiral.path + '#spiral-studies')
  const index = page.locator('#spiral-studies')
  await index.getByRole('button', { name: /S01/ }).click()
  await expect(page.locator('#spiral-construction summary')).toBeFocused()
  await expect(page.locator('#spiral-construction legend').filter({ hasText: /S0[1-5]/ })).toHaveCount(5)
  await index.getByRole('button', { name: /S08/ }).click()
  await expect(page.locator('.pc-spiral-weather')).toBeVisible()
  await index.getByRole('link', { name: /S09/ }).click()
  await expect(page).toHaveURL(home)
  await expect(page.locator('.pc-perspective-trigger')).toHaveAttribute('aria-expanded', 'false')
})

test('phone menu keeps the native destinations with touch and without JavaScript', async ({ browser }) => {
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, javaScriptEnabled })
    try {
      await page.goto(home)
      const nav = page.locator('.public-navigation')
      if (javaScriptEnabled) await nav.getByRole('button', { name: 'Menu' }).tap()
      const links = nav.getByRole('link')
      await expect(links).toHaveCount(6)
      expect(await links.evaluateAll(items => items.map(a => a.getAttribute('href')))).toEqual(['/investigations/', '/practice/', '/about/', '/lab/', '/contact/', '/resume/'])
      await nav.getByRole('link', { name: 'Work', exact: true }).tap()
      await expect(page).toHaveURL(home + 'investigations/')
    } finally { await page.close() }
  }
})
