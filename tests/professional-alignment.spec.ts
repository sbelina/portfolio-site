import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { homeTitle, homeDescription, personSchema, siteOrigin } from '../scripts/seo'
import { professionalFunctions, professionalIdentity, recruiterContact, tagline } from '../src/content/recruiter'
import { artifacts } from '../src/content/portfolio'
import { caseNames, selectedSlugs } from '../src/content/primary-evidence'

// 19 November professional alignment (docs/codex/NOV-19-PROFESSIONAL-ALIGNMENT.md).
const origin = 'http://127.0.0.1:4175'

test('identity is consistent across the homepage, title and description', async () => {
  // The identity and the line under it (owner, 8 December), and the four functions (directive §6).
  expect(professionalIdentity).toBe('Applied Research & Systems Strategy')
  expect(tagline).toBe('Increasing understanding, effectiveness, and adaptability in complex systems.')
  expect(professionalFunctions).toEqual(['Applied research', 'Process & service design', 'Technology assessment', 'Change enablement'])
  expect(homeTitle).toBe(`Sami Belina — ${professionalIdentity}`)
  expect(homeDescription).toBe('Sami Belina investigates how well the information organizations use for decisions reflects what people experience and develops ways to close the gaps.')
  expect(homeDescription.length).toBeLessThanOrEqual(155)
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain(`<title>${homeTitle.replaceAll('&', '&amp;')}</title>`)
  expect(home).toContain(tagline)
  expect(home).not.toContain('I investigate why problems persist across people, processes and technology, then help organizations determine what to change.')
  for (const property of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    expect(home).toContain(`<meta ${property} content="${homeDescription}"`)
  }
})

test('the first screen names Sami, the capability, the H1 and the evidence path', async ({ browser }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, javaScriptEnabled: false })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      const identity = page.locator('#pc-hero-identity')
      await expect(identity).toContainText('Sami Belina')
      await expect(identity).toContainText('Applied Research & Systems Strategy')
      for (const target of [identity, page.getByRole('heading', { level: 1 }), page.locator('#pc-hero-work').getByRole('link', { name: 'View résumé' })]) {
        const box = (await target.boundingBox())!
        expect(box.y + box.height, `${viewport.width}px`).toBeLessThanOrEqual(viewport.height)
      }
      // PC-EMP-01 brings the employment actions and a first example ahead of the spiral.
      expect(await page.locator('#employment-evidence a').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(['/investigations/claims-operations/#blueprint', '/investigations/enterprise-ai/#proposals-title'])
      expect(await page.locator('#pc-hero-work a').evaluateAll(links => links.map(link => [link.textContent, link.getAttribute('href')]))).toEqual([['View résumé', '/resume/'], ['Experience', '/about/#about-history-title'], ['Email Sami', 'mailto:hello@sbelina.com']])
      await expect(page.locator('.hire-signature')).toHaveAttribute('href', '/about/')
      expect(await page.locator('.pc-spiral-copy a[href*="/lab/"]').count()).toBe(0)
    } finally { await context.close() }
  }
})

test('four selected investigations keep discovery, attribution, evidence and a descriptive link', async ({ page }) => {
  await page.goto(`${origin}/#selected-work`)
  const section = page.getByRole('region', { name: 'Selected investigations' })
  // A selector in editorial order: Claims, Vote Huntsville, brand trust, AI accessibility (directive §5).
  expect(selectedSlugs).toEqual(['claims-operations', 'civic-service', 'brand-research', 'accessibility-ai'])
  await expect(section.locator('.hire-stories article')).toHaveCount(4)
  for (const [index, slug] of selectedSlugs.entries()) {
    await section.locator('.hire-stories nav a').nth(index).press('Enter')
    const item = section.locator('.hire-stories article:visible')
    await expect(item).toHaveId('inquiry-' + slug)
    await expect(item.locator('h3')).toBeVisible()
    await expect(item.getByRole('link', { name: `Read the case study · ${caseNames[slug]}` })).toHaveAttribute('href', `/investigations/${slug}/`)
    await item.locator('summary').press('Enter')
    await expect(item.locator('details p')).toHaveCount(2)
    await expect(item.getByRole('link', { name: 'Sources and limits' })).toHaveAttribute('href', `/investigations/${slug}/#how-i-know`)
    await expect(item.locator('h3 + p')).toHaveText(slug === 'claims-operations'
      ? 'An adjuster could release payment on receipt. A missing requirement might surface only when the salvage partner checked the paperwork.'
      : artifacts[slug]!.invite![0])
  }
  // Owner, 9 December: the "Evidence: …" marker did nothing for a reader and is gone; how each status is known stays in the record.
  await expect(section).not.toContainText('Evidence:')
  // The all-case path stays, with its count.
  await expect(section.getByRole('link', { name: /^See all \d+ case studies$/ })).toHaveAttribute('href', '/investigations/')
  // No link anywhere on the homepage reaches a retired build.
  expect(await page.locator('a[href*="/builds/"]').count()).toBe(0)
})

