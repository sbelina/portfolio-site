import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { forbiddenPublicMarkers } from '../scripts/audit-public'
import { digestRecord } from '../src/content/projection'

const origin = 'http://127.0.0.1:4175'
// The former value line remains in context at the practice areas.
const h1 = 'I investigate what exists to discover what else is possible.'
const h1Markup = 'I help organizations catch problems <em class="pc-accent">early</em> and fix the real cause.'
const claimsPath = '/investigations/claims-operations/'
const candidateCanary = 'CLAIMS_CANDIDATE_UNAPPROVED_16NOV'

test('the two phrases share the H1 and the earlier value line retains its turn', async ({ page }) => {
  await page.goto(`${origin}/`)
  const heading = page.locator('#index-title')
  await expect(heading).toHaveText(h1)
  await expect(heading).toHaveText(h1, { useInnerText: true })
  const signal = await heading.evaluate(element => { const probe = document.createElement('span'); probe.style.color = 'var(--signal)'; element.appendChild(probe); const value = getComputedStyle(probe).color; probe.remove(); return value })
  await expect(heading.locator('em')).toHaveText(['what exists', 'what else is possible.'])
  for (const phrase of await heading.locator('em').all()) {
    await expect(phrase).toHaveCSS('font-style', 'italic')
    await expect(phrase).toHaveCSS('font-weight', '390')
  }
  await expect(page.locator('#spiral-reading [id^=pc-spiral-zone-]')).toHaveText(['What exists', 'How we understand it', 'What else is possible'])
  const value = page.locator('.pc-home-purpose')
  await expect(value.locator('em.pc-accent')).toHaveText('early')
  const turn = await value.locator('em.pc-accent').evaluate(element => { const css = getComputedStyle(element); return { color: css.color, style: css.fontStyle, transform: css.textTransform } })
  expect(turn).toEqual({ color: signal, style: 'normal', transform: 'none' })
  await expect(heading.locator('strong')).toHaveCount(0)
  expect(await readFile('dist/index.html', 'utf8')).toContain(h1Markup)
})

test('production home leads with institutional value and a one-click path to a real investigation', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain(h1Markup)
  expect(home).not.toContain('I diagnose gaps in understanding and design the conditions')
  expect(home).not.toContain('data-evidence-status="previous-edition"')
  expect(home).not.toContain('/builds/')
  expect(home).toContain(`href="${claimsPath}"`)
  expect(home.toLowerCase()).not.toContain('collective agency')
  // Read as text: the signature heading marks its turn with an accent element.
  const homeText = home.replace(/<[^>]+>/g, '')
  for (const kept of ['Test. Show. Enable.', 'Related. Not equivalent.', 'How I Know']) expect(homeText).toContain(kept)
  // One call to action, written for a decision-maker, with a primary action to the Contact page.
  // Availability at entry and one primary closing action.
  expect(home.match(/class="pc-cta-primary"/g)).toHaveLength(1)
  expect(home).toContain('href="/contact/?reason=employment">Open to new roles')
  expect(home).toContain('href="/contact/"')
  expect(home).toContain('href="mailto:hello@sbelina.com"')
  expect(home).not.toContain('Download résumé')
  const reading = JSON.parse(home.match(/<script id="home-reading" type="application\/json">(.*?)<\/script>/)![1])
  expect(reading.entries).toHaveLength(9)
})

test('Work leads to evidence and each gated case retains its private entrance', async () => {
  const html = await readFile('dist/investigations/index.html', 'utf8')
  expect(html).toContain('class="reading-cards"')
  for (const slug of ['claims-operations', 'brand-research', 'enterprise-ai', 'telematics', 'civic-service', 'accessibility-ai']) {
    expect(html).toContain(`href="/investigations/${slug}/"`)
    expect(html).toContain(`href="/investigations/${slug}/#how-i-know"`)
    expect(await readFile(`dist/investigations/${slug}/index.html`, 'utf8')).toContain(`href="/deep-dive/${slug}/"`)
  }
  expect(html).not.toContain('/builds/')
})

