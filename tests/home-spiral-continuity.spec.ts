import { drawOrbit, orbitView } from '../src/construction/spiral-orbit'
import { apart, frame as capture, SAME } from './spiral-rendering'
import { expect, test } from '@playwright/test'
import { conditionsFrom } from '../src/construction/living-field'
import { renderSpiral, spiralLenses, spiralModel, spiralPositions, spiralRest, spiralStage, spiralSubject, SPIRAL_DETAIL, TONE, type SpiralDetail, type SpiralSink, type SpiralView } from '../src/construction/living-spiral'
import { workPaths } from '../src/content/capabilities'
import { studyPaths } from '../src/content/field-studies'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { spiralFixtures, spiralPlacements, zoneNames } from '../src/content/living-spiral'

const points = fieldDestinations(9)
const paths = studyPaths(workPaths.flatMap(path => path.slugs.map(slug => ({ slug, path: `/investigations/${slug}/` }))))
const model = spiralModel(spiralSubject({ points, placements: spiralPlacements, relations: statedMemberships(points), paths, zones: zoneNames }))
const home = { ...spiralRest(), inquiry: true, path: paths[0].id }
const stage = spiralStage(350, 430, 'narrow')

// Inspect the drawing calls themselves. A stable canvas element can still switch to the wrong construction.
function frame(view: SpiralView, detail: SpiralDetail = SPIRAL_DETAIL.full) {
  const lines: { tone: number; weight: number; opacity: number; points: number[] }[] = []
  let haze = 0
  const sink: SpiralSink = {
    line(xy, count, tone, weight, opacity) {
      lines.push({ tone, weight, opacity, points: Array.from(xy.subarray(0, count * 2)) })
    },
    haze() { haze++ }, marks() {}, dot() {}, ring() {},
  }
  renderSpiral(model, view, stage, sink, detail)
  return { lines, haze }
}

test('all Home perspectives retain the same optical surface and registered camera', () => {
  const places = spiralPositions(model, home, stage)
  for (const detail of [SPIRAL_DETAIL.full, SPIRAL_DETAIL.light]) {
    const base = frame(home, detail)
    for (const lens of spiralLenses) {
      const view = { ...home, lens }
      const result = frame(view, detail)
      expect(spiralPositions(model, view, stage)).toEqual(places)
      // The earlier construction added ambient and zone glows. The inquiry has only its two lit ends.
      expect(result.haze).toBeLessThanOrEqual(2)
      const threads = result.lines.filter(l => l.tone < TONE.dust)
      expect(threads).toHaveLength(2 * detail.filaments)
      expect(threads[0].points).toEqual(base.lines[0].points)
      expect(threads.at(-1)?.points).toEqual(base.lines[2 * detail.filaments - 1].points)
    }
  }
})

test('the two paths exchange emphasis, time compares actual frames and the opening keeps a reference', () => {
  const turns = (path: string) => frame({ ...home, lens: 'relationships', path }).lines.filter(line => line.tone === TONE.turn)
  const a = turns(paths[0].id), b = turns(paths[1].id)
  expect(a.map(l => l.points)).toEqual(b.map(l => l.points))
  expect(a[0].weight).toBeGreaterThan(a[1].weight)
  expect(b[1].weight).toBeGreaterThan(b[0].weight)
  const old = frame({ ...home, lens: 'time' }).lines.find(l => l.tone < TONE.dust)
  const trail = frame({ ...home, lens: 'time', t: 1.4 }).lines.find(l => l.tone === TONE.silver)
  expect(trail?.points).toEqual(old!.points)
  const original = frame(home).lines.find(l => l.tone === TONE.turn)!
  const changed = frame({ ...home, lens: 'possibilities', opening: 1.45 }).lines
  expect(changed.find(l => l.tone === TONE.turn)?.points).not.toEqual(original.points)
  expect(changed.some(l => l.tone === TONE.measure && l.points.length === original.points.length && l.points.every((v, i) => v === original.points[i]))).toBe(true)
})