test('the homepage follows the directive’s order and budget: one classification, one hero and one closing action group', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/`)
    await page.locator('.hire-more > summary').press('Enter')
    // PC-EMP-01 surfaces the employer questions first and retains the established editorial selection.
    const headings = (await page.locator('main :is(h2, h3)').allInnerTexts()).map(heading => heading.replace(/\s+/g, ' ').trim())
    const at = (text: string) => headings.indexOf(text)
    const order = ['Selected investigations', 'Or follow one of two paths through the work', 'What would you like me to investigate with your team?', 'What can you trust Sami to do?', 'The domain changes; the investigative practice remains.', 'Practice and independent inquiry', 'Test. Show. Enable.', 'Related. Not equivalent.', 'Writing and experiments']
    for (const [index, text] of order.entries()) { expect(at(text), text).toBeGreaterThanOrEqual(0); if (index) expect(at(text), text).toBeGreaterThan(at(order[index - 1])) }
    // C3 adds the text route and four integrated findings before the five original sections.
    await expect(page.locator('.pc-home-reading h2')).toHaveCount(1)
    await expect(page.locator('.hire-stories h3')).toHaveCount(4)
    await expect(page.locator('main h2:not(.pc-home-reading h2)')).toHaveCount(5)
    // Each framework appears once, folded below the professional evidence.
    expect(headings.filter(text => /Test\. Show\. Enable\./.test(text))).toHaveLength(1)
    expect(headings.filter(text => /Related\. Not equivalent\./.test(text))).toHaveLength(1)
    await expect(page.locator('details#practice-fold, details#pattern-fold, details#explore-fold')).toHaveCount(3)
    // One primary closing action. The hero links directly to the résumé.
    await expect(page.locator('.pc-cta-primary')).toHaveCount(1)
    await expect(page.locator('.pc-cta-band, .pc-results, .pc-cta-proof')).toHaveCount(0)
    // The functions are carried by the descriptors, never as a component of their own (directive §3.1).
    await expect(page.locator('.pc-functions, .pc-function-list')).toHaveCount(0)
    // The closing action preselects the employment context.
    await expect(page.locator('.pc-cta-primary')).toHaveAttribute('href', '/contact/?reason=employment')
    await expect(page.getByRole('heading', { name: /avoid costly solutions/ })).toHaveCount(0)
    // Career continuity, from the same record as About, newest first.
    await expect(page.locator('.pc-career-brief-years')).toHaveText(['2022–2026', '2019–2022', '2012–2019'])
    // Parallel activity belongs with its period, including the former standalone Vote entry.
    const career = page.locator('.pc-career-brief')
    await expect(career.locator('[data-era="enterprise-investigation"] .pc-era-branch')).toContainText(/2023.*Guest speaker and mentor/)
    await expect(career.locator('[data-era="information-systems"] .pc-era-branch')).toContainText(/2020.*Co-founded Vote Huntsville/)
    await expect(career.locator('[data-era="foundations"] .pc-era-branch')).toContainText(/2016.*Interdisciplinary Design/)
    await expect(page.locator('.pc-career-brief').getByRole('link', { name: 'Career history, education and recognition' })).toHaveAttribute('href', '/about/#about-history-title')
  } finally { await context.close() }
})

test('the purpose is stated as an intention, never as a result', async ({ page }) => {
  await page.goto(`${origin}/`)
  await expect(page.locator('.pc-purpose')).toHaveText(/longer aim .* an intention behind the work, not a measured result of it\./)
})

test('Home keeps contact reachable and links to the résumé page before the PDF', async ({ page }) => {
  await page.goto(`${origin}/`)
  await expect(page.locator(`a[href="mailto:${recruiterContact.email}"]`).first()).toBeVisible()
  await expect(page.locator(`a[href="${recruiterContact.linkedin}"]`).first()).toBeVisible()
  expect(recruiterContact.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[a-z0-9-]+$/)
  await expect(page.getByRole('link', { name: 'View résumé', exact: true })).toHaveAttribute('href', '/resume/')
  await expect(page.getByText('Download résumé')).toHaveCount(0)
})

test('practice moves use the clarified definitions on the homepage and Practice page', async ({ page }) => {
  // A link into a folded card opens it.
  await page.goto(`${origin}/#pc-practice-title`)
  await expect(page.locator('#practice-fold')).toHaveAttribute('open', '')
  for (const route of ['/', '/practice/']) {
    await page.goto(`${origin}${route}`)
    if (route === '/') await page.locator('#practice-fold > summary').click()
    const moves = page.locator('.pc-tse')
    // The owner's final wording (Trust case, Appendix A), one move at a time in the moving figure.
    await expect(moves).toContainText('Diagnose the gap: where a measure, definition, or category has drifted.')
    await moves.getByRole('radio', { name: /Show/ }).check()
    await expect(moves).toContainText('Make evidence and uncertainty visible so people reach defensible interpretations.')
    await moves.getByRole('radio', { name: /Enable/ }).check()
    await expect(moves).toContainText('Design the conditions people need to make informed decisions.')
  }
  await expect(page.getByRole('heading', { name: /Notice → Frame → Model → Test → Interrogate → Revise/ })).toBeVisible()
})

