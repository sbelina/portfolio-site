import { expect, test } from '@playwright/test'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { caseCapabilities } from '../src/content/capabilities'
import { conjunctionConjecture } from '../src/content/essays/conjunction-conjecture'
import { engagementLimits, entryPoints } from '../src/content/engagement'

/** The owner's 29 November review: the essay, Work with me, readiness, contact, classification and audit fixes. */
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/ ([),.?;:!])/g, '$1')

test('Conjunction Conjecture is published word for word, with its headings, italics and closing bold', async () => {
  const page = await html('/writing/conjunction-conjecture/')
  const body = text(page)
  for (const block of conjunctionConjecture.blocks) expect(body, block.text.slice(0, 40)).toContain(block.text.replace(/\*+/g, ''))
  expect(page.match(/<h2[ >]/g)?.length).toBeGreaterThanOrEqual(6)
  const italics = conjunctionConjecture.blocks.flatMap(block => [...block.text.replace(/\*\*[^*]+\*\*/g, '').matchAll(/\*([^*]+)\*/g)].map(match => `<em>${match[1]}</em>`))
  expect(italics.length).toBe(13)
  for (const italic of new Set(italics)) expect(page.split(italic).length - 1, italic).toBe(italics.filter(item => item === italic).length)
  expect(page).toContain('<strong>Sometimes the smallest change in a question creates space for a much larger understanding.</strong>')
  expect(page).toContain('"@type":"Article"')
  expect(page).toContain('"dateCreated":"2024-12"')
  expect(await readFile('dist/sitemap.xml', 'utf8')).toContain('https://producingcuriosity.com/writing/conjunction-conjecture/')
  expect(await html('/writing/')).toContain('href="/writing/conjunction-conjecture/"')
})

test('Work with me shows four entry points backed by published cases, the stages and formats, and no prices', async () => {
  const page = await html('/work-with-me/')
  const body = text(page)
  for (const point of entryPoints) {
    expect(body).toContain(point.title)
    for (const slug of point.shown) expect(existsSync(`dist/investigations/${slug}/index.html`), slug).toBe(true)
  }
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

test('About names the five capabilities, what Sami is ready to lead, and the new closing line', async () => {
  const body = text(await html('/about/'))
  for (const role of ['Organizational diagnostician', 'Research strategist', 'Information systems designer', 'Strategic facilitator', 'Independent intellectual practitioner']) expect(body).toContain(role)
  // 4 December: the four contribution areas replace “What I’m ready to lead”.
  for (const area of ['Where I can contribute', 'Research & business insights', 'Opportunity assessment & strategy', 'Technology innovation & enablement', 'Organizational performance & capability']) expect(body).toContain(area)
  expect(body).toContain('I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making')
  expect(body).not.toContain('in the room before the decision')
})

test('Contact invites every kind of engagement, not only a recurring problem', async () => {
  const body = text(await html('/contact/'))
  expect(body).toContain('What are you trying to understand?')
  for (const kind of ['A role to lead', 'research collaboration', 'teach or speak']) expect(body).toContain(kind)
})

test('cases are classified by what they demonstrate', () => {
  expect(caseCapabilities['enterprise-ai']).toEqual(expect.arrayContaining(['business-strategy', 'technology-innovation']))
  expect(caseCapabilities['operational-friction']).toEqual(expect.arrayContaining(['organizational-performance', 'technology-innovation']))
})

test('audit fixes: a selection, distinctive Practice links, short read first, one homepage figure per case', async () => {
  const home = await html('/')
  expect(home).toContain('FIG · Case studies')
  const practiceLinks = [...(await html('/practice/')).matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map(match => match[1])
  expect(practiceLinks.filter(label => label === 'Insurance operations')).toEqual([])
  for (const slug of Object.keys(caseCapabilities)) {
    const page = await html(`/investigations/${slug}/`)
    const shortRead = page.indexOf('investigation-glance-title'), contents = page.indexOf('In this reading')
    if (shortRead > 0) expect(shortRead, slug).toBeLessThan(contents)
  }
  const strip = home.slice(home.indexOf('pc-results'), home.indexOf('</section>', home.indexOf('pc-results')))
  const cases = [...strip.matchAll(/href="\/investigations\/([a-z-]+)\/"/g)].map(match => match[1])
  expect(new Set(cases).size).toBe(cases.length)
})
