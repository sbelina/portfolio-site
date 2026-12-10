import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { cosmosRings } from '../src/design/Cosmos'
import { areaStartingPoints } from '../src/content/engagement'

/**
 * Owner feedback, 9 December 2026: the intro "was more swirling"; "the swirling cosmos would be great as a hero
 * background"; "Evidence: my account" did nothing on every case; the homepage "still feels way too long", with a
 * recommended order (identity, value and contact; selected work; capabilities and deliverables; professional
 * experience; practice and intellectual work; next steps). The handoff of the same day (T01, E09) moved the cosmos
 * back to the intro only and gave the hero the Threshold figure.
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
  // Every practice area says what it delivers, in full, from the engagement record (directive v2.1 §7.0).
  expect(home.match(/class="pc-area-delivers"/g)).toHaveLength(5)
  expect(home.match(/class="pc-area-outputs"/g)).toHaveLength(5)
  for (const area of Object.values(areaStartingPoints)) {
    expect(home).toContain(area.line)
    for (const item of area.receive) expect(home).toContain(item)
  }
  // The quote band moved out: its full version is in Field Notes.
  expect(home).not.toContain('pc-interlude')
})

test('the hero sits on the observatory surface beside the Threshold figure, which never adds sideways scrolling', async ({ browser }) => {
  // Handoff T01 (9 December): the homepage figure is the helical Threshold, a still first; the swirling cosmos
  // stays in the /lab/ intro. tests/construction.spec.ts covers the figure's motion gate and fallbacks.
  for (const width of [320, 375, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      const hero = page.locator('.pc-hero')
      await expect(hero).toHaveAttribute('data-surface', 'observatory')
      await expect(hero.locator('.pc-hero-cosmos')).toHaveCount(0)
      // Above 961px, with motion allowed, the entrance runs once and settles on the still, or gives way to it on an
      // engine too slow to draw it (directive v2.1 §6; tests/construction.spec.ts covers both); below, the still is
      // the figure from the start.
      const figure = hero.locator('.pc-threshold')
      await expect(figure).toHaveAttribute('data-entrance', width > 961 ? /running|settled|failed/ : 'none')
      await expect(figure).toHaveAttribute('data-entrance', /^(settled|none|failed)$/, { timeout: 12_000 })
      await expect(figure).toHaveAttribute('data-mode', 'still')
      await expect(figure.locator('.pc-threshold-still')).toBeVisible()
      // The words come first and stay reachable.
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(hero.getByRole('link', { name: 'See the case studies' })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width)).toBe(true)
      // Nothing on the homepage turns on its own (E09: nothing moves just to decorate).
      expect(await turning(page)).toBe(0)
    } finally { await context.close() }
  }
})

test('with reduced motion the cosmos in the intro rests as a complete drawing', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/lab/`)
    // A trial press scrolls Start into place first; see pressStart in current-intro.spec.ts.
    await page.getByRole('button', { name: 'Start the sequence', exact: true }).click({ trial: true })
    await page.getByRole('button', { name: 'Start the sequence', exact: true }).click()
    await expect(page.locator('.pc-intro .intro-cosmos')).toBeVisible()
    expect(await turning(page)).toBe(0)
    await expect(page.locator('.pc-intro circle.pc-cosmos-star')).toHaveCount(cosmosRings.reduce((sum, ring) => sum + ring.stars.length, 0))
  } finally { await context.close() }
})

test('the intro swirls from its first step: the cosmos sits behind the scene, decorative, and turns', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/lab/`)
    // A trial press scrolls Start into place first; see pressStart in current-intro.spec.ts.
    await page.getByRole('button', { name: 'Start the sequence', exact: true }).click({ trial: true })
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