test('seven qualified distinctions each state difference, question, connection, evidence and limits without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/patterns/`)
    const names = ['Delivered is not verified', 'Agreement is not trust', 'Automation is not judgment', 'Usability is not retention', 'Compliance is not comprehension', 'Participation is not influence', 'Shared language is not shared understanding', 'Reuse is not demonstrated effectiveness']
    for (const name of names) {
      await expect(page.getByRole('heading', { level: 2, name, exact: true })).toHaveCount(1)
      await expect(page.locator('summary', { hasText: `for ${name}` })).toHaveCount(1)
    }
    await expect(page.locator('.pc-distinction-list h2 [aria-hidden="true"]')).toHaveText(Array(8).fill('≠'))
    for (const section of await page.locator('.pc-distinction-list section').all()) {
      await expect(section.locator('.pc-question')).toHaveCount(1)
      await section.locator('summary').click()
      for (const term of ['What connects them', 'Evidence status', 'Where it stops']) await expect(section.getByText(term, { exact: true })).toBeVisible()
    }
    // No distinction claims a case finding.
    await expect(page.locator('.pc-distinction-list')).not.toContainText(/\d+\s*%|SUS|NPS/)
  } finally { await context.close() }
})

test('homepage structured data names Sami as a Person linked to LinkedIn, and the site to its author', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const data = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1])
  const graph = data['@graph'] as Record<string, unknown>[]
  const person = graph.find(node => node['@type'] === 'Person')!
  const site = graph.find(node => node['@type'] === 'WebSite')!
  expect(person).toEqual(personSchema)
  expect(person).toMatchObject({ name: 'Sami Belina', description: professionalIdentity + '. ' + tagline, sameAs: [recruiterContact.linkedin], url: `${siteOrigin}/` })
  expect(site).toMatchObject({ author: { '@id': person['@id'] }, publisher: { '@id': person['@id'] } })
  // Public, owner-supplied facts only: no email address or employer in machine-readable data.
  expect(JSON.stringify(person)).not.toMatch(/@sbelina|mailto|employer|worksFor/i)
  // Only the homepage carries it.
  expect(await readFile('dist/practice/index.html', 'utf8')).not.toContain('"Person"')
})

