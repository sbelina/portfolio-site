import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import { caseRoles } from '../src/content/case-roles'
import { caseAreas, practiceAreas } from '../src/content/capabilities'
import { aboutLead, differentiator, positioningPoints, researchPhilosophy } from '../src/content/about'
import { alsoInTheCareer, careerRecords, contextOf, methodAnchor, moves, omittedRecords, periodOf, recordsByMove } from '../src/content/career'
import { escapeJson } from '../scripts/json-island'

/**
 * Directive v2.1, G3 (professional coherence), as revised on 10 December (docs/codex/DEC-10-G3-REVISION.md): one
 * record behind every repetition of a claim, and the career shown two ways, by time and by method (Test, Show,
 * Enable), with the same records, words and proof, and only reviewed links.
 */
const origin = 'http://127.0.0.1:4175'
const html = (route: string) => readFile(`dist${route}index.html`, 'utf8')
const text = (source: string) => source.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const slugOf = (href?: string) => href?.match(/^\/investigations\/([^/]+)\/$/)?.[1]

/**
 * The practice areas of each contribution, as proposed for owner review in the G3 record. Changing one is an
 * editorial decision, so it changes this list too, on purpose.
 */
const reviewedAreas = {
  'claims-guide': ['knowledge-systems'],
  'tag-audit': ['knowledge-systems'],
  'representation-audit': ['measurement'],
  'claims-verification': ['process-evaluation'],
  'operational-automation': ['technology-assessment'],
  'administrators-binder': ['knowledge-systems'],
  'trust-survey': ['measurement'],
  'usability-recovery': ['measurement'],
  'ai-proposal-synthesis': ['organizational-capacity'],
  'ai-development-experiment': ['technology-assessment'],
  'vote-huntsville': ['organizational-capacity'],
}

test('Practice shows Test. Show. Enable. in the Claims case’s own approved words, as the homepage does', async () => {
  const projection = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  const claims = projection.entries.find((entry: { slug?: string }) => entry.slug === 'claims-operations').investigation
  const practiceHtml = await html('/practice/'), practice = text(practiceHtml), home = text(await html('/'))
  const words = [claims.brief.tension, claims.visual.explanation, claims.brief.result]
  for (const line of words) {
    expect(practice, line).toContain(text(line))
    expect(home, line).toContain(text(line))
  }
  // The copy this page once kept outlived the case's correction (evidence directive, 9 December)…
  expect(practice).not.toMatch(/every quarter|new hires learn|guides and training have been used/)
  // …and the page's source keeps no copy of the record's words, so a later correction cannot leave one behind.
  const source = await readFile('src/design/FoundationPage.tsx', 'utf8')
  for (const line of words) expect(source, line).not.toContain(line.slice(0, 40))
  // The client hydrates from the same record, embedded as JSON.
  const island = practiceHtml.match(/<script type="application\/json" id="foundation-data">([\s\S]*?)<\/script>/)?.[1]
  expect(JSON.parse(island!).practiceExample.enable).toBe(claims.brief.result)
  // Other foundation pages carry no data of their own.
  expect(await html('/about/')).not.toContain('id="foundation-data"')
})

test('a JSON island cannot close its own script element, whatever the copy says', () => {
  const hostile = { line: 'A </script><script>alert(1)</script> and <!-- a comment', separators: 'a\u2028b\u2029c' }
  const island = escapeJson(hostile)
  expect(island).not.toContain('<')
  expect(island).not.toMatch(/[\u2028\u2029]/)
  expect(JSON.parse(island)).toEqual(hostile)
})

test('About states the foresight cohort once, as recognition in its employment, not as a career item', async () => {
  for (const record of careerRecords) expect(record.text).not.toMatch(/cohort of 12/)
  const about = text(await html('/about/'))
  expect(about.match(/cohort of 12/g)).toHaveLength(1)
})

