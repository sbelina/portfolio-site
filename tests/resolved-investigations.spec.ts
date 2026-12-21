import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const site = 'http://127.0.0.1:4175/investigations/'

test('the second answer is independent and a pairing can be revisited without motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(site + 'brand-research/')
  const instrument = page.locator('.pc-instrument')
  const next = instrument.locator('#next')
  await expect(next).toBeVisible()
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  await next.press('Enter')
  const agreement = instrument.locator('#agreement')
  const influence = instrument.locator('#influence')
  await expect(influence).toContainText('barely')
  await influence.press('Space')
  await expect(agreement).toContainText('I agree.')
  await expect(influence).toContainText('shapes')
  await next.press('Enter')
  for (const width of [320, 390, 810, 1440]) {
    await page.setViewportSize({ width, height: 850 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
  await instrument.locator('#matrix button').first().press('Enter')
  await expect(agreement).toContainText('I disagree.')
  await expect(influence).toContainText('shapes')
  await instrument.locator('#back').press('Enter')
  await expect(agreement).toContainText('I disagree.')
  await instrument.locator('#proof').click()
  await expect(instrument.locator('#boundary')).toContainText('no causal effect')
  await expect(instrument.locator('[slot="source"]')).toHaveAttribute('href', '#how-i-know')
  expect((await new AxeBuilder({page}).include('.pc-discovery').analyze()).violations).toEqual([])
})

test('Work keeps each illustrative request through synthesis and the two instruments separate', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(site)
  await page.locator('.work-edition h2 a[href$="/enterprise-ai/"]').press('Enter')
  const ai = page.locator('.pc-discovery[data-case="enterprise-ai"]')
  await expect(ai.locator('#words button:visible')).toHaveCount(38)
  const names = await ai.locator('#words button').allTextContents()
  await ai.locator('#p21').press('Enter')
  await ai.locator('#next').press('Enter')
  await ai.locator('#alternate').press('Enter')
  await expect(ai.locator('#prompt')).toContainText('glossary')
  await ai.locator('#next').press('Enter')
  await expect(ai.locator('#verbs button:visible')).toHaveCount(8)
  const traced: string[] = []
  for (const verb of await ai.locator('#verbs button').all()) {
    await verb.press('Enter')
    const words = ai.locator('#words button:visible')
    traced.push(...await words.allTextContents())
    await words.first().press('Enter')
    await expect(ai.locator('#prompt')).toContainText((await words.first().getAttribute('title'))!)
  }
  expect(traced.sort()).toEqual(names.map((word,i) => String(i+1).padStart(2,'0') + ' ' + word))
  await expect(ai.locator('[slot="continue"]')).toHaveAttribute('href', '#contribution')
  await page.goBack()
  await page.locator('.work-edition h2 a[href$="/brand-research/"]').press('Enter')
  await expect(page.locator('.pc-discovery[data-case="brand-research"] #study')).toHaveAttribute('data-state', '0')
  expect((await new AxeBuilder({page}).include('.pc-discovery').analyze()).violations).toEqual([])
})

test('late artwork preserves an already opened proposal trace and its keyboard position', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  let resume!: () => void
  const pending = new Promise<void>(resolve => { resume = resolve })
  await page.route('**/assets/instrument-*.js', async route => {
    await pending
    await route.continue()
  })
  try {
    await page.goto(site + 'enterprise-ai/', { waitUntil: 'domcontentloaded' })
    const trace = page.locator('.pc-discovery-record details > summary')
    await trace.press('Enter')
    await expect(page.locator('.pc-discovery-record details[open] li')).toHaveCount(38)
    await page.evaluate(() => document.fonts.ready)
    const top = () => trace.evaluate(el => el.getBoundingClientRect().top)
    const before = await top()
    resume()
    await expect(page.locator('.pc-discovery #next')).toBeVisible()
    await expect(trace).toBeFocused()
    await expect(page.locator('.pc-discovery-record details[open] li')).toHaveCount(38)
    await expect.poll(async () => Math.abs(await top() - before)).toBeLessThan(2)
  } finally {
    resume()
  }
})
