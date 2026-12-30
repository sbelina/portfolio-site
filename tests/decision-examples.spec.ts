import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { examples } from '../src/components/DecisionExamples'

const site = 'http://127.0.0.1:4175'
test.use({ viewport:{width:390,height:710}, reducedMotion:'reduce' })

test('the workload timeframe never travels to an exception log', async () => {
  const published = await readFile('dist/public-content.json','utf8')
  expect(published).toContain('I initiated an investigation into claims administrative workload.')
  expect(published).toContain('I tracked task volumes, staffing availability, customer appointments, shipping errors and daily interruptions')
  expect(published).toContain('I traced recurring total-loss documentation problems across three departments')
  expect(published).toContain('Leadership moved verification before payment.')
  expect(published).toContain('The change was not formally announced as a new policy.')
  expect(published).toContain('We developed a collective guide from that knowledge.')
  expect(published).toContain('Four offices continued using the guide for more than two years.')
  expect(published).toContain('The evidence cannot isolate a measurable reduction in rework attributable to any single intervention.')
  expect(published).not.toMatch(/four.month exception log|four months of logging|log ran for four months|exceptions over four months|led the change that moved/i)
  expect(published).toContain('recommended verifying before paying')
  expect(published).toContain('Its effect on rework was not measured')
})

test('a direct reader can use the exercise, compare the groupings, then return to the same example', async ({page}) => {
  await page.goto(site+examples.trust)
  const study=page.locator('.trust-reading')
  await study.getByLabel('Disagree',{exact:true}).check()
  await study.getByLabel('Strong',{exact:true}).check()
  const start=page.locator('[data-reading-scope="trust-exercise"]')
  await start.locator('summary').first().press('Enter')
  await expect(start.getByText('Resolution',{exact:true})).toBeVisible()
  const go=start.getByText('What if different requests hide the same need?')
  await go.evaluate(el => el.scrollIntoView({block:'center'}))
  await go.focus()
  const before=await go.evaluate(el=>el.getBoundingClientRect().y)
  await go.press('Enter')
  await expect(page).toHaveURL(site+examples.proposals)
  await expect(page.locator('#proposals-title')).toBeInViewport()
  const example=page.locator('[data-reading-scope="shared-need"]')
  await example.getByText('Compare the needs').press('Enter')
  await expect(example.getByText(/restricted routing/)).toBeVisible()
  await expect(example.getByRole('link')).toHaveAttribute('href', examples.trust)
  await page.goBack()
  await expect(go).toBeFocused({timeout:10000})
  await expect(study.getByLabel('Disagree',{exact:true})).toBeChecked()
  await expect(study.getByLabel('Strong',{exact:true})).toBeChecked()
  await expect(start.getByText('Resolution',{exact:true})).toBeVisible()
  await expect.poll(async()=>Math.abs(await go.evaluate(el=>el.getBoundingClientRect().y)-before)).toBeLessThanOrEqual(1.1)
  await page.keyboard.press('PageDown')
  await expect.poll(async()=>await go.evaluate(el=>el.getBoundingClientRect().y)).toBeLessThan(before-40)
})

test('the permanent exercise link arrives with its fictional status in view', async ({page}) => {
  await page.goto(site+examples.exercise)
  const exercise=page.locator('#two-answers')
  await expect(exercise.locator('.example-key')).toHaveText(/New exercise.+Invented example/)
  await expect(exercise.locator('.example-key')).toBeInViewport({ratio:0.95})
  await expect(exercise.getByRole('heading')).toBeInViewport()
  await expect(exercise.locator('details').first()).not.toHaveAttribute('open','')
})

