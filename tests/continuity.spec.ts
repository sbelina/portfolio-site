import { expect, test } from '@playwright/test'
import { constructionSteps } from '../src/design/lens-geometry'

const site = 'http://127.0.0.1:4175'

test('Work keeps both records and the same question on return from a case', async ({ page }) => {
  // The filtered opening briefly renders a single before restoring the pair.
  // That temporary link must never take focus, even if its case ID matches.
  await page.addInitScript(() => {
    document.addEventListener('focusin', event => {
      const target = event.target
      if (target instanceof HTMLAnchorElement && target.dataset.workId && !target.closest('.pc-pair')) {
        document.documentElement.dataset.singleFocused = 'true'
      }
    })
  })
  await page.goto(site + '/investigations/?area=technology-assessment')
  const opening = page.locator('.hire-compare')
  const compare = opening.getByRole('button', { name: 'Compare cases' })
  await compare.press('Enter')
  await expect(opening.locator('select')).toHaveCount(2)
  await expect(opening.locator('option:disabled')).toHaveCount(2)
  await opening.getByLabel('Second case').selectOption({ label: 'Operational automation' })
  await opening.getByRole('button', { name: 'My part' }).press('Enter')
  const pair = opening.locator('.pc-pair')
  await expect(pair.locator('h2')).toHaveCount(2)
  const reading = await pair.innerText()
  const first = pair.locator('a').first()
  await first.press('Enter')
  await page.waitForURL('**/enterprise-ai/')
  await page.goBack()
  await expect(opening.getByRole('button', { name: 'My part' })).toHaveAttribute('aria-pressed', 'true')
  await expect(pair).toHaveText(reading, { useInnerText: true })
  await expect(first).toBeFocused()
  await expect(first).toBeInViewport()
  expect(await page.locator('html').getAttribute('data-single-focused')).toBeNull()
  await compare.press('Enter')
  await expect(pair).toHaveCount(0)
  await expect(compare).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.work-edition')).toHaveCount(4)
})

test('Practice and About open the same move in both directions', async ({ page }) => {
  await page.goto(site + '/practice/')
  await page.locator('#practice-show input').check()
  await page.locator('.pc-tse .pc-follow-move').press('Enter')
  await page.locator('#stages-show a[href$="#career-move-show"]').press('Enter')
  await expect(page.locator('#career-move-show')).toBeInViewport()
  await page.locator('.pc-career-move a[href$="#practice-show"]').press('Enter')
  await expect(page.locator('#practice-show input')).toBeChecked()
  await expect(page.locator('.pc-tse')).toBeInViewport()
})

test('the construction can be read back to its first premise and completed again', async ({ page }) => {
  await page.goto(site + '/writing/#how-i-got-here')
  const step = page.getByRole('slider', { name: 'Construction step' })
  await step.press('Home')
  await expect(page.locator('.pc-interlude-geometry')).toHaveCount(0)
  for (const [n, item] of constructionSteps.entries()) {
    if (n) await step.press('ArrowRight')
    await expect(page.locator('.pc-draw-step p')).toContainText(item.text)
    await expect(page.locator('.pc-interlude-poetry')).toHaveCount(n === constructionSteps.length - 1 ? 1 : 0)
  }
  await expect(page.locator('.pc-interlude-right-angle')).toHaveCount(1)
})

test('a held projection retains the four joints while the crossing disappears', async ({ page }) => {
  await page.goto(site + '/lab/#entanglement')
  const figures = page.locator('.pc-angle-views svg')
  const hold = page.locator('.pc-hold-angle')
  await hold.press('Enter')
  const initial = await figures.first().innerHTML()
  await page.locator('#entanglement input').press('End')
  await expect(figures).toHaveCount(2)
  expect(await figures.first().innerHTML()).toBe(initial)
  for (const figure of await figures.all()) await expect(figure.locator('text')).toHaveText(['A','B','C','D'])
  await expect(page.locator('.pc-angle-views')).toContainText('no longer cross')
  await hold.press('Enter')
  await expect(figures).toHaveCount(1)
  await expect(page.locator('#entanglement input')).toHaveValue('90')
})

