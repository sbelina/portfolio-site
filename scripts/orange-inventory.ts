/**
 * The orange inventory (PC-WD-04 Structural Revision v3 §3.3, C0/C1; docs/codex/DEC-14-ORIGINATION.md): every place the
 * current edition paints with an orange token, and every orange span the built public pages emit, so that each use can
 * be given a reviewed role before any is changed. It reads; it writes nothing but its report to stdout.
 *
 *   npm run build && npx tsx scripts/orange-inventory.ts           (markdown)
 *   npx tsx scripts/orange-inventory.ts --json                       (JSON)
 *
 * Roles are a first classification from the selector and property, for review, not a decision:
 * - legacy-accent-turn: the `==turn==` markup (`.pc-turn`, `.pc-accent`), the convention Revision 3 supersedes;
 * - editorial-label: kickers, eyebrows, numbers and other labelling text in orange;
 * - action-state: links, hover, pressed, selected and current states, and their borders;
 * - focus: focus indication (the current edition focuses in blue; listed if orange ever is);
 * - artistic: figures, canvas palettes, traces, glows and decorative marks;
 * - other: anything the heuristics do not place.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

type Role = 'legacy-accent-turn' | 'editorial-label' | 'action-state' | 'focus' | 'artistic' | 'other'
type Rule = { file: string; selector: string; property: string; token: string; role: Role }
const TOKENS = /var\((--signal-art|--signal|--on-cobalt-turn)\)/g
const root = process.cwd()

function walk(dir: string, ext: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) walk(full, ext, out)
    else if (name.endsWith(ext)) out.push(full)
  }
  return out
}

/** Selector blocks with their declarations, through nested at-rules. Comments removed first. */
function blocks(css: string): { selector: string; body: string }[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, ''), found: { selector: string; body: string }[] = [], stack: string[] = []
  let start = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') { stack.push(text.slice(start, i).trim()); start = i + 1 }
    else if (text[i] === '}') {
      const selector = stack.pop() ?? '', body = text.slice(start, i)
      if (!selector.startsWith('@') && !body.includes('{')) found.push({ selector, body })
      start = i + 1
    } else if (text[i] === ';' && stack.length) { /* declarations accumulate in body */ }
  }
  return found
}

function roleOf(selector: string, property: string): Role {
  const s = selector.toLowerCase()
  if (/pc-turn|pc-accent/.test(s)) return 'legacy-accent-turn'
  if (/:focus/.test(s)) return 'focus'
  if (/:hover|aria-pressed|aria-current|aria-selected|\[data-active|\[data-dock|\[open\]|:checked|selected|\bactive\b|current/.test(s)) return 'action-state'
  if (/canvas|figure|svg|trace|glow|spark|orbit|field|spiral|helix|particle|stage|mark|dot|::before|::after|ramp|cosmos|study|plate/.test(s) && !/kicker|label|title|kind|eyebrow/.test(s)) return 'artistic'
  if (/kicker|eyebrow|label|number|order|step|kind|caption|legend|tag|meta|count|index|what|summary|dt\b|th\b/.test(s)) return 'editorial-label'
  if (/\ba\b|a:|link|button|cta|nav/.test(s) || /border|outline|text-decoration/.test(property)) return 'action-state'
  return 'other'
}

const rules: Rule[] = []
for (const file of walk(path.join(root, 'src'), '.css')) {
  for (const { selector, body } of blocks(readFileSync(file, 'utf8'))) {
    for (const declaration of body.split(';')) {
      const colon = declaration.indexOf(':')
      if (colon < 0) continue
      const property = declaration.slice(0, colon).trim(), value = declaration.slice(colon + 1)
      for (const match of value.matchAll(TOKENS)) rules.push({ file: path.relative(root, file), selector: selector.replace(/\s+/g, ' '), property, token: match[1], role: roleOf(selector, property) })
    }
  }
}

/** The orange spans each built public page emits from the `==turn==` markup, with their words. */
const pages: { route: string; spans: string[] }[] = []
const dist = path.join(root, 'dist')
for (const file of walk(dist, '.html')) {
  const html = readFileSync(file, 'utf8'), spans: string[] = []
  for (const match of html.matchAll(/<(strong|em)[^>]*class="[^"]*\b(pc-turn|pc-accent)\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)) spans.push(match[3].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
  if (spans.length) pages.push({ route: '/' + path.relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/'), spans })
}
pages.sort((a, b) => a.route.localeCompare(b.route))

if (process.argv.includes('--json')) { console.log(JSON.stringify({ rules, pages }, null, 2)); process.exit(0) }
const byRole = new Map<Role, number>()
for (const rule of rules) byRole.set(rule.role, (byRole.get(rule.role) ?? 0) + 1)
console.log(`# Orange inventory\n\n${rules.length} declarations paint with an orange token; ${pages.reduce((sum, page) => sum + page.spans.length, 0)} orange spans are emitted by ${pages.length} built pages.\n`)
console.log('## Declarations by first-classified role\n\n| Role | Declarations |\n|---|---|')
for (const [role, count] of [...byRole].sort((a, b) => b[1] - a[1])) console.log(`| ${role} | ${count} |`)
console.log('\n## Declarations by file and role\n\n| File | ' + [...byRole.keys()].join(' | ') + ' |\n|---|' + [...byRole.keys()].map(() => '---').join('|') + '|')
for (const file of [...new Set(rules.map(rule => rule.file))].sort()) console.log(`| \`${file}\` | ` + [...byRole.keys()].map(role => rules.filter(rule => rule.file === file && rule.role === role).length || '').join(' | ') + ' |')
console.log('\n## Orange spans from `==turn==` markup, by built page\n\n| Route | Spans | Words |\n|---|---|---|')
for (const page of pages) console.log(`| \`${page.route}\` | ${page.spans.length} | ${[...new Set(page.spans)].slice(0, 12).map(span => `“${span}”`).join(', ')}${new Set(page.spans).size > 12 ? ', …' : ''} |`)
