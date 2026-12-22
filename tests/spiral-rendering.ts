import type { Page } from '@playwright/test'

/**
 * How many pixels two frames differ by. On WebKit the same drawing commands can rasterize a few pixels apart once the
 * canvas has drawn other frames (15 December 2026: identical command streams, 19,731 calls, three pixels apart; the
 * same with the renderer of 5f2e710), so frames are compared by count: the same within SAME pixels, changed beyond it.
 */
export const SAME = 32
export const apart = (page: Page, a: string, b: string) => page.evaluate(async ([a, b]) => {
  const pixels = async (src: string) => {
    const image = new Image(); image.src = src; await image.decode()
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height
    const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, canvas.width, canvas.height).data
  }
  const [p, q] = [await pixels(a), await pixels(b)]
  if (p.length !== q.length) return Number.POSITIVE_INFINITY
  let n = 0
  for (let i = 0; i < p.length; i += 4) if (p[i] !== q[i] || p[i + 1] !== q[i + 1] || p[i + 2] !== q[i + 2]) n++
  return n
}, [a, b] as const)
/**
 * The canvas once the page has settled: a control redraws at once, and React then re-measures the labels after paint
 * and may redraw again. Two animation frames let that land, so a frame is never read between the two.
 */
export const frame = async (page: Page) => {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  return page.locator('.pc-spiral-canvas').evaluate(canvas => (canvas as HTMLCanvasElement).toDataURL())
}
