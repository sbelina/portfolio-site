import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { caseAreas, methodFamilies, practiceAreas, researchAgenda } from '../src/content/capabilities'
import { careerRecords } from '../src/content/career'

/** recognition, capability discovery, engagement and honest contact. */
const origin = 'http://127.0.0.1:4175'
const published = ['claims-operations', 'brand-research', 'enterprise-ai', 'telematics', 'civic-service', 'accessibility-ai', 'operational-friction', 'knowledge-binder', 'knowledge-publishing']

test('the practice-area registry covers every published case, and every area and method points at published work', () => {
  expect(Object.keys(caseAreas).sort()).toEqual([...published].sort())
  for (const area of practiceAreas) expect(published.some(slug => (caseAreas[slug as keyof typeof caseAreas] as readonly string[]).includes(area.id)), area.id).toBe(true)
  for (const family of methodFamilies) for (const method of family.methods) for (const slug of method.slugs) expect(published).toContain(slug)
  for (const item of researchAgenda) for (const slug of item.slugs) expect(published).toContain(slug)
})

test('without JavaScript, Work lists all nine cases with problem, my part, what changed and their practice areas', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/investigations/?area=measurement`)
    await expect(page.locator('.reading-cards > li')).toHaveCount(9)
    await expect(page.locator('.reading-filter')).toHaveCount(0)
    await expect(page.locator('.reading-card-brief').first()).toContainText('My part')
    await expect(page.locator('.reading-card-areas')).toHaveCount(9)
    // One index only (directive §6): no second, by-capability list under the cards.
    await expect(page.getByRole('heading', { name: /by capability/i })).toHaveCount(0)
  } finally { await context.close() }
})

test('the practice-area filter is optional, keyboard operable, announces its count and keeps state in the address', async ({ page }) => {
  await page.goto(`${origin}/investigations/`)
  await expect(page.locator('.reading-cards > li')).toHaveCount(9)
  const filter = page.locator('details.reading-filter')
  await filter.locator('summary').press('Enter')
  await filter.getByRole('button', { name: /Process & Program Evaluation/ }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\?area=process-evaluation$/)
  await expect(page.locator('.reading-cards > li')).toHaveCount(2)
  await expect(page.getByRole('status')).toContainText('Showing 2 of 9 case studies: Process & Program Evaluation.')
  await expect(filter.getByRole('button', { name: /Process & Program Evaluation/ })).toHaveAttribute('aria-pressed', 'true')
  await filter.getByRole('button', { name: /All work/ }).click()
  await expect(page.locator('.reading-cards > li')).toHaveCount(9)
  await page.goto(`${origin}/investigations/?area=knowledge-systems`)
  await expect(page.locator('.reading-cards > li')).toHaveCount(4)
})

test('the homepage orients first: identity, tagline, explore and work-with-me actions, practice areas and three pathways', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain('Increasing understanding, effectiveness, and adaptability in complex systems.')
  expect(home.replaceAll('<!-- -->', '')).toMatch(/href="\/investigations\/"[^>]*>See all 9 case studies/)
  expect(home).toContain('>Work with me')
  for (const area of practiceAreas) expect(home).toContain(`href="/investigations/?area=${area.id}"`)
  for (const reason of ['employment', 'organization', 'research']) expect(home).toContain(`href="/contact/?reason=${reason}"`)
  // No résumé link until an approved file exists.
  expect(home).toContain('View résumé')
})

test('Contact asks why, adapts its prompt, says it prepares an email, never claims delivery, and links to About', async ({ page }) => {
  await page.goto(`${origin}/contact/?reason=teaching`)
  const reason = page.getByLabel('What brings you here?')
  await expect(reason).toHaveValue('teaching')
  await expect(page.getByLabel('What would you like to explore together?')).toBeVisible()
  await reason.selectOption('employment')
  await expect(page.getByLabel('Tell me about the role or initiative.')).toBeVisible()
  await expect(page.getByRole('button', { name: /Prepare email/ })).toBeVisible()
  await expect(page.getByText('Nothing is sent from this page.')).toBeVisible()
  await expect(page.locator('.pc-career')).toHaveCount(0)
  await expect(page.getByRole('link', { name: /Career history and education/ })).toHaveAttribute('href', '/about/')
  const html = await readFile('dist/contact/index.html', 'utf8')
  expect(html).not.toMatch(/download the résumé|message (?:was )?sent|successfully sent/i)
})

test('About gives titles as held, education, and a résumé request, without naming employers', async () => {
  const about = await readFile('dist/about/index.html', 'utf8')
  // Evidence directive, 9 December: the web role is described by function until its official title is confirmed.
  for (const role of ['Publishing Specialist, sales enablement: a six-month contract loan-in', 'Service Chat Specialist', 'Graphic design and web development', 'Small Business Consultant']) expect(about).toContain(role)
  expect(about).not.toContain('UX Designer')
  expect(about).toContain('BA, Interdisciplinary Design')
  expect(about).toContain('Iowa State University')
  // The résumé is by request through Contact (owner, 8 December: D5).
  expect(about).toContain('<a href="/contact/?reason=employment">Request my résumé</a>')
  // A cohort of 12, never a selection ratio (evidence directive, 9 December). The company's size is not published
  // (G3 revision, 10 December): beside the employer's description it would nearly identify it.
  expect(about).toContain('a cohort of 12 in an enterprise strategic foresight program')
  expect(about).not.toContain('66,000')
  expect(about).not.toContain('one of 12')
  // The publishing assignment's own dates (owner, 10 December; the private career record).
  expect(about).toContain('Jun–Dec 2021')
  // The paper-form business case is public while pending, as a proposal (owner, 10 December), with no projected figures,
  // no issuing agency and no return-envelope alternative.
  expect(about).toContain('shared a business case with leadership; it remains a proposal, under feasibility review')
  const paperForm = careerRecords.find(record => record.id === 'paper-form-alternatives')!
  expect(paperForm.text).not.toMatch(/\d|%|envelope|DMV|motor vehicle|sav/i)
  expect(paperForm.proof).toBeUndefined()
  // The 2024 session names Sami's part from the owner's account (10 December): originated it, secured support and
  // presented the idea to senior colleagues, then co-presented. No co-presenter's name, no introduction quote and no
  // audience count, which conflict in the record.
  expect(about).toContain('Originated the session, secured support for it and presented the idea to senior colleagues')
  const session = careerRecords.find(record => record.id === 'is-it-real-or-ai')!
  expect(session.talk?.title).toBe('Is It Real or AI? How to Spot AI')
  expect(session.year).toBe('2024')
  expect(session.text).not.toMatch(/\d|attend|registr|friend|innovation team|\bRay\b|Mack/i)
  expect(about).not.toContain('Claims Administrative Support Specialist')
})

test('every case ends with next steps grouped by practice area, the method and a way to discuss a similar question', async () => {
  const html = await readFile('dist/investigations/knowledge-binder/index.html', 'utf8')
  expect(html).toContain('Where to go next')
  expect(html).toContain('href="/investigations/?area=knowledge-systems"')
  expect(html).toContain('href="/contact/?reason=organization"')
})

test('Practice lists methods with the cases that show them, and a research agenda', async () => {
  const practice = await readFile('dist/practice/index.html', 'utf8')
  expect(practice).toContain('Each method links to the')
  expect(practice).toContain('Exception analysis')
  expect(practice).toContain('Questions I keep')
  for (const item of researchAgenda) expect(practice).toContain(item.theme)
})

test('source popovers are valid inside paragraphs, so case pages hydrate without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto(`${origin}/investigations/claims-operations/`, { waitUntil: 'networkidle' })
  expect(errors.filter(error => /#418|#425|hydrat/i.test(error))).toEqual([])
  expect(await readFile('dist/investigations/claims-operations/index.html', 'utf8')).not.toMatch(/<div id="glance-source-1"/)
})
