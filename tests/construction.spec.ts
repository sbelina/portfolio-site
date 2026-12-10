import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFile, stat } from 'node:fs/promises'
import { helixPoint, helixSubject, orthographic, orbitCamera, projectCamera, specimen5, toCamera } from '../src/construction/helix'
import { contour, makeField, sampleField, type Grid } from '../src/construction/fields'
import { developField, mapScalar, parseColour, rampLut, ramps, toOklab, type RampId, type ScalarBinding } from '../src/construction/materials'
import { checkFrames, revisionOf, type Frame } from '../src/construction/model'
import { setbackPath, setbackSteps } from '../src/construction/deco'
import { VIEW, entranceCamera, frameThreshold, samiPoint, thresholdSubject, withdrawal, withdrawalCamera } from '../src/construction/threshold'
import { thresholdMotionQuery, thresholdStillPath } from '../src/design/Threshold'
import { claimsLenses, lensFrame, stageId } from '../src/content/case-lenses'
import { caseRoles } from '../src/content/case-roles'
import { rampAnchors } from '../scripts/palette'

/**
 * The construction architecture (handoff PC-BA-01, gates G1–G2): one persistent subject, many frames; material
 * development never changes the analytical values; interventions stay distinguishable; the homepage figure is a
 * still first and a renderer only where the motion gate allows; the Claims lenses point only at released stages.
 * Acceptance checks A01–A05 are the handoff's own; the browser checks run against the production build (dist).
 */
const origin = 'http://127.0.0.1:4175'
const close = (a: number, b: number, tolerance = 1e-9) => Math.abs(a - b) <= tolerance

test.describe('A01 · subjects keep their identity across frames', () => {
  test('the helix family has stable ids and one revision, whatever the projection', () => {
    const subject = helixSubject(specimen5)
    expect(subject.trajectories.map(item => item.id)).toEqual(Array.from({ length: specimen5.count }, (_, i) => `h${i}`))
    expect(subject.ref.revision).toBe(revisionOf(specimen5))
    expect(helixSubject(specimen5).ref.revision).toBe(subject.ref.revision)
    // A projection reads the subject; it never writes to it.
    const before = JSON.stringify(subject.trajectories[3].points)
    for (const theta of [0, Math.PI / 4, Math.PI / 2]) subject.trajectories[3].points.forEach(point => orthographic(point, theta))
    expect(JSON.stringify(subject.trajectories[3].points)).toBe(before)
    // A model change is a new revision, never a silent edit.
    expect(helixSubject({ ...specimen5, count: 5 }).ref.revision).not.toBe(subject.ref.revision)
  })

  test('the projections are exact: at 0° every trajectory is a circle of its radius; at 90° depth becomes width', () => {
    for (const i of [0, 7, 23]) for (const t of [0, 1.3, 4.1, 9]) {
      const p = helixPoint(specimen5, i, t), r = specimen5.r0 + i * specimen5.dr
      const front = orthographic(p, 0), side = orthographic(p, Math.PI / 2)
      expect(close(Math.hypot(front.u, front.v), r, 1e-9)).toBe(true)
      expect(close(side.u, p.z, 1e-9)).toBe(true)
      expect(close(side.v, r * Math.sin(t + i * specimen5.dphi), 1e-9)).toBe(true)
    }
  })

  test('the perspective camera agrees with the orthographic basis and clips behind the near plane', () => {
    const camera = orbitCamera(Math.PI / 3, 200, 2)
    const p = { x: 10, y: 4, z: -6 }
    const c = toCamera(p, camera)
    const o = orthographic(p, Math.PI / 3)
    // Camera space right/up match the orthographic u/v for the same angle (no mirrored image).
    expect(close(c.x, o.u, 1e-9)).toBe(true)
    expect(close(c.y, o.v, 1e-9)).toBe(true)
    expect(projectCamera({ x: 1, y: 1, z: camera.near / 2 }, camera)).toBeNull()
  })

  test('the Threshold figure is one subject at one revision from the far frame to the rest frame', () => {
    const far = frameThreshold(entranceCamera(0)), rest = frameThreshold(entranceCamera(1))
    expect(far.revision).toBe(thresholdSubject.ref.revision)
    expect(rest.revision).toBe(far.revision)
    expect(entranceCamera(-1)).toEqual(entranceCamera(0))
    expect(entranceCamera(2)).toEqual(entranceCamera(1))
    // A broken clock can only show the rest frame.
    expect(entranceCamera(Number.NaN)).toEqual(entranceCamera(1))
    // The reversed withdrawal path stays only as a historical comparison study (directive v2.1 §6.4).
    expect(withdrawal.opening.theta).not.toBe(withdrawal.withdrawn.theta)
    expect(frameThreshold(withdrawalCamera(0)).revision).toBe(far.revision)
    // Every chunk belongs to a trajectory the subject has.
    const ids = new Set(thresholdSubject.helix.trajectories.map(item => item.id))
    expect(far.chunks.length).toBeGreaterThan(0)
    for (const chunk of far.chunks) expect(ids.has(chunk.id.split('-')[0]), chunk.id).toBe(true)
  })

  test('the approach keeps the registered point in view, in front of the camera, and arrives at it', () => {
    // Sami is the point (directive v2.1 §6): a fixed position on trajectory h8 of the family, never a new geometry.
    expect(samiPoint.trajectoryId).toBe('h8')
    expect(thresholdSubject.point.position).toEqual(samiPoint.position)
    let previous = Infinity
    for (let i = 0; i <= 40; i++) {
      const p = i / 40, camera = entranceCamera(p), focal = frameThreshold(camera).focal
      expect(focal, `point visible at p=${p}`).not.toBeNull()
      expect(focal!.depth, `in front of the near plane at p=${p}`).toBeGreaterThan(camera.near)
      expect(focal!.x).toBeGreaterThan(0); expect(focal!.x).toBeLessThan(VIEW.width)
      expect(focal!.y).toBeGreaterThan(0); expect(focal!.y).toBeLessThan(VIEW.height)
      // The camera only ever approaches.
      expect(focal!.depth, `monotonic approach at p=${p}`).toBeLessThanOrEqual(previous + 1e-9)
      previous = focal!.depth
    }
    const target = entranceCamera(1).target
    expect(Math.hypot(target.x - samiPoint.position.x, target.y - samiPoint.position.y, target.z - samiPoint.position.z)).toBeLessThan(1e-9)
  })
})

