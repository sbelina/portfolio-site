import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { expect, test } from '@playwright/test'

/**
 * Headline emphasis has one meaning per treatment (src/design/Emphasis.tsx; DECK-FOUNDATION.md §1): in a page's
 * statement headline the action is bold, the subject italic, and the turn orange; a directive subhead puts its
 * verb of action in orange; a label carries no emphasis. Checked in the built pages.
 */
const read = (page: string) => readFile(path.join('dist', page), 'utf8')
const headings = (html: string) => [...html.split('<main')[1]!.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)].map(match => match[2]!)
const pages = async () => {
  const cases = (await readdir('dist/investigations', { withFileTypes: true })).filter(entry => entry.isDirectory()).map(entry => `investigations/${entry.name}/index.html`)
  return ['index.html', 'about/index.html', 'contact/index.html', 'work-with-me/index.html', 'building-producing-curiosity/index.html', 'practice/index.html', 'patterns/index.html', 'writing/index.html', 'investigations/index.html', ...cases]
}

test('a headline has at most one orange phrase, and orange never marks a generic noun', async () => {
  for (const page of await pages()) for (const heading of headings(await read(page))) {
    const accents = [...heading.matchAll(/<em class="pc-accent">([^<]+)<\/em>/g)].map(match => match[1])
    expect(accents.length, `${page}: ${heading}`).toBeLessThanOrEqual(1)
    expect(accents.filter(word => /^(work|team|capability|order|begins|returning|worked)$/i.test(word!)), `${page}: ${heading}`).toEqual([])
  }
})

test('statement headlines follow the grammar: action bold, turn orange, subject in italics', async () => {
  expect(await read('about/index.html')).toContain('<h1>I <strong class="pc-weight">investigate</strong> what else is <em class="pc-accent">possible</em> through understanding <em>what already exists</em>.</h1>')
  expect(await read('work-with-me/index.html')).toContain('<h1>Understanding <strong class="pc-weight">changes</strong> what becomes <em class="pc-accent">possible</em>.</h1>')
  expect(await read('building-producing-curiosity/index.html')).toContain('<strong class="pc-weight">Building</strong> technology that <em class="pc-accent">expands</em> human inquiry.</h1>')
})

test('the selected work reads as actions: each card headline leads with its verb in orange', async () => {
  const home = await read('index.html')
  const cards = [...home.matchAll(/<li[^>]*>(?:(?!<\/li>)[\s\S])*?<h3[^>]*><a [^>]*>([\s\S]*?)<\/a><\/h3>/g)].map(match => match[1]!)
  expect(cards.length).toBeGreaterThanOrEqual(6)
  for (const card of cards) expect(card, card).toMatch(/^<em class="pc-accent">[A-Z][a-z]+( and [a-z]+)?<\/em> /)
  for (const label of ['Selected work', 'Evidence of my work']) expect(home).toMatch(new RegExp(`<h2 id="[^"]+">${label}</h2>`))
})

test('the practice opens with its premise, and the Atlas section names it', async () => {
  const practice = await read('practice/index.html')
  expect(practice.indexOf('<p class="pc-premise">Understanding as an instrument of discovery.</p>')).toBeGreaterThan(-1)
  expect(practice.indexOf('pc-premise')).toBeLessThan(practice.indexOf('<h1'))
  expect(await read('building-producing-curiosity/index.html')).toContain('The Atlas of Inquiry: understanding as an instrument of discovery')
})
