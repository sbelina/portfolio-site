import React, { useEffect, useRef, useState } from 'react'
import { publicPath } from '../public-path'
import { Stressed } from '../content/emphasis'
import { caseNames } from '../content/primary-evidence'
import { fieldInvestigations, perspectives, questionFieldCopy as qcopy, type FieldElement, type FieldInvestigation } from '../content/question-field'
import { revelationCopy as copy, revelationQuestions, revelationSlug } from '../content/revelation'
import { FigureNote } from './FigureNote'
import { implicationLabels, kindLabels } from '../reading/InvestigationNarrative'
import type { QuestionFieldData } from './QuestionField'

/**
 * Intentional revelation (Sami Belina, 15 December 2026; docs/codex/DEC-16-INTENTIONAL-REVELATION.md): three
 * comparative specimens that reveal the same records under different conditions. Each specimen is complete without
 * JavaScript, and every layer is in the page from the start:
 * - R1 uses native disclosures;
 * - R2 lights elements as passages are read, all lit without script;
 * - R3 lists every question with its investigations when there is no script.
 * The records are the question field's, which point into the approved case texts, so this page adds no content and
 * states no new relationship.
 */
type Cases = QuestionFieldData['cases']

/** A question's provenance, wording and approval, each said apart, as the question field says them. */
const attribution = (element: FieldElement) => [element.provenance ? qcopy.provenance[element.provenance] : null, qcopy.wording[element.wording], qcopy.approval[element.approval]].filter(Boolean).join('; ')
const anchorOf = (investigation: FieldInvestigation) => investigation.elements.find(element => element.places)!
/** The perspectives that concern a work, with the other works each concerns. */
const leadsFrom = (slug: string) => perspectives.filter(item => item.relevant.some(link => link.slug === slug)).map(item => ({ perspective: item, others: item.relevant.filter(link => link.slug !== slug) })).filter(item => item.others.length)

/** A visible depth gauge: how far in this layer is, and how many lie beneath, so further understanding is perceptible. */
function Depth({ depth, of }: { depth: number; of: number }) {
  return <span className="pc-rv-depth" aria-label={copy.depthLabel(depth, of)} role="img">{Array.from({ length: of }, (_, n) => <span key={n} data-on={n < depth || undefined}/>)}</span>
}

function ElementLine({ element }: { element: FieldElement }) {
  return <>
    <span className="pc-rv-kind">{qcopy.kind[element.kind]}</span>{' '}
    {element.kind === 'question' ? <span className="pc-rv-question">{element.label}</span> : <q className="pc-rv-excerpt"><Stressed text={element.label}/></q>}
    {element.kind === 'question' ? <span className="pc-rv-attribution"> ({attribution(element)})</span> : null}
  </>
}