test('the release is bound to exact digests, and the unapproved candidate stays guarded', async () => {
  expect(forbiddenPublicMarkers).toContain(candidateCanary)
  const candidate = await readFile('docs/codex/review-candidates/claims-operations-publication-candidate.md', 'utf8')
  expect(candidate).toContain(candidateCanary)
  expect(candidate).not.toMatch(/18\s*%?\s*(?:→|->|to)\s*7\.6/)
  const release = JSON.parse(await readFile('content/public-release.json', 'utf8'))
  expect(release.status).toBe('approved')
  expect(release.approval.candidateDigest).toBe(digestRecord(release.manifest))
  expect(release.approval.approvedBy).toContain('merging the pull request')
  const { releaseStore } = await import('../content/release/cases')
  for (const record of releaseStore.entries) expect(release.manifest.entries).toContainEqual({ id: record.id, revision: record.revision, digest: digestRecord(record) })
  // The public output carries none of the candidate's unapproved scaffolding.
  expect(await readFile('dist/public-content.json', 'utf8')).not.toContain(candidateCanary)
})

test('one click reaches the Claims investigation from the first screen, by keyboard, without JavaScript', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, javaScriptEnabled: false, reducedMotion: 'reduce' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1)
      // The proof under the H1 names each investigation it rests on; the first is Claims.
      const action = page.locator('#pc-hero-proof a')
      await expect(action).toHaveAttribute('href', claimsPath + '#blueprint')
      const bounds = await action.boundingBox()
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
      await action.focus()
      await page.keyboard.press('Enter')
      await expect(page).toHaveURL(`${origin}${claimsPath}#blueprint`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('“Complete” now means verified.')
    } finally { await context.close() }
  }
})

test('Related. Not equivalent. is a field to explore: predict, then split, with a complete static baseline', async ({ browser }) => {
  const staticContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  try {
    const page = await staticContext.newPage()
    await page.goto(`${origin}/`)
    // At rest every point is already split and every pair is listed as text.
    await expect(page.locator('.pc-field .pc-field-star[data-split]')).toHaveCount(9)
    await expect(page.locator('.pc-field-text li')).toHaveCount(9)
    // The framework is presented once, below the evidence: the hero carries no picture of the field (directive §3.2).
    await expect(page.locator('.hire .pc-field-sky')).toHaveCount(0)
    await expect(page.locator('.hire').getByRole('link', { name: 'Open to new roles' })).toHaveAttribute('href', '/contact/?reason=employment')
    await expect(page.locator('.pc-field-points')).toHaveCount(0)
  } finally { await staticContext.close() }
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${origin}/`)
    // The field sits in the homepage's Related. Not equivalent. fold (owner feedback, 9 December).
    await page.locator('#pattern-fold > summary').click()
    const field = page.locator('.pc-field')
    await expect(field.locator('.pc-field-star[data-split]')).toHaveCount(0)
    const point = field.getByRole('button', { name: /Insurance operations: Delivered and Verified/ })
    await point.focus(); await page.keyboard.press('Enter')
    await expect(point).toHaveAttribute('aria-pressed', 'true')
    await expect(field.locator('.pc-field-panel')).toContainText('The same thing?')
    await field.getByRole('button', { name: 'The same', exact: true }).click()
    await expect(field.locator('.pc-field-panel')).toContainText('That is the assumption this case study began with.')
    await expect(field.locator('.pc-field-star[data-split]')).toHaveCount(1)
    await expect(field.getByRole('link', { name: /Read the case study/ })).toHaveAttribute('href', '/investigations/claims-operations/')
    await field.getByRole('button', { name: 'Split them all' }).click()
    await expect(field.locator('.pc-field-star[data-split]')).toHaveCount(9)
    await expect(field.locator('.pc-field-panel')).toContainText('Different settings, one pattern')
    await expect(field.locator('.pc-field-sky')).toHaveAttribute('aria-hidden', 'true')
    expect(errors).toEqual([])
  } finally { await context.close() }
})