test('the essay stays independent and its activity returns to a specific survey question', async ({page})=>{
  await page.goto(site+examples.essay)
  await expect(page.locator('#try-it-out')).toBeInViewport()
  const lesson=page.locator('[data-reading-scope="essay-exercise"]')
  await expect(lesson).toHaveCount(1)
  await expect(page.locator('.pc-essay .example-note')).toHaveCount(0)
  await lesson.locator('summary').press('Enter')
  await expect(lesson.getByText('Context',{exact:true})).toBeVisible()
  expect((await new AxeBuilder({page}).include('.example-note').analyze()).violations.map(x=>x.id)).toEqual([])
  const link=lesson.locator('a[href*="brand-research"]')
  await link.press('Enter')
  await expect(page).toHaveURL(site+examples.trust)
  await expect(page.locator('#ask-differently-title')).toBeInViewport()
  await page.goBack()
  await expect(link).toBeFocused({timeout:10000})
  await expect(lesson.getByText('Resolution',{exact:true})).toBeVisible()
})

test('the three examples retain contribution, alternatives, permalinks and hiring routes without scripts', async ({browser})=>{
  const page=await browser.newPage({javaScriptEnabled:false, viewport:{width:320,height:568}})
  try {
    for (const [item,credit] of [['claims','Leadership moved verification'],['trust','partner fielded'],['proposals','innovation team owned']] as const) {
      await page.goto(site+examples[item])
      const section=page.locator('.decision-study')
      await expect(section).toContainText(credit)
      await expect(section.locator('.example-links').first().getByText('Permanent link')).toHaveAttribute('href',examples[item])
      await expect(section.locator('a[href^="mailto:"]').first()).toBeVisible()
      await expect(section.locator('a[href="/resume/"]').first()).toBeVisible()
      if(item==='claims'){
        await section.locator('#decision-memo summary').press('Enter')
        await expect(section.locator('#decision-memo')).toContainText('Several changes overlapped')
      }
      if(item==='trust'){
        await section.locator('.example-meeting summary').first().press('Enter')
        await expect(section.locator('.example-meeting')).toContainText('Last minute')
        await expect(section.locator('a[href*="conjunction-conjecture"]')).toHaveAttribute('href', examples.essay)
        await expect(section.locator('.response-table tbody tr')).toHaveCount(4)
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
    }
  } finally { await page.close() }
})

test('all registered static readings keep the scope and authority of the Claims evidence', async () => {
  const { routes } = JSON.parse(await readFile('dist/route-manifest.json','utf8'))
  const evidence = 'My workload study, examination of recurring documentation exceptions, walkthroughs with adjusters, administrative staff and the salvage partner, and knowledge-sharing sessions with administrators.'
  for (const route of routes) {
    const raw = await readFile('dist' + route + 'index.html','utf8')
    const text = raw.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ')
    expect(text,route).not.toMatch(/four[\s‑-]month (?:exception log|total.loss|documentation investigation)|log ran for four months|exceptions over four months|leadership required verification|led the change that moved verification|I investigate why problems persist across people/i)
    if (['/', '/investigations/', '/investigations/claims-operations/'].includes(route)) {
      expect(raw.includes(evidence),route).toBe(true)
    }
  }
})

test('the public record separates joint knowledge, changes in practice, proposals and open effects', async () => {
  const { entries } = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const record = (slug: string) => entries.find((entry: { slug: string }) => entry.slug === slug)
  const claims = record('claims-operations')
  const binder = record('knowledge-binder')
  const body = JSON.stringify(claims)
  expect(body).not.toMatch(/four.month|versions 1|I redesigned the customer cover letter|I invented photo review/i)
  expect(body).toContain('I strengthened an existing photo-review practice')
  expect(body).toContain('The salvage partner decides sufficiency')
  expect(body).toContain('subject to eligibility, pickup and tracking requirements')
  expect(body).toContain('remained proposals')
  expect(body).toContain('I expanded a reference a colleague had created')
  expect(body).toContain('13-page paperwork guide')
  expect(body).toContain('I could not establish whether every issue was resolved')
  expect(binder.revision).toBe(3)
  expect(binder.contribution).toContain('I contributed the AutoText resource and integrated findings from my workload study')
  expect(JSON.stringify(binder)).not.toMatch(/I (?:originated|designed|built) (?:the |a |one )?(?:shared |digital )*binder/i)
  expect(binder.investigation.response).toContain('It predates my workload study.')
  expect(binder.investigation.response).toContain('The administrators’ paperwork guide is a separate resource.')
  expect(claims.investigation.blueprint.views[1].stages.map((s: { label: string }) => s.label))
    .toEqual(['Total loss', 'Photo reviewed', 'Salvage, if uncertain', 'Payment decision'])
})

test('a phone reader can examine the customer examples and reach the shared binder without scripts', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:320,height:568}, reducedMotion:'reduce'})
  try {
    await page.goto(site + '/investigations/claims-operations/')
    const papers = page.locator('#artifact-completion-guidance')
    await expect(papers.locator('dt > span')).toHaveText(['Cover letter', 'Title instructions', 'Highlighted form'])
    await expect(papers.locator('svg[aria-hidden="true"]')).toHaveCount(3)
    await expect(papers).toContainText('Fictional illustrations')
    await expect(papers).toContainText('feedback')
    await expect(page.locator('#artifact-office-exchanges dd')).toHaveCount(5)
    const workload = page.locator('#artifact-workload-record')
    await workload.locator('summary').press('Enter')
    await expect(workload.locator('dl')).toBeVisible()
    await expect(workload).toContainText('absences')
    await expect(page.locator('a[href="/resume/"]').first()).toBeVisible()
    await expect(page.locator('a[href="/contact/?reason=employment"]').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    await page.locator('#artifact-shared-routing a[href="/investigations/knowledge-binder/"]').press('Enter')
    await expect(page.locator('h1')).toContainText('shared binder')
    await page.locator('a[href$="#artifact-shared-routing"]').press('Enter')
    await expect(page.locator('#artifact-shared-routing h3')).toBeInViewport()
  } finally { await page.close() }
})

