/**
 * Optional maintenance command: one sharing image per approved case study (1200 × 630), in the site's own
 * palette (read from src/design/tokens.css) and typefaces. Run after a case headline or the palette changes,
 * then commit public/social/*.png:
 *   PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=… npx tsx scripts/render-case-previews.ts
 * The prerender uses an image only when its file exists; otherwise the site-wide preview is used.
 */
import { chromium } from '@playwright/test'
import { mkdir, readFile } from 'node:fs/promises'
import { palette } from './palette'
import { loadApprovedProjection } from './release'
import { caseLabel } from '../src/content/primary-evidence'

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
/** ==turn== in orange, **finding** in bold, *label* plain; the same stress the pages use. */
const stressed = (text: string) => escape(text).replace(/==(.+?)==/g, '<span class="turn">$1</span>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '$1')

const font = async (file: string) => `url(data:font/woff2;base64,${(await readFile(file)).toString('base64')}) format('woff2')`
const [text, head] = await Promise.all([font('node_modules/@fontsource-variable/spline-sans/files/spline-sans-latin-wght-normal.woff2'), font('node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2')])
const c = palette.light

const projection = await loadApprovedProjection()
await mkdir('public/social', { recursive: true })
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {})
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  for (const entry of projection.entries) {
    if (!entry.slug) continue
    await page.setContent(`<!doctype html><html><head><style>
      @font-face { font-family: Text; src: ${text}; font-weight: 300 700; } @font-face { font-family: Head; src: ${head}; font-weight: 100 900; }
      body { margin: 0; width: 1200px; height: 630px; background: ${c.paper}; color: ${c.ink}; font-family: Text, sans-serif; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; padding: 64px 72px; }
      .brand { font-size: 30px; font-weight: 600; } .brand span { color: ${c.signal}; }
      .kicker { margin-top: 28px; font-size: 22px; color: ${c.muted}; }
      h1 { margin: 22px 0 0; font-family: Head, sans-serif; font-size: 70px; line-height: 1.06; letter-spacing: -1.5px; font-weight: 600; max-width: 1020px; }
      .turn { color: ${c.signal}; font-weight: 700; } .rule { width: 96px; height: 6px; background: ${c['signal-art']}; margin-bottom: 22px; }
      .foot { font-size: 22px; color: ${c.muted}; } .foot strong { color: ${c.ink}; }
    </style></head><body>
      <div><div class="brand"><span>*</span> Producing Curiosity</div><div class="kicker">Case study · ${escape(caseLabel(entry.slug) ?? '')}</div><h1>${stressed(entry.title)}</h1></div>
      <div><div class="rule"></div><div class="foot"><strong>Sami Belina</strong> · Human-Centered Research &amp; Evaluation Specialist · producingcuriosity.com</div></div>
    </body></html>`)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `public/social/${entry.slug}.png` })
    console.log(`public/social/${entry.slug}.png`)
  }
} finally { await browser.close() }
