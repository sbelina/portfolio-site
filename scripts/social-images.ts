import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

// Only public, checked-in PNGs. Keep their original addresses working for existing links.
// A new filename gives preview caches a new key only when the actual artwork changes.
const cards = new Map<string, { url: string; bytes: Buffer }>()

export function socialImagePath(source: string) {
  if (!/^\/(?:social-preview|social\/[a-z0-9-]+)\.png$/.test(source)) throw new Error('Invalid social card source')
  const known = cards.get(source)
  if (known) return known.url
  const bytes = readFileSync('public' + source)
  const revision = createHash('sha256').update(bytes).digest('hex').slice(0, 16)
  const url = '/social/' + path.basename(source, '.png') + '.' + revision + '.png'
  cards.set(source, { url, bytes })
  return url
}

export async function emitSocialImages(output: string) {
  await mkdir(path.join(output, 'social'), { recursive: true })
  for (const { url, bytes } of cards.values()) await writeFile(path.join(output, url), bytes)
}
