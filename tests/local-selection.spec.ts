import { devices, expect, test, type Locator, type Page } from '@playwright/test'

const origin = 'http://127.0.0.1:4175'
const point = (link: Locator) => link.evaluate(element => {
  const rect = element.getBoundingClientRect()
  return {
    x: rect.left, y: rect.top - (visualViewport?.offsetTop ?? 0), scroll: scrollY,
    hash: location.hash, length: history.length, focus: document.activeElement === element,
  }
})

async function frame(page: Page) {
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
}

async function open(page: Page, path: string) {
  await page.goto(origin + path)
  await page.evaluate(() => document.fonts.ready)
  await frame(page)
}

async function stage(control: Locator) {
  await control.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await frame(control.page())
}

// Use touch coordinates for the actual activation. A locator's automatic
// scroll-into-view must not be mistaken for a selection or mask a failure.
async function activate(control: Locator, label: string, key?: string, historyDelta = 0) {
  const page = control.page()
  if (key) await control.focus()
  const before = await point(control)
  const box = (await control.boundingBox())!
  expect(box.y).toBeGreaterThan(55)
  expect(box.y + box.height).toBeLessThanOrEqual(page.viewportSize()!.height)
  if (key) await page.keyboard.press(key)
  else await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)
  await frame(page)
  const first = await point(control)
  await page.waitForTimeout(160) // include deferred focus, history traversal and scroll anchoring
  const after = await point(control)
  console.log('POSITION', JSON.stringify({ browser: test.info().project.name, label, before, first, after }))
  for (const at of [first, after]) {
    expect(Math.abs(at.y - before.y), label).toBeLessThanOrEqual(1.1)
    expect(Math.abs(at.x - before.x), label).toBeLessThanOrEqual(1.1)
    expect(at.length).toBe(before.length + historyDelta)
    if (key) expect(at.focus).toBe(true)
  }
}

async function visitAndReturn(link: Locator, label: string) {
  const page = link.page()
  await stage(link)
  await link.focus()
  const before = await point(link)
  await page.keyboard.press('Enter')
  await page.waitForURL('**/investigations/*/**')
  await page.goBack()
  await expect(link).toBeFocused()
  await frame(page)
  const after = await point(link)
  console.log('RETURN', JSON.stringify({ browser: test.info().project.name, label, before, after }))
  expect(after.hash).toBe(before.hash)
  expect(Math.abs(after.y - before.y), label).toBeLessThanOrEqual(1.1)
}

test.use({ reducedMotion: 'reduce', hasTouch: true, viewport: { width: 390, height: 844 },
  isMobile: async ({ browserName }, use) => use(browserName !== 'firefox'),
  userAgent: async ({ browserName }, use) => use(browserName === 'webkit' ? devices['iPhone 13'].userAgent : undefined),
})
test.beforeEach(async ({ page }) => {
  test.setTimeout(90_000)
  await page.route('**/api/conditions*', route => route.fulfill({ json: { status: 'unavailable' } }))
})