test.describe('A02 · analytical relationships are exact and bounded', () => {
  const A = { id: 'A', x: -70, y: 0 }, B = { id: 'B', x: 70, y: 0 }
  test('conic fields keep their invariants', () => {
    const sum = makeField({ recipe: 'conic-sum', A, B }), difference = makeField({ recipe: 'conic-difference', A, B })
    // On the segment between the foci the summed distance is the focal distance; on the bisector the difference is 0.
    for (const x of [-60, -10, 0, 33]) expect(close(sum.evaluate(x, 0), 140, 1e-9)).toBe(true)
    for (const y of [-50, 0, 80]) expect(close(difference.evaluate(0, y), 0, 1e-9)).toBe(true)
    for (const [x, y] of [[5, 9], [-80, 30], [200, -1]]) expect(Math.abs(difference.evaluate(x, y))).toBeLessThanOrEqual(140 + 1e-9)
  })

  test('interference intensity stays in [0, 1] and is 1 on the bisector', () => {
    const field = makeField({ recipe: 'interference', A: { id: 'A', x: -45, y: 0 }, B: { id: 'B', x: 45, y: 0 }, k: .3 })
    const grid: Grid = { x0: -160, x1: 160, y0: -100, y1: 100, cols: 81, rows: 51 }
    const samples = sampleField(field, grid)
    for (const value of samples) { expect(value).toBeGreaterThanOrEqual(0); expect(value).toBeLessThanOrEqual(1) }
    for (const y of [-90, 0, 45]) expect(close(field.evaluate(0, y), 1, 1e-12)).toBe(true)
    expect(contour(samples, grid, .5).length).toBeGreaterThan(0)
    expect(() => makeField({ recipe: 'interference', A, B, k: 0 })).toThrow()
  })

  test('changing frequency is a model change: a new revision, and the baseline samples are untouched', () => {
    const grid: Grid = { x0: -160, x1: 160, y0: -100, y1: 100, cols: 41, rows: 26 }
    const base = makeField({ recipe: 'interference', A, B, k: .3 }), changed = makeField({ recipe: 'interference', A, B, k: .45 })
    const samples = sampleField(base, grid), copy = Float32Array.from(samples)
    sampleField(changed, grid)
    expect(changed.revision).not.toBe(base.revision)
    expect(Array.from(samples)).toEqual(Array.from(copy))
  })
})

test.describe('A03 · material development never changes analytical meaning', () => {
  const grid: Grid = { x0: -160, x1: 160, y0: -100, y1: 100, cols: 41, rows: 26 }
  const anchors = (id: RampId) => rampAnchors(id).map(value => parseColour(value)!)

  test('a ramp change re-develops pixels from the same samples', () => {
    const field = makeField({ recipe: 'interference', A: { id: 'A', x: -45, y: 0 }, B: { id: 'B', x: 45, y: 0 }, k: .3 })
    const samples = sampleField(field, grid), copy = Float32Array.from(samples)
    const binding = (rampId: RampId): ScalarBinding => ({ rampId, domain: [0, 1], units: 'normalized intensity', clamp: false })
    const silver = developField(samples, binding('silver'), rampLut(anchors('silver')))
    const thermal = developField(samples, binding('thermal'), rampLut(anchors('thermal')))
    expect(Array.from(samples)).toEqual(Array.from(copy))
    expect(Buffer.from(silver).equals(Buffer.from(thermal))).toBe(false)
  })

  test('missing and out-of-range values are reported, never coloured as data', () => {
    const binding: ScalarBinding = { rampId: 'silver', domain: [0, 1], units: 'u', clamp: false }
    expect(mapScalar(NaN, binding).status).toBe('missing')
    expect(mapScalar(-.1, binding).status).toBe('below')
    expect(mapScalar(1.2, binding)).toEqual({ t: NaN, status: 'above' })
    expect(mapScalar(1.2, { ...binding, clamp: true })).toEqual({ t: 1, status: 'above' })
    const pixels = developField(Float32Array.from([NaN, .5]), binding, rampLut(anchors('silver')))
    expect(pixels[3]).toBe(0)
    expect(pixels[7]).toBe(255)
  })

  test('sequential ramps rise in lightness at every anchor; spectral and thermal are flagged as artistic', () => {
    for (const ramp of Object.values(ramps)) {
      const colours = anchors(ramp.id)
      expect(colours, ramp.id).toHaveLength(ramp.anchors)
      if (ramp.kind !== 'sequential') continue
      const L = colours.map(colour => toOklab(colour)[0])
      for (let i = 1; i < L.length; i++) expect(L[i], `${ramp.id} ${i}`).toBeGreaterThan(L[i - 1])
    }
    expect(ramps.spectral.kind).toBe('artistic')
    expect(ramps.thermal.kind).toBe('artistic')
    expect(ramps.thermal.note).toContain('Not a temperature')
  })
})