test('the chosen starting point and visual interpretations work without scripts', async ({ browser }) => {
  const p = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 375, height: 820 } })
  try {
    await p.goto(site + '/work-with-me/#technology-assessment')
    await p.locator('#technology-assessment a[href*="/contact/"]').press('Enter')
    await expect(p.locator('.pc-contact-context:visible')).toHaveCount(1)
    await p.locator('.pc-contact-context:visible a').press('Enter')
    await expect(p.locator('#technology-assessment')).toBeInViewport()
    for (const slug of ['claims-operations','accessibility-ai','civic-service']) {
      await p.goto(site + '/investigations/' + slug + '/#pc-int-relationshipDiscovered')
      await p.locator('.pc-int-interpretation summary').press('Enter')
      await expect(p.locator('.pc-int-interpretation figcaption')).toContainText('no measurements')
      await expect(p.locator('.pc-int-inspection .pc-int-order')).toBeVisible()
    }
  } finally { await p.close() }
})

test('a phone shows the statement and living field together, with a direct path to Work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(site + '/')
  await expect(page.locator('.pc-spiral')).toHaveAttribute('data-mode', 'live')
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator('.pc-identity-role').first()).toHaveText('Applied Research & Systems Strategy')
  await expect(page.locator('#index-title')).toBeInViewport({ ratio: .99 })
  // The phone handoff places hiring proof before optional exploration.
  await expect(page.locator('#pc-hero-work a').first()).toBeInViewport({ratio:.99})
  await expect(page.locator('#pc-hero-proof')).toBeInViewport({ ratio: .99 })
  expect((await page.locator('#pc-hero-proof').boundingBox())!.y + (await page.locator('#pc-hero-proof').boundingBox())!.height).toBeLessThanOrEqual(600)
  await expect(page.locator('.pc-spiral-stage')).toBeInViewport()
  await page.locator('.pc-spiral-stage').scrollIntoViewIfNeeded()
  await expect(page.locator('.pc-spiral-stage')).toBeInViewport({ratio:.99})

})

for (const javaScriptEnabled of [false, true]) {
  test(`the four readings lead to the illustrative trust questions and back, scripting ${javaScriptEnabled}`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled, reducedMotion: 'reduce' })
    try {
      await page.goto(site + '/#selected-work')
      const stories = page.locator('.hire-stories')
      const trust = page.locator('#inquiry-brand-research')
      await expect(stories.locator('article:visible')).toHaveCount(javaScriptEnabled ? 1 : 4)
      await stories.locator('a[href="#inquiry-brand-research"]').press('Enter')
      await expect(trust.locator('h3')).toContainText(/Agreement|trust|question/i)
      await trust.locator('summary').press('Enter')
      await expect(trust.locator('details[open] p:visible')).toHaveCount(2)
      await expect(trust.locator('a[href$="#how-i-know"]')).toBeVisible()
      await trust.locator('a[href$="#ask-differently-title"]').press('Enter')
      await expect(page.locator('#ask-differently-title')).toBeInViewport()
      const example = page.locator('.case-visual:has(#ask-differently-title)')
      const qualification = example.getByText(/example wording, not the survey instrument/)
      await expect(qualification).toBeVisible()
      if (javaScriptEnabled) await example.getByRole('radio', { name: 'Ask about trust influence' }).check()
      await expect(example.getByText(/Self-report is not a causal measure/)).toBeVisible()
      await expect(qualification).toBeVisible()
      await page.goBack()
      await expect(trust).toBeVisible()
      if (javaScriptEnabled) await stories.getByRole('button', {name:'Read all four'}).press('Enter')
      await expect(stories.locator('article:visible')).toHaveCount(4)
    } finally { await page.close() }
  })
}

test('Back returns a phone reader to the second case, including its keyboard position', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 820 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(site + '/investigations/?area=technology-assessment')
  const opening = page.locator('.hire-compare')
  await opening.getByRole('button', { name: 'Compare cases' }).press('Enter')
  await opening.getByLabel('Second case').selectOption({ label: 'Operational automation' })
  await opening.getByRole('button', { name: 'My part' }).press('Enter')
  const second = opening.locator('.pc-pair a').last()
  await second.press('Enter')
  await page.waitForURL('**/operational-friction/')
  await page.goBack()
  await expect(second).toBeFocused()
  await expect(second).toBeInViewport({ ratio: .99 })
  await expect(opening.getByRole('button', { name: 'My part' })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Shift+Tab')
  await expect(opening.locator('.pc-pair a').first()).toBeFocused()
})
