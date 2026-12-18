import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// Observatory hub.
const production = 'http://127.0.0.1:4175'
const members = ['/system/living-spiral/', '/lab/atlas/', '/lab/atlas/text/', '/lab/atlas/inquiries/', '/lab/edge-case/', '/experiments/reveal-hidden-work/']

test('hub lists every experiment with native links, labels and no JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    const response = await page.goto(`${production}/lab/`)
    expect(response?.status()).toBe(200)
    expect(response?.headers()['x-robots-tag']).toContain('noindex')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Experiments*')
    await expect(page.getByText('The experiments below are invented or illustrative', { exact: false })).toBeVisible()
    // The layered connections field reads as text without JavaScript, every association a sentence.
    const field = page.getByRole('region', { name: 'Follow the relationship, not the category.' })
    await expect(field.locator('.pc-cfield-text')).toHaveAttribute('open', '')
    await expect(field.locator('.pc-cfield-list')).toContainText('#systems contains #operations')
    const index = page.locator('.pc-observatory-index')
    for (const href of members) {
      await expect(index.locator(`a[href="${href}"]`)).toHaveCount(1)
      expect((await page.request.get(`${production}${href}`)).status(), href).toBe(200)
    }
    await expect(index.getByRole('link', { name: 'Edge Case — experimental', exact: true })).toHaveAttribute('href', '/lab/edge-case/')
    expect(await (await page.request.get(`${production}/sitemap.xml`)).text()).not.toMatch(/\/lab\//)
  } finally { await context.close() }
})

test('every observatory page marks its section in the primary menu', async ({ page }) => {
  for (const route of members) {
    await page.goto(`${production}${route}`)
    const link = page.getByRole('navigation', { name: 'Primary navigation', exact: true }).getByRole('link', { name: 'Experiments — experimental', exact: true })
    await expect(link, route).toHaveAttribute('aria-current', 'true')
  }
})

test('game page offers global navigation and a way back to the hub', async ({ page }) => {
  await page.goto(`${production}/lab/edge-case/`)
  await expect(page.getByRole('navigation', { name: 'Primary navigation', exact: true }).getByRole('link')).toHaveCount(7)
  await page.getByRole('link', { name: '← Experiments' }).click()
  await expect(page).toHaveURL(`${production}/lab/`)
})

test('hub has no automatically detectable accessibility violations', async ({ page }) => {
  await page.goto(`${production}/lab/`)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('the production build serves a playable game: Enter opens the full-window shell', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(`${production}/lab/edge-case/`)
  await page.getByRole('button', { name: /^(Enter|Continue)/ }).click()
  await expect(page.locator('.ec-shell')).toHaveAttribute('role', 'dialog')
  await expect(page.locator('.ec-menu').getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  expect(errors).toEqual([])
})

test('field names stay legible and the picker follows the same points and layers', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(production + '/lab/')
  const stage = page.locator('.pc-cfield-stage')
  const picker = page.getByRole('combobox', { name: 'Trace a point' })
  await expect(picker).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 820 })
    const obscured = await stage.evaluate(el => {
      const box = el.getBoundingClientRect()
      const names = [...el.querySelectorAll('[data-kind="project"] .pc-cfield-name')]
      return names.filter(node => {
        const rect = node.getBoundingClientRect()
        const overlap = names.some(other => {
          const b = other.getBoundingClientRect()
          return other !== node && rect.left < b.right && rect.right > b.left && rect.top < b.bottom && rect.bottom > b.top
        })
        return overlap || !rect.width || rect.left < box.left || rect.right > box.right || rect.top < box.top ||
          rect.bottom > box.bottom || getComputedStyle(node).backgroundColor !== getComputedStyle(el).backgroundColor
      }).map(node => node.textContent)
    })
    expect(obscured).toEqual([])
  }
  await page.setViewportSize({ width: 320, height: 568 })
  for (const layer of ['core', 'thinking', 'archive']) {
    await page.locator('.pc-cfield-layers input').nth(['core', 'thinking', 'archive'].indexOf(layer)).check()
    const options = await picker.locator('option').count()
    await expect(stage.getByRole('button')).toHaveCount(options - 1)
    const topic = stage.getByRole('button', { name: '#systems, Topic', exact: true })
    await topic.press('Enter')
    await expect(picker).toHaveValue('tag-systems')
    await picker.selectOption('claims-operations')
    await expect(stage.locator('button[aria-pressed=true]')).toHaveAccessibleName('Insurance operations, Case study')
    await expect(page.locator('.pc-cfield-panel h3')).toHaveText('Insurance operations')
    await picker.selectOption('')
    await expect(stage.locator('button[aria-pressed=true]')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
})
