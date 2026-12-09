import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { cosmosRings } from '../src/design/Cosmos'

/**
 * Owner feedback, 9 December 2026: the intro "was more swirling"; "the swirling cosmos would be great as a hero
 * background"; "Evidence: my account" did nothing on every case; the homepage "still feels way too long", with a
 * recommended order (identity, value and contact; selected work; capabilities and deliverables; professional
 * experience; practice and intellectual work; next steps).
 */
const origin = 'http://127.0.0.1:4175'
const turning = (page: import('@playwright/test').Page) => page.evaluate(() => document.getAnimations().filter(animation => (animation as CSSAnimation).animationName === 'pc-cosmos-turn').length)

test('the homepage follows the owner’s order: professional evidence first, the inquiry folded, then next steps', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const ids = ['index-title', 'pc-selected-title', 'pc-paths-title', 'pc-areas-title', 'pc-career-title', 'pc-folds-title', 'pc-practice-title', 'pc-pattern-title', 'pc-explore-title', 'contact-title']
  for (const [index, id] of ids.entries()) {
    expect(home, id).toContain(`id="${id}"`)
    if (index) expect(home.indexOf(`id="${id}"`), id).toBeGreaterThan(home.indexOf(`id="${ids[index - 1]}"`))
  }
  // Every practice area says what it delivers, from the engagement record.
  expect(home.match(/class="pc-area-delivers"/g)).toHaveLength(5)
  // The quote band moved out: its full version is in Field Notes.
  expect(home).not.toContain('pc-interlude')
})

test('the hero sits on the observatory surface over a decorative cosmos that never adds sideways scrolling', async ({ browser }) => {
  for (const width of [320, 375, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      const hero = page.locator('.pc-hero')
      await expect(hero).toHaveAttribute('data-surface', 'observatory')
      const cosmos = hero.locator('.pc-hero-cosmos')
      await expect(cosmos).toHaveAttribute('aria-hidden', 'true')
      await expect(cosmos.locator('svg')).toHaveCount(cosmosRings.length + 1)
      // The words sit above the cosmos and stay reachable.
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(hero.getByRole('link', { name: 'See the case studies' })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width)).toBe(true)
      // Each ring turns at its own speed, the inner fastest: a swirl, not one spinning plate.
      expect(await turning(page)).toBe(cosmosRings.length + 1)
      const durations = await cosmos.locator('svg').evaluateAll(rings => rings.map(ring => parseFloat(getComputedStyle(ring).animationDuration)))
      expect(durations.slice(0, cosmosRings.length)).toEqual([...durations.slice(0, cosmosRings.length)].sort((a, b) => a - b))
      expect(new Set(durations).size).toBe(durations.length)
    } finally { await context.close() }
  }
})

test('with reduced motion the cosmos rests as a complete drawing, on the homepage and in the intro', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/`)
    expect(await turning(page)).toBe(0)
    await expect(page.locator('.pc-hero-cosmos circle.pc-cosmos-star')).toHaveCount(cosmosRings.reduce((sum, ring) => sum + ring.stars.length, 0))
    await page.goto(`${origin}/lab/`)
    await page.getByRole('button', { name: 'Start the sequence', exact: true }).click()
    await expect(page.locator('.pc-intro .intro-cosmos')).toBeVisible()
    expect(await turning(page)).toBe(0)
  } finally { await context.close() }
})

test('the intro swirls from its first step: the cosmos sits behind the scene, decorative, and turns', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/lab/`)
    await page.getByRole('button', { name: 'Start the sequence', exact: true }).click()
    const cosmos = page.locator('.pc-intro .depth-field--scene > .intro-cosmos')
    await expect(cosmos).toHaveAttribute('aria-hidden', 'true')
    expect(await turning(page)).toBe(cosmosRings.length)
    // The stage clips the cosmos: the piece never scrolls sideways or grows taller than its content.
    const overflow = await page.locator('.pc-site.pc-intro').evaluate(element => ({ x: element.scrollWidth - element.clientWidth }))
    expect(overflow.x).toBeLessThanOrEqual(0)
    // The question stays above the field and keeps its one action per step.
    await expect(page.locator('.question-trigger')).toBeVisible()
  } finally { await context.close() }
})

test('no case, card or homepage entry prints an “Evidence:” marker; how each status is known stays recorded', async ({ page }) => {
  for (const route of ['/', '/investigations/', '/investigations/claims-operations/', '/investigations/civic-service/']) {
    await page.goto(`${origin}${route}`)
    await expect(page.locator('main')).not.toContainText('Evidence: my account')
    await expect(page.locator('main')).not.toContainText('Evidence: documented')
    await expect(page.locator('.case-evidence')).toHaveCount(0)
  }
})

test('the cosmos is deterministic and stays within its drawing', () => {
  const stars = cosmosRings.flatMap(ring => ring.stars)
  expect(stars.length).toBe(240)
  for (const star of stars) expect(Math.hypot(star.x, star.y)).toBeLessThanOrEqual(560)
  for (const ring of cosmosRings) for (const [p, q] of ring.links) { expect(ring.stars).toContain(p); expect(ring.stars).toContain(q) }
})
