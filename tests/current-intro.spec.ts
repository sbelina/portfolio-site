import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const origin = 'http://127.0.0.1:4175'
const introduction = 'Producing Curiosity introduction'
// Owner, 8 December 2026: the introduction is a piece of the Observatory, not an opener. A visitor
// starts it there by choice; closing it returns focus to the control that started it.
const start = 'Start the sequence'
/**
 * Start sits far down `/lab/`, so a plain click scrolls it into view and presses its centre in the same action.
 * Under load, headless WebKit sometimes hit-tests that press before the scroll has reached it: the press lands on
 * the surrounding list item and the piece never opens (measured 10 December: 4 of 120 presses on six parallel
 * pages; 0 of 120 with a trial press first). The trial press scrolls and checks the button without pressing it,
 * so the real press finds it already in place.
 */
async function pressStart(page: Page, how: 'click' | 'tap' = 'click') {
  const button = page.getByRole('button', { name: start, exact: true })
  await button[how]({ trial: true })
  await button[how]()
}
async function openPiece(page: Page, how: 'click' | 'tap' = 'click') {
  await page.goto(origin + '/lab/')
  await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
  await pressStart(page, how)
}

test('current intro requires exactly three step actions and a separate Dive, never a timer', async ({ page }) => {
  await page.clock.install(); await openPiece(page)
  const region = page.getByRole('region', { name: introduction })
  await page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?' }).click()
  await page.clock.runFor(8000)
  await expect(page.getByRole('button', { name: 'step 2: test the explanation' })).toBeVisible()
  await page.getByRole('button', { name: 'step 2: test the explanation' }).click()
  await page.clock.runFor(8000)
  await expect(page.getByRole('button', { name: 'step 3: show where they part' })).toBeVisible()
  await page.getByRole('button', { name: 'step 3: show where they part' }).click()
  await expect(region).toHaveAttribute('data-intro-phase', 'ready')
  const position = await page.evaluate(() => scrollY)
  await page.clock.runFor(12000)
  await page.locator('.pc-intro .intro-field').dispatchEvent('wheel', { deltaY: 200 })
  await page.locator('.pc-intro .depth-field').click({ force: true })
  await expect(region).toHaveAttribute('data-intro-phase', 'ready')
  expect(await page.evaluate(() => scrollY)).toBe(position)
  await page.getByRole('button', { name: 'Dive in to the portfolio', exact: true }).click()
  await page.clock.runFor(1300)
  await expect(region).toHaveCount(0)
  await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
})

test('keyboard focus follows the steps; held third-step Enter cannot also activate Dive', async ({ page }) => {
  await page.clock.install(); await openPiece(page)
  await expect(page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'step 2: test the explanation' })).toBeFocused()
  await page.keyboard.press('Space')
  await expect(page.getByRole('button', { name: 'step 3: show where they part' })).toBeFocused()
  await page.keyboard.down('Enter')
  const dive = page.getByRole('button', { name: 'Dive in to the portfolio', exact: true })
  await expect(dive).toBeFocused()
  await page.keyboard.down('Enter'); await page.keyboard.up('Enter')
  await page.clock.runFor(6000)
  await expect(dive).toBeVisible()
  await page.keyboard.press('Enter'); await page.clock.runFor(1300)
  await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
  await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
})

test('touch uses four independent activations without a third-tap compatibility click diving', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  try {
    const page = await context.newPage(); await page.clock.install(); await openPiece(page, 'tap')
    for (const name of ['Begin exploring the question: how does one produce curiosity?', 'step 2: test the explanation', 'step 3: show where they part']) await page.getByRole('button', { name, exact: true }).tap()
    await page.clock.runFor(8000)
    await expect(page.getByRole('region', { name: introduction })).toHaveAttribute('data-intro-phase', 'ready')
    await page.getByRole('button', { name: 'Dive in to the portfolio', exact: true }).tap()
    await page.clock.runFor(1300)
    await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
  } finally { await context.close() }
})

