import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { capabilities, caseCapabilities, professionalFunctions } from '../src/content/capabilities'
import { caseOrder, selectedSlugs } from '../src/content/primary-evidence'
import { readiness } from '../src/content/about'

/**
 * Owner positioning, 30 November: improve how organizations work. The portfolio leads with operational depth,
 * groups capabilities under four professional functions, and says what Sami is ready to contribute.
 */
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const approved = async () => (JSON.parse(await readFile('dist/public-content.json', 'utf8')).entries as { slug: string; path: string }[])

test('every capability sits under exactly one of the four functions, and every case shows at least one', () => {
  expect(professionalFunctions.map(fn => fn.label)).toEqual(['Operational improvement', 'Organizational enablement', 'Knowledge & information systems', 'Research & evaluation'])
  for (const capability of capabilities) expect(professionalFunctions.filter(fn => (fn.capabilities as readonly string[]).includes(capability.id)), capability.id).toHaveLength(1)
  for (const [slug, ids] of Object.entries(caseCapabilities)) expect(ids.length, slug).toBeGreaterThan(0)
})

test('the homepage leads with the new identity and groups capabilities under the functions', async () => {
  const home = await html('/')
  expect(home).toContain('Organizational Effectiveness &amp; Applied Research')
  expect(home).toContain('Process improvement · Knowledge systems · Research-informed change')
  expect(home).toContain('I investigate the conditions behind recurring organizational problems')
  const capabilities = home.slice(home.indexOf('id="pc-capabilities-title"'), home.indexOf('</section>', home.indexOf('class="pc-functions"') + 1) + 2000)
  for (const fn of professionalFunctions) expect(capabilities).toContain(`id="function-${fn.id}"`)
})

test('cases are listed operational-first everywhere, and the homepage features the operational three', async () => {
  const slugs = (await approved()).map(entry => entry.slug)
  expect([...caseOrder].sort()).toEqual([...slugs].sort())
  const index = await html('/investigations/')
  const cards = [...index.slice(index.indexOf('class="reading-cards"')).matchAll(/<h2[^>]*><a href="\/investigations\/([a-z-]+)\/"/g)].map(match => match[1])
  expect(cards).toEqual([...caseOrder])
  expect([...selectedSlugs]).toEqual(['claims-operations', 'knowledge-binder', 'operational-friction'])
  const home = await html('/')
  const selected = home.slice(home.indexOf('id="pc-selected-title"'), home.indexOf('</ol>', home.indexOf('id="pc-selected-title"')))
  expect([...selected.matchAll(/<h3[^>]*><a href="\/investigations\/([a-z-]+)\/"/g)].map(match => match[1])).toEqual([...selectedSlugs])
  // The figures strip leads with sustained use, not page views.
  const strip = home.slice(home.indexOf('class="pc-results"'), home.indexOf('</section>', home.indexOf('class="pc-results"')))
  expect(strip.indexOf('2+')).toBeGreaterThan(-1)
  expect(strip).not.toContain('835')
})

test('About says what Sami is ready to contribute, each area linked to cases that show it', async () => {
  const about = await html('/about/')
  expect(about).toContain('What I’m ready to contribute')
  const slugs = new Set((await approved()).map(entry => entry.slug))
  for (const item of readiness.items) {
    expect(about).toContain(item.area)
    for (const slug of item.shown) { expect(slugs.has(slug), slug).toBe(true); expect(about).toContain(`href="/investigations/${slug}/"`) }
  }
})
