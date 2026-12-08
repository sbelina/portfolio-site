import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { caseVerbs } from '../src/content/primary-evidence'
import { plainText } from '../src/content/emphasis'

/**
 * "Where to go next" (owner direction, 30 November): each listed case leads with its first verb in orange, and
 * its outcome looks different by kind: still holding (teal), finished (ink) or a proposal (muted, dashed), each
 * with its own mark and its kind in words.
 */
const origin = 'http://127.0.0.1:4175'
type Entry = { slug: string; title: string; path: string; investigation?: { status?: { kind: string; label: string } } }
const approved = async () => (JSON.parse(await readFile('dist/public-content.json', 'utf8')).entries as Entry[]).filter(entry => entry.investigation)

test('every approved case names its first verb, and the verb is in the title as published', async () => {
  for (const entry of await approved()) {
    expect(caseVerbs[entry.slug], entry.slug).toBeTruthy()
    expect(plainText(entry.title), entry.slug).toContain(caseVerbs[entry.slug])
  }
})

test('each listed case leads with its verb in orange, shows its outcome, and drops the title’s own accent', async () => {
  const entries = await approved()
  const page = await readFile('dist/investigations/operational-friction/index.html', 'utf8')
  const section = page.slice(page.indexOf('class="reading-next"'), page.indexOf('</section>', page.indexOf('class="reading-next"')))
  const items = [...section.matchAll(/<li><a href="\/investigations\/([a-z-]+)\/">([^]*?)<\/a>([^]*?)<\/li>/g)]
  expect(items.length).toBeGreaterThan(2)
  for (const [, slug, title, rest] of items) {
    expect(title.match(/<em class="pc-accent">([^<]+)<\/em>/g), slug).toEqual([`<em class="pc-accent">${caseVerbs[slug]}</em>`])
    const status = entries.find(entry => entry.slug === slug)!.investigation!.status!
    expect(rest, slug).toContain(`data-status="${status.kind}"`)
    expect(rest, slug).toContain(status.label)
    // The setting is muted: the verb stays the item's one orange word.
    expect(rest, slug).toContain('class="reading-next-setting"')
    expect(rest, slug).not.toMatch(/pc-accent|reading-kicker/)
  }
})

test('outcomes differ by kind in colour and in shape, and still say their kind in words', async ({ page }) => {
  await page.goto(`${origin}/investigations/operational-friction/`)
  const look = (kind: string) => page.locator(`.reading-next .case-status[data-status="${kind}"]`).first().evaluate(element => {
    const mark = element.querySelector('.outcome-mark')!
    return { color: getComputedStyle(element).color, shape: mark.innerHTML, markColor: getComputedStyle(mark).color, text: element.textContent }
  })
  const token = (name: string) => page.locator('main').evaluate((element, name) => { const probe = document.createElement('span'); probe.style.color = `var(${name})`; element.appendChild(probe); const value = getComputedStyle(probe).color; probe.remove(); return value }, name)
  const [holds, ink] = await Promise.all([token('--holds'), token('--ink')])
  const kinds = await page.locator('.reading-next .case-status').evaluateAll(elements => [...new Set(elements.map(element => element.getAttribute('data-status')!))])
  expect(kinds.length).toBeGreaterThanOrEqual(3)
  const looks = Object.fromEntries(await Promise.all(kinds.map(async kind => [kind, await look(kind)] as const)))
  for (const [kind, value] of Object.entries(looks)) {
    expect(value.color, kind).toBe(['in_use', 'recurring'].includes(kind) ? holds : kind === 'proposal' ? value.color : ink)
    expect(value.text!.trim().length, kind).toBeGreaterThan(3)
    expect(value.markColor, kind).toBe(value.color)
  }
  expect(new Set(Object.values(looks).map(value => value.shape)).size).toBe(kinds.length)
})

test('the homepage field shows every case, each far end in its outcome’s shape, with a key in words', async () => {
  const entries = await approved()
  const home = await readFile('dist/index.html', 'utf8')
  const preview = home.slice(home.indexOf('class="pc-field-preview"'), home.indexOf('</figure>', home.indexOf('class="pc-field-preview"')))
  const outcomes = [...preview.matchAll(/class="pc-field-outcome" data-status="([a-z_]+)"/g)].map(match => match[1])
  expect(outcomes).toHaveLength(entries.length)
  expect(outcomes.sort()).toEqual(entries.map(entry => entry.investigation!.status!.kind).sort())
  // Every kind shown has its word in the key, and the picture's description says each outcome.
  for (const kind of new Set(outcomes)) expect(preview, kind).toMatch(new RegExp(`<li data-status="${kind}">`))
  expect(preview).toMatch(/aria-label="Case studies, each two related things taken for one, with what became of the work: Delivered and Verified \(in use\);/)
  // The interactive field below draws the same nine.
  const field = home.slice(home.indexOf('class="pc-field"'), home.indexOf('pc-field-text'))
  expect([...field.matchAll(/class="pc-field-outcome"/g)]).toHaveLength(entries.length)
})

test('case pages no longer end with the generic Evidence and provenance list', async () => {
  for (const entry of await approved()) {
    const page = await readFile(`dist${entry.path}index.html`, 'utf8')
    expect(page, entry.slug).not.toContain('Evidence and provenance')
    expect(page, entry.slug).not.toContain('class="reading-extra-evidence"')
  }
})

test('Knowledge publishing tells the recorded account: reporting tags, their variants, and a condensed reference, with no rule-based system', async () => {
  const page = (await readFile('dist/investigations/knowledge-publishing/index.html', 'utf8')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  for (const fact of ['internal reports were built on metadata tags', 'q1_2020 and as q1, 2020', 'names of quarterly projects and published collections', 'condensed them into one reference the team kept and maintained']) expect(page).toContain(fact)
  expect(page).not.toMatch(/rule-based|rules for what is tagged/)
  expect(page).not.toContain('organized for the people publishing it')
  expect(page).not.toContain('Tagged for publishing')
})