test('skip, a second start and a reduced-motion start keep the same explicit four actions', async ({ browser }) => {
  const context = await browser.newContext()
  try {
    const page = await context.newPage(); await openPiece(page)
    await page.getByRole('button', { name: 'Skip introduction', exact: true }).click()
    await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
    await page.reload(); await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await pressStart(page)
    for (const name of ['Begin exploring the question: how does one produce curiosity?', 'step 2: test the explanation', 'step 3: show where they part']) await page.getByRole('button', { name, exact: true }).click()
    await expect(page.getByRole('button', { name: 'Dive in to the portfolio', exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Dive in to the portfolio', exact: true }).click()
    await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
    await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
  } finally { await context.close() }
})

test('every page, the homepage first, opens on its content: the introduction never appears unasked', async ({ browser }) => {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('Denied visit preference') } }) })
    await page.goto(origin + '/')
    await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
    await expect(page.locator('#index-title')).toBeInViewport()
    await expect(page.getByRole('button', { name: /introduction/i })).toHaveCount(0)
    for (const path of ['/practice/', '/investigations/', '/#contact', '/lab/']) {
      await page.goto(origin + path)
      await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
    }
  } finally { await context.close() }
})

test('current intro has contrast, keyboard targets and enlarged narrow reading', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce', hasTouch: true })
  try {
    const page = await context.newPage(); await openPiece(page)
    await expect(page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?', exact: true })).toHaveAccessibleName(/how does one produce curiosity/)
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    for (const name of ['Begin exploring the question: how does one produce curiosity?', 'step 2: test the explanation', 'step 3: show where they part']) {
      const button = page.getByRole('button', { name, exact: true })
      await button.scrollIntoViewIfNeeded(); await expect(button).toBeInViewport(); await button.tap()
    }
    const dive = page.getByRole('button', { name: 'Dive in to the portfolio' })
    await dive.scrollIntoViewIfNeeded(); await expect(dive).toBeInViewport()
    expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations).toEqual([])
    await dive.tap(); await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
  } finally { await context.close() }
})

test('skip during a Dive cancels its animation and starting again begins at the first step', async ({ page }) => {
  await page.clock.install(); await openPiece(page)
  for (const name of ['Begin exploring the question: how does one produce curiosity?', 'step 2: test the explanation', 'step 3: show where they part']) await page.getByRole('button', { name, exact: true }).click()
  await page.getByRole('button', { name: 'Dive in to the portfolio', exact: true }).click()
  await page.clock.runFor(200)
  // Skip by keyboard while the Dive is moving: a pointer click waits for the button to stop
  // moving, which the running animation prevents in WebKit on slower CI machines.
  await page.getByRole('button', { name: 'Skip introduction', exact: true }).focus()
  await page.keyboard.press('Enter')
  await pressStart(page)
  await page.clock.runFor(6000)
  await expect(page.getByRole('region', { name: introduction })).toHaveAttribute('data-intro-phase', 'question')
  await expect(page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?', exact: true })).toBeVisible()
})

test('enlarged touch readers can pan vertically without accidentally completing an intro step', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Raw touch input via CDP is Chromium-only; WebKit touch is covered by the Edge Case touch tests')
  const context = await browser.newContext({ viewport: { width: 320, height: 740 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage(); await openPiece(page, 'tap')
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    const client = await context.newCDPSession(page)
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 160, y: 640 }] })
    for (const y of [560, 480, 400]) await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 160, y }] })
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    // The intro is an overlay with its own scroll, so panning moves the overlay rather than the window.
    await expect.poll(() => page.evaluate(() => Math.max(scrollY, document.querySelector('.pc-intro')?.scrollTop ?? 0))).toBeGreaterThan(0)
    await expect(page.getByRole('region', { name: introduction })).toHaveAttribute('data-intro-phase', 'question')
    await expect(page.getByRole('button', { name: 'Skip introduction', exact: true })).toBeInViewport()
    await page.getByRole('button', { name: 'Skip introduction', exact: true }).tap()
    await expect(page.getByRole('region', { name: introduction })).toHaveCount(0)
  } finally { await context.close() }
})

