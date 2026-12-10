import { chromium } from '@playwright/test'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { parseColour } from '../src/construction/materials'
import { TOLERANCE, VIEW, entranceCamera, frameThreshold, stillSvg } from '../src/construction/threshold'
import { professionalIdentity, tagline } from '../src/content/recruiter'
import { palette, rampAnchors } from './palette'

/**
 * Optional review command (directive v2.1 §7.2, G4): npx tsx scripts/render-cover-candidate.ts
 *
 * Renders a candidate profile cover, 1584 × 396 (4:1), from the same construction as the homepage's Threshold still:
 * the same frame, recipe and token colours, cropped to a band, with the site's own typefaces. It is a candidate for
 * the owner's review, not an approved publication asset, so it writes to private/exports/ (gitignored), never to
 * public/. A second file draws the area a profile photo covers, so the text and the point can be checked against it.
 * The guide is an approximation of current layouts; check the platform's own preview before use.
 */
const W = 1584, H = 396
/** Kept clear of text and of the point: the lower left, where a profile photo sits on wide and narrow layouts. */
const PROTECTED = { x: 0, y: 200, width: 460, height: H - 200 }
/** Where the point lands in the band: on the right, clear of the protected area and of the words. */
const POINT = { x: 1180, y: 210 }
/** The words: top left, above the protected area. */
const WORDS = { x: 64, name: 100, role: 142, line: 177 }

const colour = (value: string) => { const rgb = parseColour(value); if (!rgb) throw new Error(`cover: unreadable colour ${value}`); return rgb }
const ramp = (id: string) => rampAnchors(id).map(colour)
const dark = palette.dark
const frame = frameThreshold(entranceCamera(1), TOLERANCE)
if (!frame.focal) throw new Error('cover: the rest frame has no point')
const still = stillSvg(frame, { mineral: ramp('mineral'), thermal: ramp('thermal'), spectral: ramp('spectral'), ground: colour(dark.paper), dust: colour(palette.material['ramp-silver-3']), bright: colour(palette.material['ramp-silver-5']), point: colour(dark['signal-art']) })

// Scale the still so that, shifted to put the point at POINT, it still covers the whole band; then shift it.
const f = frame.focal
const scale = Math.max(W / VIEW.width, H / VIEW.height, POINT.x / f.x, (W - POINT.x) / (VIEW.width - f.x), POINT.y / f.y, (H - POINT.y) / (VIEW.height - f.y))
const dx = POINT.x - f.x * scale, dy = POINT.y - f.y * scale
const art = still.replace('<svg ', `<svg x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" width="${(VIEW.width * scale).toFixed(1)}" height="${(VIEW.height * scale).toFixed(1)}" `)

const font = async (file: string) => `url(data:font/woff2;base64,${(await readFile(file)).toString('base64')}) format('woff2')`
const [text, head] = await Promise.all([font('node_modules/@fontsource-variable/spline-sans/files/spline-sans-latin-wght-normal.woff2'), font('node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2')])
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const words = (guides: boolean) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <style>
    .name { font: 600 54px 'Montserrat'; fill: ${dark.ink}; letter-spacing: -.01em; }
    .role { font: 500 25px 'Spline Sans'; fill: ${dark.ink}; }
    .line { font: 400 21px 'Spline Sans'; fill: ${dark.muted}; }
    .guide { fill: none; stroke: ${dark['signal-art']}; stroke-width: 2; stroke-dasharray: 8 8; }
  </style>
  <defs><linearGradient id="scrim" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${dark.paper}" stop-opacity=".9"/><stop offset=".62" stop-color="${dark.paper}" stop-opacity=".72"/><stop offset="1" stop-color="${dark.paper}" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="${dark.paper}"/>
  ${art}
  <rect width="900" height="${H}" fill="url(#scrim)"/>
  <text class="name" x="${WORDS.x}" y="${WORDS.name}">Sami Belina</text>
  <text class="role" x="${WORDS.x}" y="${WORDS.role}">${escape(professionalIdentity)}</text>
  <text class="line" x="${WORDS.x}" y="${WORDS.line}">${escape(tagline)}</text>
  ${guides ? `<rect class="guide" x="${PROTECTED.x + 1}" y="${PROTECTED.y}" width="${PROTECTED.width}" height="${PROTECTED.height - 1}"/>` : ''}
</svg>`

await mkdir('private/exports', { recursive: true })
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {})
try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
  for (const guides of [false, true]) {
    await page.setContent(`<html><head><style>@font-face{font-family:'Spline Sans';src:${text};font-weight:300 700}@font-face{font-family:'Montserrat';src:${head};font-weight:100 900}html,body{margin:0;background:${dark.paper}}svg{display:block}</style></head><body>${words(guides)}</body></html>`)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `private/exports/cover-candidate${guides ? '-guides' : ''}.png` })
  }
  await writeFile('private/exports/cover-candidate.svg', words(false))
} finally { await browser.close() }
console.log(`Wrote private/exports/cover-candidate.png, cover-candidate-guides.png and cover-candidate.svg (${W} × ${H}); point at ${POINT.x},${POINT.y}`)
