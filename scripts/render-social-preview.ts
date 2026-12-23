import { chromium } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { palette } from './palette'

/**
 * After the production build creates the approved spiral still: npx tsx scripts/render-social-preview.ts
 * Renders public/social-preview.svg to PNG with the live palette (src/design/tokens.css) substituted into
 * its style block and the site's own typefaces embedded, so the PNG never drifts from the design system.
 */
const c = palette.dark
const font = async (file: string) => `url(data:font/woff2;base64,${(await readFile(file)).toString('base64')}) format('woff2')`
const [text, head, headItalic] = await Promise.all([font('node_modules/@fontsource-variable/spline-sans/files/spline-sans-latin-wght-normal.woff2'), font('node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2'), font('node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-italic.woff2')])
const spiral = await readFile('dist/art/spiral/inquiry.svg', 'base64')
const svg = (await readFile('public/social-preview.svg', 'utf8'))
  .replace('/art/spiral/inquiry.svg', 'data:image/svg+xml;base64,' + spiral)
  .replace(/\.paper \{ fill: [^}]+\}/, `.paper { fill: ${c.paper} }`)
  .replace(/\.ink \{ fill: [^}]+\}/, `.ink { fill: ${c.ink} }`)
  .replace(/\.signal \{ fill: [^}]+\}/, `.signal { fill: ${c.signal} }`)
  .replaceAll(/stop-color="[^"]+"/g, `stop-color="${c.paper}"`)
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {})
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(`<html><head><style>@font-face{font-family:'Spline Sans';src:${text};font-weight:300 700}@font-face{font-family:'Montserrat';src:${head};font-weight:100 900}@font-face{font-family:'Montserrat';src:${headItalic};font-weight:100 900;font-style:italic}body{margin:0}svg{display:block}</style></head><body>${svg}</body></html>`)
  await page.evaluate(() => document.fonts.ready)
  const withinCrop = await page.evaluate(() => Array.from(document.querySelectorAll('text')).every(text => {
    const rect = text.getBoundingClientRect()
    return rect.left >= 285 && rect.right <= 915 && rect.top >= 0 && rect.bottom <= 630
  }))
  if (!withinCrop) throw new Error('Home preview exceeds center square')
  await page.screenshot({ path: 'public/social-preview.png' })
} finally { await browser.close() }