test('shared authorship keeps the nine-section task index and contextual evidence operable', async ({page}) => {
  await page.goto(site + '/investigations/knowledge-binder/')
  await page.getByRole('button', {name:'Organize by task', exact:true}).press('Enter')
  await expect(page.locator('.study-index')).toContainText('New-hire support', {ignoreCase:true})
  await expect(page.locator('.study-index > *')).toHaveCount(9)
  await page.locator('a[href$="#artifact-shared-routing"]').press('Enter')
  const section = page.locator('#artifact-shared-routing')
  await expect(section.locator('h3')).toBeInViewport()
  const button = section.locator('summary')
  await button.press('Space')
  await expect(button).toBeFocused()
  await expect(section.locator('dl')).toBeVisible()
  expect((await new AxeBuilder({page}).include('.pc-fieldwork').analyze()).violations.map(v => v.id)).toEqual([])
  await page.goBack()
  await expect(page).toHaveURL(site + '/investigations/knowledge-binder/')
})

for (const hash of ['', '#artifact-completion-guidance']) {
  test('return from the binder restores the activated resource link and its open context ' + (hash || 'without a fragment'), async ({page}) => {
    const address = site + '/investigations/claims-operations/' + hash
    await page.goto(address)
    await expect(page.locator('.checkpoint-restore')).toBeVisible()
    const resources = page.locator('#artifact-shared-routing')
    await resources.locator('summary').press('Enter')
    const link = resources.locator('a[href="/investigations/knowledge-binder/"]')
    await link.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}))
    const position = () => link.evaluate(el => el.getBoundingClientRect().top)
    const y = await position()
    await link.press('Enter')
    await expect(page.getByRole('button', {name:'Organize by task'})).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL(address)
    await expect(resources.locator('dl')).toBeVisible()
    await expect(link).toBeInViewport()
    await expect.poll(async () => Math.abs(y - await position())).toBeLessThan(3)
  })
}

