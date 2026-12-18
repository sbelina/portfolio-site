import { expect, test } from '@playwright/test'
import { access, readFile } from 'node:fs/promises'

// The C1 editorial ledger (docs/codex/DEC-13-EXPRESSIVE-INTEGRITY.md): every item quotes the source it reviews. Its
// authorship, how well that authorship is documented, its approvals, its publication and its implementation status are
// separate properties (owner rulings of 14 December, DEC-14). Where no record says who wrote a passage, its origin is
// null: that is a limit of the records, not an authorship category or a judgment of validity (ruling 1).
// The checks protect approved language against unauthorized change, and let reviewers propose clearly identified
// alternatives to the owner's words (ruling 4); every proposal waits for the owner. It is a review record, not an
// approval: these checks keep it traceable; they cannot judge voice.

type Item = Record<string, unknown>
type Implementation = { kind: 'replaced' | 'added'; text: string } | null
const fields = ['id', 'route', 'source_file', 'revision', 'work_type', 'original_excerpt_or_specimen', 'origin', 'origin_documentation', 'editorial_approval', 'release_approval', 'publication', 'factual_support', 'owner_or_source_reference', 'intended_purpose', 'EI_dimension', 'disposition', 'observation', 'proposed_change', 'reason', 'evidence_boundary', 'protected_requirements', 'owner_decision_needed', 'owner_decision', 'validation_method', 'validation_result', 'status', 'implementation', 'gate']
const enums: Record<string, readonly string[]> = {
  work_type: ['landing', 'profile', 'practice', 'case-study', 'collection', 'essay', 'illustration', 'experiment', 'construction-specimen', 'contact', 'service', 'metadata'],
  origin_documentation: ['documented', 'provisional', 'none-found'],
  editorial_approval: ['approved', 'none-recorded'],
  release_approval: ['approved', 'not-applicable'],
  publication: ['merged', 'unmerged'],
  factual_support: ['not-assessed', 'supported', 'not-supported', 'not-applicable'],
  EI_dimension: ['EI1', 'EI2', 'EI3', 'EI4', 'EI5', 'EI6', 'EI7'],
  disposition: ['strong', 'revise', 'unreviewed', 'not-applicable'],
  status: ['recorded', 'proposed', 'ruled', 'deferred', 'implemented'],
  gate: ['C3', 'C5', 'C6', 'C7', 'C8', 'C9'],
}
// The owner's categories (14 December). No category stands for a missing record.
const origins = ['owner-authored', 'owner-approved', 'collaborative', 'factual-record', 'generated-proposal']
const strings = fields.filter(key => !['origin', 'protected_requirements', 'owner_decision_needed', 'implementation'].includes(key))

const load = async () => JSON.parse(await readFile('docs/codex/editorial-ledger.json', 'utf8')) as { schemaVersion: number; revision: string; origins: Record<string, string>; items: Item[]; candidateExcerpts: Record<string, { file: string; text: string }> }
const published = async (route: string) => {
  if (route === '*') return true
  const file = route.endsWith('/') ? `dist${route}index.html` : `dist${route}`
  return access(file).then(() => true, () => false)
}

test('every ledger item has exactly the ledger fields, with allowed values and a unique id', async () => {
  const ledger = await load()
  expect(ledger.schemaVersion).toBe(2)
  expect(Object.keys(ledger.origins).sort()).toEqual([...origins].sort())
  expect(ledger.items.length).toBeGreaterThan(0)
  const ids = new Set<string>()
  for (const item of ledger.items) {
    expect(Object.keys(item).sort(), String(item.id)).toEqual([...fields].sort())
    expect(item.id).toMatch(/^C1-[A-Z]-\d{3}$/)
    expect(ids.has(item.id as string), `${item.id} repeats`).toBe(false)
    ids.add(item.id as string)
    for (const [key, allowed] of Object.entries(enums)) expect(allowed, `${item.id} ${key}`).toContain(item[key])
    // Authorship is one of the owner's categories, or null where no record says; the gap is never a category.
    if (item.origin === null) expect(item.origin_documentation, `${item.id}`).toBe('none-found')
    else { expect(origins, `${item.id} origin`).toContain(item.origin); expect(item.origin_documentation, `${item.id}`).not.toBe('none-found') }
    expect(item.revision).toBe(ledger.revision)
    expect(Array.isArray(item.protected_requirements), `${item.id} protected_requirements`).toBe(true)
    expect(typeof item.owner_decision_needed).toBe('boolean')
    for (const key of strings) expect(typeof item[key], `${item.id} ${key}`).toBe('string')
    const implementation = item.implementation as Implementation
    if (implementation !== null) { expect(['replaced', 'added'], `${item.id}`).toContain(implementation.kind); expect(implementation.text.length, `${item.id}`).toBeGreaterThan(0) }
  }
})

test('every excerpt is traced to its source file, every implementation to its new text, and every route is built or site-wide', async () => {
  const { items, candidateExcerpts } = await load()
  for (const id of Object.keys(candidateExcerpts)) expect(items.some(item => item.id === id), id).toBe(true)
  for (const item of items) {
    const source = await readFile(item.source_file as string, 'utf8')
    const present = source.includes(item.original_excerpt_or_specimen as string)
    const implementation = item.implementation as Implementation
    // Candidate wording is reviewable independently of historical wording, authorship and approval.
    const candidate = candidateExcerpts[item.id as string]
    if (candidate) {
      expect(item.status).not.toBe('implemented')
      expect(implementation).toBeNull()
      expect(present, String(item.id)).toBe(false)
      expect(candidate.text.trim()).not.toBe('')
      expect(await readFile(candidate.file, 'utf8'), String(item.id)).toContain(candidate.text)
    } else if (item.status === 'implemented') {
      expect(implementation, `${item.id}: implemented, but no implementation is recorded`).not.toBeNull()
      // The new wording is in the source; a replacement removed the old wording, an addition kept it.
      expect(source.includes(implementation!.text), `${item.id}: the implemented text is not in ${item.source_file}`).toBe(true)
      if (implementation!.kind === 'replaced') expect(present, `${item.id}: replaced, but the old wording is still in ${item.source_file}`).toBe(false)
      else expect(present, `${item.id}: an addition beside the excerpt, but the excerpt is gone from ${item.source_file}`).toBe(true)
    } else {
      expect(implementation, `${item.id}: an implementation recorded on an entry that is not implemented`).toBeNull()
      expect(present, `${item.id}: excerpt not found in ${item.source_file}`).toBe(true)
    }
    expect(await published(item.route as string), `${item.id}: ${item.route} is not a built page`).toBe(true)
  }
})

test("approved language changes only by the owner's decision; alternatives to the owner's words are labelled; every proposal waits", async () => {
  for (const item of (await load()).items) {
    if (item.origin === 'owner-authored' && item.status !== 'implemented') expect(item.proposed_change as string, `${item.id}: a proposal for the owner's own words must be a question or a labelled alternative`).toMatch(/^(none|Question for the owner|Alternative for the owner’s decision:)/)
    if (item.status === 'proposed') expect(item.owner_decision_needed, `${item.id} proposes a change without the owner`).toBe(true)
    if (item.status === 'ruled' || item.status === 'implemented') {
      expect(item.owner_decision_needed, `${item.id}: ${item.status}, so its decision is made`).toBe(false)
      expect((item.owner_decision as string).length, `${item.id}: ${item.status} without a recorded owner decision`).toBeGreaterThan(0)
    }
    if (item.disposition === 'strong') expect(item.status, `${item.id}`).not.toBe('proposed')
  }
})
