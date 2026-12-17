import { expect, test } from '@playwright/test'
import { constructionSteps } from '../src/design/lens-geometry'

const site = 'http://127.0.0.1:4175'

test('Work keeps both records and the same question on return from a case', async ({ page }) => {
  await page.goto(site + '/investigations/?area=technology-assessment')
  const opening = page.locator('.pc-work-opening')
  const compare = opening.getByRole('button', { name: 'Compare cases' })
  await compare.press('Enter')
  await expect(opening.locator('option')).toHaveCount(3)
  await opening.locator('select').selectOption({ index: 2 })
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
  await compare.press('Enter')
  await expect(pair).toHaveCount(0)
  await expect(opening.locator('a')).toHaveAttribute('href', '/investigations/enterprise-ai/')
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
