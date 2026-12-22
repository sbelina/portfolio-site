import { expect, test } from '@playwright/test'

const site = 'http://127.0.0.1:4175'

test('each mobile Work entry leads with its own investigation, including without scripts', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled:false, viewport:{width:320,height:640} })
  try {
    await page.goto(site+'/investigations/')
    const cards = page.locator('.reading-cards .work-edition')
    await expect(cards).toHaveCount(9)
    // Firefox may never settle document.fonts.ready when scripting is disabled.
    await expect(cards.first().locator('.case-print .inquiry-plate svg')).toBeVisible()
    const positions = await cards.evaluateAll(items => items.map(card => {
      const rect = (selector:string) => card.querySelector(selector)!.getBoundingClientRect()
      const art = rect('.case-print .inquiry-plate svg')
      return rect('h2').bottom <= art.top && art.width > 200 && art.bottom <= rect('.reading-card-brief').top
    }))
    expect(positions.every(Boolean)).toBe(true)
  } finally { await page.close() }
})

test('the comparison keeps both accounts and each case’s visual reading with scripts off', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled:false, viewport:{width:320,height:640} })
  try {
    const drawings = new Set<string>()
    for (const slug of ['brand-research','enterprise-ai','accessibility-ai','telematics','knowledge-publishing','operational-friction','knowledge-binder']) {
      await page.goto(site+'/investigations/'+slug+'/')
      const pair = page.getByRole('region', { name:'Before and after' })
      await expect(pair.locator('figcaption')).toHaveCount(2)
      const figure = pair.locator('[data-transition="'+slug+'"]')
      await expect(figure.locator('svg[aria-hidden=true]')).toBeVisible()
      await expect(figure.locator('.pc-ba-caption')).toBeVisible()
      drawings.add(await figure.locator('svg').innerHTML())
      if (slug==='brand-research') {
        await expect(figure).toContainText('not survey results')
        await expect(page.locator('#method [data-unknown]')).toContainText(['Survey mode not stated','Detractors not sampled'])
      }
      if (slug==='enterprise-ai') {
        await expect(figure).toContainText('invented')
        await expect(figure.locator('path')).toHaveCount(38)
        await expect(figure.locator('text')).toHaveCount(8)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    }
    expect(drawings.size).toBe(7)
  } finally { await page.close() }
})

test('enlarged map labels stay distinct through keyboard exploration on a narrow screen', async ({page}) => {
  await page.setViewportSize({width:320,height:640})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(site+'/')
  await page.addStyleTag({content:'html{font-size:200%!important}body *{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}'})
  await page.locator('.hire-orient').first().press('Enter')
  const points = page.locator('.hire .pc-spiral-points')
  const zones = points.locator('button.pc-spiral-zone')
  await expect(zones).toHaveCount(3)
  for (const zone of await zones.all()) {
    await zone.press('Enter')
    await expect(zone).toHaveAttribute('aria-pressed','true')
    const controls = points.locator('button:visible,a:visible')
    const overlap = await controls.evaluateAll(elements => {
      const boxes=elements.map(item => item.getBoundingClientRect())
      return boxes.some((a,i)=>boxes.slice(i+1).some(b=>a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top))
    })
    expect(overlap).toBe(false)
    for (const link of await points.locator('a:visible').all()) {
      await link.focus()
      await expect(link).toBeFocused()
    }
    await zone.press('Enter')
  }
})
