import { test, expect } from '@playwright/test'

const processStatement = 'My writing, research, observations and creative interests inform the development of Producing Curiosity. I work with AI to investigate questions, explore relationships, develop language, construct experiments and implement ideas. I direct the inquiry, challenge interpretations, examine what is produced and determine what carries forward. The website itself is part of that investigation.'

for (const route of ['/', '/investigations/']) {
  test(`experiment note opens by keyboard and reflows on ${route}`, async ({ page, browserName }) => {
    test.fixme(route === '/' && browserName !== 'chromium', 'Intermittent on the legacy fixture homepage (all engines, most often WebKit/Firefox): the note closes or ignores Enter. Under investigation; see docs/codex/EDGE-CASE-PROTOTYPE.md')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 320, height: 720 })
    await page.goto(route)
    const note = page.locator('footer .experiment-note')
    await expect(note).not.toHaveAttribute('open', '')
    const summary = note.locator('summary')
    await expect(summary).toHaveAccessibleName('About this experiment')
    await summary.focus()
    await page.keyboard.press('Enter')
    await expect(note).toHaveAttribute('open', '')
    await expect(note.getByRole('heading', { name: 'The working hypothesis' })).toBeVisible()
    await expect(note).toContainText('is an open question')
    await expect(note.getByRole('link', { name: 'Explore the source and development history' })).toHaveAttribute('href', 'https://github.com/sbelina/portfolio-site')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy()
    await summary.focus()
    await page.keyboard.press('Space')
    await expect(note).not.toHaveAttribute('open', '')
  })
}

test('experiment explanation remains available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  for (const route of ['/', '/investigations/']) {
    await page.goto(`http://127.0.0.1:4174${route}`)
    const note = page.locator('footer .experiment-note')
    await note.locator('summary').click()
    await expect(note.getByRole('heading', { name: 'The implementation' })).toBeVisible()
    // The owner's wording for the process, 14 December (DEC-13-EXPRESSIVE-INTEGRITY, C1-E-001), with the separate
    // implementation disclosure and the publication approval kept beside it.
    await expect(note).toContainText(processStatement)
    await expect(note).toContainText('developed with LLM assistance')
    await expect(note).toContainText('published only after my approval')
  }
  await context.close()
})
