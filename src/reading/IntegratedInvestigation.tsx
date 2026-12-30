import { ReadingStop } from '../components/DecisionExamples'
import { ClaimsFieldwork, isFieldwork } from './ClaimsFieldwork'
import { EvaluationMap, CapacityQuestion } from './EvaluationMap'
import { InquiryPlate } from '../design/InquiryPlate'
import { Filaments } from '../design/SelectedInquiries'
import React, { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import type { PublicEntry, PublicEvidence } from '../content/model'
import type { Investigation } from '../content/investigation'
import { publicPath } from '../public-path'
import { plainText, Stressed } from '../content/emphasis'
import { caseLabel, caseNames } from '../content/primary-evidence'
import { areasOf, workHref, workPaths } from '../content/capabilities'
import { fieldInvestigations, questionFieldCopy as qcopy, type FieldElement } from '../content/question-field'
import { integratedCopy as c } from '../content/integrated'
import { KindMark } from '../design/KindMark'
import { attribution, leadsFrom } from '../design/RevelationStudies'
import { caseQuestions, CenterStatement, contributionText, DecisionLayer, FigureStrip, implicationLabels, kindLabels } from './InvestigationNarrative'
import { BeforeAfter, ProcessDial } from '../design/CaseFigures'
import { DecisionFork } from './BlueprintMap'
import { MethodProfile } from '../design/CaseFigures'
import { CaseArtifacts } from './CaseArtifacts'
import { MoveTheCheckpoint } from './MoveTheCheckpoint'
import { CaseLenses } from './CaseLenses'
import { claimsLenses } from '../content/case-lenses'
import { checkpointContract } from '../content/instruments'
import { ServiceBlueprint } from './ServiceBlueprint'
import type { ReadingPageData } from './page-data'

/**
 * The integrated composition (owner, 15 December 2026; docs/codex/DEC-16-INTENTIONAL-REVELATION.md), on a noindex
 * /system/ address. One investigation, composed with the four capabilities the owner approved:
 * - Reading directs attention (R2): as each passage is reached, the inquiry beside it fills in, and the order-of-work
 *   figure turns at the change.
 * - Contextual disclosures reveal depth (R1): method, options, ownership, the blueprint and the measurements open where
 *   they bear on the passage.
 * - Evidence sits where each claim is met (R4): every released statement is under the passage it supports, with my part,
 *   its limit and its source.
 * - An emerging interest opens other work (R3): the question at the discovery leads to the investigations it concerns.
 *
 * Every word is the approved case at its released revision or a question-field record, except the composition's own
 * labels (src/content/integrated.ts). Without JavaScript every passage is in the page, every mark is filled and each
 * disclosure opens natively.
 */
type Statement = Investigation['statements'][number]
type Key = 'observedCondition' | 'workingExplanation' | 'investigation' | 'relationshipDiscovered' | 'response' | 'consequence'
type Place = Key | 'encounter' | 'further'

/** Where each question-field element is met, by the case field its first source quotes. */
const placeOf: Readonly<Record<string, Place>> = {
  summary: 'encounter', 'decision.stakes': 'observedCondition', 'brief.tension': 'observedCondition', observedCondition: 'observedCondition',
  'decision.prevailing': 'workingExplanation', workingExplanation: 'workingExplanation', investigation: 'investigation',
  relationshipDiscovered: 'relationshipDiscovered', response: 'response', consequence: 'consequence', differently: 'further',
}
/** The investigations composed this way on their published pages (owner, 15 December: Claims, AI accessibility, Vote Huntsville). */
export const integratedSlugs: readonly string[] = ['claims-operations', 'accessibility-ai', 'civic-service']
const place = (element: FieldElement): Place => placeOf[element.sources[0]?.field ?? ''] ?? 'further'
const anchor = (at: Place) => at === 'encounter' ? 'encounter' : at === 'further' ? 'further' : `pc-int-${at}`

/** A statement's kind as a shape: what was seen, interpreted, recorded, or left open. Shape first; an open question is also violet. */
function StatementMark({ kind }: { kind: Statement['kind'] | 'figure' }) {
  return <svg className="pc-int-smark" data-kind={kind} viewBox="0 0 16 16" aria-hidden="true">
    {kind === 'direct_observation' ? <circle cx={8} cy={8} r={5}/>
      : kind === 'practitioner_interpretation' ? <><circle className="pc-int-smark-open" cx={8} cy={8} r={5}/><circle cx={8} cy={8} r={2}/></>
      : kind === 'documented_outcome' || kind === 'measured_result' ? <rect x={3.5} y={3.5} width={9} height={9}/>
      : kind === 'figure' ? <path d="M3 13V8h3v5zM7 13V4h3v9zM11 13V6h2v7z"/>
      : <circle className="pc-int-smark-open" cx={8} cy={8} r={5}/>}
  </svg>
}

function Sources({ ids, evidence }: { ids: readonly string[]; evidence: readonly PublicEvidence[] }) {
  const found = ids.map(id => evidence.find(item => item.id === id)).filter((item): item is PublicEvidence => !!item)
  return <>{found.map(source => <p key={source.id} className="pc-int-source"><span className="pc-int-label">{c.source}</span> {source.title}. {source.source}{source.locator ? `, ${source.locator}` : ''}. <span className="pc-int-muted">{c.sourceLimit}: {source.limitations}</span></p>)}</>
}

/** Evidence at the claim: one compact line per statement, which opens to my part, its limit and its source. */
function Claims({ statements, evidence, showLimits = false }: { showLimits?: boolean; statements: readonly Statement[]; evidence: readonly PublicEvidence[] }) {
  return <div className="pc-int-claims" role="group" aria-label={c.claims(statements.length)}>
    {statements.map(statement => <details key={statement.id} className="pc-int-claim" data-kind={statement.kind}>
      <summary>
        <StatementMark kind={statement.kind}/><span className="pc-int-claim-kind">{kindLabels[statement.kind]}</span>
        <span className="pc-int-claim-text"><Stressed text={statement.text}/></span>
        {showLimits ? <span className="pc-int-muted">{statement.limitation}</span> : null}
      </summary>
      <div className="pc-int-claim-body">
        <p><strong>{contributionText(statement)}</strong> {!showLimits ? <><span className="pc-int-label">{c.limit}</span> {statement.limitation}</> : null}</p>
        <Sources ids={statement.evidenceIds} evidence={evidence}/>
      </div>
    </details>)}
  </div>
}

/** A contextual layer: what bears on this passage, one native disclosure away. */
function Layer({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return <details className="pc-int-layer" id={id}><summary>{title}</summary><div className="pc-int-layer-body">{children}</div></details>
}

/** A question-field element met in a passage: the inquiry's own structure, attributed. */
function ElementNote({ element }: { element: FieldElement }) {
  return <p className="pc-int-note" data-kind={element.kind}>
    <svg className="pc-int-note-mark" viewBox="0 0 20 20" aria-hidden="true"><KindMark kind={element.kind} x={10} y={10}/></svg>
    <span className="pc-int-label">{qcopy.kind[element.kind]}</span>{' '}
    {element.kind === 'question' ? <span className="pc-int-note-q">{element.label}</span> : <q><Stressed text={element.label}/></q>}{' '}
    <span className="pc-int-muted">({attribution(element)})</span>
  </p>
}

/**
 * Claims' own expression: sequence, timing, movement and consequence. Two steps whose order the change reversed; the
 * check (verification) moves from after payment to before it when the reading reaches the change. Before, the
 * blueprint's own last stage loops back over the work as its consequence. Without JavaScript it rests at the result.
 */
function OrderOfWork({ blueprint, after }: { blueprint: NonNullable<Investigation['blueprint']>; after: boolean | null }) {
  const rows = blueprint.views.map(view => { const [name, steps = ''] = view.label.split(': '); return { id: view.id, name, steps: steps.split(' → ') } })
  if (rows.length !== 2 || rows.some(row => row.steps.length !== 2)) return null
  const consequence = blueprint.views[0].stages.find(stage => /rework/i.test(stage.label))
  const state = after === null ? 'resting' : after ? 'after' : 'before'
  const verifyAt = (row: number) => rows[row].steps.findIndex(step => /verif/i.test(step))
  const x = (step: number) => 84 + step * 96, y = (row: number) => 44 + row * 38
  return <figure className="pc-int-order" data-state={state}>
    <p className="pc-int-figure-title">{c.order.title} <span className="pc-int-tag">{c.order.tag}</span></p>
    <svg viewBox="0 0 244 98" role="img" aria-label={`${c.order.describe(after)}${consequence ? ` Before the change, the work could loop back: ${consequence.label.toLowerCase()}${consequence.note ? `, ${consequence.note.toLowerCase()}` : ''}.` : ''}`}>
      {consequence ? <g className="pc-int-order-loop">
        <path d={`M${x(1) + 14} ${y(0) - 12}C${x(1) + 10} ${y(0) - 40} ${x(0) + 6} ${y(0) - 40} ${x(0) + 10} ${y(0) - 14}m-4 -5l4 5l4 -5`}/>
        <text x={(x(0) + x(1)) / 2 + 12} y={y(0) - 31} textAnchor="middle">{consequence.label}</text>
      </g> : null}
      {rows.map((row, n) => <g key={row.id} className="pc-int-order-row" data-current={(state === 'before' ? n === 0 : n === 1) || undefined}>
        <text className="pc-int-order-name" x={0} y={y(n)}>{row.name}</text>
        {row.steps.map((step, k) => <text key={step} x={x(k)} y={y(n)}>{step}</text>)}
        <path className="pc-int-order-arrow" d={`M${x(0) + 46} ${y(n) - 5}H${x(1) - 24}m-5 -4l5 4l-5 4`}/>
      </g>)}
      <g className="pc-int-order-mark" style={{ '--to-x': `${x(verifyAt(1)) - x(verifyAt(0))}px`, '--to-y': '38px' } as React.CSSProperties}>
        <circle cx={x(verifyAt(0)) - 11} cy={y(0) - 5} r={6.5}/>
        <path d={`M${x(verifyAt(0)) - 14.3} ${y(0) - 5}l2.4 2.5l4.4 -4.8`}/>
      </g>
    </svg>
    <p className="pc-int-figure-note">{c.order.note}</p>
  </figure>
}

const discoveryQuestions: Readonly<Record<string, string>> = {
  'claims-operations': 'looks-finished',
  'accessibility-ai': 'checks-miss',
  'civic-service': 'sorted-differently',
}

/** R3 at the discovery: a question that opens the other investigations it concerns, each link a proposal and said so. */
function QuestionBranch({ slug, related, field }: { slug: string; related: NonNullable<ReadingPageData['related']>; field: boolean }) {
  // Placement is an editorial choice. Array order in the research field gives no question priority.
  const lead = leadsFrom(slug).find(item => item.perspective.id === discoveryQuestions[slug])
  if (!lead) return null
  const here = lead.perspective.relevant.find(link => link.slug === slug)
  const others = lead.others, ROW = 44, H = Math.max(others.length * ROW, 88), qy = H / 2
  return <details className="pc-int-branch" id="question">
    <summary>
      <svg className="pc-int-note-mark" viewBox="0 0 20 20" aria-hidden="true"><KindMark kind="question" x={10} y={10}/></svg>
      <span className="pc-int-label">{c.question.invite}</span> <span className="pc-int-branch-q">{lead.perspective.label}</span> <span className="pc-int-muted">({qcopy.source[lead.perspective.source]})</span>
    </summary>
    <div className="pc-int-branch-body">
      {here ? <p>{here.why}</p> : null}
      <p className="pc-int-muted">{c.question.concerns(others.length)}</p>
      <svg className="pc-int-branch-figure" viewBox={`0 0 300 ${H}`} aria-hidden="true">
        <circle className="pc-rv-mark pc-rv-mark--ring" cx={14} cy={qy} r={8}/>
        {others.map((link, n) => { const y = ROW * n + ROW / 2
          const name = caseNames[link.slug] ?? link.slug
          const split = name.length > 23 ? name.lastIndexOf(' ', 23) : -1
          return <g key={link.slug}>
          <path className="pc-int-branch-line" pathLength={1} d={`M24 ${qy}C60 ${qy} 60 ${y} 95 ${y}`}/>
          <circle className="pc-rv-mark" cx={105} cy={y} r={6}/>
          <text x={118} y={split < 0 ? y + 4 : y - 4}>{split < 0 ? name : <>
            {name.slice(0, split)}<tspan x={118} dy={16}>{name.slice(split + 1)}</tspan>
          </>}</text>
        </g> })}
      </svg>
      <ul>{others.map(link => { const other = related.find(item => item.slug === link.slug); return <li key={link.slug + link.element}>
        {other ? <a href={publicPath(other.path)}>{caseNames[link.slug] ?? plainText(other.title)}</a> : <strong>{caseNames[link.slug] ?? link.slug}</strong>}: {link.why}
      </li> })}</ul>
      <p><a href={publicPath('/system/question-field/' + (field ? '' : '#pc-qf-thread-' + slug))}>{c.question.field}</a></p>
    </div>
  </details>
}

/**
 * AI accessibility's own expression: loops, boundaries, perception and human judgment. The automated check runs in a loop
 * inside the boundary of what it was written for; the question it does not settle sits outside, and people lead from
 * outside both. Labels are the case's approved visual and its own term. Emphasis follows the reading: the boundary
 * first, the open question at the discovery, the person leading at the response.
 */
function Boundary({ visual, lead, stage }: { visual: Investigation['visual']; lead: string | null; stage: 'resting' | 'inside' | 'apart' | 'lead' }) {
  return <figure className="pc-int-order pc-int-boundary" data-state={stage}>
    <p className="pc-int-figure-title">{plainText(visual.left)} <span aria-hidden="true">≠</span><span className="pc-sr-only">is not</span> {plainText(visual.right)} <span className="pc-int-tag">{c.order.tag}</span></p>
    <svg viewBox="0 0 300 110" role="img" aria-label={`${plainText(visual.left)}: an automated check, looping inside the boundary of what it was written for. ${plainText(visual.right)}: a separate question, outside it.${lead ? ` People set the questions: ${lead}.` : ''} ${plainText(visual.explanation)}`}>
      <rect className="pc-int-boundary-line" x={4} y={14} width={150} height={82}/>
      <path className="pc-int-boundary-loop" d="M44 55a14 14 0 1 1 -4 -10m1 -6l3 6l-6 2"/>
      <g className="pc-int-order-mark"><circle cx={30} cy={55} r={6.5}/><path d="M26.7 55l2.4 2.5l4.4 -4.8"/></g>
      <text className="pc-int-boundary-text" x={56} y={59}>{plainText(visual.left)}</text>
      <text className="pc-int-boundary-sign" x={170} y={62} textAnchor="middle">≠</text>
      <circle className="pc-int-open-ring" cx={190} cy={40} r={7}/>
      <text className="pc-int-boundary-text pc-int-boundary-out" x={203} y={44}>{plainText(visual.right)}</text>
      {lead ? <><circle className="pc-int-boundary-person" cx={190} cy={80} r={6}/><text className="pc-int-boundary-text pc-int-boundary-lead" x={203} y={84}>{lead}</text></> : null}
    </svg>
    <p className="pc-int-figure-note">{plainText(visual.explanation)}</p>
  </figure>
}

/**
 * Vote Huntsville's own expression: branching, a resident's journey, convergence. Before, one resident's question
 * branches to several offices; after, the same pieces converge into one source and line up as the steps a resident
 * takes. Conceptual: an arrangement, not a count. Labels are the case's approved visual and discovery.
 */
function Convergence({ visual, note, after }: { visual: Investigation['visual']; note: string; after: boolean | null }) {
  const state = after === null ? 'resting' : after ? 'after' : 'before'
  const offices = [18, 48, 78]
  return <figure className="pc-int-order pc-int-convergence" data-state={state}>
    <p id="pc-ba-title" className="pc-int-figure-title">{state === 'before' ? plainText(visual.left) : plainText(visual.right)} <span className="pc-int-tag">{c.order.tag}</span></p>
    <svg viewBox="0 0 244 96" role="img" aria-label={`${plainText(visual.left)}: one resident's question branches to several offices. ${plainText(visual.right)}: the same pieces converge into one source and follow the resident's steps. ${note} ${c.arrangement}`}>
      <circle className="pc-rv-mark pc-rv-mark--ring" cx={14} cy={48} r={8}/>
      <g className="pc-int-branches">{offices.map(oy => <path key={oy} className="pc-int-branch-line" pathLength={1} d={`M24 48C70 48 70 ${oy} 112 ${oy}`}/>)}</g>
      <path className="pc-int-converge" d="M24 48H226"/>
      {offices.map((oy, n) => <circle key={oy} className="pc-int-piece" cx={0} cy={0} r={6} style={{ '--from': `translate(120px, ${oy}px)`, '--to': `translate(${120 + n * 48}px, 48px)` } as React.CSSProperties}/>)}
    </svg>
    <p className="pc-int-figure-note">{note} {c.arrangement}</p>
  </figure>
}

/**
 * Vote Huntsville's culmination, at what was done: the case's own table of what residents ran into, first scattered as
 * information is when it is organized by office, then rearranged around residents' questions, each with what was done
 * and what the record shows. Readers choose when to rearrange the information.
 * Without JavaScript it rests rearranged.
 */
// Editorial paraphrases tied to the existing barrier records. Channel labels
// describe the route to help. No one resident is presumed to have taken it.
const routes = new Map([
  ['Information scattered across offices', ['Where do I start?', 'Shared answer source']],
  ['Hard to reach the official service', ['Where do I apply?', 'Phone or QR code']],
  ['Unsure of procedures, such as absentee voting or restoring rights', ['How can I vote absentee?', 'Guides and phone line']],
  ['Little reliable candidate information', ['Where can I learn about candidates?', 'Published questionnaire']],
  ['Getting to the polls', ['How can I get there?', 'Ride coordination']],
  ['Can’t navigate it alone', ['Who can help me apply?', 'Volunteer visit']],
])

function AroundResidents({ artifact, visual, reached }: { artifact: NonNullable<Investigation['artifacts']>[number]; visual: Investigation['visual']; reached: boolean | null }) {
  const [arrangement, setArrangement] = useState<'office' | 'questions' | 'channel' | null>(null)
  // The reading can advance the first view, but never override a visitor's choice.
  const chosen = React.useRef(false)
  useEffect(() => {
    if (reached !== null && !chosen.current) setArrangement(reached ? 'questions' : 'office')
  }, [reached])
  const [barrier, setBarrier] = useState('')
  const rows = artifact.table?.rows ?? []
  const current = rows.find(row => row[0] === barrier)
  const shown = arrangement ?? 'questions'
  const choose = (next: 'office' | 'questions' | 'channel') => {
    chosen.current = true
    const swap = () => setArrangement(next)
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown }
    if (doc.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) doc.startViewTransition(() => flushSync(swap))
    else swap()
  }
  const channel = (key: string) => routes.get(key)?.[1] ?? key
  const ordered = shown === 'channel' ? [...rows].sort((a,b) => channel(a[0]).localeCompare(channel(b[0]), 'en')) : rows
  return <figure id="resident-journey" className="pc-int-residents"  data-arrangement={shown} aria-labelledby="pc-int-residents-title">
    <p className="pc-int-figure-title">{artifact.label}</p>
    <p className="pc-int-residents-title" id="pc-int-residents-title">{artifact.title}</p>
    <p>Retrospective journey map · Questions paraphrase documented barriers. Each is a possible entry point. The order does not trace an individual voter.</p>
    {arrangement !== null ? <div className="pc-int-residents-switch" role="group" aria-label={c.arrangementLabel}>
      <button type="button" aria-pressed={shown === 'office'} onClick={() => choose('office')}>{plainText(visual.left)}</button>
      <button type="button" aria-pressed={shown === 'questions'} onClick={() => choose('questions')}>{plainText(visual.right)}</button>
      <button type="button" aria-pressed={shown === 'channel'} onClick={() => choose('channel')}>By channel</button>
    </div> : null}
    {arrangement !== null && <div className="study-route">
      <label>Follow a resident’s difficulty
        <select value={barrier} onChange={event => setBarrier(event.target.value)}>
          <option value="">All barriers</option>
          {rows.map(row => <option key={row[0]}>{row[0]}</option>)}
        </select>
      </label>
      <div role="status">{current && <><p className="study-lead">{current[1]}</p>
        <p>{current[2]}.</p>
        <p>What would you ask a resident to learn whether this helped?</p></>}</div>
    </div>}
    <ol className="pc-int-residents-list">{ordered.map(row => <li key={row[0]} data-traced={row[0] === barrier || undefined} style={{ viewTransitionName: `pc-resident-${rows.indexOf(row)}`, viewTransitionClass: 'pc-resident' } as React.CSSProperties}>
      <span className="pc-int-residents-barrier">{row[0] === barrier && <strong className="study-following">Following · </strong>}{shown === 'channel' && <strong>{channel(row[0])} · </strong>}{row[0]}</span>
      <span className="pc-int-residents-response"><strong className="resident-question">{routes.get(row[0])?.[0]}</strong>{row[1]}</span>
      <span className="pc-int-residents-record">{row[2]}</span>
    </li>)}</ol>
    <details className="resident-example"><summary>Follow a registration question to the application</summary>
      <p>We gathered questions through visits, calls, events and community organizations. We checked official sources and shared plain-language guidance. A person could start with a QR code on a flyer or with a volunteer using either person’s phone.</p>
      <InquiryPlate slug="civic-service" caption={false}/>
      <p>Both paths led to the state’s application. A resident could apply there, with help if needed. We cannot infer a completed registration or turnout from providing help.</p>
    </details>
    <p className="pc-sr-only" aria-live="polite">{shown === 'channel' ? 'By channel' : arrangement === null ? '' : shown === 'office' ? plainText(visual.left) : plainText(visual.right)}</p>
  </figure>
}

/**
 * The reading itself: the case's passages, where you are in them beside it, the evidence at each claim, the depth that
 * bears on each passage, and the relationships its discovery opens. Shared by the specimen and the published case page.
 */
export function IntegratedBody({ entry, page, published = false, section }: { entry: PublicEntry; page: ReadingPageData; published?: boolean; section?: string }) {
  const inv = entry.investigation!, slug = entry.slug!, evidence = page.projection.evidence, related = page.related ?? []
  const record = fieldInvestigations.find(item => item.slug === slug)
  const elements = record?.elements ?? []
  const chapters = integratedChapters(inv)
  const order: Place[] = [...chapters.flatMap(chapter => chapter.keys), 'further']
  const indexOf = (at: Place) => at === 'encounter' ? -1 : order.indexOf(at)
  // How far the reader has come (null: no script, so everything counts as reached) and the passage now being read.
  const [reached, setReached] = useState<number | null>(null)
  const [figureRead, setFigureRead] = useState(false)
  const [here, setHere] = useState<number | null>(null)
  // Where the reader was before jumping through the inquiry, so they can return to it.
  const [returnTo, setReturnTo] = useState<{ y: number; url: string; link: HTMLAnchorElement } | null>(null)
  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('[data-int-passage]')]
    // Inline diagrams change while the reader can still see them. The specimen stays pinned until the response.
    const diagram = document.querySelector('.pc-int-text .pc-int-order svg')
    let frame = 0
    const measure = () => {
      frame = 0
      const line = innerHeight * .55
      if (diagram && diagram.getBoundingClientRect().bottom <= innerHeight * .7) setFigureRead(true)
      let current = -1
      nodes.forEach((node, n) => { if (node.getBoundingClientRect().top < line) current = n })
      setHere(current); setReached(now => Math.max(now ?? -1, current))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    measure()
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule)
    return () => { removeEventListener('scroll', schedule); removeEventListener('resize', schedule); cancelAnimationFrame(frame) }
  }, [])
  const isReached = (at: Place) => reached === null || indexOf(at) <= reached
  const at = (key: Place) => order.indexOf(key)
  const after = reached === null ? null : figureRead || (at('response') >= 0 && reached >= at('response'))
  const discovered = reached === null ? null : at('relationshipDiscovered') >= 0 && reached >= at('relationshipDiscovered')
  const decision = inv.decision
  const unproven = decision?.implications.filter(item => item.kind === 'unproven') ?? []
  const implied = decision?.implications.filter(item => item.kind !== 'unproven') ?? []
  const path = workPaths.find(item => (item.slugs as readonly string[]).includes(slug))
  const nextSlug = path ? (path.slugs as readonly string[])[(path.slugs as readonly string[]).indexOf(slug) + 1] : undefined
  const next = nextSlug ? related.find(item => item.slug === nextSlug) : undefined
  const chapterIndex = (n: number | null) => n === null || n < 0 ? -1 : order[n] === 'further' ? chapters.length : chapters.findIndex(chapter => (chapter.keys as readonly Place[]).includes(order[n]))
  const stops = chapterStops(inv, chapters, published)
  const current = published ? stops.findIndex(stop => stop.id === section) : chapterIndex(here)
  const upcoming = stops[current + 1]
  const remember = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey)
      setReturnTo({ y: scrollY, url: location.href, link: event.currentTarget })
  }
  const goBack = () => {
    if (!returnTo) return
    history.replaceState(history.state, '', returnTo.url)
    setReturnTo(null)
    requestAnimationFrame(() => {
      scrollTo({ top: returnTo.y, behavior: 'instant' })
      // Next unmounts at the final stop. Resolve the restored link after the rail has updated.
      requestAnimationFrame(() => {
        const link = returnTo.link.isConnected ? returnTo.link : document.querySelector<HTMLElement>('.pc-int-next-up, .pc-int-back')
        link?.focus({ preventScroll: true })
      })
    })
  }
  const lead = inv.response?.match(/\*(human in the lead)\*/)?.[1] ?? null
  const discoveryNote = plainText(inv.relationshipDiscovered?.replace(/^==.+?==\s*/, '') ?? '')
  const stage = reached === null ? 'resting' : after ? 'lead' : discovered ? 'apart' : 'inside'
  const expression = slug === 'claims-operations' && inv.blueprint ? <OrderOfWork blueprint={inv.blueprint} after={after}/>
    : slug === 'accessibility-ai' ? <Boundary visual={inv.visual} lead={lead} stage={stage}/>
    : slug === 'civic-service' ? <Convergence visual={inv.visual} note={discoveryNote} after={after}/> : null
  const residents = slug === 'civic-service' ? inv.artifacts?.find(item => item.id === 'barriers' && item.table) : undefined
  const questions = elements.filter(element => element.kind === 'question')
  const inCaseWords = questions.filter(element => element.wording === 'case').length

  const claimsCase = slug === 'claims-operations' && inv.interactive === 'move-the-checkpoint'
  const contextual = (key: Key) => {
    if (published) return publishedContext(key)
    if (key === 'investigation') return <>
      {inv.brief?.evidence || inv.method ? <Layer title={c.method}>
        {inv.brief?.evidence ? <p><Stressed text={inv.brief.evidence}/></p> : null}
        {inv.method ? <MethodProfile method={inv.method}/> : null}
      </Layer> : null}
    </>
    if (key === 'relationshipDiscovered') return <QuestionBranch slug={slug} related={related} field={!published}/>
    if (key === 'response') return <>
      {slug === 'claims-operations' && inv.interactive === 'move-the-checkpoint' ? <div className="pc-int-instrument">
        <p className="pc-int-label">{c.instrument}</p>
        <MoveTheCheckpoint contract={checkpointContract}/>
        {inv.blueprint ? <Layer title={c.lenses}><CaseLenses blueprint={inv.blueprint} set={claimsLenses} sourceHref={publicPath(entry.path + '#how-i-know')}/></Layer> : null}
      </div> : null}
      {decision ? <Layer title={c.options}>
        <DecisionFork decision={decision}/>
        <ol className="pc-int-options">{decision.alternatives.map(item => <li key={item.option} data-status={item.status}><strong>{item.option}.</strong> <Stressed text={item.note}/></li>)}</ol>
        <p><Stressed text={decision.ownership}/></p>
      </Layer> : null}
      {inv.notOwned ? <Layer title={c.notOwned}><p><Stressed text={inv.notOwned}/></p></Layer> : null}
      {inv.artifacts?.length ? <Layer title={c.artifacts}><CaseArtifacts artifacts={inv.artifacts}/></Layer> : null}
      {inv.blueprint ? <Layer title={c.blueprint}><ServiceBlueprint blueprint={inv.blueprint} composed/></Layer> : null}
    </>
    if (key === 'consequence') return <>
      {unproven.length ? <aside className="pc-int-margin" aria-label={implicationLabels.unproven}>{unproven.map(item => <p key={item.text}><span className="pc-int-label">{implicationLabels.unproven}</span> <Stressed text={item.text}/></p>)}</aside> : null}
      {implied.length ? <Layer title={c.implications}><ul className="pc-int-options">{implied.map(item => <li key={item.text}><span className="pc-int-label">{implicationLabels[item.kind]}</span> <Stressed text={item.text}/></li>)}</ul></Layer> : null}
      {inv.measurement || inv.figures?.length ? <Layer title={c.measured}>
        {inv.figures?.map(figure => <p key={figure.id} className="pc-int-figure"><strong>{figure.value}</strong> {figure.unit}. {figure.label}. <span className="pc-int-muted">{figure.qualifier}</span></p>)}
        {inv.measurement ? <p><Stressed text={inv.measurement}/></p> : null}
      </Layer> : null}
      {inv.limitations ? <Layer title={c.limitations}><p><Stressed text={inv.limitations}/></p></Layer> : null}
    </>
    return null
  }

  // The published page keeps what the case already shows, placed at the moment it bears on (owner, 15 December: go live).
  const publishedContext = (key: Key) => {
    if (key === 'workingExplanation' && slug === 'accessibility-ai') return <EvaluationMap/>
    if (key === 'consequence' && slug === 'accessibility-ai') return <>{inv.figures?.length ? <FigureStrip figures={inv.figures}/> : null}<CapacityQuestion/></>
    const supporting = claimsCase ? inv.artifacts?.filter(item => !isFieldwork(item)) : inv.artifacts
    if (claimsCase && key === 'observedCondition') return <ClaimsFieldwork artifacts={inv.artifacts} id="office-exchanges"/>
    if (claimsCase && key === 'workingExplanation') return <ClaimsFieldwork artifacts={inv.artifacts} id="workload-record"/>
    if (claimsCase && key === 'investigation') return <>
      {inv.method && <MethodProfile method={inv.method}/>}
      {inv.blueprint && <ServiceBlueprint blueprint={inv.blueprint}/>}
    </>
    if (key === 'investigation') return inv.method ? <MethodProfile method={inv.method}/> : null
    if (key === 'relationshipDiscovered') return <>
      {claimsCase && inv.blueprint ? <CaseLenses blueprint={inv.blueprint} set={claimsLenses}/> : null}
      {claimsCase ? <MoveTheCheckpoint/> : null}

    </>
    if (key === 'response') return <>
      {claimsCase && <ClaimsFieldwork artifacts={inv.artifacts} id="completion-guidance"/>}
      {residents ? <AroundResidents artifact={residents} visual={inv.visual} reached={reached === null ? null : reached >= at('response')}/> : null}
      {inv.blueprint ? <ProcessDial blueprint={inv.blueprint}/> : null}
      {decision ? <DecisionLayer decision={decision}/> : null}
      {supporting?.length ? <Layer title={claimsCase ? 'How did the guide reach other teams?' : c.artifacts}><CaseArtifacts artifacts={supporting}/></Layer> : null}
      {!claimsCase && inv.blueprint ? <Layer title={c.blueprint}><ServiceBlueprint blueprint={inv.blueprint}/></Layer> : null}
    </>
    if (claimsCase && key === 'consequence') return <>
      {inv.figures?.length ? <FigureStrip figures={inv.figures}/> : null}
      <ReadingStop name="claims-resources"><ClaimsFieldwork artifacts={inv.artifacts} id="shared-routing"/></ReadingStop>
    </>
    if (key === 'consequence') return inv.figures?.length ? <FigureStrip figures={inv.figures}/> : null
    return null
  }

  // Place the published Claims observations once, next to the discovery they support.
  const observations = inv.statements.filter(item => item.section === 'investigation')
  const passage = (key: Key) => {
    const text = inv[key]!
    const statements = published && claimsCase && key === 'investigation' ? [] : inv.statements.filter(statement => statement.section === key)
    const notes = elements.filter(element => place(element) === key && (element.kind === 'question' || element.kind === 'assumption'))
    const annotations = notes.map(element => <ElementNote key={element.id} element={element}/>)
    const center = key === 'relationshipDiscovered' ? text.match(/^==(.+?)==\s*([\s\S]*)$/) : null
    return <div key={key} className={`pc-int-passage${center ? ' pc-int-passage--discovery' : ''}`} id={anchor(key)} data-int-passage={indexOf(key)} data-reached={isReached(key) || undefined} data-current={published && here === indexOf(key) || undefined}>
      {!published ? annotations : null}
      {center && published ? <><p className="pc-int-discovery"><Stressed text={`==${center[1]}==`}/></p>{center[2] ? <p><Stressed text={center[2]}/></p> : null}</>
        : center ? <><div className="investigation-center-frame"><p className="investigation-center"><CenterStatement text={center[1]}/></p></div>{center[2] ? <p><Stressed text={center[2]}/></p> : null}</> : <p><Stressed text={text}/></p>}
      {published && !center ? annotations : null}
      {published && center ? <>
        <div className="pc-int-inspection">
          {expression}
          <div className="pc-int-access">
            {statements.length ? <Claims statements={statements} evidence={evidence} showLimits/> : null}
            {notes.length ? <Layer title={c.thread.title}>{annotations}</Layer> : null}
            {claimsCase && observations.length ? <>
              <h3 className="pc-int-label">What the investigation recorded</h3>
              <Claims statements={observations} evidence={evidence} showLimits/>
            </> : observations.length ? <Layer title={slug === 'civic-service' ? 'How residents’ questions were gathered' : 'What the investigation recorded'}>
              <Claims statements={observations} evidence={evidence} showLimits/>
            </Layer> : null}
            <QuestionBranch slug={slug} related={related} field={false}/>
            <details className="pc-int-interpretation">
              <summary>{slug === 'claims-operations' ? 'Why do the strands cross?' : slug === 'accessibility-ai' ? 'Why is the loop open?' : 'Why do the paths converge?'}</summary>
              <Filaments slug={slug} explain/>
            </details>
          </div>
        </div>
        <nav className="pc-int-traces" aria-label="Explore the finding">
          {slug === 'claims-operations' && inv.interactive === 'move-the-checkpoint' ? <a href="#checkpoint-title" onClick={remember}>Move the checkpoint</a> : null}
          {residents ? <a href="#pc-int-residents-title" onClick={remember}>Rearrange the information</a> : null}
          {inv.method ? <a href="#method" onClick={remember}>Inspect the method</a> : null}
          {caveats.length ? <a href="#how-i-know" onClick={remember}>Scope and limits</a> : null}
          <a href={publicPath('/#inquiry-' + slug)}>Selected inquiries</a>
        </nav>
      </> : statements.length ? <Claims statements={statements} evidence={evidence} showLimits={published}/> : null}
      {contextual(key)}
    </div>
  }

  const open_ = elements.filter(element => place(element) === 'further')
  const caveats = ([['notOwned', c.notOwned], ['measurement', c.measured], ['limitations', c.limitations]] as const).filter(([key]) => inv[key])
  return <div className="pc-int-body" data-character={slug} data-layout={published ? 'strip' : undefined}>
    <aside className="pc-int-aside" aria-label={c.where}>
      {!published ? expression : null}
      <p className="pc-int-here">{stops[current]?.title ?? ''}</p>
      {!published && elements.length ? <nav className="pc-int-thread" aria-label={c.thread.title}>
        <p className="pc-int-figure-title">{c.thread.title}</p>
        <ol>{elements.map(element => { const where = place(element); return <li key={element.id} data-lit={isReached(where) || undefined}>
          <a href={`#${anchor(where === 'encounter' ? order[0] : where)}`} onClick={remember} aria-current={here !== null && indexOf(where) === here ? 'location' : undefined}>
            <svg className="pc-int-note-mark" viewBox="0 0 20 20" aria-hidden="true"><KindMark kind={element.kind} x={10} y={10}/></svg>
            <span className="pc-int-thread-kind">{qcopy.kind[element.kind]}</span>
            <span className="pc-int-thread-label">{plainText(element.label)}</span>
          </a>
        </li> })}</ol>
        <p className="pc-int-figure-note">{c.thread.note}</p>
      </nav> : null}
      {upcoming && reached !== null ? <a className="pc-int-next-up" href={`#${upcoming.id}`} onClick={remember}><span className="pc-int-label">{c.nextUp}</span> {upcoming.title}</a> : null}
      {returnTo !== null ? <button type="button" className="pc-int-return" onClick={goBack}>{c.returnTo}</button> : null}
      <a className="pc-int-back" href={published ? '#reading-title' : '#encounter'} onClick={remember}>{c.back} <span aria-hidden="true">↑</span></a>
    </aside>

    <div className="pc-int-text">
      {published && slug === 'accessibility-ai' && decision && inv.brief ? <BeforeAfter slug={slug} left={plainText(inv.visual.left)} right={plainText(inv.visual.right)} before={decision.prevailing} after={inv.brief.result}/> : null}
      {chapters.map(chapter => <section key={chapter.id} id={chapter.id} className="pc-int-chapter" aria-labelledby={`${chapter.id}-title`}>
        <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
        {chapter.keys.map(passage)}
      </section>)}

      {published && caveats.length ? <section id="how-i-know" className="pc-int-chapter pc-int-know" aria-labelledby="how-i-know-title">
        <h2 id="how-i-know-title">{c.howIKnow}</h2>
        {caveats.map(([key, label]) => <section key={key}><h3>{label}</h3><p><Stressed text={inv[key]!}/></p></section>)}
      </section> : null}
      <section className="pc-int-further" id="further" data-int-passage={indexOf('further')} aria-labelledby="pc-int-further-title">
        <h2 id="pc-int-further-title">{c.further.title}</h2>
        {open_.length || inv.differently ? <div className="pc-int-open">
          <p className="pc-int-label">{c.further.open}</p>
          {open_.map(element => <React.Fragment key={element.id}><ElementNote element={element}/><p className="pc-int-muted">{element.why}</p></React.Fragment>)}
          {inv.differently ? <><h3>{c.differently}</h3><p><Stressed text={inv.differently}/></p></> : null}
        </div> : null}
        {areasOf(slug).length ? <div className="pc-int-areas">
          <p className="pc-int-label">{c.further.areas}</p>
          <ul>{areasOf(slug).map(area => <li key={area.id}><a href={publicPath(workHref(area.id))}>{area.label}</a></li>)}</ul>
        </div> : null}
        {path && next ? <p className="pc-int-next"><span className="pc-int-label">{c.further.path(path.label)}</span> <a href={publicPath(next.path)}>{caseNames[next.slug] ?? plainText(next.title)}</a></p> : null}
        <Layer title={c.governance.title}><ul className="pc-int-governance">
          <li>{c.governance.case(entry.revision)}</li>
          {questions.length ? <li>{c.governance.questions(inCaseWords, questions.length - inCaseWords)}</li> : null}
          {leadsFrom(slug).length ? <li>{c.governance.links}</li> : null}
          {expression ? <li>{c.governance.figures}</li> : null}
          <li>{c.governance.made}</li>
        </ul></Layer>
        <p><a href={published ? '#reading-title' : '#encounter'}>{c.back} <span aria-hidden="true">↑</span></a></p>
      </section>
    </div>
  </div>
}