/** R1 · the visitor asks for each layer: nested disclosures, each saying what it holds before it is opened. */
function ByDepth({ investigation, cases }: { investigation: FieldInvestigation; cases: Cases }) {
  const work = cases.find(item => item.slug === investigation.slug)
  const anchor = anchorOf(investigation), phenomenon = investigation.elements.find(element => element.kind === 'phenomenon')
  const leads = leadsFrom(investigation.slug)
  const otherCount = new Set(leads.flatMap(item => item.others.map(link => link.slug))).size
  const L = copy.r1.layers
  return <section className="pc-rv-specimen" aria-labelledby="pc-rv-r1">
    <h2 id="pc-rv-r1">{copy.r1.title}</h2>
    <p className="pc-rv-condition">{copy.r1.condition}</p>
    <article className="pc-rv-card">
      <p className="pc-rv-name">{caseNames[investigation.slug]}</p>
      {work ? <h3 className="pc-rv-work"><a href={publicPath(work.href)}><Stressed text={work.title} heading/></a></h3> : null}
      {phenomenon ? <p><q className="pc-rv-excerpt"><Stressed text={phenomenon.label}/></q></p> : null}
      <details className="pc-rv-layer">
        <summary><Depth depth={1} of={4}/> <span className="pc-rv-layer-title">{L.question.title}</span> <span className="pc-rv-inside">{L.question.inside}</span></summary>
        <p className="pc-rv-question-large">{anchor.label}</p>
        <p className="pc-rv-attribution">{attribution(anchor)}. {qcopy.anchorLine} {qcopy.historical}</p>
        <details className="pc-rv-layer">
          <summary><Depth depth={2} of={4}/> <span className="pc-rv-layer-title">{L.thread.title}</span> <span className="pc-rv-inside">{L.thread.inside(investigation.elements.length)}</span></summary>
          <ol className="pc-rv-thread">{investigation.elements.map(element => <li key={element.id} data-kind={element.kind}><ElementLine element={element}/></li>)}</ol>
          <details className="pc-rv-layer">
            <summary><Depth depth={3} of={4}/> <span className="pc-rv-layer-title">{L.leads.title}</span> <span className="pc-rv-inside">{L.leads.inside(otherCount)}</span></summary>
            {leads.map(({ perspective, others }) => <div key={perspective.id} className="pc-rv-lead">
              <p className="pc-rv-question">{perspective.label} <span className="pc-rv-attribution">({qcopy.source[perspective.source]})</span></p>
              <ul>{others.map(link => { const other = cases.find(item => item.slug === link.slug); return <li key={link.slug + link.element}>{other ? <a href={publicPath(other.href)}>{caseNames[link.slug]}</a> : caseNames[link.slug]}: {link.why}</li> })}</ul>
            </div>)}
            <details className="pc-rv-layer">
              <summary><Depth depth={4} of={4}/> <span className="pc-rv-layer-title">{L.field.title}</span> <span className="pc-rv-inside">{L.field.inside}</span></summary>
              <p>{copy.r1.fieldText} <a href={publicPath('/system/question-field/')}>{copy.baseline.link}</a></p>
            </details>
          </details>
        </details>
      </details>
      {work ? <p className="pc-rv-read"><a href={publicPath(work.href)}>{copy.r1.read}</a></p> : null}
    </article>
  </section>
}

/** One mark per kind of element: shape first, so the figure reads without colour. */
function KindMark({ kind, x, y }: { kind: FieldElement['kind']; x: number; y: number }) {
  const r = 7
  if (kind === 'question') return <circle className="pc-rv-mark pc-rv-mark--ring" cx={x} cy={y} r={r}/>
  if (kind === 'discovery') return <path className="pc-rv-mark" d={`M${x} ${y - r * 1.2}L${x + r * 1.2} ${y}L${x} ${y + r * 1.2}L${x - r * 1.2} ${y}Z`}/>
  if (kind === 'intervention' || kind === 'creation') return <path className="pc-rv-mark" d={`M${x} ${y - r}L${x + r} ${y + r * .8}L${x - r} ${y + r * .8}Z`}/>
  if (kind === 'condition') return <rect className="pc-rv-mark" x={x - r * .85} y={y - r * .85} width={r * 1.7} height={r * 1.7}/>
  if (kind === 'assumption') return <circle className="pc-rv-mark pc-rv-mark--held" cx={x} cy={y} r={r * .8}/>
  return <circle className="pc-rv-mark" cx={x} cy={y} r={r * .8}/>
}

