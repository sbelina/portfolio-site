import { expect, test } from '@playwright/test'

const site = 'http://127.0.0.1:4175'
for (const route of ['/', '/practice/']) {
  test('the same events survive a new decision and a second inquiry on ' + route, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(site + route)
    if (route === '/') await page.locator('#practice-fold > summary').click()
    const study = page.locator('.pc-tse')
    const review = study.locator('[data-event="check"]')
    await expect(review).toBeVisible()
    const original = await review.elementHandle()
    const initial = await review.getAttribute('style')
    const moves = study.locator('[name=pc-tse-move]')
    await moves.first().press('ArrowRight')
    await study.getByLabel('Inspect the file').check()
    await expect(study.getByRole('status')).toContainText('request for correction')
    await moves.nth(1).press('ArrowRight')
    await study.getByLabel('On verification').check()
    await expect(review).not.toHaveAttribute('style', initial!)
    await expect(study.getByRole('status')).toContainText('holds payment')
    await study.getByRole('button', { name: /Take this/ }).press('Enter')
    await expect(moves.first()).toBeFocused()
    await study.getByLabel('Complete file').check()
    await expect(study.locator('.pc-trial')).toContainText('correction notice')
    await moves.last().check()
    await expect(study.getByLabel('On verification')).toBeChecked()
    // In the second inquiry pickup is complete and the check still precedes payment.
    await expect(study.getByRole('status')).toContainText('The paperwork meets the partner’s requirements. With the vehicle picked up and other conditions met, the adjuster can release payment.')
    await expect(study.getByRole('status')).not.toContainText('before the partner confirms sufficiency')
    await study.getByRole('button', { name: 'Clear earlier trial' }).press('Enter')
    await expect(moves.last()).toBeFocused()
    await expect(study.locator('.pc-trial')).toHaveCount(0)
    expect(await original!.evaluate(el => el.isConnected)).toBe(true)
  })
}

test('an original question stays in the current trial only', async ({ page }) => {
  await page.goto(site + '/practice/#practice-enable')
  const study = page.locator('.pc-tse')
  const own = 'How could a customer challenge the review?'
  const sent: string[] = []
  page.on('request', request => sent.push(request.url(), request.postData() ?? ''))
  await study.locator('summary').press('Enter')
  await study.getByRole('textbox').fill(own)
  await study.getByRole('button', { name: /Take this/ }).press('Enter')
  await expect(study.locator('.pc-trial')).toContainText(own)
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, location.href]))).not.toContain(own)
  await page.reload()
  await expect(study).toBeVisible()
  await expect(study).not.toContainText(own)
  expect(sent.join(' ')).not.toContain(own)
})

test('each study changes only its local condition and offers a way back', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  for (const [slug, phrase] of [
    ['brand-research', 'It shapes my trust'], ['accessibility-ai', 'developer’s simulation'],
    ['telematics', '−20'], ['operational-friction', 'One shortcut'], ['knowledge-binder', 'nine sections'],
    ['knowledge-publishing', 'Both spellings'],
  ]) {
    await page.goto(site + '/investigations/' + slug + '/')
    const study = page.locator('.pc-study')
    if (slug === 'brand-research') {
      // Compare interactive readings. The static text pre-dates the two radio groups.
      const little = study.getByLabel('Little', { exact:true })
      await expect(little).toBeChecked()
      const initial = await study.innerText()
      await study.getByLabel('Strong', { exact:true }).press('Space')
      await expect(study).toContainText(phrase)
      await little.press('Space')
      await expect(little).toBeChecked()
      await expect(study).toHaveText(initial, {useInnerText:true})
      continue
    }
    const selection = study.getByRole('button')
    await expect(selection.first()).toHaveAttribute('aria-pressed', 'true')
    const initial = await study.innerText()
    await selection.last().press('Enter')
    await expect(study).toContainText(phrase)
    expect(await study.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
    await selection.first().press('Enter')
    expect(await study.innerText()).toBe(initial)
  }
})

test('a resident’s question stays attached to the same record across arrangements', async ({ page }) => {
  await page.goto(site + '/investigations/civic-service/')
  const study = page.locator('.pc-int-residents')
  await study.locator('select').selectOption({ index: 2 })
  for (const button of await study.getByRole('button').all()) {
    await button.press('Enter')
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(study.locator('[data-traced]')).toContainText('Hard to reach')
    await expect(study.getByRole('status')).toContainText('No conversion data')
  }
})

test('static readings retain the alternative and the question', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  try {
    await page.goto(site + '/practice/')
    await expect(page.locator('.pc-tse-static')).toContainText('Back to Test')
    await page.goto(site + '/investigations/accessibility-ai/')
    await expect(page.locator('.pc-study')).toContainText('Was the removed code restored?')
    await expect(page.locator('.pc-study')).toContainText('Can people tell the states apart?')
  } finally { await page.close() }
})
