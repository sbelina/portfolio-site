import { test, expect } from '@playwright/test'
import { artifacts } from '../src/content/portfolio'
import { aboutIdentity, professionalIdentity } from '../src/content/recruiter'

const origin = 'http://127.0.0.1:4175'
test('one active positioning and one contextual About identity', async ({ page }) => {
  for (const path of ['/', '/resume/', '/about/']) {
    await page.goto(origin + path)
    if (path === '/about/') {
      await expect(page.locator('main .pc-kicker').first()).toContainText(aboutIdentity)
    } else {
      await expect(page.locator('main')).toContainText(professionalIdentity)
      await expect(page.locator('body')).not.toContainText(aboutIdentity)
    }
  }
})

test('nine studies retain their own evidence and artifact destinations', async ({ page }) => {
  await page.goto(origin + '/investigations/')
  await expect(page.locator('li.work-edition')).toHaveCount(9)
  for (const [slug, artifact] of Object.entries(artifacts)) {
    const card = page.locator('li.work-edition').filter({ has: page.locator('[data-plate="'+slug+'"]') })
    await expect(card.locator('.case-print a')).toHaveAttribute('href','/investigations/'+slug+'/#'+artifact!.anchor)
    await expect(card.locator('.brief-source')).toHaveAttribute('href','/investigations/'+slug+'/#how-i-know')
  }
})

test('changing reported influence holds agreement fixed', async ({page}) => {
  await page.goto(origin + '/investigations/brand-research/#ask-differently-title')
  const q=page.locator('.pc-study').filter({has:page.getByText('Reported influence on trust',{exact:true})})
  await q.getByLabel('Disagree',{exact:true}).check()
  await q.getByLabel('Strong',{exact:true}).check()
  await expect(q.getByRole('status')).toContainText('I disagree. It shapes my trust.')
  await q.getByLabel('Little',{exact:true}).check()
  await expect(q.getByRole('status')).toContainText('I disagree. It barely affects my trust.')
  await expect(page.locator('.response-table tbody tr')).toHaveCount(4)
})

test('the interpretive reading keeps all 38 requests and offers a competing reading per group', async ({page}) => {
  await page.goto(origin + '/investigations/enterprise-ai/#proposals-title')
  await expect(page.locator('.case-interpretations summary')).toHaveCount(8)
  await expect(page.locator('.case-interpretations ul li')).toHaveCount(38)
  await expect(page.locator('.case-interpretations details p strong')).toHaveCount(8)
})
for (const slug of ['telematics','operational-friction','accessibility-ai','knowledge-binder','knowledge-publishing']) {
  test(slug+' keeps its drawing and its controls together on reversal', async ({ page }) => {
    await page.setViewportSize({width:390,height:844})
    await page.goto(origin+'/investigations/'+slug+'/#'+artifacts[slug]!.anchor)
    const study = page.locator('.pc-study:has([data-plate="'+slug+'"])')
    const buttons=study.locator('.study-controls button')
    await expect(buttons).toHaveCount(2)
    const drawing = study.locator('svg').first()
    const before=await drawing.innerHTML()
    await buttons.last().press('Enter')
    await expect(buttons.last()).toBeFocused()
    await expect(buttons.last()).toHaveAttribute('aria-pressed','true')
    expect(await drawing.innerHTML()).not.toEqual(before)
    await buttons.first().press('Enter')
    await expect(buttons.first()).toHaveAttribute('aria-pressed','true')
    expect(await drawing.innerHTML()).toEqual(before)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}

test('clearing a practice area retains the keyboard position through filter history', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(origin + '/investigations/?area=technology-assessment')
  const disclosure = page.locator('details.reading-filter')
  const clear = disclosure.getByRole('button', { name: /^All work\s*9$/ })
  await expect(clear).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await clear.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await clear.focus()
  const before = await clear.evaluate(button => button.getBoundingClientRect().top)
  await clear.press('Enter')
  await expect(clear).toBeFocused()
  await expect(clear).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.work-edition')).toHaveCount(9)
  const after = await clear.evaluate(button => button.getBoundingClientRect().top)
  expect(Math.abs(after - before)).toBeLessThanOrEqual(1.1)
  await page.goBack()
  await expect(page.locator('.work-edition')).toHaveCount(4)
  await page.goForward()
  await expect(clear).toBeVisible()
  await expect(clear).toHaveAttribute('aria-pressed', 'true')
  await disclosure.locator('summary').press('Enter')
  await expect(clear).toBeHidden()
})