test('nested layers retain the visible account, native focus and reading position without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 }, hasTouch: true })
  try {
    const page = await context.newPage(); await page.goto(origin + '/')
    await expect(page.locator('.pc-tse-static h3')).toHaveText(['Test.', 'Show.', 'Enable.'])
    // The practice folds into a native card; it opens without JavaScript.
    await page.locator('#practice-fold > summary').tap()
    await expect(page.locator('#practice-fold')).toHaveAttribute('open', '')
    const questions = page.getByText('Questions behind Test', { exact: true })
    await questions.scrollIntoViewIfNeeded(); await questions.focus(); const before = await page.evaluate(() => scrollY)
    await page.keyboard.press('Enter'); await expect(page.getByText('What else could explain this outcome?', { exact: true })).toBeVisible()
    expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThanOrEqual(2)
    await page.keyboard.press('Space'); await expect(questions).toBeFocused()
    // Without JavaScript the pattern is complete text: every case study's distinction, already open.
    await expect(page.locator('.pc-field-text')).toHaveAttribute('open', '')
    await expect(page.locator('.pc-field-text li')).toHaveCount(9)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    // The field is folded under the practice and independent inquiry (owner, 9 December); it opens without JavaScript.
    await page.locator('#pattern-fold > summary').tap()
    await expect(page.getByText('FIG · Case studies · each point is two related things taken for one; its far end shows what became of the work', { exact: true })).toBeVisible()
    // The Observatory's piece reads as text without JavaScript, and offers no control that can't work.
    await page.goto(origin + '/lab/')
    await expect(page.getByRole('heading', { name: 'How does one produce curiosity?', level: 2 })).toBeVisible()
    await expect(page.getByRole('button', { name: start })).toHaveCount(0)
    await page.getByText('Read the sequence as text', { exact: true }).tap()
    await expect(page.locator('.pc-observatory-piece ol li')).toHaveCount(3)
  } finally { await context.close() }
})

test('the introduction is a short investigation: each step changes the drawing, and the words say the same', async ({ page }) => {
  await openPiece(page)
  const scene = page.locator('.pc-intro .intro-scene')
  await expect(scene).toHaveAttribute('data-stage', '0')
  await expect(page.locator('.pc-intro .depth-field--scene')).toHaveAttribute('aria-hidden', 'true')
  await expect(page.locator('.pc-intro .intro-hint').first()).toHaveText('Step 1: notice what doesn’t add up')
  await page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?' }).click()
  await expect(scene).toHaveAttribute('data-stage', '1')
  await expect(scene.locator('.intro-scene-caption')).toHaveText('01 · Notice · something doesn’t add up')
  await expect(page.locator('.pc-intro .sr-only[aria-live]')).toContainText('Noticed: something doesn’t add up.')
  await page.getByRole('button', { name: 'step 2: test the explanation' }).click()
  await expect(scene).toHaveAttribute('data-stage', '2')
  await expect(scene.locator('.intro-scene-lens')).toHaveCount(1)
  await page.getByRole('button', { name: 'step 3: show where they part' }).click()
  await expect(scene).toHaveAttribute('data-stage', '3')
  await expect(scene.locator('.intro-scene-caption')).toHaveText('03 · Show · Related. Not equivalent.')
  // Deck palette only: the thread is the orange of the drawings, never a status colour.
  const [thread, art] = await scene.evaluate(svg => {
    const probe = document.createElement('span'); probe.style.color = 'var(--signal-art)'; svg.parentElement!.append(probe)
    const value = [getComputedStyle(svg.querySelector('.intro-scene-thread')!).stroke, getComputedStyle(probe).color]; probe.remove(); return value
  })
  expect(thread).toBe(art)
  // Text never fades: the question stays fully opaque through every step.
  expect(await page.locator('.pc-intro .intro-field').evaluate(element => getComputedStyle(element).opacity)).toBe('1')
})

