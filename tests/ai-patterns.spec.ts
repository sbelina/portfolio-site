import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { expect, test } from '@playwright/test'

/**
 * Patterns readers now call out as AI-written (docs/codex/AI-PATTERNS-AUDIT.md), checked in the built pages a
 * hiring manager or client reads. No single pattern proves anything; these guard the density that made the
 * site read as generated. The verbatim essay and the synthetic experiments under /lab/ are not checked.
 */
const pages = async () => {
  const cases = (await readdir('dist/investigations', { withFileTypes: true })).filter(entry => entry.isDirectory()).map(entry => `investigations/${entry.name}/index.html`)
  return ['index.html', 'about/index.html', 'contact/index.html', 'work-with-me/index.html', 'building-producing-curiosity/index.html', 'practice/index.html', 'patterns/index.html', 'writing/index.html', 'investigations/index.html', ...cases]
}
const visibleText = (html: string) => html
  .replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ')

test('employer-facing pages use no emoji or sparkle glyphs as marks', async () => {
  for (const page of await pages()) {
    const text = visibleText(await readFile(path.join('dist', page), 'utf8'))
    expect(text.match(/[☀-➿⭐\u{1F300}-\u{1FAFF}]/gu), page).toBeNull()
  }
})

test('“X, not Y” contrasts stay rare: at most two on a page, kept for a case’s own turn', async () => {
  for (const page of await pages()) {
    const text = visibleText(await readFile(path.join('dist', page), 'utf8'))
    const contrasts = text.match(/,\s+not\s+(?!only\b|just\b|yet\b)/g) ?? []
    expect(contrasts.length, page).toBeLessThanOrEqual(2)
  }
})

test('the strongest AI-vocabulary markers are absent', async () => {
  const markers = /\b(delve[sd]?|tapestry|testament to|seamless(ly)?|leverag(e|es|ing)|unlock(s|ing)?|elevat(e|es|ing)|game-changer|cutting-edge|in today’s|it’s worth noting|embark(s|ing)?|synerg(y|ies)|transformative)\b/i
  for (const page of await pages()) {
    const text = visibleText(await readFile(path.join('dist', page), 'utf8'))
    expect(text.match(markers)?.[0] ?? null, page).toBeNull()
  }
})