test('the career, Practice, the case roles and search say what the case records say', async () => {
  const about = text(await html('/about/')), practice = text(await html('/practice/'))
  const telematics = await html('/investigations/telematics/')
  // Management chose to move the check; the record says I built the evidence and made the case.
  expect(about).not.toContain('moved where verification happens')
  expect(about).toContain('Initiated a study of administrative workload in claims. Traced total-loss documentation problems across three departments and recommended earlier verification. Leadership moved the check before payment')
  // Two adoption scopes, never merged.
  expect(about).toContain('four peers adopted the purchasing workflow, and they, a supervisor and a manager adopted the text shortcuts')
  // The audio was unreliable, not absent; search titles and descriptions included.
  expect(about).not.toMatch(/audio failed|without audio/)
  expect(telematics).not.toMatch(/audio failed|without audio/)
  // One guide, in all four offices; the reach of one resource is never given to another.
  expect(practice).not.toMatch(/guides built|in use statewide/)
  expect(practice).toContain('the guide built from administrators’ knowledge, still shared across all four offices')
  // The guide was developed in the administrator sessions. Timing was management's decision.
  const roles = caseRoles['claims-operations']
  expect(roles.find(role => role.who === 'Administrators')).toEqual({
    who: 'Administrators', contributed: 'Compared exceptions in the sessions I facilitated. We developed the paperwork guide together.', decided: null,
  })
  expect(roles.find(role => role.mine)?.contributed).toContain('recommended earlier verification')
  expect(roles.find(role => role.mine)?.decided).toContain('I didn’t own the decision.')
  expect(roles.find(role => role.who === 'Management')?.decided).toBe('Moved the check so adjusters verify before paying.')
  expect(about).toContain('distributed to seven new hires')
  expect(text(await html('/'))).toContain('The team keeps it current. Seven new hires received it.')
  expect(text(await html('/investigations/'))).toContain('Seven new hires received the shared reference. Its effect on learning is unknown.')
})

/** The move each item shows, as proposed in the G3 revision record. Changing one is an editorial decision. */
const reviewedMoves = {
  Test: ['claims-verification', 'trust-survey', 'usability-recovery', 'representation-audit', 'storm-workflow', 'client-discovery-plan', 'workstation-feasibility'],
  Show: ['ai-development-experiment', 'ai-proposal-synthesis', 'designing-for-what-isnt-said', 'navigating-the-digital-realm', 'paper-form-alternatives', 'inclusive-ui-language'],
  Enable: ['is-it-real-or-ai', 'guest-mentoring', 'claims-guide', 'operational-automation', 'administrators-binder', 'tag-audit', 'learning-collections', 'vote-huntsville', 'community-programming', 'design-department-standards', 'camp-arts-program', 'hosting-consulting'],
}

test('About leads with the owner’s words and the three moves; the earlier lead and Where my work begins are on Practice (G3 revision)', async () => {
  const about = text(await html('/about/')), practice = text(await html('/practice/'))
  expect(about).toContain(aboutLead)
  for (const item of moves) expect(about, item.move).toContain(item.clause)
  // The differentiator stays on About, at the head of the career that is its evidence.
  expect(about).toContain(`${differentiator.lead} ${differentiator.turn}`)
  for (const moved of [researchPhilosophy, 'Where my work begins', 'helping institutions uncover overlooked problems', 'What I’m ready to lead']) expect(about, moved).not.toContain(moved)
  expect(practice).toContain(researchPhilosophy)
  expect(practice).toContain('Where my work begins')
  for (const point of positioningPoints) expect(practice, point.term).toContain(point.detail)
  expect(practice).toContain('helping institutions uncover overlooked problems')
})

test('one career record: reviewed moves, directions and areas, proof from its own period, one declared omission', () => {
  // Record ids are unique, so both views can name the same record.
  expect(new Set(careerRecords.map(record => record.id)).size).toBe(careerRecords.length)
  // Each item is either in a move or declared left out, never both and never neither.
  for (const record of careerRecords) expect(Boolean(record.move) !== Boolean(record.omitted), record.id).toBe(true)
  expect(omittedRecords().map(record => record.id)).toEqual(['repair-technical-lead'])
  expect(Object.fromEntries(recordsByMove().map(group => [group.move, group.items.map(record => record.id)]))).toEqual(reviewedMoves)
  // Upstream and downstream only where the item's own words support them (§1.1, §7.2).
  expect(Object.fromEntries(careerRecords.filter(record => record.direction).map(record => [record.id, record.direction!.way === 'upstream' ? 'upstream' : record.direction!.status]))).toEqual({
    'claims-verification': 'upstream', 'storm-workflow': 'upstream',
    'operational-automation': 'adopted', 'paper-form-alternatives': 'proposed', 'ai-development-experiment': 'piloted', 'ai-proposal-synthesis': 'used', 'is-it-real-or-ai': 'delivered', 'camp-arts-program': 'realized',
  })
  // The classification is the reviewed one, and never wider than what the linked case shows.
  expect(Object.fromEntries(careerRecords.filter(record => record.areas).map(record => [record.id, record.areas]))).toEqual(reviewedAreas)
  for (const record of careerRecords.filter(entry => entry.areas)) for (const area of record.areas!) expect(caseAreas[slugOf(record.proof?.href)!], `${record.id} → ${area}`).toContain(area)
  // Years from the owner (10 December).
  expect(periodOf(careerRecords.find(record => record.id === 'ai-proposal-synthesis')!)).toBe('2025')
  expect(periodOf(careerRecords.find(record => record.id === 'ai-development-experiment')!)).toBe('2026')
  // Accessibility as part of the build lives in the work that shows it; the standalone line and its later proof are gone.
  expect(careerRecords.map(record => record.id)).not.toContain('accessibility-in-the-build')
  expect(careerRecords.find(record => record.id === 'design-department-standards')!.text).toContain('making accessibility part of the build, not a review at the end')
  expect(practiceAreas.length).toBe(5)
})

