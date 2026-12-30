import { expect, test } from '@playwright/test'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { caseAreas, demonstratedAreas } from '../src/content/capabilities'
import { conjunctionConjecture } from '../src/content/essays/conjunction-conjecture'
import { areaStartingPoints, engagementLimits } from '../src/content/engagement'

/** The owner's 29 November review: the essay, Work with me, readiness, contact, classification and audit fixes. */
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([),.?;:!])/g, '$1')

test('Conjunction Conjecture is published word for word, with its headings, italics and closing bold', async () => {
  const page = await html('/writing/conjunction-conjecture/')
  // The separately credited teaching exercise follows the manuscript and
  // has its own emphasis. Count and check every emphasis in the article.
  const manuscript = page.match(/<article class="pc-essay"[^>]*>[\s\S]*?<\/article>/)?.[0] ?? ''
  expect(manuscript).not.toContain('example-note')
  expect(manuscript.match(/<em>/g)).toHaveLength(13)
  const body = text(manuscript)
  for (const block of conjunctionConjecture.blocks) expect(body, block.text.slice(0, 40)).toContain(block.text.replace(/\*+/g, ''))
  expect(manuscript.match(/<h2[ >]/g)?.length).toBeGreaterThanOrEqual(6)
  const italics = conjunctionConjecture.blocks.flatMap(block => [...block.text.replace(/\*\*[^*]+\*\*/g, '').matchAll(/\*([^*]+)\*/g)].map(match => `<em>${match[1]}</em>`))
  expect(italics.length).toBe(13)
  for (const italic of new Set(italics)) expect(manuscript.split(italic).length - 1, italic).toBe(italics.filter(item => item === italic).length)
  expect(manuscript).toContain('<strong>Sometimes the smallest change in a question creates space for a much larger understanding.</strong>')
  expect(page).toContain('"@type":"Article"')
  expect(page).toContain('"dateCreated":"2024-12"')
  expect(await readFile('dist/sitemap.xml', 'utf8')).toContain('https://producingcuriosity.com/writing/conjunction-conjecture/')
  expect(await html('/writing/')).toContain('href="/writing/conjunction-conjecture/"')
})

test('Work with me shows one starting point per practice area, backed by published cases, the stages and formats, and no prices', async () => {
  const page = await html('/work-with-me/')
  const body = text(page)
  const areas = demonstratedAreas(Object.keys(caseAreas))
  expect(areas).toHaveLength(5)
  for (const area of areas) {
    expect(body).toContain(area.label)
    expect(body).toContain(areaStartingPoints[area.id].line)
    expect(area.slugs.length, area.id).toBeGreaterThan(0)
    for (const slug of area.slugs) expect(existsSync(`dist/investigations/${slug}/index.html`), slug).toBe(true)
  }
  // The four earlier starting-point anchors still land on their practice area.
  for (const id of ['diagnosis', 'discovery', 'research', 'enablement']) expect(page).toContain(`id="${id}"`)
  for (const stage of ['Initial conversation', 'Frame the investigation', 'Test.', 'Show.', 'Enable.', 'Evaluate and transfer']) expect(body).toContain(stage)
  expect(page.match(/<tr>/g)?.length).toBe(8)
  expect(body).not.toMatch(/\$\s?\d/)
  // No prices: a reach-out recommendation instead (owner, 29 November), and a scope boundary.
  expect(body).toContain('There’s no price list.')
  expect(page).toMatch(/class="pc-work-fees">[^]*?href="\/contact\/\?reason=organization">Reach out<\/a>/)
  expect(body).toContain('What an engagement doesn’t include')
  for (const item of engagementLimits) expect(body).toContain(item.title)
  for (const route of ['/', '/about/', '/contact/', '/investigations/claims-operations/']) expect(await html(route), route).toContain('href="/work-with-me/"')
})

test('About keeps what Sami is ready to lead, in the Next note, and the closing line, with no second capability list (directive PC-2026-12-08 §6; G3 revision)', async () => {
  const body = text(await html('/about/'))
  for (const role of ['Organizational diagnostician', 'Research strategist', 'Information systems designer', 'Strategic facilitator', 'Independent intellectual practitioner']) expect(body).not.toContain(role)
  expect(body).toContain('I develop continuing questions beyond the immediate demands of assigned projects.')
  expect(body).toContain('Ready to lead complex discovery initiatives, cross-functional research programs and strategic problem framing')
  expect(body).toContain('I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making')
  expect(body).not.toContain('in the room before the decision')
})

test('Contact invites every kind of engagement, not only a recurring problem', async () => {
  const body = text(await html('/contact/'))
  expect(body).toContain('What are you trying to understand?')
  for (const kind of ['A role to lead', 'research collaboration', 'teach or speak']) expect(body).toContain(kind)
})

test('cases are classified by what they demonstrate', () => {
  expect(caseAreas['enterprise-ai']).toEqual(expect.arrayContaining(['technology-assessment', 'organizational-capacity']))
  expect(caseAreas['operational-friction']).toContain('process-evaluation')
})

test('audit fixes: a selection, distinctive Practice links, short read first, one homepage figure per case', async () => {
  const home = await html('/')
  expect(home).toContain('FIG · Case studies')
  const practiceLinks = [...(await html('/practice/')).matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map(match => match[1])
  expect(practiceLinks.filter(label => label === 'Insurance operations')).toEqual([])
  for (const slug of Object.keys(caseAreas)) {
    const page = await html(`/investigations/${slug}/`)
    const shortRead = page.indexOf('investigation-glance-title'), contents = page.indexOf('In this reading')
    if (shortRead > 0) expect(shortRead, slug).toBeLessThan(contents)
  }
  // Each selected investigation is linked once from its card.
  const selected = home.slice(home.indexOf('class="hire-stories"'), home.indexOf('<section class="hire-method"'))
  const cases = [...selected.matchAll(/href="\/investigations\/([a-z-]+)\/"/g)].map(match => match[1])
  expect(cases).toHaveLength(4)
  expect(new Set(cases).size).toBe(cases.length)
})