/** R2 · the visitor reaches each passage: the figure beside the text lights what has been read. */
function ByReading({ investigation }: { investigation: FieldInvestigation }) {
  const [reached, setReached] = useState<number | null>(null)
  const text = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const items = [...(text.current?.querySelectorAll<HTMLElement>('[data-index]') ?? [])]
    if (!items.length || !('IntersectionObserver' in window)) return
    setReached(-1)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { const at = Number((entry.target as HTMLElement).dataset.index); setReached(now => Math.max(now ?? -1, at)) }
    }, { rootMargin: '0px 0px -45% 0px' })
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])
  const ROW = 52, H = investigation.elements.length * ROW + 12
  return <section className="pc-rv-specimen" aria-labelledby="pc-rv-r2">
    <h2 id="pc-rv-r2">{copy.r2.title}</h2>
    <p className="pc-rv-condition">{copy.r2.condition}</p>
    <div className="pc-rv-reading">
      <ol className="pc-rv-passages" ref={text}>{investigation.elements.map((element, n) => <li key={element.id} data-index={n} data-lit={reached === null || n <= reached || undefined}>
        <ElementLine element={element}/>
        <p className="pc-rv-why">{element.why}</p>
      </li>)}</ol>
      <figure className="pc-rv-figure" aria-labelledby="pc-rv-figure-title" data-enhanced={reached !== null || undefined}>
        <p className="pc-rv-figure-title" id="pc-rv-figure-title">{copy.r2.figure}</p>
        <svg viewBox={`0 0 260 ${H}`} role="img" aria-label={`${copy.r2.figure}: ${investigation.elements.length} elements, from ${qcopy.kind[investigation.elements[0].kind].toLowerCase()} to ${qcopy.kind[investigation.elements[investigation.elements.length - 1].kind].toLowerCase()}. The list beside it gives every element.`}>
          <line className="pc-rv-spine" x1={18} x2={18} y1={ROW / 2} y2={H - ROW / 2 - 12}/>
          {investigation.elements.map((element, n) => <g key={element.id} className="pc-rv-node" data-lit={reached === null || n <= reached || undefined}>
            <KindMark kind={element.kind} x={18} y={ROW * n + ROW / 2}/>
            <text x={36} y={ROW * n + ROW / 2 + 4}>{qcopy.kind[element.kind]}</text>
          </g>)}
        </svg>
        <FigureNote label="Legend and how to read this figure">
          <p>{copy.r2.figureLabel}</p>
          <p>Filled circle: the situation. Smaller circle: the explanation people held. Ring: a question. Diamond: a discovery. Triangle: something made or changed. Square: what is still in place.</p>
          <p>{copy.r2.note}</p>
        </FigureNote>
      </figure>
    </div>
  </section>
}

/** R3 · the visitor chooses a question: the investigations it concerns come forward, the field growing from that choice. */
function ByInterest({ cases }: { cases: Cases }) {
  const [enhanced, setEnhanced] = useState(false)
  const [chosen, setChosen] = useState<string | null>(null)
  const [work, setWork] = useState<string | null>(null)
  useEffect(() => setEnhanced(true), [])
  const offered = revelationQuestions.map(id => perspectives.find(item => item.id === id)!).filter(Boolean)
  const linksOf = (id: string) => offered.find(item => item.id === id)!.relevant.filter(link => cases.some(item => item.slug === link.slug))
  const figure = (id: string) => {
    const links = linksOf(id), ROW = 58, H = Math.max(links.length * ROW, 120) + 10, qy = H / 2
    return <svg className="pc-rv-emerge" viewBox={`0 0 520 ${H}`} aria-hidden="true">
      <circle className="pc-rv-mark pc-rv-mark--ring" cx={30} cy={qy} r={9}/>
      {links.map((link, n) => { const y = ROW * n + ROW / 2 + 5; return <g key={link.slug} className="pc-rv-arm" data-chosen={work === link.slug || undefined}>
        <path className="pc-rv-proposal" d={`M40 ${qy}C120 ${qy} 120 ${y} 200 ${y}`}/>
        <circle className="pc-rv-mark" cx={210} cy={y} r={7}/>
        <text x={226} y={y + 4}>{caseNames[link.slug]}</text>
      </g> })}
    </svg>
  }
  const workPanel = (slug: string) => {
    const investigation = fieldInvestigations.find(item => item.slug === slug), item = cases.find(entry => entry.slug === slug)
    if (!investigation) return null
    const anchor = anchorOf(investigation)
    return <p className="pc-rv-workline">{copy.r3.anchor} <span className="pc-rv-question">{anchor.label}</span> <span className="pc-rv-attribution">({attribution(anchor)})</span>{item ? <> <a href={publicPath(item.href)}>{copy.r1.read}</a></> : null}</p>
  }
  return <section className="pc-rv-specimen" aria-labelledby="pc-rv-r3">
    <h2 id="pc-rv-r3">{copy.r3.title}</h2>
    <p className="pc-rv-condition">{copy.r3.condition}</p>
    {enhanced ? <>
      <fieldset className="pc-spiral-set pc-rv-choices">
        <legend>{copy.r3.choose}</legend>
        {offered.map(item => <button type="button" key={item.id} aria-pressed={chosen === item.id} onClick={() => { setChosen(chosen === item.id ? null : item.id); setWork(null) }}>{item.label}</button>)}
      </fieldset>
      <div className="pc-rv-emerging" aria-live="polite">
        {chosen ? <>
          <p className="pc-rv-question">{offered.find(item => item.id === chosen)!.label} <span className="pc-rv-attribution">({qcopy.source[offered.find(item => item.id === chosen)!.source]}) · {copy.r3.concerns(linksOf(chosen).length)}</span></p>
          {figure(chosen)}
          <ul className="pc-rv-works">{linksOf(chosen).map(link => <li key={link.slug}>
            <button type="button" aria-pressed={work === link.slug} onClick={() => setWork(work === link.slug ? null : link.slug)}>{caseNames[link.slug]}</button> {link.why}
            {work === link.slug ? workPanel(link.slug) : null}
          </li>)}</ul>
        </> : <p className="pc-rv-attribution">{copy.r3.none}</p>}
      </div>
    </> : <>
      <p className="pc-rv-attribution">{copy.r3.allNote}</p>
      {offered.map(item => <div key={item.id} className="pc-rv-lead">
        <p className="pc-rv-question">{item.label} <span className="pc-rv-attribution">({qcopy.source[item.source]})</span></p>
        <ul>{linksOf(item.id).map(link => <li key={link.slug}><strong>{caseNames[link.slug]}</strong>: {link.why}{workPanel(link.slug)}</li>)}</ul>
      </div>)}
    </>}
  </section>
}

