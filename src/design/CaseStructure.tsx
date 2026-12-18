import React from 'react'
import { Spoken } from '../content/emphasis'

/**
 * One small figure per case: the shape of its relationship, drawn as a graph. Each is named in words
 * below the drawing, so the figure never carries meaning by shape alone. Conceptual, not data.
 */
export const caseStructures: Readonly<Record<string, { name: string; text: string }>> = {
  'claims-operations': { name: 'Directed path', text: 'The check moves ahead of payment.' },
  'brand-research': { name: 'Two separate scales', text: 'Agreement and trust influence, asked separately.' },
  'enterprise-ai': { name: 'Many-to-few mapping', text: 'Thirty-eight proposals onto eight challenge areas.' },
  telematics: { name: 'Two nodes, kept apart', text: 'A usability score and a recommendation score measure different things.' },
  'civic-service': { name: 'A path across a tree', text: 'One resident question crosses several offices.' },
  'accessibility-ai': { name: 'A loop and an outside check', text: 'The agent’s cycle, and a human review outside it.' },
  'operational-friction': { name: 'Contraction', text: 'Repeated steps merged into one shortcut.' },
  'knowledge-binder': { name: 'Star', text: 'Six sources joined at one hub.' },
  'knowledge-publishing': { name: 'Merged classes', text: 'Duplicate tags folded into shared categories.' },
}

// A synthesis, a change in procedure and two ways of organizing information
// are different relationships. Keep the same reading in every representation.
const relations: Readonly<Record<string, string>> = {
  'enterprise-ai': 'grouped into',
  'operational-friction': 'replaced by',
  'knowledge-binder': 'gathered in',
  'civic-service': 'versus',
}

export function CaseRelation({ slug }: { slug?: string }) {
  const label = slug && relations[slug]
  return label ? <span className="pc-relation">{label}</span> : <Spoken text="≠"/>
}

export function isTransformation(slug?: string) {
  return !!slug && !!relations[slug] && slug !== 'civic-service'
}

const node = (x: number, y: number, key?: string, turn = false) => <circle key={key ?? `${x}-${y}`} cx={x} cy={y} r={turn ? 4.5 : 3} className={turn ? 'pc-legend-turn' : 'pc-struct-node'}/>
const edge = (x1: number, y1: number, x2: number, y2: number, kind: 'ink' | 'thread' | 'faint' = 'ink') => <path key={`${x1}${y1}${x2}${y2}${kind}`} d={`M${x1} ${y1}L${x2} ${y2}`} className={kind === 'thread' ? 'pc-legend-thread' : 'pc-legend-ink'} strokeDasharray={kind === 'faint' ? '2 4' : undefined}/>

/**
 * The 38 proposals as a loose field (directive v2.1 G4). Positions are composition: a fixed jitter, so the
 * prerendered page and the browser draw the same field. Which proposal went to which area is not published,
 * so no proposal is joined to an area, and the eight areas are drawn alike.
 */
const proposals = Array.from({ length: 38 }, (_, i) => {
  const column = i % 6, row = Math.floor(i / 6)
  const jitter = (n: number) => Math.round(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453 % 1 * 20) / 10
  return [10 + column * 9 + jitter(1), 5 + row * 6.2 + jitter(2)] as const
})
const areas = [124, 144].flatMap(x => [9, 19, 29, 39].map(y => [x, y] as const))
const scaleTicks = [20, 50, 80, 110, 140]

/** The graph for one case, drawn in a 160 × 48 box. */
export function StructureDrawing({ slug }: { slug: string }) {
  switch (slug) {
    case 'claims-operations': return <>{edge(14, 30, 56, 30, 'thread')}{edge(56, 30, 100, 30)}{edge(100, 30, 146, 30)}<path d="M86 30l-6-3.5v7zM132 30l-6-3.5v7z" className="pc-struct-node"/><path d="M122 24C112 6 70 6 60 22" className="pc-legend-ink" strokeDasharray="2 3" fill="none"/>{node(14, 30)}{node(56, 30, 'check', true)}{node(100, 30)}{node(146, 30)}</>
    case 'brand-research': return <>{[16, 34].map(y => <React.Fragment key={y}>{edge(20, y, 140, y)}<path d={scaleTicks.map(x => `M${x} ${y - 3}V${y + 3}`).join('')} className="pc-legend-ink"/></React.Fragment>)}</>
    case 'enterprise-ai': return <>{proposals.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.4" className="pc-struct-node" data-proposal=""/>)}{edge(70, 24, 108, 24, 'thread')}<path d="M108 24l-6-3.5v7z" className="pc-struct-node"/>{areas.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="pc-struct-node" data-area=""/>)}</>
    case 'telematics': return <>{node(36, 24, 'a', true)}{node(124, 24)}{edge(46, 24, 70, 24, 'faint')}{edge(90, 24, 114, 24, 'faint')}<path d="M76 18L84 30M84 18L76 30" className="pc-legend-thread"/></>
    case 'civic-service': return <>{edge(80, 6, 30, 26)}{edge(80, 6, 80, 26)}{edge(80, 6, 130, 26)}{[[30, 26], [80, 26], [130, 26]].map(([x, y]) => [edge(x, y, x - 12, 42), edge(x, y, x + 12, 42)])}{node(80, 6)}{[30, 80, 130].map(x => node(x, 26))}{[18, 42, 68, 92, 118, 142].map(x => node(x, 42))}<path d="M18 42C50 36 60 46 92 42S130 36 142 42" className="pc-legend-thread"/></>
    case 'accessibility-ai': return <>{edge(40, 10, 70, 38)}{edge(70, 38, 10, 38)}{edge(10, 38, 40, 10)}{node(40, 10)}{node(70, 38)}{node(10, 38)}{edge(70, 38, 130, 24, 'faint')}{node(130, 24, 'human', true)}</>
    case 'operational-friction': return <>{[12, 26, 40, 54, 68].map(x => node(x, 14))}{[12, 26, 40, 54].map(x => edge(x, 14, x + 14, 14))}{edge(76, 14, 104, 30, 'faint')}{node(112, 30, 'merged', true)}{edge(112, 30, 132, 18)}{edge(112, 30, 132, 42)}{node(132, 18)}{node(132, 42)}</>
    case 'knowledge-binder': { const leaves = [[20, 8], [20, 24], [20, 40], [140, 8], [140, 24], [140, 40]]; return <>{leaves.map(([x, y]) => edge(80, 24, x, y))}{leaves.map(([x, y]) => node(x, y))}{node(80, 24, 'hub', true)}</> }
    case 'knowledge-publishing': return <>{[[14, 6], [14, 16], [14, 26], [14, 36], [14, 44]].map(([x, y], i) => [edge(x, y, 120, i < 3 ? 12 : 36, i === 1 ? 'thread' : 'faint'), node(x, y)])}{node(120, 12, 'c1', true)}{node(120, 36, 'c2')}<path d="M144 20l8 8M152 20l-8 8" className="pc-legend-ink"/></>
    default: return null
  }
}

/** The case's structure figure, with its name and meaning as text. Returns null for unknown slugs. */
export function CaseStructure({ slug, children }: { slug: string; children: React.ReactNode }) {
  const structure = caseStructures[slug]
  if (!structure) return null
  return <>
    <svg viewBox="0 0 160 48" aria-hidden="true" focusable="false"><StructureDrawing slug={slug}/></svg>
    <details key={slug} className="pc-structure">
      <summary>{children}</summary>
      <span className="pc-struct-name"><strong>{structure.text}</strong> {structure.name}. Conceptual illustration.</span>
    </details>
  </>
}