test.describe('A04 · frames say what they change, and interventions say so', () => {
  const subject = { id: 's', revision: 'abcd1234', evidenceKind: 'schematic' as const, sourceIds: [] }
  const frame = (patch: Partial<Frame> = {}): Frame => ({ id: 'f', question: 'What does this frame show?', proposition: 'One idea, stated plainly.', operation: 'projection', subject, invariantIds: ['a'], changed: ['The viewpoint'], omitted: ['Depth'], textEquivalent: 'A text version of the frame.', caveat: 'Schematic, not data.', ...patch })

  test('a valid sequence passes; a mixed revision, unknown invariant or duplicate id fails closed', () => {
    expect(checkFrames([frame(), frame({ id: 'g' })], new Set(['a']))).toEqual([])
    expect(checkFrames([frame(), frame({ id: 'g', subject: { ...subject, revision: 'ffff0000' } })], new Set(['a'])).join()).toContain('different subject')
    expect(checkFrames([frame({ invariantIds: ['zzz'] })], new Set(['a'])).join()).toContain('not in the subject')
    expect(checkFrames([frame(), frame()], new Set(['a'])).join()).toContain('duplicate')
    expect(checkFrames([frame({ operation: 'intervention', caveat: 'Schematic, not data.' })], new Set(['a'])).join()).toContain('intervention')
    expect(checkFrames([frame({ operation: 'intervention', caveat: 'A hypothetical change to the modelled conditions.' })], new Set(['a']))).toEqual([])
  })

  test('the Claims lenses are valid frames, never interventions, and carry no figures', () => {
    const ids = new Set(['total-loss', 'mailed-back', 'paid', 'salvage-review', 'rework'])
    expect(checkFrames(claimsLenses.lenses.map(lens => lensFrame(lens, subject)), ids)).toEqual([])
    for (const lens of claimsLenses.lenses) {
      expect(lens.operation).not.toBe('intervention')
      expect(lens.focus.every(label => ids.has(stageId(label))), lens.id).toBe(true)
      // No counts, rates or durations: the only numeral allowed is the lens's own position in the text version.
      const text = [lens.question, lens.proposition, lens.textEquivalent.replace(/^Lens \d, /, ''), lens.caveat, ...lens.changed, ...lens.omitted].join(' ')
      expect(text, lens.id).not.toMatch(/\d/)
    }
    expect([claimsLenses.intro, claimsLenses.caveat, claimsLenses.next].join(' ')).not.toMatch(/\d/)
  })

  test('the role map separates contribution from decision authority and marks one row as mine', () => {
    const roles = caseRoles['claims-operations']
    expect(roles.filter(role => role.mine)).toHaveLength(1)
    expect(roles.find(role => role.who === 'Management')?.decided).toContain('verify before paying')
    expect(roles.find(role => role.who === 'The salvage partner')?.decided).toContain('sufficient')
    expect(roles.find(role => role.who === 'Adjusters')?.decided).toContain('Release payment')
    expect(roles.find(role => role.mine)?.decided).toContain('didn’t own the decision')
    expect(roles.map(role => role.contributed + (role.decided ?? '')).join(' ')).not.toMatch(/\d/)
  })
})

test.describe('A05 · Deco rhythm is governed by ratio', () => {
  test('setback steps diminish by the stated ratio and the path is closed to the frame', () => {
    const steps = setbackSteps(4, 22)
    for (let i = 1; i < steps.length; i++) expect(close(steps[i] / steps[i - 1], .618, 1e-12)).toBe(true)
    expect(setbackPath({ x: 1, y: 1, width: 150, height: 150 }, 3, 22)).toMatch(/^M/)
  })
})

test('the construction specimens on /system/ read without JavaScript and keep the subject when only the material changes', async ({ browser }) => {
  const html = await readFile('dist/system/index.html', 'utf8')
  for (const id of ['construction', 'specimen-helix', 'specimen-conic', 'specimen-interference', 'specimen-deco', 'specimen-surface']) expect(html, id).toContain(`id="${id}"`)
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  try {
    const page = await context.newPage()
    await page.goto(`${origin}/system/#construction`)
    const specimen = page.locator('#specimen-interference')
    await expect(specimen.locator('canvas')).toHaveCount(1)
    const revision = await specimen.getAttribute('data-revision'), checksum = await specimen.getAttribute('data-checksum')
    await specimen.getByLabel('Thermal-inspired').check()
    await expect(specimen).toHaveAttribute('data-ramp', 'thermal')
    expect(await specimen.getAttribute('data-checksum')).toBe(checksum)
    expect(await specimen.getAttribute('data-revision')).toBe(revision)
    await specimen.getByRole('slider').fill('20')
    await expect(specimen).not.toHaveAttribute('data-revision', revision!)
    await expect(specimen).not.toHaveAttribute('data-checksum', checksum!)
  } finally { await context.close() }
})

