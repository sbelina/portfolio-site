/**
 * The site's colours, read from src/design/tokens.css, which is their only source. Build scripts and tests
 * use this instead of keeping their own hex values: social images, app icons, theme-color tags and the
 * checks in tests/palette.spec.ts.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export type Surface = Record<string, string>

const tokensFile = fileURLToPath(new URL('../src/design/tokens.css', import.meta.url))
const legacyFile = fileURLToPath(new URL('../src/legacy-tokens.css', import.meta.url))

/** Custom properties with literal colour values in one CSS block. */
function colours(block: string): Surface {
  const out: Surface = {}
  for (const [, name, value] of block.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8}|rgb\([^)]*\))\s*;/g)) out[name] = value
  return out
}

/** The block that follows the first selector list containing `marker`. */
function block(css: string, marker: string) {
  const at = css.indexOf(marker)
  if (at < 0) throw new Error(`tokens: no block for ${marker}`)
  const open = css.indexOf('{', at), close = css.indexOf('}', open)
  return css.slice(open + 1, close)
}

export function readPalette() {
  const css = readFileSync(tokensFile, 'utf8')
  return {
    /** Reading surfaces: html[data-edition="current"], .pc-site. */
    light: colours(block(css, 'html[data-edition="current"], .pc-site, .pc-sample {')),
    /** The dark stage: the introduction, figures and the Observatory. */
    dark: colours(block(css, '.pc-site[data-surface="observatory"]')),
    /** Material development: ramps for artistic and mathematical figures, and the cobalt editorial surface. */
    material: colours(block(css, 'html[data-edition="current"], .pc-site, .pc-material {')),
    /** The retired edition, kept for the legacy fixtures build. */
    legacy: colours(readFileSync(legacyFile, 'utf8')),
  }
}

export const palette = readPalette()

/** The anchors of one registered ramp, in order (--ramp-<id>-0, -1, …). */
export const rampAnchors = (id: string) => {
  const out: string[] = []
  for (let i = 0; palette.material[`ramp-${id}-${i}`]; i++) out.push(palette.material[`ramp-${id}-${i}`])
  return out
}