test('the homepage skip link stays out of sight until focused, and the piece is listed in the Observatory', async ({ page }) => {
  await page.goto(origin + '/')
  const skip = page.getByRole('link', { name: 'Skip to main content', exact: true })
  const hidden = (await skip.boundingBox())!
  expect(hidden.y + hidden.height).toBeLessThanOrEqual(0)
  await skip.focus()
  expect((await skip.boundingBox())!.y).toBeGreaterThanOrEqual(0)
  await expect(page.locator('footer').getByRole('button')).toHaveCount(0)
  await page.goto(origin + '/lab/')
  const piece = page.locator('.pc-observatory-index > li').filter({ has: page.getByRole('heading', { name: 'How does one produce curiosity?' }) })
  await expect(piece).toHaveCount(1)
  await expect(piece.getByRole('button', { name: start, exact: true })).toHaveCount(1)
  await pressStart(page)
  await expect(page.getByRole('region', { name: introduction })).toBeVisible()
  // While the piece is open, the page beneath takes no focus or clicks.
  await expect(page.locator('main')).toHaveAttribute('inert', '')
})

test('Back a step undoes one step at a time, never counts as a step and never dives', async ({ page }) => {
  await openPiece(page)
  const region = page.getByRole('region', { name: introduction })
  const scene = page.locator('.pc-intro .intro-scene')
  const back = page.getByRole('button', { name: 'Back a step', exact: true })
  await expect(back).toHaveCount(0)
  await page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?' }).click()
  await page.getByRole('button', { name: 'step 2: test the explanation' }).click()
  await page.getByRole('button', { name: 'step 3: show where they part' }).click()
  await expect(region).toHaveAttribute('data-intro-phase', 'ready')
  await back.click()
  await expect(region).toHaveAttribute('data-intro-phase', 'steps')
  await expect(scene).toHaveAttribute('data-stage', '2')
  await expect(page.getByRole('button', { name: 'step 3: show where they part' })).toBeVisible()
  await expect(page.locator('.pc-intro .sr-only[aria-live]')).toContainText('Back one step.')
  await back.click()
  await expect(scene).toHaveAttribute('data-stage', '1')
  await back.click()
  await expect(scene).toHaveAttribute('data-stage', '0')
  await expect(back).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Begin exploring the question: how does one produce curiosity?' })).toBeFocused()
  // Forward again still takes three steps, then a separate Dive.
  await page.keyboard.press('Enter'); await page.keyboard.press('Enter'); await page.keyboard.press('Enter')
  await expect(region).toHaveAttribute('data-intro-phase', 'ready')
  await expect(page.getByRole('button', { name: 'Dive in to the portfolio', exact: true })).toBeVisible()
})

test('a tap on Back a step goes back and does not also reach the field as a step forward', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  try {
    const page = await context.newPage()
    await openPiece(page, 'tap')
    const scene = page.locator('.pc-intro .intro-scene')
    const tap = async (name: string) => { const box = (await page.getByRole('button', { name, exact: true }).boundingBox())!; await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2) }
    await tap('Begin exploring the question: how does one produce curiosity?')
    await expect(scene).toHaveAttribute('data-stage', '1')
    await tap('step 2: test the explanation')
    await expect(scene).toHaveAttribute('data-stage', '2')
    await tap('Back a step')
    await expect(scene).toHaveAttribute('data-stage', '1')
    await page.waitForTimeout(400)
    await expect(scene).toHaveAttribute('data-stage', '1')
  } finally { await context.close() }
})

test('touch Skip closes once and returns to the experiment without activating the header underneath', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 820 }, hasTouch: true, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await openPiece(page, 'tap')
    await page.getByRole('button', { name: 'Skip introduction', exact: true }).tap()
    await expect(page.getByRole('button', { name: start, exact: true })).toBeFocused()
    await expect(page).toHaveURL(origin + '/lab/')
    await pressStart(page, 'tap')
    await expect(page.getByRole('region', { name: introduction })).toHaveAttribute('data-intro-phase', 'question')
  } finally { await context.close() }
})