test('featured cases stay at the touch point and Back restores the reading', async ({ page }) => {
  await open(page, '/')
  await expect(page.locator('.pc-spiral-canvas')).toBeVisible()
  const controls = page.locator('.hire-stories nav:visible a')
  await stage(controls.first())
  await expect(controls).toHaveCount(4)
  // Firefox can subtract two page coordinates to 43.99997 for a 44px box.
  // Use the rendered border box in layout pixels, independent of scroll offset.
  for (const link of await controls.all()) {
    expect(await link.evaluate(el => (el as HTMLElement).offsetHeight)).toBeGreaterThanOrEqual(44)
  }
  const start = await point(controls.first())
  for (const n of [1, 2, 3, 0, 3, 1, 1, 2]) {
    const control = controls.nth(n)
    await activate(control, 'Home ' + n)
    // Catch small per-tap errors accumulating across a full circuit.
    if (n === 0) expect(Math.abs((await point(control)).y - start.y)).toBeLessThan(.51)
    await expect(control).toHaveAttribute('aria-current', 'location')
    await expect(page.locator('.hire-stories article:visible')).toHaveAttribute('id', (await control.getAttribute('href'))!.slice(1))
    await expect(page.locator('.hire-stories > [role=status]')).toContainText((n + 1) + ' of 4')
    expect(page.url()).toBe(origin + '/')
  }
  const article = page.locator('.hire-stories article:visible')
  const summary = article.locator('details summary').first()
  await stage(summary)
  await activate(summary, 'My part', 'Enter')
  await visitAndReturn(article.locator('a').first(), 'Home finding')
  await expect(article).toHaveAttribute('id', 'inquiry-brand-research')
  await expect(article.locator('details').first()).toHaveAttribute('open', /.*/)
  await page.locator('#pc-hero-proof a').tap()
  await expect(page.locator('#blueprint')).toBeInViewport()
  await page.goBack()
  // The server sends all four readings. Wait for client selection before asserting identity.
  await expect(article).toHaveCount(1)
  await expect(article).toHaveAttribute('id', 'inquiry-brand-research')
})

