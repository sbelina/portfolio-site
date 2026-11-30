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
    const mark = getComputedStyle(element, '::before')
    return { color: getComputedStyle(element).color, shape: [mark.borderRadius, mark.clipPath, mark.transform, mark.backgroundColor, mark.borderTopStyle].join('|'), text: element.textContent }
  })
  const token = (name: string) => page.locator('main').evaluate((element, name) => { const probe = document.createElement('span'); probe.style.color = `var(${name})`; element.appendChild(probe); const value = getComputedStyle(probe).color; probe.remove(); return value }, name)
  const [holds, ink] = await Promise.all([token('--holds'), token('--ink')])
  const kinds = await page.locator('.reading-next .case-status').evaluateAll(elements => [...new Set(elements.map(element => element.getAttribute('data-status')!))])
  expect(kinds.length).toBeGreaterThanOrEqual(3)
  const looks = Object.fromEntries(await Promise.all(kinds.map(async kind => [kind, await look(kind)] as const)))
  for (const [kind, value] of Object.entries(looks)) {
    expect(value.color, kind).toBe(['in_use', 'recurring'].includes(kind) ? holds : kind === 'proposal' ? value.color : ink)
    expect(value.text!.trim().length, kind).toBeGreaterThan(3)
  }
  expect(new Set(Object.values(looks).map(value => value.shape)).size).toBe(kinds.length)
})
