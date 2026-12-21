import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { recruiterContact } from '../src/content/recruiter'

const local = 'http://127.0.0.1:4175'
test('public résumé, dated experience, role inquiry and evidence work without enhancement', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } })
  try {
    await page.goto(local + '/')
    const links = page.getByRole('navigation', { name: 'Employment', exact: true })
    await expect(links.getByRole('link')).toHaveCount(3)
    await links.getByText('View résumé').click()
    await expect(page).toHaveURL(local + '/resume/')
    await expect(page.locator('h1')).toHaveText('Sami Belina')
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://producingcuriosity.com/resume/')
    await expect(page.locator('main')).toContainText('BA, Interdisciplinary Design')
    await expect(page.locator('main')).toContainText('six-month publishing assignment')
    await expect(page.locator('main a[href^="/investigations/"]')).toHaveCount(5)
    await expect(page.locator('main a[href^="mailto:"]:not([href*="?"])')).toHaveAttribute('href', 'mailto:' + recruiterContact.email)
    await page.reload()
    await links.getByText('Experience').click()
    await expect(page.locator('#about-history-title')).toBeInViewport()
    await expect(page.locator('#ai-literacy')).toContainText('2024')
    await page.goBack()
    await expect(page.locator('.pc-resume')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Email Sami for the full résumé' })).toHaveAttribute('href', 'mailto:' + recruiterContact.email + '?subject=Full%20r%C3%A9sum%C3%A9%20request')
    await page.getByRole('link', { name: 'Use the employment form' }).click()
    await expect(page.locator('select[name=reason]')).toHaveValue('employment')
    await expect(page.locator('.pc-contact-direct a')).toHaveText(recruiterContact.email)
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0)
  } finally { await page.close() }
})

test('employment actions bypass the mobile menu and remain available on each public case', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const { entries } = JSON.parse(await readFile('dist/public-content.json', 'utf8')) as { entries: {path: string; investigation?: object}[] }
  const cases = entries.filter(entry => entry.investigation)
  expect(cases.length).toBe(9)
  for (const entry of cases) {
    await page.goto(local + entry.path)
    await expect(page.locator('.pc-hiring a')).toHaveText(['Experience','Résumé','Email Sami'])
    await expect(page.locator('.pc-hiring a[href="/resume/"]')).toBeVisible()
    expect(await page.locator('.pc-case-path a').evaluateAll(links => links.filter(a => document.getElementById((a as HTMLAnchorElement).hash.slice(1))).length)).toBe(3)
    const title = await page.getByRole('heading', { level: 1 }).ariaSnapshot()
    expect(title).not.toMatch(/≠\s*is not|is not\s*≠/i)
    if (entry.path.includes('civic-service')) expect(title).toContain('Participation is not access.')
  }
  await page.goto(local + '/resume/')
  await expect(page.locator('.public-navigation button')).toBeVisible()
  await page.locator('.public-navigation button').press('Enter')
  await page.locator('.public-navigation a').first().press('Escape')
  await expect(page.locator('.public-navigation button')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('.pc-hiring a').first()).toBeFocused()
  expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations).toEqual([])
})

test('employment inquiry validates, preserves the message through refusal and acknowledges only simulated delivery', async ({ browser }) => {
  const context = await browser.newContext({ serviceWorkers:'block' })
  const page = await context.newPage()
  const origin = 'https://producingcuriosity.com'
  const attempts: Record<string,string>[] = []
  // No public requests, no real challenge, no real delivery. Only the local Worker supplies assets.
  await context.route('**/*', async route => {
    const request = route.request()
    const url = new URL(request.url())
    if (url.origin !== origin) return route.abort()
    if (request.method() === 'POST' && url.pathname === '/api/contact') {
      attempts.push(request.postDataJSON())
      return attempts.length === 1 ? route.fulfill({status:429,json:{error:'wait'}}) : route.fulfill({status:200,json:{ok:true}})
    }
    if (request.method() !== 'GET' || url.pathname.startsWith('/api/')) return route.abort()
    return route.fulfill({response:await context.request.get(local + url.pathname + url.search,{maxRedirects:0})})
  })
  await context.addInitScript(() => {
    let ready: (token:string) => void
    Object.assign(window,{turnstile:{
      render(_:HTMLElement, options:{callback:(token:string)=>void}) {ready=options.callback;ready('fixture')},
      reset(){window.setTimeout(()=>ready('renewed'),60)},
    }})
  })
  try {
    await page.goto(origin + '/contact/?reason=employment')
    await expect(page.locator('h1')).toHaveText('Have a role in mind?')
    await expect(page.locator('select[name=reason]')).toHaveValue('employment')
    const send = page.getByRole('button',{name:'Send message'})
    await send.click()
    expect(await page.locator('form :invalid').count()).toBeGreaterThan(0)
    expect(attempts.length).toBe(0)
    await page.locator('[name="name"]').fill('Test reader')
    await page.locator('[name="email"]').fill('test@example.org')
    const message = 'Research position https://example.org/posting'
    await page.locator('textarea').fill(message)
    await send.click()
    await expect(page.getByRole('alert')).toContainText('your text is still here')
    await expect(page.locator('textarea')).toHaveValue(message)
    await send.click()
    await expect(page.locator('h1')).toContainText('Thank you')
    await expect(page.locator('h1')).toBeFocused()
    expect(attempts.map(x=>[x.reason,x.message,x.token])).toEqual([['employment',message,'fixture'],['employment',message,'renewed']])
  } finally { await context.close() }
})