type Chapter = { id: string; title: string; keys: Key[] }
function integratedChapters(inv: Investigation): Chapter[] {
  return caseQuestions.map(chapter => ({ id: chapter.id, title: chapter.title, keys: chapter.fields.filter((key): key is Key => key !== 'notOwned' && key !== 'measurement' && key !== 'limitations' && !!inv[key]) })).filter(chapter => chapter.keys.length)
}
/** The published page's contents list, in the order the integrated reading tells the case. */
function chapterStops(inv: Investigation, chapters: Chapter[], published: boolean) {
  const stops = chapters.map(({ id, title }) => ({ id, title }))
  if (published && (inv.notOwned || inv.measurement || inv.limitations)) stops.push({ id: 'how-i-know', title: c.howIKnow })
  return [...stops, { id: 'further', title: c.further.title }]
}
export const integratedContents = (inv: Investigation) => chapterStops(inv, integratedChapters(inv), true)

/** The specimen page: the encounter composed for review, then the reading. */
export function IntegratedInvestigation({ entry, page }: { entry: PublicEntry; page: ReadingPageData }) {
  const inv = entry.investigation!, slug = entry.slug!, evidence = page.projection.evidence
  const headline = inv.figures?.find(figure => figure.headline)
  const chapters = integratedChapters(inv)
  const open = (id: string) => () => { const target = document.getElementById(id); if (target instanceof HTMLDetailsElement) target.open = true }
  return <article className="pc-int" data-character={inv.interactive === 'move-the-checkpoint' ? 'checkpoint' : undefined}>
    <p className="reading-specimen-notice" role="note">{c.notice(entry.revision)} <a href={publicPath(entry.path)}>{c.published}</a> · <a href={publicPath('/system/compositions/intentional-revelation/')}>{c.specimens}</a></p>
    <header className="pc-int-encounter" id="encounter">
      <p className="pc-int-kicker">{caseLabel(slug) ?? caseNames[slug]}</p>
      {inv.descriptor ? <p className="pc-int-descriptor">{inv.descriptor}</p> : null}
      <h1 id="reading-title"><Stressed text={entry.title} heading/></h1>
      <p className="pc-int-summary"><Stressed text={entry.summary}/></p>
      {headline ? <div className="pc-int-claims" role="group" aria-label={c.claims(1)}>
        <details className="pc-int-claim" data-kind="figure">
          <summary><StatementMark kind="figure"/><span className="pc-int-claim-kind">{c.encounterClaim}</span></summary>
          <div className="pc-int-claim-body">
            <p><strong>{headline.value}</strong> {headline.unit}. {headline.label}.</p>
            <p><span className="pc-int-label">{c.limit}</span> {headline.qualifier}</p>
            <Sources ids={headline.evidenceIds} evidence={evidence}/>
          </div>
        </details>
      </div> : null}
      <Layer title={c.contribution}><p><Stressed text={entry.contribution}/></p></Layer>
      <nav className="pc-int-invite" aria-label="Ways in">
        {chapters[0] ? <a href={`#${chapters[0].id}`}>{c.invite.read} <span aria-hidden="true">↓</span></a> : null}
        {leadsFrom(slug).length ? <a href="#question" onClick={open('question')}>{c.invite.question} <span aria-hidden="true">↓</span></a> : null}
      </nav>
    </header>
    <IntegratedBody entry={entry} page={page}/>
  </article>
}
