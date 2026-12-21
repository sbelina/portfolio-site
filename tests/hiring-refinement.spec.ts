import { test, expect } from '@playwright/test'
import { binderIndex } from '../src/design/InquiryPlate'
import { readFile } from 'node:fs/promises'
const site = 'http://127.0.0.1:4175'

test('the two employment entrances retain direct address and recover from denied copying', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) } }))
  for (const path of ['/resume/', '/contact/?reason=employment']) {
    await page.goto(site + path)
    await page.locator('main .pc-copy').first().press('Enter')
    await expect(page.locator('main')).toContainText('Select the text to copy it manually.')
    await expect(page.locator('main a[href^="mailto:"]').first()).toBeVisible()
  }
  const reason = page.locator('[name=reason]')
  const consulting = page.locator('.pc-contact-invite .pc-cta-offer')
  await expect(page.locator('h1')).toContainText('Have a role in mind?')
  await expect(consulting).toHaveCount(0)
  await page.locator('textarea').fill('A private example message')
  await reason.selectOption('organization')
  await expect(consulting).toBeVisible()
  await expect(page).toHaveURL(site + '/contact/?reason=organization')
  await reason.selectOption('employment')
  await expect(page).toHaveURL(site + '/contact/?reason=employment')
  await expect(page.locator('textarea')).toHaveValue('A private example message')
  await page.goto(site + '/resume/')
  await page.goBack()
  await expect(page.locator('h1')).toContainText('Have a role in mind?')
  await expect(consulting).toHaveCount(0)
  await expect(page.getByText('How an engagement works')).toHaveCount(0)
})

test('the binder index uses the public record and has no per-source mappings', async () => {
  const data = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const binder = data.entries.find((e: {slug: string}) => e.slug === 'knowledge-binder')
  expect(JSON.stringify(binder).toLowerCase()).toContain(binderIndex.join(', ').toLowerCase())
})

test('the AI decision precedes the field while retaining all 38 illustrated choices', async ({ page }) => {
  await page.setViewportSize({width: 390,height: 844})
  await page.goto(site + '/investigations/enterprise-ai/')
  const next = page.locator('#next')
  await expect(next).toHaveText('Start with Directory')
  await expect(page.locator('#all')).toBeInViewport()
  const row = page.locator('#words button:visible')
  await expect(row).toHaveCount(38)
  expect((await page.locator('#all').boundingBox())!.y).toBeLessThan((await row.first().boundingBox())!.y)
  await next.press('Enter')
  await expect(page.locator('#prompt')).toHaveText(/Locator.*Glossary/)
  await next.press('Enter')
  await expect(page.locator('#alternate')).toContainText('Glossary')
  await page.locator('#alternate').press('Enter')
  await expect(page.locator('#prompt')).toContainText('explains a meaning')
  await next.press('Enter')
  await expect(page.locator('#verbs button:visible')).toHaveCount(8)
})

