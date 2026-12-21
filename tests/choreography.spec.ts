import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkChoreography, ease, sampleBeats, type Choreography } from '../src/construction/choreography'

/**
 * Local choreography (website directive v2.1 §9.3): one progression drives the camera, the material and the text; the
 * sampler is pure and deterministic; a beat names existing content and never adds copy; the settled state is the
 * whole hero. The homepage entrance that used it was retired with the Threshold on 13 December (PC-EX-01 living
 * field, docs/codex/DEC-13-LIVING-FIELD.md); the module stays in the construction language, checked on fixtures.
 */
const valid: Choreography = {
  id: 'fixture', kind: 'editorial', trigger: 'optional-entry', restFrameId: 'rest',
  beats: [{ id: 'a', contentIds: ['x'], purpose: '', enter: [0, 0], reveal: 'none' }, { id: 'b', contentIds: ['y'], purpose: '', enter: [.2, .6], reveal: 'mask' }],
  finalContentIds: ['x', 'y'],
}
/** A longer sequence in the shape the homepage entrance had: identity first, then masked blocks, a registration last. */
const sequence: Choreography = {
  id: 'sequence', kind: 'editorial', trigger: 'optional-entry', restFrameId: 'rest',
  beats: [
    { id: 'first', contentIds: ['identity', 'title'], purpose: '', enter: [0, 0], reveal: 'none' },
    { id: 'purpose', contentIds: ['purpose'], purpose: '', enter: [.1, .35], reveal: 'mask' },
    { id: 'evidence', contentIds: ['proof', 'lead'], purpose: '', enter: [.3, .7], reveal: 'mask' },
    { id: 'invitation', contentIds: ['work'], purpose: '', enter: [.65, 1], reveal: 'registration' },
  ],
  finalContentIds: ['identity', 'title', 'purpose', 'proof', 'lead', 'work'],
}

test('a choreography is checked, and invalid ones fail closed', () => {
  expect(checkChoreography(sequence)).toEqual([])
  expect(checkChoreography(valid)).toEqual([])
  const broken = (patch: Partial<Choreography>) => checkChoreography({ ...valid, ...patch })
  expect(broken({ beats: [valid.beats[0], { ...valid.beats[1], id: 'a' }] })).toContain('a: duplicate beat id')
  expect(broken({ beats: [valid.beats[0], { ...valid.beats[1], enter: [.6, .2] }] }).length).toBeGreaterThan(0)
  expect(broken({ beats: [valid.beats[0], { ...valid.beats[1], enter: [.2, 1.4] }] }).length).toBeGreaterThan(0)
  expect(broken({ beats: [valid.beats[0], { ...valid.beats[1], enter: [Number.NaN, .5] }] }).length).toBeGreaterThan(0)
  expect(broken({ beats: [valid.beats[1], valid.beats[0]] })).toContain('a: beats must enter in order')
  expect(broken({ beats: [valid.beats[0], { ...valid.beats[1], contentIds: ['x'] }] })).toContain('b: x belongs to two beats')
  expect(broken({ finalContentIds: ['x'] })).toContain('fixture: the settled state must name exactly the beats\' content')
})

test('sampling is deterministic, cumulative, bounded, and a broken clock shows everything', () => {
  let previous: Record<string, number> | null = null
  for (let i = 0; i <= 200; i++) {
    const p = i / 200, sample = sampleBeats(sequence, p)
    expect(sampleBeats(sequence, p)).toEqual(sample)
    for (const beat of sequence.beats) {
      expect(sample[beat.id]).toBeGreaterThanOrEqual(0); expect(sample[beat.id]).toBeLessThanOrEqual(1)
      if (previous) expect(sample[beat.id], `${beat.id} at ${p}`).toBeGreaterThanOrEqual(previous[beat.id])
      if (beat.reveal === 'none') expect(sample[beat.id]).toBe(1)
    }
    previous = sample
  }
  const start = sampleBeats(sequence, 0), end = sampleBeats(sequence, 1)
  for (const beat of sequence.beats) {
    expect(start[beat.id], beat.id).toBe(beat.reveal === 'none' ? 1 : 0)
    expect(end[beat.id], beat.id).toBe(1)
  }
  for (const p of [Number.NaN, Infinity, -Infinity]) expect(Object.values(sampleBeats(sequence, p)).every(value => value === 1)).toBe(true)
  expect(ease(-1)).toBe(0); expect(ease(.5)).toBe(.5); expect(ease(2)).toBe(1)
})

test('the retired homepage entrance leaves nothing behind: no beats, no masks, no boot script', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const hero = home.slice(home.indexOf('class="pc-spiral-band hire'), home.indexOf('class="pc-spiral"'))
  expect(hero.length).toBeGreaterThan(0)
  expect(hero).not.toMatch(/data-beat=|data-reveal=/)
  expect(home).not.toMatch(/data-entrance|pc-threshold/)
})
