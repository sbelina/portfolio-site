import { expect, test } from '@playwright/test'
import { access, readFile } from 'node:fs/promises'

// The C1 editorial ledger (docs/codex/DEC-13-EXPRESSIVE-INTEGRITY.md): every item quotes the source it reviews and keeps
// its origin, its approval and its disposition apart. Approval establishes provenance and guards against revision
// without the owner; it does not freeze the owner's language (owner, 14 December). So the ledger may ask the owner about
// their own words, never rewrite them, and every proposal waits for the owner. It is a review record, not an approval:
// these checks keep it traceable; they cannot judge voice.

type Item = Record<string, unknown>
const fields = ['id', 'route', 'source_file', 'revision', 'work_type', 'original_excerpt_or_specimen', 'origin', 'approval', 'owner_or_source_reference', 'intended_purpose', 'EI_dimension', 'disposition', 'observation', 'proposed_change', 'reason', 'evidence_boundary', 'protected_requirements', 'owner_decision_needed', 'validation_method', 'validation_result', 'status', 'gate']
const enums: Record<string, readonly string[]> = {
  work_type: ['landing', 'profile', 'practice', 'case-study', 'collection', 'essay', 'illustration', 'experiment', 'construction-specimen', 'contact', 'service', 'metadata'],
  // The owner's categories (14 December), and "unrecorded" where no record says who wrote it.
  origin: ['owner-authored', 'owner-approved', 'collaborative', 'factual-record', 'generated-proposal', 'unrecorded'],
  approval: ['wording-approved', 'release-approved', 'merged', 'unmerged'],
  EI_dimension: ['EI1', 'EI2', 'EI3', 'EI4', 'EI5', 'EI6', 'EI7'],
  disposition: ['strong', 'revise', 'unreviewed', 'not-applicable'],
  status: ['recorded', 'proposed', 'deferred', 'implemented'],
  gate: ['C3', 'C5', 'C6', 'C7', 'C8', 'C9'],
}

const load = async () => JSON.parse(await readFile('docs/codex/editorial-ledger.json', 'utf8')) as { schemaVersion: number; revision: string; items: Item[] }
const published = async (route: string) => {
  if (route === '*') return true
  const file = route.endsWith('/') ? `dist${route}index.html` : `dist${route}`
  return access(file).then(() => true, () => false)
}

test('every ledger item has exactly the ledger fields, with allowed values and a unique id', async () => {
  const ledger = await load()
  expect(ledger.schemaVersion).toBe(1)
  expect(ledger.items.length).toBeGreaterThan(0)
  const ids = new Set<string>()
  for (const item of ledger.items) {
    expect(Object.keys(item).sort(), String(item.id)).toEqual([...fields].sort())
    expect(item.id).toMatch(/^C1-[A-Z]-\d{3}$/)
    expect(ids.has(item.id as string), `${item.id} repeats`).toBe(false)
    ids.add(item.id as string)
    for (const [key, allowed] of Object.entries(enums)) expect(allowed, `${item.id} ${key}`).toContain(item[key])
    expect(item.revision).toBe(ledger.revision)
    expect(Array.isArray(item.protected_requirements), `${item.id} protected_requirements`).toBe(true)
    expect(typeof item.owner_decision_needed).toBe('boolean')
    for (const key of fields.filter(key => !['protected_requirements', 'owner_decision_needed'].includes(key))) expect(typeof item[key], `${item.id} ${key}`).toBe('string')
  }
})

test('every excerpt is quoted exactly from its source file, and every route is a built page or site-wide', async () => {
  for (const item of (await load()).items) {
    const source = await readFile(item.source_file as string, 'utf8')
    // An implemented change keeps the wording it replaced as its record, and that wording must be gone.
    const present = source.includes(item.original_excerpt_or_specimen as string)
    if (item.status === 'implemented') expect(present, `${item.id}: implemented, but the old wording is still in ${item.source_file}`).toBe(false)
    else expect(present, `${item.id}: excerpt not found in ${item.source_file}`).toBe(true)
    expect(await published(item.route as string), `${item.id}: ${item.route} is not a built page`).toBe(true)
  }
})

test("the owner's own words are asked about, never rewritten, and every proposal waits for the owner", async () => {
  for (const item of (await load()).items) {
    if (item.origin === 'owner-authored' && item.status !== 'implemented') expect(item.proposed_change as string, `${item.id} drafts new wording for the owner's own words`).toMatch(/^(none|Question for the owner)/)
    if (item.status === 'proposed') expect(item.owner_decision_needed, `${item.id} proposes a change without the owner`).toBe(true)
    if (item.status === 'implemented') expect(item.owner_decision_needed, `${item.id} is implemented, so its decision is made`).toBe(false)
    if (item.disposition === 'strong') expect(item.status, `${item.id}`).not.toBe('proposed')
  }
})
