/**
 * @font-face rules for pages built outside the Vite bundle (the Atlas and Inquiry Space), pointing at the
 * very files Vite already emitted for the main site, so every page shares one cached copy of each font.
 * The rules come from the Fontsource packages that src/design/foundation.css imports; nothing is copied
 * or hard-coded here.
 */
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { publicPath } from '../src/public-path'

const families = ['spline-sans', 'montserrat'] as const

export async function siteFontFaces(output: string) {
  const emitted = (await readdir(path.join(output, 'assets'))).filter(file => file.endsWith('.woff2'))
  const rules = await Promise.all(families.map(async family => {
    const css = await readFile(`node_modules/@fontsource-variable/${family}/index.css`, 'utf8')
    return css.replace(/url\(\.\/files\/([\w-]+)\.woff2\)/g, (_, name: string) => {
      const file = emitted.find(candidate => candidate.startsWith(`${name}-`))
      if (!file) throw new Error(`fonts: the site build emitted no file for ${name}; is ${family} still imported by foundation.css?`)
      return `url(${publicPath(`/assets/${file}`)})`
    })
  }))
  return rules.join('\n')
}

/** Preload the Latin faces the pages use first, so text does not reflow when the font arrives. */
export async function siteFontPreloads(output: string) {
  const emitted = (await readdir(path.join(output, 'assets'))).filter(file => file.endsWith('.woff2'))
  return families.map(family => emitted.find(file => file.startsWith(`${family}-latin-wght-normal-`))).filter((file): file is string => !!file).map(file => publicPath(`/assets/${file}`))
}

/** The homepage H1 sets its problem phrase in Montserrat's italic; preload it there so the headline does not reflow. */
export async function headlineItalicPreload(output: string) {
  const file = (await readdir(path.join(output, 'assets'))).find(name => name.startsWith('montserrat-latin-wght-italic-') && name.endsWith('.woff2'))
  if (!file) throw new Error('fonts: the site build emitted no Montserrat italic; is it still imported by foundation.css?')
  return publicPath(`/assets/${file}`)
}
