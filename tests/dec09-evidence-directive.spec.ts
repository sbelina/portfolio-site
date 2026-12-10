import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { caseAreas, pathHref, publishedPaths, workPaths } from '../src/content/capabilities'
import { careerEras, careerHistory, recognition } from '../src/content/career'
import { readiness, stormWorkflow } from '../src/content/about'

/**
 * Evidence directive, 9 December: two curated paths over the canonical cases (D02), a dated career
 * chronology with assignments under one employment (§5), attribution fixes at their source (D04), Practice as
 * connected stages (§7), and the two new cases staged privately, outside the public build (P3).
 */
const origin = 'http://127.0.0.1:4175'
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const published = Object.keys(caseAreas)
const text = (source: string) => source.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/\s+/g, ' ')

test('the two paths keep stable ids, list only published cases and each reach at least three', () => {
  expect(workPaths.map(path => path.id)).toEqual(['research-design-strategy', 'process-transformation'])
  for (const path of workPaths) for (const slug of path.slugs) expect(published, `${path.id}: ${slug}`).toContain(slug)
  const paths = publishedPaths(published)
  expect(paths).toHaveLength(2)
  for (const path of paths) expect(path.slugs.length, path.id).toBeGreaterThanOrEqual(3)
  // A staged case never joins a path before approval: unknown slugs drop out.
  expect(publishedPaths(['brand-research']).map(path => path.id)).toEqual(['research-design-strategy'])
})

test('both paths are reachable from the homepage, and each case in two activations, without JavaScript', async () => {
  const home = await html('/')
  const work = await html('/investigations/')
  for (const path of workPaths) {
    expect(home, path.id).toContain(`href="${pathHref(path.id)}"`)
    // The anchor exists on Work in the prerendered page, and lists each case by its canonical route.
    expect(work, path.id).toContain(`id="${path.id}"`)
    const section = work.slice(work.indexOf(`id="${path.id}"`), work.indexOf('</section>', work.indexOf(`id="${path.id}"`)))
    for (const slug of path.slugs) expect(section, `${path.id}: ${slug}`).toContain(`href="/investigations/${slug}/"`)
  }
  // The paths come before the practice areas on the homepage, after the selected investigations.
  expect(home.indexOf('id="pc-selected-title"')).toBeLessThan(home.indexOf('id="pc-paths-title"'))
  expect(home.indexOf('id="pc-paths-title"')).toBeLessThan(home.indexOf('id="pc-areas-title"'))
  // The full library stays, after the paths.
  expect(work.indexOf('id="reading-paths-title"')).toBeLessThan(work.indexOf('class="reading-cards"'))
})

test('a path link lands on its anchor and every case link in it opens the case', async ({ page }) => {
  await page.goto(`${origin}/`)
  await page.locator(`a[href="${pathHref('process-transformation')}"]`).click()
  await expect(page).toHaveURL(/\/investigations\/#process-transformation$/)
  const path = page.locator('#process-transformation')
  await expect(path).toBeInViewport()
  await path.getByRole('link').first().click()
  await expect(page).toHaveURL(/\/investigations\/claims-operations\/$/)
})

test('the hero links to professional experience on About', async () => {
  const home = await html('/')
  const hero = home.slice(home.indexOf('class="pc-hero'), home.indexOf('</section>', home.indexOf('class="pc-hero')))
  expect(hero).toContain('href="/about/#about-history-title">Professional experience</a>')
})

test('career history is dated, newest first, with assignments under one employment', async () => {
  // Consumer technology is one row with its assignments, not three separate jobs.
  const consumer = careerHistory.filter(row => row.setting.includes('consumer-technology'))
  expect(consumer).toHaveLength(1)
  expect(consumer[0].years).toBe('Jul 2019–Jul 2022')
  expect(consumer[0].assignments?.map(part => part.years)).toEqual(['Nov 2019–Jan 2020', 'Aug 2020–Jun 2021', 'Jun–Dec 2021'])
  // The 2017 role is described by function; its official title is not asserted.
  const firm = careerHistory.find(row => row.setting === 'A web design firm')!
  expect(firm.years).toBe('Jul 2017–Jan 2018')
  expect(firm.role).not.toMatch(/UX Designer|Creative Director|Department Head/)
  expect(firm.assignments).toHaveLength(3)
  const about = text(await html('/about/'))
  expect(about).toContain('Setting and assignments')
  expect(about).not.toContain('UX Designer')
  expect(about).toContain('Iowa State University, 2016')
  expect(about).not.toMatch(/2011/)
})

test('attribution and scope corrections hold on every surface that repeats them', async () => {
  // Foresight: a cohort of 12 at a large company, not one of 12 chosen from all employees.
  for (const line of [...careerEras.flatMap(era => era.parts.map(part => part.text)), ...recognition.map(item => item.text)]) expect(line).not.toMatch(/one of 12, from/)
  // The storm workflow's time estimate never headlines, and distribution stays the owner's account.
  for (const era of careerEras) for (const part of era.parts) expect(part.text).not.toMatch(/a third|%/)
  expect(stormWorkflow.outcome).toMatch(/^By my account/)
  expect(stormWorkflow.outcome).toContain('retrospective estimate')
  // The AI sprint follows the case: no lead of all seven teams; the innovation team owned the program.
  const ai = readiness.items.find(item => item.slug === 'enterprise-ai')!.shown
  expect(ai).not.toMatch(/for seven teams|led seven|largest/)
  expect(ai).toContain('The innovation team owned the program.')
  // Trust: Sami proposed the survey and co-designed it (owner, 10 December, superseding “helped design”); the leads and
  // the partner are credited, and the survey is never Sami's alone.
  const trust = text(await html('/investigations/brand-research/'))
  expect(trust).not.toContain('I designed the survey’s measures')
  expect(trust).not.toMatch(/[Hh]elp(ed|ing) design/)
  expect(trust).toContain('In the survey I proposed and co-designed')
  expect(readiness.items.find(item => item.slug === 'brand-research')!.shown).toMatch(/two marketing and analytics leads.*research partner/)
  // Claims: management's decision is named.
  expect(readiness.items.find(item => item.slug === 'claims-operations')!.shown).toContain('management, which approved')
})

test('Practice describes six connected stages under the three moves, each linked to a case', async () => {
  const practice = await html('/practice/')
  const section = practice.slice(practice.indexOf('id="practice-outputs-title"'), practice.indexOf('id="methods-title"'))
  for (const stage of ['Contextual inquiry and framing', 'Mixed-method research', 'Opportunity synthesis and design', 'Feasibility and viability', 'Implementation and adoption', 'Evaluation and learning']) expect(section, stage).toContain(stage)
  expect((section.match(/<dd>/g) ?? []).length).toBe(6)
  expect((section.match(/href="\/investigations\/[a-z-]+\/"/g) ?? []).length).toBe(6)
})

test('the staged cases are not in the public build', async () => {
  const manifest = JSON.parse(await readFile('dist/route-manifest.json', 'utf8')) as { routes: string[] }
  for (const slug of ['web-delivery', 'shipping-escalation']) expect(manifest.routes.some(route => route.includes(slug)), slug).toBe(false)
  const work = await html('/investigations/')
  expect(work).toContain(`${published.length} case studies.`)
  expect(published).toHaveLength(9)
})