test('native entry and overview still navigate, keyboard selection does not', async ({ page }) => {
  await open(page, '/?view=read#inquiry-claims-operations')
  await expect(page.locator('#inquiry-claims-operations')).toBeInViewport()
  await expect(page.locator('.hire-stories article:visible')).toHaveCount(1)
  const link = page.locator('.hire-stories nav:visible a').nth(1)
  await stage(link)
  await activate(link, 'Keyboard case', 'Enter')
  await expect(page).toHaveURL(/\?view=read#inquiry-civic-service$/)
  await visitAndReturn(page.locator('.hire-stories article:visible a').first(), 'Deep link')
  await page.getByRole('button', {name:'Read all four'}).press('Enter')
  await expect(page.locator('.hire-stories article:visible')).toHaveCount(4)
  await expect(page.getByRole('button', {name:'Read all four'})).toBeInViewport()
})

test('Work turns, pairs and restores either case at its own point', async ({ page }) => {
  await open(page, '/investigations/?area=technology-assessment')
  const turn = page.locator('.hire-compare > button')
  await stage(turn)
  await activate(turn, 'Compare', 'Enter')
  const second = page.getByLabel('Second case')
  await stage(second)
  const y = (await point(second)).y
  for (const label of ['Operational automation','AI accessibility evaluation']) {
    await second.selectOption({label})
    await frame(page)
    expect(Math.abs((await point(second)).y - y)).toBeLessThanOrEqual(1.1)
    await expect(page.locator('.pc-pair .pc-kicker').last()).toHaveText(label)
  }
  const aspect = page.getByRole('button', {name:'My part',exact:true})
  await stage(aspect)
  await activate(aspect, 'My part comparison', 'Enter')
  const pair = page.locator('.pc-pair a')
  await visitAndReturn(pair.last(), 'Second case')
  await visitAndReturn(pair.first(), 'First case')
  await expect(aspect).toHaveAttribute('aria-pressed', 'true')
  await stage(turn.first())
  await activate(turn.first(), 'End comparison')
  await expect(pair).toHaveCount(0)
})

test('spiral lenses, investigation lenses, evidence and a held view stay local', async ({ page }) => {
  await open(page, '/')
  await page.locator('.pc-perspective-trigger').tap()
  const lenses = page.locator('#spiral-views button')
  await stage(lenses.first())
  for (const n of [1, 2, 5, 0]) await activate(lenses.nth(n), 'Perspective ' + n)
  await open(page, '/investigations/claims-operations/')
  const next = page.locator('.case-lenses-nav button').last()
  await stage(next)
  await activate(next, 'Verification', 'Enter')
  await activate(next, 'Last lens', 'Enter')
  await expect(next).toBeDisabled()
  await open(page, '/investigations/accessibility-ai/')
  const summary = page.locator('.pc-int-claim summary').first()
  await stage(summary)
  await activate(summary, 'Open qualification')
  await expect(page.locator('.pc-int-claim-body').first()).toBeVisible()
  await activate(summary, 'Close qualification')
  await open(page, '/lab/')
  const hold = page.locator('.pc-hold-angle')
  await stage(hold)
  await activate(hold, 'Hold')
  await activate(hold, 'Release')
})

test('practice, contextual choices and the Work filter keep their position', async ({ page }) => {
  await open(page, '/practice/')
  const moves = page.locator('[name=pc-tse-move]')
  await stage(moves.first())
  for (const n of [1, 2, 0]) {
    await activate(moves.nth(n), 'Practice ' + n)
    await expect(moves.nth(n)).toBeChecked()
  }
  await open(page, '/investigations/brand-research/')
  const choice = page.getByLabel('Strong', { exact:true })
  await stage(choice)
  await activate(choice, 'Trust interpretation', 'Space')
  await expect(choice).toBeChecked()
  await expect(page.getByLabel('Agree', {exact:true})).toBeChecked()
  await open(page, '/investigations/')
  await page.locator('#reading-filter-label').press('Enter')
  const filters = page.locator('.reading-filter button')
  for (const n of [2, 3, 0]) {
    const button = filters.nth(n)
    await stage(button)
    await activate(button, 'Area ' + n, 'Enter', 1)
    await expect(button).toHaveAttribute('aria-pressed', 'true')
  }
  await page.goBack()
  await expect(filters.nth(3)).toHaveAttribute('aria-pressed', 'true')
  await page.goForward()
  await expect(filters.first()).toHaveAttribute('aria-pressed', 'true')
})

test('reframing the spiral keeps the map control at its activation point', async ({ page }) => {
  for (const [width, height] of [[320,568], [390,844], [1440,980]]) {
    await page.setViewportSize({ width, height })
    await open(page, '/')
    const control = page.locator('.pc-frame-toggle')
    await stage(control)
    for (const key of ['Enter', undefined]) {
      await activate(control, 'Spiral alone ' + width, key)
      await expect(control).toHaveText('Return to the map')
      await activate(control, 'Map return ' + width, key)
      await expect(control).toHaveText('Spiral alone')
    }
  }
})

// The focus indicator extends past the summary. Check the first text line, not its padded box.
async function expectClearExplanation(control: Locator) {
  const gap = await control.evaluate(summary => {
    const style = getComputedStyle(summary)
    const range = document.createRange()
    const following = summary.nextElementSibling ?? summary.nextSibling!
    range.selectNodeContents(following)
    const firstLine = range.getBoundingClientRect()
    return firstLine.top - summary.getBoundingClientRect().bottom - parseFloat(style.outlineWidth) - parseFloat(style.outlineOffset)
  })
  expect(gap).toBeGreaterThan(0)
}

test('opening a relationship and separating evidence preserve reading position', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await open(page, '/investigations/')
  const note = page.locator('.reading-card-areas summary').first()
  await stage(note)
  await activate(note, 'Relationship', 'Enter')
  await expect(page.locator('.reading-card-areas[open]')).toContainText('Process & Program Evaluation')
  await expectClearExplanation(note)
  await activate(note, 'Close relationship', 'Enter')
  await open(page, '/investigations/enterprise-ai/')
  const layers = page.locator('.pc-layers button')
  await stage(layers)
  await activate(layers, 'Separate layers', 'Enter')
  expect(await page.locator('.pc-layers-stack li').evaluateAll(items => items.every(item => {
    const rect = item.getBoundingClientRect()
    return rect.left >= 0 && rect.right <= innerWidth
  }))).toBe(true)
  await activate(layers, 'Restack layers', 'Enter')
})