test('both views read without JavaScript with the same words, draw no line between contexts, switch from the keyboard, respect reduced motion and pass axe', async ({ browser }) => {
  const methodIds = careerRecords.filter(record => record.move).map(record => record.id)
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const plain = await context.newPage()
    await plain.goto(`${origin}/about/`)
    const time = plain.locator('[data-view="time"]'), method = plain.locator('[data-view="method"]')
    await expect(plain.locator('.pc-career-view > h3')).toHaveText(['By time', 'By method'])
    await expect(time.locator('.pc-frame-label')).toContainText(`FIG · BY TIME · all ${careerRecords.length} items`)
    await expect(method.locator('.pc-frame-label')).toContainText(`${methodIds.length} of ${careerRecords.length} · one left out: the repair work shows none of the three moves`)
    for (const record of careerRecords) {
      const inTime = time.locator(`[data-record="${record.id}"]`)
      await expect(inTime, record.id).toHaveCount(1)
      if (!record.move) { await expect(method.locator(`[data-record="${record.id}"]`)).toHaveCount(0); await expect(method.locator(`[data-omitted="${record.id}"]`)).toHaveCount(1); continue }
      const inMethod = method.locator(`[data-record="${record.id}"]`)
      await expect(inMethod, record.id).toHaveCount(1)
      // The same words in both views, and the same proof.
      await expect(inMethod.locator('.pc-record-text')).toHaveText((await inTime.locator('.pc-record-text').textContent())!)
      if (record.proof) {
        await expect(inTime.locator('a').first()).toHaveAttribute('href', record.proof.href)
        await expect(inMethod.locator('a').first()).toHaveAttribute('href', record.proof.href)
      }
    }
    // No drawing joins one context to another (§7.2: similarity is not proof of transfer).
    await expect(plain.locator('.pc-career svg')).toHaveCount(0)
    for (const href of new Set(careerRecords.flatMap(record => record.proof ? [record.proof.href] : []))) expect((await plain.request.get(`${origin}${href}`)).status(), href).toBe(200)
  } finally { await context.close() }

  for (const reducedMotion of ['no-preference', 'reduce'] as const) for (const width of [1440, 375]) {
    const pageContext = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion })
    const page = await pageContext.newPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    await page.goto(`${origin}/about/`)
    const switcher = page.getByRole('group', { name: 'Show the career' })
    const byMethod = switcher.getByRole('button', { name: 'By method' })
    await expect(switcher.getByRole('button', { name: 'By time' })).toHaveAttribute('aria-pressed', 'true')
    await byMethod.focus()
    // Sample when the switch commits. Across several Playwright round trips
    // the 420 ms translation may already have finished on a slow worker.
    const transition = await byMethod.evaluateHandle(button => {
      const sample = { moving: -1 }
      const observer = new MutationObserver(() => {
        if (button.getAttribute('aria-pressed') !== 'true') return
        sample.moving = document.getAnimations().filter(animation =>
          (animation.effect as KeyframeEffect | null)?.target?.closest?.('[data-record]')
        ).length
        observer.disconnect()
      })
      observer.observe(button, { attributeFilter: ['aria-pressed'] })
      return sample
    })
    await page.keyboard.press('Enter')
    await expect(byMethod).toHaveAttribute('aria-pressed', 'true')
    // Focus stays on the switch; the items moved (or, with reduced motion, simply changed place).
    await expect(byMethod).toBeFocused()
    const moving = await transition.evaluate(sample => sample.moving)
    expect(moving, 'the method switch committed').toBeGreaterThanOrEqual(0)
    if (reducedMotion === 'reduce') expect(moving, 'no movement with reduced motion').toBe(0)
    else if (width === 1440) expect(moving, 'items move between views').toBeGreaterThan(0)
    await expect(page.locator('[data-view="method"]')).toBeVisible()
    await expect(page.locator('[data-view="time"]')).toHaveCount(0)
    await page.waitForTimeout(500)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `no sideways scroll at ${width}`).toBeLessThanOrEqual(0)
    if (reducedMotion === 'no-preference' && width === 1440) {
      for (const view of ['By method', 'By time']) {
        await switcher.getByRole('button', { name: view }).click()
        await page.waitForTimeout(500)
        const result = await new AxeBuilder({ page }).include('.pc-career').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
        expect(result.violations, view).toEqual([])
      }
    }
    await byMethod.focus()
    await page.keyboard.press('Shift+Tab')
    await expect(switcher.getByRole('button', { name: 'By time' })).toBeFocused()
    await page.keyboard.press(' ')
    await expect(page.locator('[data-view="time"]')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `no sideways scroll at ${width}, by time`).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
    await pageContext.close()
  }
})

