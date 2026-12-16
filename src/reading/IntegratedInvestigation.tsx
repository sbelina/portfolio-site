import React, { useEffect, useState } from 'react'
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
import { caseQuestions, CenterStatement, contributionLabels, implicationLabels, kindLabels } from './InvestigationNarrative'
import { DecisionFork } from './BlueprintMap'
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
  summary: 'encounter', 'decision.prevailing': 'workingExplanation', investigation: 'investigation', relationshipDiscovered: 'relationshipDiscovered',
  response: 'response', consequence: 'consequence', differently: 'further',
}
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
function Claims({ statements, evidence }: { statements: readonly Statement[]; evidence: readonly PublicEvidence[] }) {
  return <div className="pc-int-claims" role="group" aria-label={c.claims(statements.length)}>
    {statements.map(statement => <details key={statement.id} className="pc-int-claim" data-kind={statement.kind}>
      <summary><StatementMark kind={statement.kind}/><span className="pc-int-claim-kind">{kindLabels[statement.kind]}</span> <span className="pc-int-claim-text"><Stressed text={statement.text}/></span></summary>
      <div className="pc-int-claim-body">
        <p><strong>{contributionLabels[statement.contribution]}.</strong> <span className="pc-int-label">{c.limit}</span> {statement.limitation}</p>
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
 * The order of work, Claims' own expression: two steps whose order the change reversed. The check marks verification and
 * moves from after payment to before it when the reading reaches the change. Without JavaScript it rests at the result.
 */
function OrderOfWork({ views, after }: { views: readonly { id: string; label: string }[]; after: boolean | null }) {
  const rows = views.map(view => { const [name, steps = ''] = view.label.split(': '); return { id: view.id, name, steps: steps.split(' → ') } })
  if (rows.length !== 2 || rows.some(row => row.steps.length !== 2)) return null
  const state = after === null ? 'resting' : after ? 'after' : 'before'
  const verifyAt = (row: number) => rows[row].steps.findIndex(step => /verif/i.test(step))
  const x = (step: number) => 84 + step * 96
  return <figure className="pc-int-order" data-state={state}>
    <p className="pc-int-figure-title">{c.order.title} <span className="pc-int-tag">{c.order.tag}</span></p>
    <svg viewBox="0 0 244 78" role="img" aria-label={c.order.describe(after)}>
      {rows.map((row, n) => <g key={row.id} className="pc-int-order-row" data-current={(state === 'before' ? n === 0 : n === 1) || undefined}>
        <text className="pc-int-order-name" x={0} y={24 + n * 38}>{row.name}</text>
        {row.steps.map((step, k) => <text key={step} x={x(k)} y={24 + n * 38}>{step}</text>)}
        <path className="pc-int-order-arrow" d={`M${x(0) + 46} ${19 + n * 38}H${x(1) - 24}m-5 -4l5 4l-5 4`}/>
      </g>)}
      <g className="pc-int-order-mark" style={{ '--to-x': `${x(verifyAt(1)) - x(verifyAt(0))}px`, '--to-y': '38px' } as React.CSSProperties}>
        <circle cx={x(verifyAt(0)) - 11} cy={19} r={6.5}/>
        <path d={`M${x(verifyAt(0)) - 14.3} ${19}l2.4 2.5l4.4 -4.8`}/>
      </g>
    </svg>
    <p className="pc-int-figure-note">{c.order.note}</p>
  </figure>
}

/** R3 at the discovery: a question that opens the other investigations it concerns, each link a proposal and said so. */
function QuestionBranch({ slug, related }: { slug: string; related: NonNullable<ReadingPageData['related']> }) {
  const lead = leadsFrom(slug)[0]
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
        {others.map((link, n) => { const y = ROW * n + ROW / 2; return <g key={link.slug}>
          <path className="pc-int-branch-line" pathLength={1} d={`M24 ${qy}C90 ${qy} 90 ${y} 150 ${y}`}/>
          <circle className="pc-rv-mark" cx={160} cy={y} r={6}/>
          <text x={174} y={y + 4}>{caseNames[link.slug] ?? link.slug}</text>
        </g> })}
      </svg>
      <ul>{others.map(link => { const other = related.find(item => item.slug === link.slug); return <li key={link.slug + link.element}>
        {other ? <a href={publicPath(other.path)}>{caseNames[link.slug] ?? plainText(other.title)}</a> : <strong>{caseNames[link.slug] ?? link.slug}</strong>}: {link.why}
      </li> })}</ul>
      <p><a href={publicPath('/system/question-field/')}>{c.question.field}</a></p>
    </div>
  </details>
}

export function IntegratedInvestigation({ entry, page }: { entry: PublicEntry; page: ReadingPageData }) {
  const inv = entry.investigation!, slug = entry.slug!, evidence = page.projection.evidence, related = page.related ?? []
  const record = fieldInvestigations.find(item => item.slug === slug)
  const elements = record?.elements ?? []
  const chapters = caseQuestions.map(chapter => ({ ...chapter, keys: chapter.fields.filter((key): key is Key => key !== 'notOwned' && key !== 'measurement' && key !== 'limitations' && !!inv[key]) })).filter(chapter => chapter.keys.length)
  const order: Place[] = [...chapters.flatMap(chapter => chapter.keys), 'further']
  const indexOf = (at: Place) => at === 'encounter' ? -1 : order.indexOf(at)
  // How far the reader has come (null: no script, so everything counts as reached) and the passage now being read.
  const [reached, setReached] = useState<number | null>(null)
  const [here, setHere] = useState<number | null>(null)
  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('[data-int-passage]')]
    let frame = 0
    const measure = () => {
      frame = 0
      const line = innerHeight * .55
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
  const changeAt = order.indexOf('response')
  const after = reached === null ? null : changeAt >= 0 && reached >= changeAt
  const headline = inv.figures?.find(figure => figure.headline)
  const decision = inv.decision
  const unproven = decision?.implications.filter(item => item.kind === 'unproven') ?? []
  const path = workPaths.find(item => (item.slugs as readonly string[]).includes(slug))
  const nextSlug = path ? (path.slugs as readonly string[])[(path.slugs as readonly string[]).indexOf(slug) + 1] : undefined
  const next = nextSlug ? related.find(item => item.slug === nextSlug) : undefined
  const open = (id: string) => () => { const target = document.getElementById(id); if (target instanceof HTMLDetailsElement) target.open = true }
  const chapterOf = (n: number | null) => n === null || n < 0 ? null : order[n] === 'further' ? c.further.title : chapters.find(chapter => (chapter.keys as readonly Place[]).includes(order[n]))?.title ?? null

  const contextual = (key: Key) => {
    if (key === 'investigation') return <>
      {inv.brief?.evidence ? <Layer title={c.method}><p><Stressed text={inv.brief.evidence}/></p></Layer> : null}
    </>
    if (key === 'relationshipDiscovered') return <QuestionBranch slug={slug} related={related}/>
    if (key === 'response') return <>
      {decision ? <Layer title={c.options}>
        <DecisionFork decision={decision}/>
        <ol className="pc-int-options">{decision.alternatives.map(item => <li key={item.option} data-status={item.status}><strong>{item.option}.</strong> <Stressed text={item.note}/></li>)}</ol>
        <p><Stressed text={decision.ownership}/></p>
      </Layer> : null}
      {inv.notOwned ? <Layer title={c.notOwned}><p><Stressed text={inv.notOwned}/></p></Layer> : null}
      {inv.blueprint ? <Layer title={c.blueprint}><ServiceBlueprint blueprint={inv.blueprint} composed/></Layer> : null}
    </>
    if (key === 'consequence') return <>
      {unproven.length ? <aside className="pc-int-margin" aria-label={implicationLabels.unproven}>{unproven.map(item => <p key={item.text}><span className="pc-int-label">{implicationLabels.unproven}</span> <Stressed text={item.text}/></p>)}</aside> : null}
      {inv.measurement || inv.figures?.length ? <Layer title={c.measured}>
        {inv.figures?.map(figure => <p key={figure.id} className="pc-int-figure"><strong>{figure.value}</strong> {figure.unit}. {figure.label}. <span className="pc-int-muted">{figure.qualifier}</span></p>)}
        {inv.measurement ? <p><Stressed text={inv.measurement}/></p> : null}
      </Layer> : null}
      {inv.limitations ? <Layer title={c.limitations}><p><Stressed text={inv.limitations}/></p></Layer> : null}
    </>
    return null
  }

  const passage = (key: Key) => {
    const text = inv[key]!
    const statements = inv.statements.filter(statement => statement.section === key)
    const notes = elements.filter(element => place(element) === key && (element.kind === 'question' || element.kind === 'assumption'))
    const center = key === 'relationshipDiscovered' ? text.match(/^==(.+?)==\s*([\s\S]*)$/) : null
    return <div key={key} className="pc-int-passage" id={anchor(key)} data-int-passage={indexOf(key)} data-reached={isReached(key) || undefined}>
      {notes.map(element => <ElementNote key={element.id} element={element}/>)}
      {center ? <><div className="investigation-center-frame"><p className="investigation-center"><CenterStatement text={center[1]}/></p></div>{center[2] ? <p><Stressed text={center[2]}/></p> : null}</> : <p><Stressed text={text}/></p>}
      {statements.length ? <Claims statements={statements} evidence={evidence}/> : null}
      {contextual(key)}
    </div>
  }

  const open_ = elements.filter(element => place(element) === 'further')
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

    <div className="pc-int-body">
      <aside className="pc-int-aside" aria-label="Where you are in the inquiry">
        {inv.interactive === 'move-the-checkpoint' && inv.blueprint ? <OrderOfWork views={inv.blueprint.views} after={after}/> : null}
        <p className="pc-int-here" aria-hidden="true">{chapterOf(here) ?? ''}</p>
        {elements.length ? <nav className="pc-int-thread" aria-label={c.thread.title}>
          <p className="pc-int-figure-title">{c.thread.title}</p>
          <ol>{elements.map(element => { const at = place(element); return <li key={element.id} data-lit={isReached(at) || undefined}>
            <a href={`#${anchor(at)}`} aria-current={here !== null && indexOf(at) === here ? 'location' : undefined}>
              <svg className="pc-int-note-mark" viewBox="0 0 20 20" aria-hidden="true"><KindMark kind={element.kind} x={10} y={10}/></svg>
              <span className="pc-int-thread-kind">{qcopy.kind[element.kind]}</span>
              <span className="pc-int-thread-label">{plainText(element.label)}</span>
            </a>
          </li> })}</ol>
          <p className="pc-int-figure-note">{c.thread.note}</p>
        </nav> : null}
        <a className="pc-int-back" href="#encounter">{c.back} <span aria-hidden="true">↑</span></a>
      </aside>

      <div className="pc-int-text">
        {chapters.map(chapter => <section key={chapter.id} id={chapter.id} className="pc-int-chapter" aria-labelledby={`${chapter.id}-title`}>
          <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
          {chapter.keys.map(passage)}
        </section>)}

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
          <p><a href="#encounter">{c.back} <span aria-hidden="true">↑</span></a></p>
        </section>
      </div>
    </div>
  </article>
}