test('Home conditions respond to independent changes in temperature, humidity and wind', () => {
  const first = (observation: Parameters<typeof conditionsFrom>[0]) => frame({ ...home, lens: 'conditions', conditions: conditionsFrom(observation) }).lines[0]
  const neutral = first(null)
  expect(first(spiralFixtures.warm.observation).tone).not.toBe(neutral.tone)
  expect(first(spiralFixtures.dry.observation).opacity).toBeLessThan(first(spiralFixtures.humid.observation).opacity)
  expect(first(spiralFixtures.windy.observation).points).not.toEqual(neutral.points)
})

test('the enlarged, paused Home spiral starts on the selected path and restores the same drawing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('http://127.0.0.1:4175/')
  const canvas = page.locator('.hire canvas.pc-spiral-canvas')
  await expect(canvas).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.hire .pc-perspective-trigger').press('Enter')
  await page.locator('.hire [data-view="relationships"]').press('Enter')
  await page.locator('.hire .pc-frame-toggle').press('Enter')
  await expect(page.locator('.hire .pc-spiral-points')).toBeHidden()
  await expect(canvas).toHaveAccessibleName(/reading order/)
  const buttons = page.locator('.hire .pc-spiral-set:not(#spiral-views) button')
  await expect(buttons).toHaveCount(2)
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true')
  const start = await capture(page)
  await buttons.last().press('Enter')
  expect(await apart(page, start, await capture(page))).toBeGreaterThan(SAME)
  await buttons.first().press('Enter')
  expect(await apart(page, start, await capture(page))).toBeLessThanOrEqual(SAME)
  await page.locator('.hire .pc-frame-toggle').press('Enter')
  await expect(page.locator('.hire .pc-spiral-points ol:not([hidden]) a').first()).toBeVisible()
})

test('a destination still explains its sources after the perspective controls close', async ({ page }) => {
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('http://127.0.0.1:4175/')
  const trigger=page.locator('.hire .pc-perspective-trigger')
  await trigger.press('Enter')
  await page.locator('.hire [data-view="knowledge"]').press('Enter')
  await trigger.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded','false')
  const points=page.locator('.hire .pc-spiral-points')
  await points.locator('.pc-spiral-zone').first().press('Enter')
  const destination=points.locator('a:visible').first()
  await destination.focus()
  await expect(destination).toBeFocused()
  await expect(page.locator('.hire .pc-spiral-evidence')).toBeVisible()
})

test('scroll winds the lead into the core without spending more particles or moving a destination', () => {
  const orbit = { progress: 1, speed: 0 }
  const camera = orbitView(home, orbit)
  const untwisted = { ...camera, winding: 0 }
  expect(spiralPositions(model, camera, stage)).toEqual(spiralPositions(model, untwisted, stage))
  const lead = (v: SpiralView) => frame(v).lines.find(l => l.tone === TONE.turn)!.points
  expect(lead(camera).slice(0, 2)).toEqual(lead(untwisted).slice(0, 2))
  expect(lead(camera).slice(-2)).not.toEqual(lead(untwisted).slice(-2))
  expect(orbitView({ ...home, lens: 'relationships' }, orbit).winding).toBe(0)
  for (const detail of [SPIRAL_DETAIL.full, SPIRAL_DETAIL.light]) {
    const particles = (v: SpiralView) => {
      const distances: number[] = []
      const sink: SpiralSink = {
        dot(x, y) { distances.push(Math.hypot(x - stage.cx, y - stage.cy)) },
        line() {}, haze() {}, marks() {}, ring() {},
      }
      drawOrbit(model, v, stage, sink, detail, orbit, new Float64Array(4 * Math.ceil(detail.bed / 3)))
      return distances
    }
    const before = particles(untwisted), after = particles(camera)
    expect(after.length).toBe(before.length)
    const inner = (distance: number) => distance < stage.scale * .45
    expect(after.filter(inner).length).toBeGreaterThan(before.filter(inner).length + after.length * .18)
  }
})
