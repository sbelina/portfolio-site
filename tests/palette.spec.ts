import { expect, test } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { palette } from '../scripts/palette'

/**
 * The design system stays DRY: src/design/tokens.css is the only place a current-edition colour is written,
 * corners and type come from tokens, and the few files that cannot read CSS variables (manifest, meta tags,
 * Worker pages, SVGs) mirror the tokens exactly. src/legacy-tokens.css holds the retired edition's palette once.
 */
const read = (file: string) => readFileSync(file, 'utf8')
const tracked = execFileSync('git', ['ls-files', 'src'], { encoding: 'utf8' }).split('\n').filter(Boolean)
/** Current-edition stylesheets: everything except the tokens themselves and the retired edition's stylesheet. */
const currentCss = tracked.filter(file => file.endsWith('.css') && !['src/design/tokens.css', 'src/legacy-tokens.css', 'src/styles.css'].includes(file))
/** Comments and print rules are not part of the screen palette. */
const screenOnly = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media\s*print\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, '')
const colourLiteral = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(\s*[\d.]/g
/** A pure black shadow tint is not a palette colour. */
const allowed = (literal: string, around: string) => /^rgba?\(\s*0[ ,]+0[ ,]+0/.test(around.slice(around.indexOf(literal)))

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
  return .2126 * r + .7152 * g + .0722 * b
}
const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + .05) / (y + .05) }

test('both surfaces define the same colour roles', () => {
  const roles = ['paper', 'panel', 'panel-2', 'ink', 'muted', 'line', 'soft-line', 'signal', 'signal-art', 'focus', 'unresolved', 'pressure', 'holds', 'inverse', 'sage']
  expect(Object.keys(palette.light).sort()).toEqual([...roles].sort())
  expect(Object.keys(palette.dark).sort()).toEqual([...roles].sort())
})

test('every text role reads at 4.5:1 and every line or mark role at 3:1, on paper, panel and panel-2, in both surfaces', () => {
  for (const [name, surface] of Object.entries({ light: palette.light, dark: palette.dark })) {
    for (const ground of ['paper', 'panel', 'panel-2']) {
      for (const role of ['ink', 'muted', 'signal', 'unresolved', 'pressure', 'holds']) expect(contrast(surface[role], surface[ground]), `${name} ${role} on ${ground}`).toBeGreaterThanOrEqual(4.5)
      for (const role of ['line', 'signal-art', 'focus', 'sage']) expect(contrast(surface[role], surface[ground]), `${name} ${role} on ${ground}`).toBeGreaterThanOrEqual(3)
    }
  }
})

test('the cobalt surface keeps its own roles readable: text at 4.5:1, lines and marks at 3:1', () => {
  // The turn colour carries short bold labels in the Claims lenses as well as marks, so it is held to the text bar.
  const { material } = palette
  for (const role of ['on-cobalt', 'on-cobalt-muted', 'on-cobalt-turn']) expect(contrast(material[role], material.cobalt), `${role} on cobalt`).toBeGreaterThanOrEqual(4.5)
  expect(contrast(material['on-cobalt-line'], material.cobalt), 'on-cobalt-line on cobalt').toBeGreaterThanOrEqual(3)
  expect(contrast(material['on-cobalt'], material['cobalt-deep']), 'on-cobalt on cobalt-deep').toBeGreaterThanOrEqual(4.5)
})

test('no current-edition stylesheet writes a colour of its own', () => {
  const found: string[] = []
  for (const file of currentCss) {
    const css = screenOnly(read(file))
    for (const match of css.matchAll(colourLiteral)) if (!allowed(match[0], css.slice(match.index!, match.index! + 40))) found.push(`${file}: ${css.slice(match.index!, match.index! + 40)}`)
  }
  expect(found).toEqual([])
})