/** The specimen page (/system/compositions/intentional-revelation/, noindex). */
export function RevelationStudies({ data, revelation }: { data?: QuestionFieldData; revelation?: RevelationData }) {
  const cases = data?.cases ?? []
  const investigation = fieldInvestigations.find(item => item.slug === revelationSlug)!
  return <>
    <p className="pc-kicker">{copy.kicker}</p>
    <h1>{copy.title}</h1>
    <p className="pc-rv-intro">{copy.intro}</p>
    <p className="pc-rv-attribution">{copy.attribution}</p>
    <section className="pc-rv-specimen pc-rv-baseline" aria-labelledby="pc-rv-r0">
      <h2 id="pc-rv-r0">{copy.baseline.title}</h2>
      <p>{copy.baseline.text} <a href={publicPath('/system/question-field/')}>{copy.baseline.link}</a></p>
    </section>
    <ByDepth investigation={investigation} cases={cases}/>
    <ByReading investigation={investigation}/>
    <ByInterest cases={cases}/>
    <ByAccess investigation={investigation} cases={cases} data={revelation}/>
  </>
}

/** R4's data: the foreground and the evidence layer, from the approved release entry at prerender. */
export type RevelationData = {
  summary: string
  statements: readonly { id: string; kind: keyof typeof kindLabels; text: string; limitation: string }[]
  implications: readonly { kind: keyof typeof implicationLabels; text: string }[]
}
type Layer = 'inquiry' | 'evidence' | 'relationships'
const layerOrder: readonly Layer[] = ['inquiry', 'evidence', 'relationships']

/**
 * The orbits: the foreground at the centre, a ring for each layer of access. A ring brightens once its layer has been
 * opened, in whatever order. It marks what has been visited, not progress through a sequence; a faint ring is a layer
 * not yet opened.
 */
function Orbits({ opened }: { opened: ReadonlySet<Layer> }) {
  return <svg className="pc-rv-orbits" viewBox="0 0 120 120" role="img" aria-label={`${copy.r4.orbit}: ${opened.size} of ${layerOrder.length}${opened.size ? ` (${layerOrder.filter(layer => opened.has(layer)).map(layer => copy.r4.layers[layer].title).join(', ')})` : ''}.`}>
    {layerOrder.map((layer, n) => <ellipse key={layer} className="pc-rv-orbit" data-open={opened.has(layer) || undefined} cx={60} cy={60} rx={24 + n * 16} ry={14 + n * 10} transform="rotate(-24 60 60)"/>)}
    <circle className="pc-rv-core" cx={60} cy={60} r={7}/>
  </svg>
}

