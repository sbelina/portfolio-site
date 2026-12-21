import { test, expect } from '@playwright/test'
import { artifacts } from '../src/content/portfolio'

const site = 'http://127.0.0.1:4175'
test.use({ reducedMotion: 'reduce', viewport:{width:390,height:844} })

test('each public artifact can be reached from its card or read directly without scripts', async ({ browser }) => {
  const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:320,height:568}})
  try {
    await page.goto(site + '/investigations/')
    const offers = await page.locator('.work-edition').evaluateAll(list => list.map(el => ({
      href: el.querySelector('.case-print a')?.getAttribute('href'),
      text: el.textContent,
    })))
    expect(offers).toHaveLength(9)
    expect(new Set(Object.values(artifacts).map(item => item!.task)).size).toBe(9)
    for (const [slug, item] of Object.entries(artifacts)) {
      const url = '/investigations/' + slug + '/#' + item!.anchor
      expect(offers.find(offer => offer.href === url)?.text).toContain(item!.task)
      await page.goto(site + url)
      const target = page.locator('#' + item!.anchor)
      await expect(target).toHaveCount(1)
      await expect(target).toBeVisible()
      await expect(target).toBeInViewport()
      await expect(page.locator('.case-bridge a')).toHaveAttribute('href', '/investigations/' + item!.next + '/')
      await expect(page.locator('.reading-next')).toContainText('Does your team need someone to ' + item!.task + '?')
      await expect(page.locator('#contribution')).not.toContainText(item!.task)
      await expect(page.locator('.reading-next a[href*="reason=employment"]')).toHaveCount(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    }
  } finally { await page.close() }
})

test('the professional invitation connects a responsibility to its example and a conversation', async ({ page }) => {
  await page.goto(site + '/')
  await page.locator('.hire-more > summary').press('Enter')
  const areas = page.getByRole('region', { name: 'What can you trust Sami to do?' })
  await expect(areas.locator('.pc-hiring-example')).toHaveCount(5)
  for (const [slug, proof] of [
    ['claims-operations', 'Leadership moved verification ahead of payment.'],
    ['accessibility-ai', 'simulation'],
    ['brand-research', 'influence on their trust'],
    ['civic-service', 'other volunteers'],
    ['knowledge-binder', 'keeps it current'],
  ]) {
    const study = areas.locator('article').filter({ has: page.locator(`.pc-area-example[href="/investigations/${slug}/"]`) })
    await expect(study.locator('.pc-hiring-example')).toContainText(proof)
  }
  await page.goto(site + '/work-with-me/')
  const roles = page.locator('.pc-roles-list li')
  await expect(roles).toHaveCount(3)
  for (const slug of ['brand-research', 'claims-operations', 'accessibility-ai']) {
    const example = artifacts[slug]!
    const link = page.locator(`a[href="/investigations/${slug}/#${example.anchor}"]`)
    await expect(roles.filter({ has: link })).toContainText(example.task)
  }
  await page.getByRole('link', { name: 'Discuss a role', exact: true }).press('Enter')
  await expect(page.locator('select[name=reason]')).toHaveValue('employment')
  await expect(page.locator('.pc-contact-invite')).toContainText('Tell me about the team, the role and the first problem you’d like me to investigate.')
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
  await study.getByLabel('Strong', {exact:true}).check()
  await expect(study.getByLabel('Agree', {exact:true})).toBeChecked()
  await study.getByLabel('Disagree').press('Space')
  await expect(study.getByLabel('Strong', {exact:true})).toBeChecked()
  await expect(study).toContainText('I disagree. It shapes my trust.')
  await expect(study.getByLabel('Disagree')).toBeFocused()
  await page.locator('.response-table summary').click()
  await expect(page.locator('.response-table tbody tr')).toHaveCount(4)
})

test('resident focus persists when regrouping by channel and on Work return', async ({page}) => {
  await page.goto(site + '/investigations/')
  const link=page.locator('.case-print a[href$="#resident-journey"]')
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