test('no var() fallback repeats a colour value, anywhere in the source', () => {
  const found = tracked.filter(file => /\.(css|tsx?)$/.test(file) && !['src/App.tsx', 'src/data.ts'].includes(file))
    .flatMap(file => [...read(file).matchAll(/var\(--[\w-]+\s*,\s*(?:#|rgba?\(|hsla?\()/g)].map(match => `${file}: ${match[0]}`))
  expect(found).toEqual([])
})

test('components and scripts take colours from the tokens, not hex literals', () => {
  const code = [...tracked.filter(file => /\.tsx?$/.test(file) && !['src/App.tsx', 'src/data.ts'].includes(file)), 'scripts/prerender.tsx', 'scripts/render-case-previews.ts', 'scripts/render-icons.ts', 'scripts/render-social-preview.ts', 'scripts/render-cover-candidate.ts']
  const found = code.flatMap(file => [...read(file).matchAll(/["'`]#[0-9a-fA-F]{3,8}["'`]|fill(?:Style)?\s*[:=]\s*["'`]#[0-9a-fA-F]{3,8}/g)].map(match => `${file}: ${match[0]}`))
  expect(found).toEqual([])
})

test('files that cannot read CSS variables mirror the tokens exactly', () => {
  const { light, legacy } = palette
  for (const file of ['index.html', 'foundation.html', 'edge-case.html', 'reading.html']) expect(read(file), file).toContain(`<meta name="theme-color" content="${light.paper}"`)
  expect(read('hidden-work.html')).toContain(`<meta name="theme-color" content="${legacy.paper}"`)
  const manifest = JSON.parse(read('public/site.webmanifest'))
  expect([manifest.background_color, manifest.theme_color]).toEqual([light.paper, light.paper])
  const favicon = read('public/favicon.svg')
  expect(favicon).toContain(`fill="${light.paper}"`); expect(favicon).toContain(`fill="${light.signal}"`)
  const preview = read('public/social-preview.svg')
  for (const [role, rule] of [['paper', 'fill'], ['ink', 'fill'], ['muted', 'fill'], ['signal', 'fill'], ['line', 'stroke']] as const) expect(preview).toContain(`.${role} { ${rule}: ${light[role]} }`)
  expect(read('worker/index.ts')).toContain(`color:${light.ink};background:${light.paper}}a{color:${light.signal}}`)
  const notes = read('thoughts/public-page.ts')
  for (const role of ['paper', 'panel', 'ink', 'muted', 'line', 'soft-line', 'signal', 'focus']) expect(notes, `field notes --${role}`).toContain(`--${role}:${light[role]};`)
})

test('the built pages give the browser toolbar the page’s own ground', () => {
  expect(read('dist/system/index.html')).toContain(`<meta name="theme-color" content="${palette.light.paper}"`)
  for (const file of ['dist/index.html', 'dist/about/index.html', 'dist/investigations/index.html', 'dist/investigations/claims-operations/index.html']) {
    expect(read(file), file).toContain(`<meta name="theme-color" content="${palette.dark.paper}"`)
  }
})

test('type and corners come from tokens in current-edition stylesheets', () => {
  const fonts: string[] = [], corners: string[] = []
  for (const file of currentCss.filter(file => !file.startsWith('src/play/'))) {
    const css = screenOnly(read(file))
    for (const [, value] of css.matchAll(/font-family:\s*([^;}]+)/g)) if (!/^(var\(--(font-main|font-second|serif)\)|inherit)\s*(!important)?$/.test(value.trim())) fonts.push(`${file}: ${value.trim()}`)
    for (const [, value] of css.matchAll(/font:\s*([^;}]+)/g)) if (/serif|monospace|Georgia|Arial|Helvetica|system-ui/.test(value) && !/var\(--/.test(value)) fonts.push(`${file}: font: ${value.trim()}`)
    for (const [, value] of css.matchAll(/border-radius:\s*([^;}]+)/g)) if (!/^(var\(--radius\)|50%|0|inherit)$/.test(value.trim())) corners.push(`${file}: ${value.trim()}`)
  }
  expect(fonts).toEqual([])
  expect(corners).toEqual([])
})

test('pages built outside the bundle (Atlas, Inquiries) load the site’s own font files', () => {
  const emitted = new Set(execFileSync('ls', ['dist/assets'], { encoding: 'utf8' }).split('\n'))
  for (const file of ['dist/lab/atlas/index.html', 'dist/lab/atlas/text/index.html', 'dist/lab/atlas/inquiries/index.html']) {
    const html = read(file)
    for (const family of ['Spline Sans Variable', 'Montserrat Variable']) expect(html, `${file}: ${family}`).toContain(`font-family: '${family}'`)
    const urls = [...html.matchAll(/url\(\/assets\/([^)]+\.woff2)\)/g)].map(match => match[1])
    expect(urls.length, file).toBeGreaterThanOrEqual(7)
    for (const url of urls) expect(emitted.has(url), `${file}: ${url} is a file the build emitted`).toBe(true)
    expect(html, file).toMatch(/<link rel="preload" href="\/assets\/spline-sans-latin-wght-normal-[^"]+\.woff2" as="font"/)
  }
})
