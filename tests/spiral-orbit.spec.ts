import { followScroll } from '../src/construction/follow-scroll'
import { expect, test } from '@playwright/test'
import { spiralPointAt, spiralProjector, spiralRest, spiralStage } from '../src/construction/living-spiral'
import { frameOrbit, heroTravel, orbitProgress, orbitView } from '../src/construction/spiral-orbit'
import { apart, frame, SAME } from './spiral-rendering'

test('the orbit begins on the first desktop scroll and waits for the drawing on phones', () => {
  expect(orbitProgress(270, 520, 900, 0)).toBe(0)
  expect(orbitProgress(240, 520, 900, 30)).toBeGreaterThan(0)
  expect(orbitProgress(680, 260, 844, 10)).toBe(0)
  expect(orbitProgress(320, 260, 844, 370)).toBeCloseTo(.47, 1)
  expect(orbitProgress(-60, 520, 900, 330)).toBe(1)
  expect(orbitProgress(300, 520, 900, -30)).toBe(0)
})

test('the hero opens under its own power, yields to the first scroll and keeps the illuminated surface in frame', () => {
  expect(heroTravel(0, 0)).toBeGreaterThan(0)
  expect(heroTravel(0, 3)).toBeGreaterThan(heroTravel(0, 0))
  expect(heroTravel(0, 3)).toBe(heroTravel(0, 10))
  for (const time of [0, 1, 3, 30]) {
    expect(heroTravel(.1, time)).toBeGreaterThan(heroTravel(0, time))
    expect(heroTravel(1, time)).toBe(1)
  }
  const q = new Float64Array(3), p = new Float64Array(4)
  for (const [width, height] of [[351, 328], [640, 672], [649, 615], [510, 384]]) {
    let margin = Infinity
    for (let i = 0; i <= 40; i++) {
      const progress = i / 40
      const stage = spiralStage(width, height, 'narrow')
      frameOrbit(stage, progress)
      const view = orbitView({ ...spiralRest(), inquiry: true, t: i / 10 }, { progress, speed: 0 })
      const project = spiralProjector(view, stage)
      for (let j = 0; j <= 16; j++) for (let a = 0; a < 32; a++) {
        spiralPointAt(view, j / 16, a * Math.PI / 16, 1, 0, q)
        project(q[0], q[1], q[2], p)
        margin = Math.min(margin, p[0], p[1], width - p[0], height - p[1])
      }
    }
    expect(margin).toBeGreaterThan(4)
  }
})

test('the camera follows at the same rate across refresh rates and unwinds without resetting the visitor’s view', () => {
  const view = { ...spiralRest(), t: 7.25, yaw: .65, inquiry: true }
  const sample = (hz: number) => {
    const orbit = { progress: 0, speed: 0 }
    for (let i = 0; i < hz / 10; i++) followScroll(orbit, 1, 1 / hz)
    return orbit
  }
  const orbit = sample(60)
  expect(orbit.progress).toBeCloseTo(sample(120).progress, 8)
  expect(orbit.speed).toBeGreaterThan(0)
  const camera = orbitView(view, orbit)
  expect(camera.pitch).toBeLessThan(0)
  expect(camera.yaw).toBeGreaterThan(view.yaw)
  expect(camera.t).toBe(view.t)
  for (let i = 0; i < 15; i++) followScroll(orbit, 0, 1 / 60)
  expect(orbit.speed).toBeLessThan(0)
  for (let i = 0; i < 60; i++) followScroll(orbit, 0, 1 / 60)
  expect(orbitView(view, orbit)).toBe(view)
  expect(view.yaw).toBe(.65)
})

test('Home has particles before scrolling, preserves native travel and stops changing the drawing on Pause', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // Frame capture on a busy runner can trip the slow-device stop before
  // the click. Pace the lead-in, then check manual Pause in real time.
  const start = Date.now()
  await page.clock.install({ time: start })
  await page.clock.pauseAt(start + 5000)
  // Count the points drawn in the most recent frame, without exposing test state in the renderer.
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype
    const { arc, fillRect } = proto
    let points = 0
    proto.arc = function (...args) { points++; arc.apply(this, args) }
    proto.fillRect = function (...args) {
      if (this.canvas.matches('.hire canvas') && args[0] === 0 && args[1] === 0) {
        this.canvas.dataset.points = String(points)
        points = 0
      }
      fillRect.apply(this, args)
    }
  })
  await page.goto('http://127.0.0.1:4175/')
  const drawing = page.locator('.hire canvas')
  await expect(drawing).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await page.clock.runFor(80)
  await expect.poll(() => drawing.evaluate(c => Number(c.dataset.points))).toBeGreaterThan(500)
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.evaluate(() => scrollTo({ top: 140, behavior: 'instant' }))
  await page.clock.runFor(160)
  await expect.poll(() => drawing.evaluate(c => Number(c.dataset.points))).toBeGreaterThan(500)
  expect(await page.evaluate(() => scrollY)).toBe(140)
  await page.locator('.hire').getByRole('button', { name: 'Pause', exact: true }).click()
  await expect(page.locator('.hire').getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  await page.clock.resume()
  const still = await frame(page)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  expect(await apart(page, still, await frame(page))).toBeLessThanOrEqual(SAME)
})

test('reduced motion keeps the same drawing through native scroll on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('http://127.0.0.1:4175/')
  await expect(page.locator('.hire canvas')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const still = await frame(page)
  await page.evaluate(() => scrollTo({ top: 390, behavior: 'instant' }))
  expect(await apart(page, still, await frame(page))).toBeLessThanOrEqual(SAME)
})
