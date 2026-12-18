import { test, expect } from '@playwright/test'
import { artifacts } from '../src/content/portfolio'

const site = 'http://127.0.0.1:4175'
test.use({ reducedMotion: 'reduce', viewport:{width:390,height:844} })

test('each public artifact can be reached from its card or read directly without scripts', async ({ browser }) => {
  const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:320,height:568}})
  try {
    await page.goto(site + '/investigations/')
    const links = await page.locator('.artifact-link a').evaluateAll(list => list.map(el => el.getAttribute('href')))
    expect(links).toHaveLength(9)
    for (const [slug, item] of Object.entries(artifacts)) {
      const url = '/investigations/' + slug + '/#' + item!.anchor
      expect(links).toContain(url)
      await page.goto(site + url)
      const target = page.locator('#' + item!.anchor)
      await expect(target).toHaveCount(1)
      await expect(target).toBeVisible()
      await expect(target).toBeInViewport()
      await expect(page.locator('.case-bridge a')).toHaveAttribute('href', '/investigations/' + item!.next + '/')
      await expect(page.locator('.reading-next a[href*="reason=employment"]')).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    }
  } finally { await page.close() }
})

test('the adopted release rule stays independent of the illustrative file', async ({ page }) => {
  await page.goto(site + '/investigations/claims-operations/#checkpoint-title')
  const study = page.locator('.checkpoint')
  await study.getByLabel('The paperwork is verified').check()
  await expect(study.getByRole('status').or(study.locator('.checkpoint-result'))).toContainText('holds payment')
  await study.getByLabel('Complete file').check()
  await expect(study.locator('.checkpoint-steps')).not.toContainText('Problem found')
  await expect(study.locator('.checkpoint-result')).toContainText('picked up')
  await study.getByRole('button', {name:'Restore original order'}).press('Enter')
  await expect(study.getByLabel('Complete file')).toBeChecked()
  await expect(study.locator('.checkpoint-result')).toContainText('before')
  await expect(page.locator('.rule-comparison')).toContainText('Verification + pickup')
})

test('the same trust example can hold either answer fixed', async ({page}) => {
  await page.goto(site + '/investigations/brand-research/#ask-differently-title')
  const study = page.locator('.pc-study')
  await study.getByRole('button',{name:'Strong influence'}).click()
  await page.locator('[name=trust-fixed]').last().check()
  await study.getByRole('button',{name:'Disagree'}).press('Enter')
  await expect(study).toContainText('I disagree. It shapes my trust.')
  await expect(study.getByRole('button',{name:'Disagree'})).toBeFocused()
  await page.locator('.response-table summary').click()
  await expect(page.locator('.response-table tbody tr')).toHaveCount(3)
})

test('resident focus persists when regrouping by channel and on Work return', async ({page}) => {
  await page.goto(site + '/investigations/')
  const link=page.locator('.artifact-link a[href$="#resident-journey"]')
  await link.evaluate(el => el.scrollIntoView({block:'center'}))
  await link.focus()
  const y = (await link.boundingBox())!.y
  await link.press('Enter')
  const map = page.locator('#resident-journey')
  await expect(map).toBeInViewport()
  await map.locator('select').selectOption({index:2})
  await map.getByRole('button',{name:'By channel'}).press('Enter')
  await expect(map.locator('[data-traced]')).toContainText('No conversion data')
  await expect(map.getByRole('status')).toContainText('No conversion data')
  await page.goBack()
  await expect(link).toBeFocused()
  await expect.poll(async()=>Math.abs((await link.boundingBox())!.y-y)).toBeLessThanOrEqual(1)
})