/** The reviewed links from Practice into the career (G3 revision, Proposal 4). Changing one is an editorial decision. */
const reviewedCareerLinks = ['career-method-storm-workflow', 'career-method-claims-verification', 'career-method-ai-proposal-synthesis', 'career-move-show', 'career-method-administrators-binder', 'career-method-vote-huntsville']

test('Practice shows each move in the career through reviewed links only, and each lands in About’s By method view without JavaScript', async () => {
  const practice = await html('/practice/'), about = await html('/about/')
  const links = [...practice.matchAll(/href="\/about\/#(career-[a-z-]+)"/g)].map(match => match[1])
  expect(links).toEqual(reviewedCareerLinks)
  expect(alsoInTheCareer.flatMap(line => line.items.map(item => methodAnchor(item)))).toEqual(reviewedCareerLinks)
  // Each target is in the page without JavaScript, inside By method.
  const method = about.slice(about.indexOf('data-view="method"'))
  for (const id of links) expect(method, id).toContain(`id="${id}"`)
  // Test and Enable draw on two employments; Show says that both of its items come from the current one.
  for (const line of alsoInTheCareer) {
    const contexts = new Set(line.items.map(item => 'record' in item ? contextOf(careerRecords.find(record => record.id === item.record)!).id : 'auto-insurer'))
    if (line.note) expect(contexts.size, line.move).toBe(1)
    else expect(contexts.size, line.move).toBe(2)
    for (const item of line.items) if ('record' in item) expect(careerRecords.find(record => record.id === item.record)!.move, item.record).toBe(line.move)
  }
  // Tag stripping leaves a space where a link ends before punctuation; the page itself has none.
  const section = text(practice.slice(practice.indexOf('id="practice-outputs-title"'), practice.indexOf('id="methods-title"'))).replace(/ ([.,])/g, '$1')
  expect(section).toContain('Also in the career, both from the current employment: the synthesis of 38 AI proposals (2025) and three talks.')
  expect(section).toContain('Also in the career: the storm workflow (consumer technology, Aug 2020–Jun 2021) and claims verification (auto insurer, Sep 2022–present).')
  expect(section).toContain('Also in the career: the administrators’ binder (auto insurer, Sep 2022–present) and Vote Huntsville (volunteer civic information, 2020).')
})

test('a link from Practice opens By method at its item, focused and in view, with or without motion, and Back keeps the view', async ({ browser }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) for (const width of [1440, 375]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion })
    const page = await context.newPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${origin}/practice/`)
    await page.locator('a[href="/about/#career-method-storm-workflow"]').click()
    await expect(page).toHaveURL(/\/about\/#career-method-storm-workflow$/)
    const switcher = page.getByRole('group', { name: 'Show the career' })
    await expect(switcher.getByRole('button', { name: 'By method' })).toHaveAttribute('aria-pressed', 'true')
    const target = page.locator('#career-method-storm-workflow')
    await expect(target).toBeFocused()
    await expect(target).toBeInViewport()
    expect(await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect | null)?.target?.closest?.('[data-record]')).length), 'no movement when landing from a link').toBe(0)
    // The target is not a tab stop once focus leaves it.
    await page.keyboard.press('Tab')
    await expect(target).not.toHaveAttribute('tabindex')
    // A move as the target, and Back returning to the item.
    await page.goto(`${origin}/about/#career-move-show`)
    await expect(page.locator('#career-move-show')).toBeInViewport()
    await page.goBack()
    await expect(page).toHaveURL(/#career-method-storm-workflow$/)
    await expect(switcher.getByRole('button', { name: 'By method' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#career-method-storm-workflow')).toBeVisible()
    expect(errors).toEqual([])
    await context.close()
  }
})
