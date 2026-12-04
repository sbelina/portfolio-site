import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { caseFraming, evidenceOfWork, selectedSlugs } from '../src/content/primary-evidence'
import { capabilities, caseCapabilities, resolveCapability } from '../src/content/capabilities'
import { contributionAreas } from '../src/content/about'
import { careerHistory } from '../src/content/career'
import { accomplishTogether } from '../src/content/engagement'
import { positioning, professionalIdentity } from '../src/content/recruiter'
import { technicalCase } from '../src/content/technical-case'

/** Owner directive, 4 December 2026: Business & Technology Strategist, evidence-led, with the intellectual practice kept. */
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, '’').replace(/\s+/g, ' ')
const approved = async () => JSON.parse(await readFile('dist/public-content.json', 'utf8')) as { entries: { slug: string; title: string }[] }

test('one positioning system: the identity on the homepage, About and in the page title; the practice title kept', async () => {
  expect(professionalIdentity).toBe('Business & Technology Strategist')
  const home = await html('/'), about = await html('/about/')
  for (const page of [home, about]) expect(text(page)).toContain('Business & Technology Strategist')
  expect(home).toContain('<title>Sami Belina — Business &amp; Technology Strategist</title>')
  expect(text(about)).toContain(positioning.central)
  expect(text(about)).toContain(positioning.practice)
  // The intellectual practice stays visible.
  for (const keep of ['Test. Show. Enable.', 'Related.', 'How I Know']) expect(text(home)).toContain(keep)
})

test('evidence of my work: every figure is in the approved records, labelled with what it counts, never as impact', async () => {
  const records = (await readFile('dist/public-content.json', 'utf8')) + (await readFile('src/content/career.ts', 'utf8')) + (await readFile('content/release/cases-nov24.ts', 'utf8'))
  for (const item of evidenceOfWork) {
    const core = item.value.replace(' years', '').replace(' → ', ' → ').replace('1 of 12', 'one of 12')
    expect(records, item.value).toContain(core)
    expect(item.kind.length).toBeGreaterThan(3)
  }
  expect(records).toContain('800+ responses in nine days')
  const home = text(await html('/'))
  expect(home).toMatch(/Evidence of my\s+work\s*\./)
  expect(home).not.toMatch(/business impact/i)
  for (const item of evidenceOfWork) expect(home).toContain(item.kind)
})

test('every case has a capability label and a plain headline; the homepage shows them with the case’s own distinction', async () => {
  const { entries } = await approved()
  for (const entry of entries) expect(caseFraming[entry.slug], entry.slug).toBeTruthy()
  const home = text(await html('/'))
  for (const slug of selectedSlugs) { expect(home).toContain(caseFraming[slug].capability); expect(home).toContain(caseFraming[slug].headline) }
  expect(home).toContain(technicalCase.headline)
})

test('five work categories; every case in at least one; links shared before the change still resolve', () => {
  expect(capabilities.map(item => item.label)).toEqual(['Research & Insights', 'Business & Commercial Strategy', 'Technology & Innovation', 'Organizational Performance', 'Knowledge & Enablement'])
  for (const [slug, ids] of Object.entries(caseCapabilities)) expect(ids.length, slug).toBeGreaterThan(0)
  for (const old of ['organizational-effectiveness', 'research-strategy', 'service-design', 'measurement', 'responsible-ai', 'knowledge-systems', 'strategic-innovation', 'facilitation']) expect(resolveCapability(old), old).not.toBeNull()
  expect(resolveCapability('nonsense')).toBeNull()
})

test('the technical case is indexed outside the experiments, written from the repository, with its limits', async () => {
  expect(technicalCase.path.startsWith('/lab/')).toBe(false)
  const page = await html(technicalCase.path)
  expect(page).toContain('name="robots" content="index, follow"')
  expect(await readFile('dist/sitemap.xml', 'utf8')).toContain(`https://producingcuriosity.com${technicalCase.path}`)
  const body = text(page)
  for (const fact of ['React 19', 'Claude Code', 'I do not claim to have typed every line', 'SMACOF', 'stress', 'What this does not show']) expect(body).toContain(fact)
  expect(page).toContain('href="/lab/atlas/"')
  expect(await html('/lab/')).toContain(`href="${technicalCase.path}"`)
})

test('About shows what each role added and where I can contribute; Work with me opens with working together', async () => {
  for (const row of careerHistory) expect(row.adds.length, row.role).toBeGreaterThan(20)
  const about = text(await html('/about/'))
  expect(about).toContain('What it added')
  expect(about).toContain(contributionAreas.title)
  const work = await html('/work-with-me/')
  for (const step of accomplishTogether.steps) expect(text(work)).toContain(step.title)
  expect(work.indexOf('href="/contact/?reason=employment"')).toBeLessThan(work.indexOf('href="/contact/?reason=organization"'))
  expect(text(await html('/contact/'))).toContain('Technology collaboration')
})

test('every reason the form offers is one the server accepts', async () => {
  const { contactReasons: offered } = await import('../src/content/recruiter')
  const { contactReasons: accepted } = await import('../worker/contact-rules')
  for (const reason of offered) expect(accepted[reason.value], reason.value).toBe(reason.label)
})

test('what the site withholds leads with the action, says what you get, and gives the reason as a choice', async () => {
  const { withheld } = await import('../src/content/recruiter')
  const home = await html('/'), about = await html('/about/')
  for (const page of [home, about]) expect(page).toContain(`href="${withheld.resume.href}"`)
  expect(text(about)).toContain(withheld.resume.gets)
  expect(text(about)).toContain(withheld.resume.why)
  const claims = await html('/investigations/claims-operations/')
  expect(claims).toContain(`href="${withheld.deepDive.href}"`)
  expect(text(claims)).toContain(withheld.deepDive.gets)
  for (const page of [home, about, claims]) expect(text(page)).not.toMatch(/described rather than named|available on request|Request access by email/)
})
