/**
 * npm run resume:pdf creates the public derivative locally. Builds verify both the
 * source and the checked-in file without requiring a browser on Cloudflare.
 */
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { recruiterContact } from '../src/content/recruiter'
import { Resume } from '../src/design/Experience'
import { palette } from './palette'
import { siteOrigin } from './seo'

const font = async (name: string) => {
  const path = 'node_modules/@fontsource-variable/' + name + '/files/' + name + '-latin-wght-normal.woff2'
  return 'url(data:font/woff2;base64,' + (await readFile(path)).toString('base64') + ') format("woff2")'
}
const { ink, muted, signal, holds, line } = palette.light
const documentHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Sami Belina — Résumé</title>
<base href="${siteOrigin}/">
<style>
  @font-face { font-family:Spline; font-weight:300 700; src:${await font('spline-sans')}; }
  @font-face { font-family:Montserrat; font-weight:100 900; src:${await font('montserrat')}; }
  @page { size:letter; margin:.5in .6in; }
  * { box-sizing:border-box; margin:0; }
  body { position:relative; font:10.75pt/1.35 Spline; color:${ink}; -webkit-print-color-adjust:exact; }
  a { color:${holds}; text-underline-offset:1.8pt; }
  header,section { display:grid; grid-template-columns:1fr auto; align-items:baseline; gap:0 6pt; }
  header { border-top:2pt solid ${signal}; padding-top:8pt; }
  h1,h2,h3 { font-family:Montserrat; line-height:1.15; }
  h1 { margin:3pt 0 6pt; font-size:26pt; letter-spacing:-.03em; }
  h2 { margin:12pt 0 6pt; padding-top:7pt; border-top:.5pt solid ${line}; font-size:13pt; color:${signal}; }
  h3 { font-size:10.5pt; }
  .pc-kicker { font-weight:600; color:${signal}; }
  .pc-contact-direct { grid-column:2; grid-row:1; }
  h1,header p:last-child,section p:not(.pc-years) { grid-column:1/-1; }
  .pc-resume-download,.pc-resume-contact { display:none; }
  ul { padding-inline-start:14pt; }
  li::marker { color:${signal}; }
  li+li { margin-top:4pt; }
  li a { display:block; width:fit-content; font-size:9.8pt; font-weight:500; }
  section { margin-top:10pt; }
  section p { margin-top:2pt; }
  .pc-years { font-size:10pt; margin:0; color:${muted}; }
  .pc-resume-end { margin-top:12pt; }
  footer { position:absolute; bottom:0; right:0; font-weight:600; }
</style></head>
<body><main>${renderToStaticMarkup(<Resume/>)}</main>
<footer><a href="/">${new URL(siteOrigin).hostname}</a></footer></body></html>`

const output = 'public' + recruiterContact.resumeHref
const manifest = 'scripts/resume-pdf.json'
const digest = (data: string | Buffer) => createHash('sha256').update(data).digest('hex')
const source = digest(documentHtml)
if (process.argv.includes('--write')) {
  const { chromium } = await import('@playwright/test')
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH })
  try {
    const page = await browser.newPage({ offline: true, javaScriptEnabled: false })
    await page.setContent(documentHtml)
    await page.evaluate(() => document.fonts.ready)
    const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true, outline: true, printBackground: true })
    const structure = pdf.toString('latin1')
    if (structure.match(/\/Type \/Page\b/g)?.length !== 1 || !structure.includes('/StructTreeRoot')) {
      throw new Error('Review the public résumé layout. Expected one tagged page.')
    }
    await mkdir(dirname(output), { recursive: true })
    await writeFile(output, pdf)
    await writeFile(manifest, JSON.stringify({ source, pdf: digest(pdf) }, null, 2) + '\n')
  } finally {
    await browser.close()
  }
} else {
  const expected = JSON.parse(await readFile(manifest, 'utf8'))
  if (source !== expected.source || digest(await readFile(output)) !== expected.pdf) {
    throw new Error('Public résumé changed. Run npm run resume:pdf and review the PDF before release.')
  }
}