test.describe('the homepage Threshold entrance', () => {
  const alt = 'Forty-two helical lines seen from above at an angle, receding toward a lit opening, with one orange point among them.'
  /** A hero block's mask, as computed: none when the block is fully shown. */
  const mask = (page: import('@playwright/test').Page, id: string) => page.locator(`#${id}`).evaluate(element => getComputedStyle(element).clipPath)
  /**
   * Paces the page's animation frames on a fixed clock: each new frame advances `stepMs` of page time, however long it
   * really took; with `holdAt`, the clock stops once the entrance has reached that progress (frames keep coming, time
   * stands still, nothing new is drawn). The controller and renderer run unchanged; only the timestamps they read are
   * fixed, so how many frames the entrance takes, and where it is when an input lands, do not depend on the machine.
   */
  const paceFrames = (page: import('@playwright/test').Page, stepMs: number, holdAt = 2) => page.addInitScript(([step, hold]) => {
    const original = window.requestAnimationFrame.bind(window)
    let real = -1, paced = 0
    const held = () => Number(document.querySelector<HTMLElement>('.pc-threshold')?.dataset.progress ?? 0) >= hold
    window.requestAnimationFrame = callback => original(time => { if (time !== real) { real = time; if (!held()) paced += step } callback(paced) })
  }, [stepMs, holdAt] as const)
  /**
   * Simulates a device for the frame budget, which reads real time (performance.now): frames `intervalMs` apart, each
   * drawing taking `drawMs` (the renderer saves its context once per drawing). The page's clock moves only by these
   * amounts, so what the budget decides depends on the simulated device, never on how loaded this machine is. Added
   * after paceFrames, it counts the paced frames; added before, the real ones (which go on while a paced clock is held).
   */
  const simulateDevice = (page: import('@playwright/test').Page, intervalMs: number, drawMs: number) => page.addInitScript(([interval, draw]) => {
    const original = window.requestAnimationFrame.bind(window)
    let now = 0, last = -1
    window.requestAnimationFrame = callback => original(time => { if (time !== last) { last = time; now += interval - draw } callback(time) })
    Object.defineProperty(performance, 'now', { configurable: true, value: () => now })
    const save = CanvasRenderingContext2D.prototype.save
    CanvasRenderingContext2D.prototype.save = function () { now += draw; return save.call(this) }
  }, [intervalMs, drawMs] as const)
  /**
   * Where a machine cannot draw the entrance within the frame budget, the entrance gives way, as designed: headless
   * WebKit always (it paints the canvas in software on its main thread, measured at 60 to 230 ms a frame), and any
   * engine on a loaded machine (CI's Chromium has, once). Checks of the full run then do not apply on that run. That a
   * machine which keeps up always gets the entrance is checked on every engine with frames made to look fast.
   */
  const skipIfGaveWay = async (figure: import('@playwright/test').Locator, browserName: string) => {
    if (await figure.getAttribute('data-entrance') !== 'failed') return
    expect(await figure.getAttribute('data-cause'), 'the only failure here is the frame budget').toBe('frame-budget')
    test.skip(true, `${browserName} could not draw the entrance within the frame budget on this machine, so it gave way (as designed)`)
  }

  test('ships as a still rest frame: an image with alt text, an honest caption, no renderer in the page, and the boot script in the head', async () => {
    const home = await readFile('dist/index.html', 'utf8')
    expect(home).toContain(`src="${thresholdStillPath}"`)
    expect(thresholdStillPath).toBe('/art/threshold-rest.svg')
    expect(home).toContain(`alt="${alt}"`)
    expect(home).toContain('a geometric study, not data')
    expect(home).not.toMatch(/<canvas[^>]*pc-threshold/)
    // The eligibility check runs before first paint; it only ever marks the page pending, never hides it for good.
    const head = home.slice(0, home.indexOf('</head>'))
    expect(head).toContain("setAttribute('data-entrance','pending')")
    expect(head).toContain('k="pc-threshold-entrance"')
    expect(head).toContain('sessionStorage.getItem(k)')
    expect(head).toContain("removeAttribute('data-entrance')")
    const still = await readFile(`dist${thresholdStillPath}`, 'utf8')
    expect(still).toMatch(/^<svg/)
    expect(still).toContain('data-focal="sami-point"')
    expect(still).not.toMatch(/<script|on[a-z]+=|href="http/i)
    expect((await stat(`dist${thresholdStillPath}`)).size).toBeLessThan(400_000)
  })

  test('the motion gate fails closed: only wide screens without reduced motion run the entrance, once', async ({ browser }) => {
    expect(thresholdMotionQuery).toBe('(width > 961px) and (prefers-reduced-motion: no-preference)')
    for (const [width, motion, eligible] of [[960, 'no-preference', false], [961, 'no-preference', false], [962, 'no-preference', true], [1440, 'no-preference', true], [1440, 'reduce', false]] as const) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: motion })
      try {
        const page = await context.newPage()
        const loaded: string[] = []
        page.on('request', request => { if (/threshold-canvas/.test(request.url())) loaded.push(request.url()) })
        await page.goto(`${origin}/`)
        const figure = page.locator('.pc-threshold')
        if (eligible) {
          await expect(figure, `${width} ${motion}`).toHaveAttribute('data-entrance', /running|settled|failed/)
          // It runs to rest, or gives way on a machine too slow to draw it (see skipIfGaveWay).
          await expect(figure).toHaveAttribute('data-entrance', /^(settled|failed)$/, { timeout: 12_000 })
          if (await figure.getAttribute('data-entrance') === 'failed') expect(await figure.getAttribute('data-cause')).toBe('frame-budget')
          expect(loaded.length, 'the renderer loads on demand').toBeGreaterThan(0)
        } else {
          await expect(figure, `${width} ${motion}`).toHaveAttribute('data-entrance', 'none')
          expect(loaded, `${width} ${motion}: no renderer on the still path`).toEqual([])
        }
        // At rest the still is the figure, every block is fully shown and nothing is pending.
        await expect(figure).toHaveAttribute('data-mode', 'still')
        await expect(figure.locator('.pc-threshold-still')).toBeVisible()
        await expect(figure.locator('canvas')).toHaveCount(0)
        expect(await page.evaluate(() => document.documentElement.hasAttribute('data-entrance'))).toBe(false)
        for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), `${width} ${id}`).toBe('none')
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width)).toBe(true)
        // Never again in this tab: not on reload.
        await page.reload()
        await expect(figure).toHaveAttribute('data-entrance', 'none')
      } finally { await context.close() }
    }
  })

  test('A09 · fractional widths: just above 961px is eligible, 961px and below never are', async ({ browser }) => {
    // Playwright viewports are whole pixels, so the query is evaluated inside iframes whose widths are fractional.
    const context = await browser.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      const matches = await page.evaluate(async query => {
        const out: Record<string, boolean> = {}
        for (const width of [960, 961, 961.5, 962]) {
          const frame = document.createElement('iframe')
          frame.style.cssText = `width:${width}px;height:200px;border:0;position:absolute;left:0;top:0`
          document.body.append(frame)
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          out[width] = frame.contentWindow!.matchMedia(query).matches
          frame.remove()
        }
        return out
      }, thresholdMotionQuery)
      expect(matches).toEqual({ 960: false, 961: false, 961.5: true, 962: true })
    } finally { await context.close() }
  })

  test('A10 · the entrance is cumulative and stops: blocks enter in reading order, stay, and no frame is requested after rest', async ({ browser, browserName }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      // 300 ms of entrance per frame: 16 frames to rest on any machine (a slow headless engine may manage only a few
      // frames a second in real time).
      await paceFrames(page, 300)
      await page.addInitScript(() => {
        const original = window.requestAnimationFrame.bind(window)
        const w = window as unknown as { frames_: number; reveals_: Record<string, number>[] }
        w.frames_ = 0; w.reveals_ = []
        window.requestAnimationFrame = callback => { w.frames_++; return original(time => {
          callback(time)
          w.reveals_.push(Object.fromEntries([...document.querySelectorAll<HTMLElement>('[data-beat]')].map(element => [element.id, Number(element.style.getPropertyValue('--reveal') || 1)])))
        }) }
      })
      await page.goto(`${origin}/`)
      const figure = page.locator('.pc-threshold')
      await expect(figure).toHaveAttribute('data-entrance', /^(settled|failed)$/, { timeout: 20_000 })
      await skipIfGaveWay(figure, browserName)
      const samples = await page.evaluate(() => (window as unknown as { reveals_: Record<string, number>[] }).reveals_.filter(sample => Object.values(sample).some(value => value < 1)))
      expect(samples.length, 'frames sampled while the entrance ran').toBeGreaterThanOrEqual(12)
      const order = ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead', 'pc-hero-work']
      for (const [index, sample] of samples.entries()) {
        // Cumulative: a block never closes again; and an earlier block is always at least as open as a later one.
        if (index) for (const id of order) expect(sample[id], `${id} at frame ${index}`).toBeGreaterThanOrEqual(samples[index - 1][id] - 1e-9)
        for (let k = 1; k < order.length; k++) expect(sample[order[k - 1]]).toBeGreaterThanOrEqual(sample[order[k]])
      }
      const before = await page.evaluate(() => (window as unknown as { frames_: number }).frames_)
      await page.waitForTimeout(1500)
      const idle = await page.evaluate(() => (window as unknown as { frames_: number }).frames_) - before
      expect(idle, 'animation frames requested in 1.5 s after rest').toBeLessThanOrEqual(2)
    } finally { await context.close() }
  })

  test('any input settles it at once, “Show all” does the same, and it never replays on Back', async ({ browser }) => {
    test.setTimeout(75_000) // five fresh pages and a navigation
    // The inputs are checked on a device that keeps up (frames 16 ms apart, drawing free), so the frame budget never
    // gives way here, on any engine or machine: it once did so between two of this test's steps on CI's WebKit, where
    // nothing can tell a give-way from an input. Giving way is checked on its own, on simulated slow devices below.
    // *Show all* is reached two ways. A pointer press on it settles the entrance on the press itself (any press does), so
    // the button is already gone when the pointer is released: nothing moves under the pointer, and the release lands on
    // the still. A whole click is therefore never what a pointer delivers here, and a test click would wait on a button
    // that has gone; the press is pressed and released directly. A click without a press (some assistive technology
    // activates a button that way) reaches the button's own handler.
    for (const how of ['wheel', 'key', 'preference', 'show all: press', 'show all: activate'] as const) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
      try {
        const page = await context.newPage()
        // The input lands mid-reveal on any machine: the entrance clock stops once the purpose line has begun to enter,
        // while the later blocks are still masked, and the entrance keeps running until the input. The device is
        // simulated first, so its clock follows the real frames, which keep coming while the entrance clock stands still.
        await simulateDevice(page, 16, 0)
        await paceFrames(page, 800, .15)
        await page.goto(`${origin}/`)
        const figure = page.locator('.pc-threshold')
        await expect.poll(async () => `${await figure.getAttribute('data-entrance')} ${await figure.getAttribute('data-mode')} ${Number(await figure.getAttribute('data-progress')) >= .15}`, { timeout: 15_000 }).toBe('running live true')
        expect(await mask(page, 'pc-hero-lead'), `${how}: the lead is still masked`).not.toBe('none')
        await expect(figure).toHaveAttribute('data-entrance', 'running')
        if (how === 'wheel') await page.mouse.wheel(0, 40)
        else if (how === 'key') await page.keyboard.press('Shift')
        else if (how === 'preference') await page.emulateMedia({ reducedMotion: 'reduce' })
        else if (how === 'show all: press') {
          const box = await page.getByRole('button', { name: 'Show all' }).boundingBox()
          expect(box, 'Show all is on screen while the entrance runs').not.toBeNull()
          await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2)
          await page.mouse.down()
          await page.mouse.up()
        } else await page.getByRole('button', { name: 'Show all' }).dispatchEvent('click')
        await expect(figure, how).toHaveAttribute('data-entrance', 'skipped')
        expect(await figure.getAttribute('data-cause'), how).toBeNull()
        await expect(figure).toHaveAttribute('data-mode', 'still')
        for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), `${how} ${id}`).toBe('none')
        await expect(page.locator('.pc-hero').getByRole('link', { name: 'See the case studies' })).toBeVisible()
        if (how === 'show all: press') {
          await page.locator('.pc-hero').getByRole('link', { name: 'See the case studies' }).click()
          await page.waitForURL(/\/investigations\/$/)
          await page.goBack()
          // Restored from the back-forward cache it is still at rest; reloaded, the boot script sees a Back.
          await expect(figure).toHaveAttribute('data-entrance', /^(skipped|none)$/)
          expect(await page.evaluate(() => document.documentElement.hasAttribute('data-entrance'))).toBe(false)
          await expect(figure.locator('.pc-threshold-still')).toBeVisible()
        }
      } finally { await context.close() }
    }
  })

  test('on a device that keeps up, the entrance always runs to rest, whatever this machine is', async ({ browser }) => {
    // The guard against a change that makes the entrance give way, or never start, everywhere: it cannot pass by
    // giving way, on any engine.
    test.setTimeout(60_000)
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      const errors: string[] = []
      page.on('pageerror', error => errors.push(error.message))
      await paceFrames(page, 100)
      await simulateDevice(page, 16, 0)
      await page.goto(`${origin}/`)
      const figure = page.locator('.pc-threshold')
      await expect(figure).toHaveAttribute('data-entrance', 'running')
      await expect(figure).toHaveAttribute('data-mode', 'live')
      await expect(figure).toHaveAttribute('data-entrance', 'settled', { timeout: 45_000 })
      expect(await figure.getAttribute('data-cause'), 'it never gave way').toBeNull()
      await expect(figure).toHaveAttribute('data-progress', '1.000')
      await expect(figure).toHaveAttribute('data-mode', 'still')
      for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), id).toBe('none')
      expect(errors).toEqual([])
    } finally { await context.close() }
  })

  test('on a device too slow to draw it, the entrance gives way, soon, and the page rests complete', async ({ browser }) => {
    test.setTimeout(60_000)
    // Slow: 10 frames a second; fewer pixels first, then the still. Very slow: 2 a second; the still at once, before half
    // the entrance (fewer pixels could not catch up, and frames are judged on time as well as count). One stall: a
    // drawing of 400 ms, really held on the main thread; the still at once.
    for (const how of ['slow', 'very slow', 'one stall'] as const) {
      // At density 2, so the first step (fewer pixels) can be taken before the entrance gives way.
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'no-preference' })
      try {
        const page = await context.newPage()
        const errors: string[] = []
        page.on('pageerror', error => errors.push(String(error)))
        await page.addInitScript(() => {
          const widths: number[] = (window as unknown as { widths_: number[] }).widths_ = []
          new MutationObserver(records => { for (const record of records) if (record.target instanceof HTMLCanvasElement) widths.push(record.target.width) }).observe(document, { subtree: true, attributes: true, attributeFilter: ['width'] })
        })
        if (how === 'slow') { await paceFrames(page, 100); await simulateDevice(page, 100, 20) }
        else if (how === 'very slow') { await paceFrames(page, 500); await simulateDevice(page, 500, 50) }
        else await page.addInitScript(() => {
          const save = CanvasRenderingContext2D.prototype.save
          CanvasRenderingContext2D.prototype.save = function () {
            const until = performance.now() + 400
            while (performance.now() < until) { /* busy */ }
            return save.call(this)
          }
        })
        await page.goto(`${origin}/`)
        const figure = page.locator('.pc-threshold')
        await expect(figure, how).toHaveAttribute('data-entrance', 'failed', { timeout: 30_000 })
        expect(await figure.getAttribute('data-cause'), how).toBe('frame-budget')
        await expect(figure).toHaveAttribute('data-mode', 'still')
        await expect(figure.locator('canvas')).toHaveCount(0)
        await expect(figure.locator('.pc-threshold-still')).toBeVisible()
        expect(Number(await figure.getAttribute('data-progress')), `${how}: it gave way before ${how === 'very slow' ? 'half' : 'the end'}`).toBeLessThan(how === 'very slow' ? .5 : 1)
        const widths = await page.evaluate(() => (window as unknown as { widths_: number[] }).widths_)
        if (how === 'slow') expect(widths.at(-1)! / widths[0], 'density lowered from 1.5 to 1 first').toBeCloseTo(1 / 1.5, 2)
        else expect(new Set(widths).size, `${how}: no lowering`).toBe(1)
        for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), `${how} ${id}`).toBe('none')
        await expect(page.locator('.pc-hero').getByRole('link', { name: 'See the case studies' })).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.hasAttribute('data-entrance'))).toBe(false)
        expect(errors).toEqual([])
      } finally { await context.close() }
    }
  })

  test('a link to a section never waits for the entrance', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/#selected-work`)
      await expect(page.locator('.pc-threshold')).toHaveAttribute('data-entrance', 'none')
      expect(await mask(page, 'pc-hero-lead')).toBe('none')
    } finally { await context.close() }
  })

  test('if the renderer cannot load, the page rests complete and nothing breaks', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      const errors: string[] = []
      page.on('pageerror', error => errors.push(String(error)))
      await page.route(/threshold-canvas[^/]*\.js$/, route => route.abort())
      await page.goto(`${origin}/`)
      const figure = page.locator('.pc-threshold')
      await expect(figure).toHaveAttribute('data-entrance', 'failed')
      await expect(figure).toHaveAttribute('data-mode', 'still')
      await expect(figure.locator('.pc-threshold-still')).toBeVisible()
      for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), id).toBe('none')
      expect(errors).toEqual([])
    } finally { await context.close() }
  })

  test('without JavaScript the hero reads completely: words, links and the still', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false, reducedMotion: 'no-preference' })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.locator('.pc-hero').getByRole('link', { name: 'See the case studies' })).toBeVisible()
      await expect(page.getByRole('img', { name: alt })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Show all' })).toHaveCount(0)
      for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), id).toBe('none')
    } finally { await context.close() }
  })

  test('a stalled script cannot hold the words back: the boot script settles on its failsafe, or at once on a press', async ({ browser }) => {
    for (const how of ['failsafe', 'press'] as const) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
      try {
        const page = await context.newPage()
        // The page's modules never arrive; only the inline boot script runs.
        await page.route(/\/assets\/.*\.js$/, route => route.abort())
        await page.addInitScript(() => {
          const seen: [string | null, number][] = (window as unknown as { seen_: [string | null, number][] }).seen_ = []
          new MutationObserver(records => { for (const record of records) if (record.target === document.documentElement) seen.push([document.documentElement.getAttribute('data-entrance'), performance.now()]) }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-entrance'] })
        })
        await page.goto(`${origin}/`)
        if (how === 'press') {
          // A real press at the button: it settles on pointer-down, so the button is gone before Playwright's own
          // hit-target check could run (locator.click would retry forever).
          const box = (await page.getByRole('button', { name: 'Show all' }).boundingBox())!
          await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
        }
        await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute('data-entrance')), { timeout: 5_000 }).toBeNull()
        const seen = await page.evaluate(() => (window as unknown as { seen_: [string | null, number][] }).seen_)
        expect(seen.map(([value]) => value), how).toEqual(['pending', null])
        if (how === 'press') expect(seen[1][1] - seen[0][1], 'settled by the press, before the failsafe').toBeLessThan(2400)
        expect(await page.evaluate(() => sessionStorage.getItem('pc-threshold-entrance')), how).toBe('seen')
        for (const id of ['pc-hero-purpose', 'pc-hero-proof', 'pc-hero-lead']) expect(await mask(page, id), id).toBe('none')
        await expect(page.locator('.pc-threshold-still')).toBeVisible()
        await expect(page.getByRole('button', { name: 'Show all' })).toHaveCount(0)
      } finally { await context.close() }
    }
  })
})