test('desktop Trust keyboard selection keeps its point after a live spiral and a browser return', async ({ page }) => {
  test.setTimeout(45_000)
  await page.setViewportSize({width:1440,height:960})
  await page.goto(site + '/')
  await expect(page.locator('.pc-spiral-canvas')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const target = page.locator('.hire-stories nav [href="#inquiry-brand-research"]')
  await target.evaluate(element => element.scrollIntoView({block:'center',behavior:'instant'}))
  await target.focus()
  const start = await target.boundingBox()
  await target.press('Enter')
  await expect(target).toHaveAttribute('aria-current','location')
  await expect(target).toBeFocused()
  const length = await page.evaluate(() => history.length)
  expect(Math.abs((await target.boundingBox())!.y - start!.y)).toBeLessThan(2)
  const link = page.locator('#inquiry-brand-research a').first()
  await link.evaluate(element => element.scrollIntoView({block:'center',behavior:'instant'}))
  await link.focus()
  const before = (await link.boundingBox())!.y
  await link.press('Enter')
  await expect(page).toHaveURL(/investigations\/brand-research/)
  await page.goBack()
  await expect(target).toHaveAttribute('aria-current','location',{timeout:12_000})
  await expect(link).toBeFocused()
  await page.evaluate(() => document.fonts.ready)
  await expect.poll(async () => Math.abs((await link.boundingBox())!.y - before)).toBeLessThan(2)
  expect(await page.evaluate(() => history.length)).toBe(length+1)
  await expect(page).toHaveURL(site + '/')
})

test('evidence fragments survive late enhancement, reload and a reader taking control', async ({ page }) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.route('**/assets/instrument-*.js', async route => {
    await new Promise(resolve => setTimeout(resolve, 350))
    await route.continue()
  })
  for (const [slug, id] of [['brand-research', 'contribution'], ['enterprise-ai', 'proposals-title'], ['claims-operations', 'checkpoint-title']]) {
    const address = site + '/investigations/' + slug + '/#' + id
    await page.goto(address)
    for (const initial of [true, false]) {
      if (!initial) await page.reload()
      if (slug === 'claims-operations') await expect(page.locator('.checkpoint button').first()).toBeVisible()
      else await expect(page.locator('.pc-discovery')).toHaveAttribute('data-ready', 'true')
      await page.evaluate(async () => { await document.fonts.ready })
      await expect(page).toHaveURL(address)
      await expect(page.locator('#' + id)).toBeInViewport()
    }
  }
  // A keyboard reader has moved away. More arriving content must never
  // recenter the old fragment, even if it changes the article's height.
  await page.keyboard.press('Home')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await page.locator('#reading-main').evaluate(el => { el.style.paddingBottom = '500px' })
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('the phone menu keeps its height and an early choice while reading scripts load', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  let resume!: () => void
  const waiting = new Promise<void>(resolve => { resume = resolve })
  await page.route('**/assets/*.js', async route => { await waiting; await route.continue() })
  const top = () => page.locator('#reading-main').evaluate(node => node.getBoundingClientRect().top)
  const nav = page.locator('.public-navigation')
  let closed: number, expanded: number
  try {
    await page.goto(site + '/investigations/brand-research/', { waitUntil: 'commit' })
    const early = nav.locator('summary')
    await expect(early).toBeVisible()
    await expect(page.locator('.pc-hiring')).toBeVisible()
    closed = await top()
    await early.press('Enter')
    await expect(nav.getByRole('link', { name: 'Work', exact: true })).toBeVisible()
    expanded = await top()
  } finally { resume() }
  const menu = nav.locator('button')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(menu).toBeFocused()
  expect(Math.abs(await top() - expanded)).toBeLessThanOrEqual(1)
  await menu.press('Escape')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(Math.abs(await top() - closed)).toBeLessThanOrEqual(1)
})

test('Experiments keeps the requested heading in view as the long text field folds', async ({ page }) => {
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const address = site + '/lab/#intro-piece-title'
  const heading = page.locator('#intro-piece-title')
  let resume!: () => void
  const waiting = new Promise<void>(resolve => { resume = resolve })
  await page.route('**/assets/*.js', async route => { await waiting; await route.continue() })
  try {
    await page.goto(address, { waitUntil: 'commit' })
    await expect(page.locator('.pc-cfield-text[open]')).toBeAttached()
    // Reproduce native arrival before the optional interactive field is ready.
    await heading.evaluate(node => node.scrollIntoView({ behavior: 'instant' }))
    await expect(heading).toBeInViewport()
  } finally { resume() }
  await expect(page.locator('.pc-cfield-stage')).toBeVisible({ timeout: 15_000 })
  await page.evaluate(() => document.fonts.ready)
  await expect(heading).toBeInViewport()
  await page.reload()
  await expect(page.locator('.pc-cfield-stage')).toBeVisible({ timeout: 15_000 })
  await expect(heading).toBeInViewport()
  await page.keyboard.press('Home')
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await page.locator('#connections-field').evaluate(el => { el.style.paddingBottom = '200px' })
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await expect(page).toHaveURL(address)
})

test('Practice links land on the requested move after the stacked text becomes one instrument', async ({ page }) => {
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const move of ['enable', 'show', 'test']) {
    const address = site + '/practice/#practice-' + move
    await page.goto(address)
    for (const reload of [false, true]) {
      if (reload) await page.reload()
      const choice = page.locator('#practice-' + move + ' input')
      await expect(choice).toBeChecked({ timeout: 12_000 })
      await page.evaluate(() => document.fonts.ready)
      await expect(choice.locator('..')).toBeInViewport()
      await expect(page).toHaveURL(address)
    }
  }
})
