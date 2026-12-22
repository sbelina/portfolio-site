import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { records } from '../src/reading/discovery/examples'

const work = 'http://127.0.0.1:4175/investigations/'
test.use({ viewport: {width:390, height:844}, reducedMotion:'reduce' })

test('each Work visual leads to its own question, contribution and evidence', async ({ page }) => {
  await page.goto(work)
  const cases = page.locator('.work-edition')
  await expect(cases).toHaveCount(9)
  for (const item of await cases.all()) {
    const link = item.locator('.decision-link')
    const slug = await link.locator('[data-plate]').getAttribute('data-plate')
    const href = await link.getAttribute('href')
    expect(href).toContain('/investigations/' + slug + '/#')
    await expect(link.locator('.decision-question')).toHaveText(/\?$/)
    await expect(item.locator('dt').first()).toHaveText('My part')
    await expect(item.locator('.brief-source')).toHaveAttribute('href','/investigations/' + slug + '/#how-i-know')
  }
})

test('a pair travels from Work to both readings and back without putting answers in the URL', async ({ page }) => {
  await page.goto(work)
  const pair = page.locator('.trust-pair')
  await pair.locator('summary').press('Enter')
  await pair.locator('button').first().press('Space')
  await pair.locator('button').last().press('Space')
  await expect(pair.getByRole('status')).toContainText('I disagree. It shapes my trust.')
  const link = pair.getByRole('link')
  await link.press('Enter')
  await expect(page).toHaveURL(work + 'brand-research/')
  const instrument = page.locator('.pc-instrument')
  const study = page.locator('.trust-reading')
  await expect(instrument.locator('#next')).toBeVisible()
  await expect(instrument.locator('#agreement')).toContainText('I disagree.')
  await expect(instrument.locator('#influence')).toContainText('shapes')
  await expect(study.getByLabel('Strong')).toBeChecked()
  await expect(study.getByLabel('Disagree')).toBeChecked()
  await instrument.locator('#agreement').press('Space')
  await expect(study.getByLabel('Agree',{exact:true})).toBeChecked()
  await instrument.locator('[slot="activity"]').press('Enter')
  await expect(page.locator('#ask-differently-title')).toBeInViewport()
  await study.getByLabel('Little').press('Space')
  await expect(study.getByLabel('Little')).toBeFocused()
  await expect(page.locator('[data-question="influence"]')).toBeVisible()
  await expect(instrument.locator('#influence')).toContainText('barely')
  await expect(study.locator('tr[aria-current]')).toHaveCount(1)
  await page.goBack()
  await page.goBack()
  await expect(link).toBeFocused()
  await expect(pair.getByRole('status')).toContainText('I disagree. It shapes my trust.')
})

test('a particular request survives comparison, synthesis, reading, and retracing', async ({page}) => {
  await page.goto(work + 'enterprise-ai/')
  const loom = page.locator('.pc-instrument')
  const id = (word: string) => records.find(r => r.word === word)!.id
  const num = (word: string) => String(id(word)+1).padStart(2,'0')
  const pick = (word:string) => loom.locator('#p' + num(word))
  await pick('Audit').press('Enter')
  await loom.locator('#next').press('Enter')
  await loom.locator('#alternate').press('Enter')
  await expect(loom.locator('#prompt')).toContainText('Searching')
  await loom.locator('#next').press('Enter')
  await expect(loom.locator('#note')).toContainText(num('Audit')+' Audit → Check')
  await loom.locator('[slot="activity"]').press('Enter')
  await expect(page.locator('#proposals-title')).toBeInViewport()
  await expect(page.locator('.thread-name')).toHaveText(num('Audit')+' · Audit')
  await expect(page.locator('.thread-reading [data-traced]')).toHaveAttribute('data-request',String(id('Audit')))
  await page.locator('.case-interpretations summary').last().press('Enter')
  const button = page.locator('.case-interpretations button').filter({hasText:'Transcript'})
  await button.press('Enter')
  await expect(button).toBeFocused()
  await expect(button).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('.thread-name')).toHaveText(num('Transcript')+' · Transcript')
  await expect(pick('Transcript')).toHaveAttribute('aria-pressed','true')
  await page.locator('.trace-return').press('Enter')
  await expect(page.locator('.thread-name')).toBeInViewport()
  await page.locator('.decision-path a[href="#reading-title"]').press('Enter')
  await expect(loom).toBeInViewport()
  await expect(loom.locator('#prompt')).toContainText('Preserve the words')
})

test('the Claims file and blueprint change together even without JavaScript', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:620}})
  try {
    await page.goto(work+'claims-operations/#blueprint')
    const section = page.locator('#blueprint')
    for(const order of ['after','before','after']) {
      await section.locator('input[value="'+order+'"]').press('Space')
      await expect(section.locator('[data-order]:visible')).toHaveAttribute('data-order',order)
      await expect(section.locator('.blueprint-view:visible')).toHaveAttribute('data-view',order)
      await expect(section.locator('[data-order]:visible')).toContainText(order==='before'?'after payment':'waits for correction')
    }
    await section.locator('a[href="#how-i-know"]').press('Enter')
    await expect(page.locator('#how-i-know')).toBeInViewport()
  } finally { await page.close() }
})

for (const [slug,fragment] of [['brand-research','ask-differently-title'],['enterprise-ai','proposals-title'],['claims-operations','blueprint']]) {
  test(slug+' keeps the comparison readable and the evidence within reach', async ({page}) => {
    await page.goto(work+slug+'/#'+fragment)
    const decision = page.locator('.decision-study')
    await expect(page.locator('#'+fragment)).toBeInViewport()
    if(slug==='brand-research') await decision.locator('.response-table summary').press('Enter')
    if(slug==='enterprise-ai') await decision.locator('.case-interpretations summary').first().press('Enter')
    for (const width of [320,768,1366]) {
      await page.setViewportSize({width,height:760})
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    }
    const results = await new AxeBuilder({page}).include('.decision-study').analyze()
    expect(results.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
    await decision.locator('a[href="#how-i-know"]').press('Enter')
    await expect(page.locator('#how-i-know')).toBeInViewport()
  })
}