test.describe('the Claims case: three lenses, a role map and a contents rail', () => {
  const claims = `${origin}/investigations/claims-operations/`

  test('without JavaScript all three lenses, the text version and the role map are in the page', async () => {
    const html = await readFile('dist/investigations/claims-operations/index.html', 'utf8')
    expect(html).toContain('id="lenses"')
    expect(html).not.toContain('data-valid="false"')
    expect(html).toContain('data-lens="all"')
    for (const lens of claimsLenses.lenses) expect(html, lens.id).toContain(`id="lens-${lens.id}"`)
    expect(html.match(/class="case-lenses-drawing"/g)).toHaveLength(3)
    expect(html).toContain('Text version')
    // The lenses come before the separately labelled intervention.
    expect(html.indexOf('id="lenses"')).toBeLessThan(html.indexOf('class="checkpoint"'))
    expect(html).toContain('Who did what, and who decided')
    expect(html.match(/<li data-mine="true">/g)).toHaveLength(1)
  })

  test('with JavaScript one figure steps through the lenses, and says what changed each time', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
    try {
      const page = await context.newPage()
      await page.goto(claims)
      const figure = page.locator('#lenses')
      await expect(figure).toHaveAttribute('data-lens', 'delivery')
      const subject = await figure.getAttribute('data-subject')
      const previous = figure.getByRole('button', { name: 'Previous lens' }), next = figure.getByRole('button', { name: 'Next lens' })
      await expect(previous).toBeDisabled()
      await next.click()
      await expect(figure).toHaveAttribute('data-lens', 'verification')
      await expect(figure.getByRole('button', { name: /Verification/ })).toHaveAttribute('aria-pressed', 'true')
      await expect(figure.locator('[aria-live="polite"]')).toContainText('2 of 3 · Verification.')
      await expect(figure.locator('.case-lenses-changed')).toContainText('A second attribute appears')
      await next.click()
      await expect(next).toBeDisabled()
      await expect(figure.getByRole('img')).toHaveAccessibleName(claimsLenses.lenses[2].textEquivalent)
      // The subject never changes between lenses.
      expect(await figure.getAttribute('data-subject')).toBe(subject)
      await figure.getByRole('button', { name: /Delivery/ }).click()
      await expect(figure).toHaveAttribute('data-lens', 'delivery')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    } finally { await context.close() }
  })

  test('the role map opens with the keyboard and links to How I know', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1024, height: 800 } })
    try {
      const page = await context.newPage()
      await page.goto(claims)
      const roles = page.locator('#contribution .case-roles')
      await roles.locator('summary').focus()
      await page.keyboard.press('Enter')
      await expect(roles).toHaveAttribute('open', '')
      await expect(roles.locator('li')).toHaveCount(caseRoles['claims-operations'].length)
      await roles.getByRole('link', { name: 'Source: How I know' }).click()
      await expect(page).toHaveURL(/#how-i-know$/)
    } finally { await context.close() }
  })

  test('on wide screens the contents follow the reader and mark where they are; narrower, they stay in the flow', async ({ browser }) => {
    for (const [width, rail] of [[1440, true], [1024, false]] as const) {
      const context = await browser.newContext({ viewport: { width, height: 900 } })
      try {
        const page = await context.newPage()
        await page.goto(claims)
        const contents = page.locator('.reading-contents')
        expect(await contents.evaluate(element => getComputedStyle(element).position)).toBe(rail ? 'sticky' : 'static')
        await page.locator('#how-i-know').scrollIntoViewIfNeeded()
        await page.mouse.wheel(0, 200)
        await expect(contents.locator('a[aria-current="location"]')).toHaveText('How I know')
        if (rail) {
          const box = (await contents.boundingBox())!, main = (await page.locator('.investigation-narrative').boundingBox())!
          expect(box.y).toBeGreaterThanOrEqual(0)
          expect(box.x + box.width).toBeLessThanOrEqual(main.x)
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      } finally { await context.close() }
    }
  })
})

