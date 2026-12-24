import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { caseAreas, pathHref, publishedPaths, workPaths } from '../src/content/capabilities'
import { careerContexts, careerRecords, recognition } from '../src/content/career'
import { stormWorkflow } from '../src/content/about'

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
  // PC-EMP-01 introduces the five capabilities before the featured work.
  // Both curated paths still follow the four featured investigations.
  const order = ['pc-selected-title', 'pc-paths-title', 'pc-areas-title']
    .map(id => home.indexOf(`id="${id}"`))
  expect(order.every(position => position >= 0)).toBe(true)
  expect(order[0]).toBeLessThan(order[1])
  expect(order[1]).toBeLessThan(order[2])
  // The path link precedes the collection. Full paths follow the briefs.
  expect(work).toContain('href="#reading-paths-title"')
  expect(work.indexOf('id="reading-paths-title"')).toBeGreaterThan(work.indexOf('class="reading-cards"'))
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
  const hero = home.slice(home.indexOf('class="hire-copy'), home.indexOf('</section>', home.indexOf('class="hire-copy')))
  expect(hero).toContain('href="/about/#about-history-title">Experience</a>')
})

test('career history is dated, newest first, with assignments under one employment', async () => {
  // Consumer technology is one row with its assignments, not three separate jobs.
  const consumer = careerContexts.filter(row => row.setting.includes('consumer-technology'))
  expect(consumer).toHaveLength(1)
  expect(consumer[0].years).toBe('Jul 2019–Jul 2022')
  expect(consumer[0].assignments?.map(part => part.years)).toEqual(['Nov 2019–Jan 2020', 'Aug 2020–Jun 2021', 'Jun–Dec 2021'])
  // The 2017 role is described by function; its official title is not asserted. Its three lines of work, once the
  // history table's assignments, are now its items (G3 revision).
  const firm = careerContexts.find(row => row.setting === 'A web design firm')!
  expect(firm.years).toBe('Jul 2017–Jan 2018')
  expect(firm.role).not.toMatch(/UX Designer|Creative Director|Department Head/)
  expect(careerRecords.filter(record => record.context === firm.id)).toHaveLength(3)
  // Newest first, by when each ends.
  expect(careerContexts.map(row => row.years)).toEqual(['Sep 2022–present', '2023', 'Jul 2019–Jul 2022', '2020', '2018–2019', 'Jul 2017–Jan 2018', '2015–2016', '2012–2013'])
  const about = text(await html('/about/'))
  expect(about).toContain('Selected for Creative, a career experience in retail teaching')
  expect(about).not.toContain('UX Designer')
  expect(about).toContain('Iowa State University, 2016')
  expect(about).not.toMatch(/2011/)
})

test('attribution and scope corrections hold on every surface that repeats them', async () => {
  // Foresight: a cohort of 12 at a large company, not one of 12 chosen from all employees.
  for (const line of [...careerRecords.map(record => record.text), ...recognition.map(item => item.text)]) expect(line).not.toMatch(/one of 12, from/)
  // The storm workflow's time estimate never headlines, and distribution stays the owner's account.
  for (const record of careerRecords) expect(record.text).not.toMatch(/a third|%/)
  expect(stormWorkflow.outcome).toMatch(/^By my account/)
  expect(stormWorkflow.outcome).toContain('retrospective estimate')
  // The AI sprint follows the case: no lead of all seven teams; the innovation team owned the program.
  // About's readiness examples, which repeated these, folded into the Next note (G3 revision); the career item keeps the scope.
  const about = text(await html('/about/'))
  expect(about).not.toMatch(/for seven teams|led seven|largest team/)
  expect(about).toContain('Led the synthesis of 38 AI proposals into 8 shared challenge areas, and coached in the sprint')
  // Trust: Sami proposed the survey and co-designed it (owner, 10 December, superseding “helped design”); the leads and
  // the partner are credited, and the survey is never Sami's alone.
  const trust = text(await html('/investigations/brand-research/'))
  expect(trust).not.toContain('I designed the survey’s measures')
  expect(trust).not.toMatch(/[Hh]elp(ed|ing) design/)
  expect(trust).toContain('In the survey I proposed and co-designed')
  expect(about).toContain('the research partner’s fieldwork reached more than 800 responses in nine days')
  // Claims: the decision is leadership's.
  expect(about).toContain('Initiated a four-month study of administrative workload in claims. Traced total-loss documentation problems across three departments and recommended earlier verification. Leadership moved the check before payment')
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
  expect(work).toContain(`All ${published.length} case studies`)
  expect(published).toHaveLength(9)
})