test('the social preview carries the current positioning, not the 6 November lead', async () => {
  const svg = await readFile('public/social-preview.svg', 'utf8')
  // The visible text, in sentence case like the site's labels.
  const words = svg.replace(/<title[\s\S]*?<\/desc>/, '').replace(/<style[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')
  for (const text of ['Sami Belina', 'Applied Research &amp; Systems Strategy', 'I investigate what exists to discover what else is possible.']) expect(words).toContain(text)
  expect(words).not.toContain('Applied Research &amp; Systems Strategist')
  expect(svg).not.toContain('I investigate situations where')
  expect(svg).toContain('/art/spiral/inquiry.svg')
  expect(svg).not.toContain('Increasing understanding, effectiveness,')
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain('content="Producing Curiosity by Sami Belina, Applied Research &amp; Systems Strategy. I investigate what exists to discover what else is possible.')
  const png = await readFile('dist/social-preview.png')
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})

test('"How I got here" lives in Field Notes; the homepage no longer carries a copy of it (owner, 9 December)', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 740 } })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/`)
    await expect(page.locator('.pc-interlude')).toHaveCount(0)
    await page.goto(`${origin}/writing/`)
    const interlude = page.getByRole('region', { name: 'How I got here' })
    await expect(interlude.locator('blockquote')).toHaveText('Inspiration is needed in geometry, just as much as in poetry.')
    await expect(interlude.locator('.pc-interlude-quote figcaption')).toHaveText('— Alexander Pushkin')
    await interlude.getByText('Source', { exact: true }).click()
    await expect(interlude.locator('[lang="ru"]')).toContainText('Вдохновение нужно в геометрии, как и в поэзии')
    await expect(page.locator('#how-i-got-here .pc-interlude-drawing')).toHaveAttribute('aria-hidden', 'true')
  } finally { await context.close() }
  const enlarged = await browser.newContext({ viewport: { width: 320, height: 740 }, reducedMotion: 'reduce' })
  try {
    const page = await enlarged.newPage()
    await page.goto(`${origin}/writing/`)
    await page.addStyleTag({ content: ':root{font-size:200%}' })
    await expect(page.getByRole('region', { name: 'How I got here' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  } finally { await enlarged.close() }
})

test('the interlude drawing is a real Euclidean construction, and its stated numbers match it', async () => {
  const geometry = await import('../src/design/lens-geometry')
  const { A, B, C, centre, radius, angleAtC, measures, constructionSteps, freehandPath } = geometry
  // C lies on the circle, directly above O.
  expect(geometry.length(centre, C)).toBeCloseTo(radius, 10)
  expect(C.x).toBe(centre.x)
  // Thales: the angle ACB is right (dot product zero).
  expect(angleAtC).toBe(0)
  // Pythagoras: AC² + BC² = AB², and AC = r√2.
  expect(measures.ACsquared + measures.BCsquared).toBeCloseTo(measures.ABsquared, 10)
  expect(measures.AC).toBeCloseTo(radius * Math.SQRT2, 10)
  expect(measures.AB).toBe(2 * radius)
  // The freehand line passes exactly through C.
  expect(freehandPath).toContain(`${C.x} ${C.y}`)
  // The text readers see states the same numbers.
  const text = constructionSteps.map(step => step.text).join(' ')
  expect(text).toContain(`r = ${radius}`)
  expect(text).toContain(`2r = ${2 * radius}`)
  expect(text).toContain(measures.AC.toFixed(1))
  expect(text).toContain(`= ${Math.round(measures.ABsquared).toLocaleString('en-US')} = AB²`)
  expect(B.x - A.x).toBe(2 * radius)
})

test('the hiring introduction and spiral statement stay distinct at each reading width', async ({page}) => {
  const introduction = 'I investigate whether the information organizations use to make decisions accurately represents the conditions people experience, and develop ways to close the gaps.'
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(origin + '/')
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 840 })
    const intro = page.locator('.hire-intro')
    await expect(intro).toBeVisible()
    expect(await intro.textContent()).toBe(introduction)
    await expect(page.locator('#index-title')).toHaveText('I investigate what exists to discover what else is possible.')
    await expect(page.locator('.hire-place')).toHaveText('Madison, WI · Open to new roles')
    expect(await page.locator('#pc-hero-work a').evaluateAll(items => items.map(a => a.getAttribute('href'))))
      .toEqual(['/resume/', '/about/#about-history-title', 'mailto:' + recruiterContact.email])
    expect(await intro.evaluate(el => {
      const box = el.getBoundingClientRect()
      return el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1
        && box.left >= 0 && box.right <= innerWidth && box.bottom <= document.querySelector('#pc-hero-work')!.getBoundingClientRect().top
        && document.documentElement.scrollWidth <= innerWidth
    }), String(width)).toBe(true)
  }
})