test('A11 · the new surfaces pass axe at desktop and 320px: hero, specimens, lenses and the open role map', async ({ browser }) => {
  for (const width of [1440, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    try {
      const page = await context.newPage()
      await page.goto(`${origin}/`)
      // At rest: settled, never started, or given way on an engine too slow to draw it (the frame budget).
      await expect(page.locator('.pc-threshold')).toHaveAttribute('data-entrance', /^(settled|none|failed)$/, { timeout: 12_000 })
      expect((await new AxeBuilder({ page }).include('.pc-hero').analyze()).violations, `${width} hero`).toEqual([])
      await page.goto(`${origin}/system/#construction`)
      expect((await new AxeBuilder({ page }).include('#construction').analyze()).violations, `${width} specimens`).toEqual([])
      await page.goto(`${origin}/investigations/claims-operations/`)
      await page.locator('.case-roles summary').click()
      expect((await new AxeBuilder({ page }).include('#lenses').include('#contribution').include('.reading-contents').analyze()).violations, `${width} claims`).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width} reflow`).toBe(true)
    } finally { await context.close() }
  }
})

test('the Claims case and the new surfaces reflow at 320px with text at 200%, with and without JavaScript', async ({ browser }) => {
  for (const javaScriptEnabled of [false, true]) {
    const context = await browser.newContext({ viewport: { width: 320, height: 800 }, hasTouch: true, reducedMotion: 'reduce', javaScriptEnabled })
    try {
      const page = await context.newPage()
      for (const route of ['/', '/system/', '/investigations/claims-operations/']) {
        await page.goto(origin + route)
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} js=${javaScriptEnabled}`).toBe(true)
      }
    } finally { await context.close() }
  }
})