/** R4 · an authored foreground; inquiry, evidence and relationships beneath it, as siblings, opened in any order. */
export function ByAccess({ investigation, cases, data }: { investigation: FieldInvestigation; cases: Cases; data?: RevelationData }) {
  const [opened, setOpened] = useState<ReadonlySet<Layer>>(new Set())
  const toggle = (layer: Layer) => (event: React.SyntheticEvent<HTMLDetailsElement>) => { const open = event.currentTarget.open; if (open) setOpened(now => new Set([...now, layer])) }
  const work = cases.find(item => item.slug === investigation.slug)
  const questions = investigation.elements.filter(element => element.kind === 'question')
  const leads = leadsFrom(investigation.slug)
  const others = new Set(leads.flatMap(item => item.others.map(link => link.slug)))
  const L = copy.r4.layers
  return <section className="pc-rv-specimen" aria-labelledby="pc-rv-r4">
    <h2 id="pc-rv-r4">{copy.r4.title}</h2>
    <p className="pc-rv-condition">{copy.r4.condition}</p>
    <div className="pc-rv-access">
      <Orbits opened={opened}/>
      <article className="pc-rv-foreground" aria-label={copy.r4.foreground}>
        <p className="pc-rv-name">{caseNames[investigation.slug]}</p>
        {work ? <h3 className="pc-rv-work"><a href={publicPath(work.href)}><Stressed text={work.title} heading/></a></h3> : null}
        {data ? <p><Stressed text={data.summary}/></p> : null}
      </article>
    </div>
    <div className="pc-rv-access-layers">
      <details className="pc-rv-access-layer" onToggle={toggle('inquiry')}>
        <summary><span className="pc-rv-layer-title">{L.inquiry.title}</span> <span className="pc-rv-inside">{L.inquiry.inside(questions.length)}</span></summary>
        <ul>{questions.map(element => <li key={element.id}><span className="pc-rv-question">{element.label}</span> <span className="pc-rv-attribution">({attribution(element)})</span></li>)}</ul>
      </details>
      <details className="pc-rv-access-layer" onToggle={toggle('evidence')}>
        <summary><span className="pc-rv-layer-title">{L.evidence.title}</span> <span className="pc-rv-inside">{L.evidence.inside(data?.statements.length ?? 0, data?.implications.length ?? 0)}</span></summary>
        <ul>{data?.statements.map(statement => <li key={statement.id}><span className="pc-rv-kind">{kindLabels[statement.kind]}</span> <Stressed text={statement.text}/> <span className="pc-rv-attribution pc-rv-limit">Limit: {statement.limitation}</span></li>)}</ul>
        <ul>{data?.implications.map(item => <li key={item.text} data-kind={item.kind}><span className="pc-rv-kind">{implicationLabels[item.kind]}</span> <Stressed text={item.text}/></li>)}</ul>
      </details>
      <details className="pc-rv-access-layer" onToggle={toggle('relationships')}>
        <summary><span className="pc-rv-layer-title">{L.relationships.title}</span> <span className="pc-rv-inside">{L.relationships.inside(others.size)}</span></summary>
        {leads.map(({ perspective, others: links }) => <div key={perspective.id} className="pc-rv-lead">
          <p className="pc-rv-question">{perspective.label} <span className="pc-rv-attribution">({qcopy.source[perspective.source]})</span></p>
          <ul>{links.map(link => { const other = cases.find(item => item.slug === link.slug); return <li key={link.slug + link.element}>{other ? <a href={publicPath(other.href)}>{caseNames[link.slug]}</a> : caseNames[link.slug]}: {link.why}</li> })}</ul>
        </div>)}
      </details>
    </div>
  </section>
}
