import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { checkChoreography, ease, sampleBeats, type Choreography } from '../src/construction/choreography'
import { ENTRANCE_FAILSAFE_MS, ENTRANCE_MS, entranceBootScript, heroEntrance } from '../src/design/threshold-entrance'

/**
 * Local choreography (website directive v2.1 §9.3): one progression drives the camera, the material and the text; the
 * sampler is pure and deterministic; a beat names existing content and never adds copy; the settled state is the
 * whole hero. The browser behaviour of the homepage entrance is in tests/construction.spec.ts.
 */
const valid: Choreography = {
  id: 'fixture', kind: 'editorial', trigger: 'optional-entry', restFrameId: 'rest',
  beats: [{ id: 'a', contentIds: ['x'], purpose: '', enter: [0, 0], reveal: 'none' }, { id: 'b', contentIds: ['y'], purpose: '', enter: [.2, .6], reveal: 'mask' }],
  finalContentIds: ['x', 'y'],
}

test('the homepage entrance is a valid choreography, and invalid ones fail closed', () => {
  expect(checkChoreography(heroEntrance)).toEqual([])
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
    const p = i / 200, sample = sampleBeats(heroEntrance, p)
    expect(sampleBeats(heroEntrance, p)).toEqual(sample)
    for (const beat of heroEntrance.beats) {
      expect(sample[beat.id]).toBeGreaterThanOrEqual(0); expect(sample[beat.id]).toBeLessThanOrEqual(1)
      if (previous) expect(sample[beat.id], `${beat.id} at ${p}`).toBeGreaterThanOrEqual(previous[beat.id])
      if (beat.reveal === 'none') expect(sample[beat.id]).toBe(1)
    }
    previous = sample
  }
  const start = sampleBeats(heroEntrance, 0), end = sampleBeats(heroEntrance, 1)
  for (const beat of heroEntrance.beats) {
    expect(start[beat.id], beat.id).toBe(beat.reveal === 'none' ? 1 : 0)
    expect(end[beat.id], beat.id).toBe(1)
  }
  for (const p of [Number.NaN, Infinity, -Infinity]) expect(Object.values(sampleBeats(heroEntrance, p)).every(value => value === 1)).toBe(true)
  expect(ease(-1)).toBe(0); expect(ease(.5)).toBe(.5); expect(ease(2)).toBe(1)
})

test('the beats name the hero’s existing blocks, in reading order, and the timing is bounded', async () => {
  const home = await readFile('dist/index.html', 'utf8')
  const hero = home.slice(home.indexOf('class="pc-hero'), home.indexOf('class="pc-threshold"'))
  // Every block the entrance shows exists in the prerendered hero, once; the masked ones carry their beat.
  for (const id of heroEntrance.finalContentIds) expect(hero.match(new RegExp(`id="${id}"`, 'g')), id).toHaveLength(1)
  let position = -1
  for (const beat of heroEntrance.beats.filter(beat => beat.reveal !== 'none')) for (const id of beat.contentIds) {
    const tag = hero.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))![0]
    expect(tag, id).toContain(`data-beat="${beat.id}"`)
    expect(tag, id).toContain(`data-reveal="${beat.reveal}"`)
    // Reading order: a later beat never reveals a block above an earlier one.
    expect(hero.indexOf(tag), id).toBeGreaterThan(position)
    position = hero.indexOf(tag)
  }
  // The H1 and the identity are present from the first frame; the work action is operable throughout.
  expect(heroEntrance.beats[0].reveal).toBe('none')
  expect(heroEntrance.beats[0].contentIds).toEqual(['pc-hero-identity', 'index-title'])
  expect(heroEntrance.beats.find(beat => beat.contentIds.includes('pc-hero-work'))!.reveal).toBe('registration')
  // Bounded: one short sequence, and a failsafe well inside it.
  expect(ENTRANCE_MS).toBeLessThanOrEqual(6000)
  expect(ENTRANCE_FAILSAFE_MS).toBeLessThan(ENTRANCE_MS)
  expect(entranceBootScript).not.toMatch(/fetch|XMLHttpRequest|localStorage|document\.cookie/)
})