test('desktop practice disclosures open downward from the activated summary', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 980 })
  await open(page, '/investigations/')
  for (const selector of ['.reading-card-areas summary', '#reading-filter-label']) {
    const control = page.locator(selector).first()
    await stage(control)
    await activate(control, 'Inspect drawing', 'Enter')
    await expectClearExplanation(control)
    await activate(control, 'Close drawing', 'Enter')
  }
})

test('a fresh Back load brings a previously offscreen comparison link into view', async ({ page }) => {
  await open(page, '/investigations/?area=technology-assessment')
  await page.getByRole('button', { name: 'Compare cases' }).press('Enter')
  const target = page.locator('.pc-pair a').last()
  await page.evaluate(() => scrollTo(0, 0))
  await expect(target).not.toBeInViewport()
  await target.evaluate(link => {
    const a = link as HTMLAnchorElement
    a.focus({ preventScroll: true })
    a.click()
  })
  await page.waitForURL(url => url.pathname !== '/investigations/')
  await page.goBack()
  await expect(target).toBeFocused()
  await expect(target).toBeInViewport()
})

test('the field comparison scrolls from the keyboard at phone width', async ({ page }) => {
  await open(page, '/system/field-studies/')
  const table = page.locator('.pc-study-table')
  await expect(table).toHaveAccessibleName(/.+/)
  await table.press('ArrowRight')
  await expect.poll(() => table.evaluate(el => el.scrollLeft)).toBeGreaterThan(0)
})

test('the initial Claims article also restores its evidence without a prior selection', async ({ page }) => {
  await open(page, '/')
  const claims = page.locator('#inquiry-claims-operations')
  await expect(page.locator('.hire-stories article:visible')).toHaveCount(1)
  await claims.locator('summary').press('Enter')
  await visitAndReturn(claims.locator('details a'), 'Initial Claims evidence')
  await expect(claims.locator('details')).toHaveJSProperty('open', true)
})

test('Trust retains both answers and its exact source link on return to filtered Work', async ({ page }) => {
  await open(page, '/investigations/?area=measurement')
  const pair = page.locator('.trust-pair')
  await pair.locator('summary').press('Enter')
  const answers = pair.getByRole('button')
  for (const n of [0, 1]) {
    await stage(answers.nth(n))
    await activate(answers.nth(n), 'Trust pair ' + n, 'Enter')
  }
  await visitAndReturn(pair.locator('a'), 'Trust from filtered Work')
  await expect(page).toHaveURL(/\?area=measurement$/)
  await expect(answers.first()).toHaveAttribute('aria-pressed', 'false')
  await expect(answers.last()).toHaveAttribute('aria-pressed', 'true')
  await expect(pair).toHaveJSProperty('open', true)
})

test('a late article fragment on Back preserves the link, then yields to the reader', async ({ page }) => {
  // Reproduce WebKit's second fragment landing, one frame after the link
  // has regained focus. A warm cache otherwise makes the race intermittent.
  await page.addInitScript(() => {
    if (location.hash !== '#inquiry-civic-service') return
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLAnchorElement) || !history.state?.readingPoint) return
      const article = event.target.closest('#inquiry-civic-service')
      if (!article) return
      document.removeEventListener('focusin', onFocus)
      requestAnimationFrame(() => {
        article.scrollIntoView({ block: 'start', behavior: 'instant' })
        document.documentElement.dataset.lateLanding = 'true'
      })
    }
    document.addEventListener('focusin', onFocus)
  })
  await open(page, '/?view=read#inquiry-civic-service')
  const article = page.locator('#inquiry-civic-service')
  await expect(page.locator('.hire-stories article:visible')).toHaveCount(1)
  const link = article.locator('a').first()
  await visitAndReturn(link, 'Late article landing')
  await expect(page.locator('html')).toHaveAttribute('data-late-landing', 'true')
  const restored = await point(link)
  await page.keyboard.press('PageDown')
  await expect.poll(async () => (await point(link)).scroll).toBeGreaterThan(restored.scroll + 50)
})
