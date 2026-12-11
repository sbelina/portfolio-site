import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

/** The owner-approved November publication: three new cases, working artifacts, and nothing the registry withholds. */
const page = (slug: string) => readFile(`dist/investigations/${slug}/index.html`, 'utf8')
const text = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')

test('the three new cases are published with working artifacts and no deep-dive link', async () => {
  // Operational friction has three: the typing model is withheld with the counter figure it was built on (PC-2026-12-08).
  for (const [slug, count] of [['operational-friction', 3], ['knowledge-binder', 2], ['knowledge-publishing', 6]] as const) {
    const html = await page(slug)
    expect(html).toContain('id="artifacts"')
    expect(html.match(/class="case-artifact"/g)).toHaveLength(count)
    expect(html).not.toContain(`/deep-dive/${slug}/`)
    expect(text(html)).toContain('The short read')
  }
})

test('existing cases gain their artifacts', async () => {
  for (const [slug, id] of [['claims-operations', 'knowledge-transfer'], ['brand-research', 'two-measures'], ['civic-service', 'infrastructure'], ['accessibility-ai', 'planned-executed']] as const) {
    expect(await page(slug)).toContain(`id="artifact-${id}"`)
  }
})

test('artifact tables are real tables with header scopes; steps name who acted in words', async () => {
  const html = await page('knowledge-publishing')
  expect(html).toContain('<th scope="col">')
  expect(html).toContain('<th scope="row">')
  for (const label of ['My part', 'Others', 'Shared']) expect(text(html)).toContain(label)
})

test('nothing the evidence registry withholds is published', async () => {
  const all = text((await Promise.all(['operational-friction', 'knowledge-binder', 'knowledge-publishing', 'civic-service', 'claims-operations', 'accessibility-ai', 'brand-research'].map(page))).join(' '))
  // Unverified or superseded figures.
  for (const withheld of ['88%', '20.64', '40%', 'turnout increased', '20,000 residents', '8% of']) expect(all).not.toContain(withheld)
  // Generalized by exact assignment figures and internal names.
  for (const exact of ['240', '3%', '100+', 'SEED', 'Quip', 'Apple']) expect(all).not.toContain(exact)
  // The seller program's size is shown once, on Knowledge publishing, as scope (cleared 4 December, confirmed 10 December).
  expect(all.split('10,000').length - 1).toBe(1)
  expect(text(await page('knowledge-publishing'))).toContain('sellers across 73 partner organizations')
  // Directive PC-2026-12-08: the shortcut counter's unit is unconfirmed, so its figure, the typing model built on it
  // and any time-saved estimate are withheld; so is the Claims guide's view count (window and definitions unconfirmed).
  for (const withheld of ['445,786', '445786', '4.13', '33.0', 'working days a year', 'eight minutes', 'characters not typed', '835', '113 people']) expect(all).not.toContain(withheld)
  expect(all).toContain('withheld until the counter’s unit is checked')
  // Reach is the organization's own estimate, not a count of contacts.
  expect(all).toContain('as Vote Huntsville reported')
  expect(all).toContain('not a count of unique verified contacts')
  // Attribution precision: one of three designs, not three of mine; the national cover letter is a process team's.
  expect(all).not.toContain('three designs I proposed')
  expect(all).toContain('I proposed this one and co-built it')
  expect(all).toContain('A process team built the later national version')
  // No unsupported rule-based tag system.
  expect(all).not.toMatch(/rule-based|rules for what is tagged/)
  // Owner, 8 December: guide views return rounded down and dated; the tagging account is the reasoning presented to the team.
  expect(all).toMatch(/850\+\s+views since it was posted, as of December 2026/)
  expect(all).toContain('presented it to the team')
  // The automation headline says what was automated and who adopted it; the template file itself is never published.
  expect(all).toContain('Retyping the same forms')
  expect(all).toContain('a copy of the template file')
})

test('the career thread links the new cases as proof', async () => {
  const about = await readFile('dist/about/index.html', 'utf8')
  for (const slug of ['operational-friction', 'knowledge-binder', 'knowledge-publishing']) expect(about).toContain(`href="/investigations/${slug}/"`)
  expect(text(about)).toContain('summer-long arts program')
})

test('the owner positioning is published, and About carries the reconstructed storm workflow, labelled as such', async () => {
  const about = text(await readFile('dist/about/index.html', 'utf8'))
  // The philosophy and the three statements describe the practice, so they are on Practice; the differentiator heads About's career (G3 revision, 10 December).
  const practice = text(await readFile('dist/practice/index.html', 'utf8'))
  for (const phrase of ['My work begins where existing explanations become insufficient', 'What I investigate', 'What I change', 'What institutions gain']) expect(practice).toContain(phrase)
  expect(about).toContain('I investigate and redesign the systems through which institutions understand people')
  // The storm workflow is the expansion of its own career item.
  expect(about).toContain('How the shared response worked')
  expect(about).toContain('Reconstructed from memory')
  expect(about).toContain('about a third')
  expect(about).not.toContain('40%')
})
