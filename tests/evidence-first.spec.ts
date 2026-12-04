import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { claimsInvestigationId, primaryEvidenceHref } from '../src/content/primary-evidence'
import { forbiddenPublicMarkers } from '../scripts/audit-public'
import { digestRecord } from '../src/content/projection'

const origin = 'http://127.0.0.1:4175'
// lead with the institutional value.
const h1 = 'I make it easier for people and technology to improve each other’s work.'
const h1Markup = 'I make it <strong class="pc-weight">easier</strong> for <em>people and technology</em> to improve <em class="pc-accent">each other’s</em> work.'
const claimsPath = '/investigations/claims-operations/'
const candidateCanary = 'CLAIMS_CANDIDATE_UNAPPROVED_16NOV'
const entry = (id: string, slug: string) => ({ id, slug, path: `/investigations/${slug}/`, title: slug, summary: `${slug} summary` })

test('the evidence path prefers approved Claims, then any approved investigation, then the collection', () => {
  const other = entry('00000000-0000-4000-8000-000000000001', 'other-case')
  const claims = entry(claimsInvestigationId, 'claims-operations')
  expect(primaryEvidenceHref([other, claims])).toBe(claims.path)
  expect(primaryEvidenceHref([other])).toBe(other.path)
  expect(primaryEvidenceHref([])).toBe('/investigations/')
})

test('the H1 follows the owner’s pattern: the action bold, the subject in a real italic, the turn orange', async ({ page }) => {
  await page.goto(`${origin}/`)
  await page.getByRole('button', { name: 'Skip introduction', exact: true }).click()
  const h1 = page.locator('#index-title')
  const style = (selector: string) => h1.locator(selector).evaluate(element => { const css = getComputedStyle(element); return { weight: Number(css.fontWeight), style: css.fontStyle, color: css.color } })
  const ink = await h1.evaluate(element => getComputedStyle(element).color)
  const signal = await h1.evaluate(element => { const probe = document.createElement('span'); probe.style.color = 'var(--signal)'; element.appendChild(probe); const value = getComputedStyle(probe).color; probe.remove(); return value })
  const action = await style('strong'), cost = await style('em.pc-accent'), problem = await style('em:not(.pc-accent)')
  expect(await h1.locator('strong').textContent()).toBe('easier')
  expect(action.weight).toBeGreaterThanOrEqual(700); expect(action.color).toBe(ink); expect(action.style).toBe('normal')
  expect(await h1.locator('em.pc-accent').textContent()).toBe('each other’s')
  expect(cost.color).toBe(signal); expect(cost.style).toBe('normal')
  expect(await h1.locator('em:not(.pc-accent)').textContent()).toBe('people and technology')
  expect(problem.style).toBe('italic'); expect(problem.color).toBe(ink)
  // Montserrat's own italic is loaded (preloaded on the homepage), not a slanted copy of the upright face.
  expect(await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].some(face => face.family.includes('Montserrat') && face.style === 'italic' && face.status === 'loaded') })).toBe(true)
  expect(await readFile('dist/index.html', 'utf8')).toMatch(/<link rel="preload" href="\/assets\/montserrat-latin-wght-italic-[^"]+\.woff2" as="font"/)
})

test('production home leads with institutional value and a one-click path to a real investigation', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain(h1Markup)
  expect(home).not.toContain('I diagnose gaps in understanding and design the conditions')
  expect(home).not.toContain('data-evidence-status="previous-edition"')
  expect(home).not.toContain('/builds/')
  expect(home).toContain(`href="${claimsPath}"`)
  expect(home.toLowerCase()).not.toContain('collective agency')
  for (const kept of ['Test. Show. Enable.', 'Related. Not equivalent.', 'How I Know']) expect(home).toContain(kept)
  // One call to action, written for a decision-maker, with a primary action to the Contact page.
  // The primary action sits in the hero and again at the end.
  expect(home.match(/class="pc-cta-primary"/g)).toHaveLength(2)
  expect(home).toContain('href="/contact/"')
  expect(home).toContain('href="mailto:hello@sbelina.com"')
  expect(home).not.toContain('Download résumé')
  const reading = JSON.parse(home.match(/<script id="home-reading" type="application\/json">(.*?)<\/script>/)![1])
  expect(reading.entries).toHaveLength(9)
})

test('the investigations collection pairs each public version with its deep dive', async () => {
  const html = await readFile('dist/investigations/index.html', 'utf8')
  expect(html).toContain('class="reading-cards"')
  for (const slug of ['claims-operations', 'brand-research', 'enterprise-ai', 'telematics', 'civic-service', 'accessibility-ai']) {
    expect(html).toContain(`href="/investigations/${slug}/"`)
    expect(html).toContain(`href="/deep-dive/${slug}/"`)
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

test('one click reaches the work and the career history from the first screen, by keyboard, without JavaScript', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, javaScriptEnabled: false, reducedMotion: 'reduce' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1)
      // Owner directive, 4 December: the work first, then the career history and résumé.
      const action = page.locator('.pc-hero').getByRole('link', { name: 'Explore my work' })
      await expect(action).toHaveAttribute('href', '/investigations/')
      const career = page.locator('.pc-hero').getByRole('link', { name: 'Request my résumé' })
      for (const link of [action, career]) { const bounds = await link.boundingBox(); expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height) }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
      await action.focus()
      await page.keyboard.press('Enter')
      await expect(page).toHaveURL(`${origin}/investigations/`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Case studies')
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
    // The hero shows the same nine pairs as a picture with a text alternative, linked to the field.
    await expect(page.locator('.pc-hero .pc-field-preview svg.pc-field-sky')).toHaveAttribute('aria-label', /Delivered and Verified/)
    await expect(page.locator('.pc-hero').getByRole('link', { name: 'Request my résumé' })).toHaveAttribute('href', '/contact/?reason=resume')
    await expect(page.locator('.pc-hero').getByRole('link', { name: 'Career history', exact: true })).toHaveAttribute('href', '/about/#about-history-title')
    await expect(page.locator('.pc-field-points')).toHaveCount(0)
  } finally { await staticContext.close() }
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${origin}/`)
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