test('the distribution record has the same meaning on every static route', async () => {
  const { entries } = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const binder = entries.find((e: {slug: string}) => e.slug === 'knowledge-binder')
  const claims = entries.find((e: {slug: string}) => e.slug === 'claims-operations')
  expect(binder.investigation.status).toMatchObject({kind: 'distributed', label: 'To seven new hires'})
  expect(binder.investigation.statements.map((s: {contribution:string}) => s.contribution)).toEqual(['contributed', 'documented_distribution'])
  expect(claims.investigation.status.kind).toBe('in_use')
  for (const entry of [binder, claims]) {
    for (const statement of entry.investigation.statements) expect(statement.attribution).toBeTruthy()
  }
  const { routes } = JSON.parse(await readFile('dist/route-manifest.json','utf8'))
  expect(routes).toHaveLength(38)
  for (const route of routes) {
    const html = await readFile('dist' + route + 'index.html', 'utf8')
    expect(html, route).not.toMatch(/given to every new (?:administrative )?hire|every new administrative hire receives|binder every new administrator receives|binder was already in use/i)
    const pageText = html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
    expect(pageText, route).not.toMatch(/In use (?:Given to|To seven)|I observed its use\s*\. Distribution/i)
  }
})

test('the binder keeps the source observation distinct from the contribution question', async ({page}) => {
  await page.goto(site + '/investigations/knowledge-binder/')
  const layers = page.locator('.pc-layers')
  const observed = layers.locator('[data-layer="observed"]')
  const fact = 'How to do the administrative work lived in six kinds of source'
  await expect(observed).toContainText(fact)
  await layers.getByRole('button', {name:'Pull the layers apart'}).press('Enter')
  await expect(layers).toHaveAttribute('data-open', 'true')
  await expect(observed).toContainText(fact)
  const note = page.locator('.evidence-note').filter({hasText:'Which parts did I contribute?'})
  await note.locator('summary').press('Enter')
  await expect(note.locator('.evidence-detail')).toContainText('I added reusable text and incorporated my research.')
})

test('the binder separates roles from receipt and opens its source in one action', async ({page}) => {
  await page.goto(site + '/investigations/knowledge-binder/')
  const main = page.locator('main')
  await expect(main.locator('.case-status[data-status="distributed"]').first()).toBeVisible()
  await expect(main.getByText('Seven new hires received the binder.', {exact:true}).first()).toBeVisible()
  await expect(main.locator('.investigation-narrative details details')).toHaveCount(0)
  const note = main.locator('.evidence-note').filter({hasText:'What does the count establish?'})
  await note.locator('summary').press('Enter')
  await expect(note.getByText(/Receipt alone cannot establish/)).toBeVisible()
  await expect(note.locator('summary')).toBeFocused()
  const clearance = await note.locator('summary').evaluate(summary => {
    const style = getComputedStyle(summary)
    const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset)
    return summary.nextElementSibling!.getBoundingClientRect().top - summary.getBoundingClientRect().bottom - ring
  })
  expect(clearance).toBeGreaterThan(0)
  await expect(note.getByText(/Project records and notes/).first()).toBeVisible()
  expect((await note.innerText()).match(/Employer and partner records are confidential/g)).toHaveLength(1)
  await expect(main.locator('.investigation-narrative')).not.toContainText('I observed its use')
  expect((await main.locator('.investigation-narrative').innerText()).match(/AutoText/g)?.length ?? 0).toBeLessThanOrEqual(1)
})

test('the service exchanges, repeated work and routing have text equivalents on narrow screens', async ({page}) => {
  await page.setViewportSize({width:320,height:640})
  await page.goto(site + '/investigations/claims-operations/')
  await expect(page.locator('#artifact-office-exchanges dd')).toHaveCount(5)
  await expect(page.locator('.pc-support')).toContainText('Claims administrative support')
  await expect(page.locator('.pc-repeat strong')).toHaveText(['Request','Return','Mismatch','Repeat'])
  await expect(page.locator('.pc-check-window')).toContainText('photo review')
  await expect(page.locator('.pc-routing strong')).toHaveText(['Local office','Shared queue'])
  await expect(page.locator('#artifact-shared-routing')).toContainText('Others introduced shared routing')
  expect(await page.locator('.pc-fieldwork').evaluateAll(nodes => nodes.every(n => n.scrollWidth <= n.clientWidth + 1))).toBe(true)
})
