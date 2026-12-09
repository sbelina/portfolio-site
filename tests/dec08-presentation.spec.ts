import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { foundationalPrinciple, ownerStatements } from '../src/content/about'
import { plainText } from '../src/content/emphasis'

/**
 * Directive PC-2026-12-08, step 2b (professional presentation), and the owner's 8 December decisions
 * (docs/codex/DEC-08-OWNER-DECISIONS.md).
 */
const origin = 'http://127.0.0.1:4175'
type Entry = { slug: string; title: string; summary: string; contribution?: string; investigation?: Record<string, unknown> & { descriptor?: string; status?: { kind: string; label: string; evidence?: string } } }
const entries = async () => (JSON.parse(await readFile('dist/public-content.json', 'utf8')).entries as Entry[])
const bySlug = async (slug: string) => (await entries()).find(entry => entry.slug === slug)!

test('About carries the owner’s four statements word for word, and the purpose as an intention', async ({ page }) => {
  expect(ownerStatements).toEqual({
    specialization: 'I specialize in recognizing early signals of systemic dysfunction, investigating their underlying causes, and designing interventions that prevent friction, overwhelm, and chaos.',
    practice: 'My practice brings together applied research, human behavior, information science, process design, technology strategy, and organizational change.',
    guidingPrinciple: 'I investigate what else is possible through understanding what already exists.',
    purpose: 'My professional purpose is to increase the effectiveness and adaptability of systems while strengthening the agency of the people within them.',
  })
  await page.goto(`${origin}/about/`)
  const section = page.getByRole('region', { name: 'What I specialize in' })
  for (const statement of Object.values(ownerStatements)) await expect(section.getByText(statement, { exact: true })).toHaveCount(1)
  await expect(section.locator('figcaption')).toHaveText('My guiding principle')
  // The identity is said once at the top; the old three specialties are gone, so About keeps no competing list of them.
  await expect(page.locator('main .pc-kicker').first()).toHaveText('About · Sami Belina, Human-Centered Research & Evaluation Specialist')
  await expect(page.getByText('Stakeholder engagement')).toHaveCount(0)
  // The résumé is by request through Contact (D5); no résumé file is linked.
  await expect(page.getByRole('link', { name: 'Request my résumé' })).toHaveAttribute('href', '/contact/?reason=employment')
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0)
})

test('the locked principle opens Practice’s philosophical section, before the system-and-explanation question', async ({ page }) => {
  expect(foundationalPrinciple).toBe('Before questioning people’s decisions, investigate the conditions under which they’re made.')
  await page.goto(`${origin}/practice/`)
  const section = page.getByRole('region', { name: 'Investigate the system. Examine the explanation.' })
  await expect(section.locator('.pc-principle blockquote')).toHaveText(foundationalPrinciple)
  await expect(section.locator('.pc-principle figcaption')).toHaveText('The foundational principle')
  // It comes first in the section, ahead of the heading it introduces.
  expect(await section.evaluate(element => element.firstElementChild?.classList.contains('pc-principle'))).toBe(true)
  // It appears once on the site's pages, on Practice only (it is not a second headline).
  for (const route of ['index.html', 'about/index.html']) expect(await readFile(`dist/${route}`, 'utf8')).not.toContain('Before questioning people’s decisions')
})

test('AI accessibility says “human in the lead”, explains how it differs from human-in-the-loop, and links no unapproved piece', async ({ page }) => {
  const entry = await bySlug('accessibility-ai')
  expect(entry.investigation!.descriptor).toBe('Experimental technology assessment and human-in-the-lead evaluation')
  const response = String(entry.investigation!.response)
  expect(plainText(response)).toContain('I call this human in the lead, not human in the loop.')
  expect(response).toMatch(/In the loop, a person approves or corrects steps inside a process the tool runs\. In the lead, people set the questions/)
  await page.goto(`${origin}/investigations/accessibility-ai/`)
  await expect(page.locator('.reading-descriptor')).toHaveText(entry.investigation!.descriptor!)
  // The in-depth piece publishes only after the owner approves it, so nothing links to it yet.
  expect(await page.locator('a[href*="human-in-the-lead"]').count()).toBe(0)
})

test('Vote Huntsville is revised as civic infrastructure, with its dates, and nothing the registry keeps private', async ({ page }) => {
  const entry = await bySlug('civic-service')
  expect(entry.title).toBe('Participation ≠ ==access==.')
  expect(entry.investigation!.descriptor).toBe('Civic infrastructure and human-centered institutional design')
  expect(entry.investigation!.status).toEqual({ kind: 'recognized', label: 'Partner in a funded campaign', evidence: 'documented' })
  const text = JSON.stringify(entry)
  // Active leadership May–December 2020; the three infrastructures; the reach as the organization's estimate.
  expect(entry.contribution).toContain('led its creative and technical work from May to December 2020')
  for (const part of ['*Trust:*', '*Decision:*', '*Operational:*']) expect(String(entry.investigation!.response)).toContain(part)
  expect(text).toContain('not a count of unique verified contacts')
  // Never published: the registrations figure, 20,000+, résumé-tier capacity and recognition, or a continuous 2020–2022 role.
  for (const withheld of [/\b300\b/, /20,000\+/, /five directors/i, /six (simultaneous )?events/i, /Gold Sponsor/i, /2020[–-]2022/]) expect(text).not.toMatch(withheld)
  // The grant wording stays exactly as approved.
  expect(text).toContain('publicly awarded to United Women of Color')
  expect(text).toContain('offered the chance to co-sign')
  // The ≠ title is spoken as "is not", in the page heading and the breadcrumb.
  await page.goto(`${origin}/investigations/civic-service/`)
  const heading = page.getByRole('heading', { level: 1 })
  await expect(heading).toHaveAccessibleName('Participation is not access.')
  await expect(heading.locator('em.pc-accent')).toHaveText('access')
  await expect(page.locator('.reading-descriptor')).toHaveText('Civic infrastructure and human-centered institutional design')
  await expect(page.locator('.reading-kicker').first()).toHaveText('Case study · Civic engagement')
  await expect(page.locator('.reading-case-status .case-evidence')).toHaveText('Evidence: documented')
})

test('each flagship case states its descriptor and how its status is known; the descriptor never replaces the title', async () => {
  const flagships = ['claims-operations', 'civic-service', 'brand-research', 'accessibility-ai']
  for (const slug of flagships) {
    const entry = await bySlug(slug)
    expect(entry.investigation!.descriptor, slug).toBeTruthy()
    expect(entry.investigation!.status!.evidence, slug).toMatch(/^(documented|practitioner_reported|projected)$/)
    const html = await readFile(`dist/investigations/${slug}/index.html`, 'utf8')
    expect(html, slug).toMatch(/<hgroup class="reading-title-group"><p class="reading-descriptor">[^<]+<\/p><h1 id="reading-title"/)
  }
})

test('every case status says how it is known, on every Work card (directive §11)', async ({ page }) => {
  const cases = (await entries()).filter(entry => entry.investigation)
  for (const entry of cases) expect(entry.investigation!.status?.evidence, entry.slug).toMatch(/^(documented|practitioner_reported|projected)$/)
  await page.goto(`${origin}/investigations/`)
  const cards = page.locator('.reading-cards > li')
  await expect(cards).toHaveCount(cases.length)
  for (const card of await cards.all()) await expect(card.locator('.reading-card-status .case-evidence')).toHaveText(/^Evidence: (documented|my account|projected, not yet observed)$/)
})
