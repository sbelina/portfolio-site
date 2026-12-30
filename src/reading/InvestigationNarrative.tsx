import { ReadingStop } from '../components/DecisionExamples'
import { publicPath } from '../public-path'
import { SpiralThread } from '../design/SpiralThread'
import { foldFor } from '../construction/reading-thread'
import { InquiryStudy } from './InquiryStudies'
import React from 'react'
import type { PublicEvidence } from '../content/model'
import type { Investigation } from '../content/investigation'
import { MoveTheCheckpoint } from './MoveTheCheckpoint'
import { ServiceBlueprint } from './ServiceBlueprint'
import { AskItDifferently, ProposalsToProblems } from './CaseVisuals'
import { LayerStack, PinnedStory, SourceCites } from '../design/Interactions'
import { plainText, Spoken, Stressed } from '../content/emphasis'
import { BeforeAfter, MethodProfile, ProcessDial } from '../design/CaseFigures'
import { CaseArtifacts } from './CaseArtifacts'
import { CaseLenses } from './CaseLenses'
import { claimsLenses } from '../content/case-lenses'
import { checkpointContract } from '../content/instruments'
import { DecisionFork, ProcessThread } from './BlueprintMap'
type Field = 'observedCondition' | 'workingExplanation' | 'investigation' | 'relationshipDiscovered' | 'response' | 'consequence' | 'notOwned' | 'measurement' | 'limitations'
/**
 * Every case answers four questions, in this order, then says what I'd do differently.
 * Caveats gather in How I know at the end, not up front.
 */
export const caseQuestions: { id: string; title: string; fields: readonly Field[] }[] = [
  { id: 'problem', title: 'What was the problem', fields: ['observedCondition', 'workingExplanation'] },
  { id: 'how-i-knew', title: 'How I knew', fields: ['investigation', 'relationshipDiscovered'] },
  { id: 'what-i-did', title: 'What I did', fields: ['response'] },
  { id: 'what-changed', title: 'What changed', fields: ['consequence'] },
]
const caveats = [['notOwned', 'What I didn’t own'], ['measurement', 'How this was measured'], ['limitations', 'Limitations']] as const
const questions = caseQuestions
const fields: readonly Field[] = [...questions.flatMap(question => question.fields), ...caveats.map(([key]) => key)]
/** Only a basis that adds weight is named; rounded and owner-estimated figures carry their context line alone. */
const basisLabels = { owner_estimate: null, approximate: null, platform_reported: 'Platform-reported', measured: 'Measured' } as const

/** Plain-language names for the evidence vocabulary. The stored values stay precise. */
export const kindLabels: Record<Investigation['statements'][number]['kind'], string> = {
  direct_observation: 'What I saw', measured_result: 'What was measured', documented_outcome: 'What was decided or recorded',
  practitioner_interpretation: 'My interpretation', hypothesis: 'Open question', conceptual_illustration: 'Illustration',
  intended_benefit: 'Intended benefit', unverified: 'Not yet verified',
}
export const contributionLabels: Record<Investigation['statements'][number]['contribution'], string> = {
  identified: 'I identified it', influenced: 'I influenced it', designed_or_facilitated: 'I designed or facilitated it',
  contributed: 'I contributed to a team resource', documented_distribution: 'Distribution was recorded', asked: 'A question for follow-up',
  implemented: 'I implemented it', observed_use: 'I observed its use', measured_impact: 'I measured its effect',
}

type Statement = Investigation['statements'][number]

export function contributionText(statement: Statement) {
  return statement.attribution ?? contributionLabels[statement.contribution] + '.'
}

function Sources({ statement, evidence }: { statement: Statement; evidence: PublicEvidence[] }) {
  return <>{statement.evidenceIds.map(id => { const source = evidence.find(item => item.id === id); if (!source) return null
    if (statement.attribution) {
      const locator = source.locator && !source.limitations.includes(source.locator) ? source.locator + '. ' : ''
      return <p className="evidence-detail" key={id}><strong>{source.title}</strong> · {source.source}. {locator}{source.limitations}</p>
    }
    return <details key={id}><summary>Inspect source: {source.title}</summary><p>{source.source}. {source.locator}.</p><p>Limitation: {source.limitations}</p></details> })}</>
}

/** One compact line per statement, threaded under the passage it supports; opening it shows my part and the limits. */
function EvidenceThread({ statements, evidence, label }: { statements: Statement[]; evidence: PublicEvidence[]; label: string }) {
  return <aside className="evidence-thread" aria-label={`How I know: ${label}`}>
    {statements.map(statement => <details key={statement.id} className="evidence-note" data-attributed={statement.attribution ? true : undefined} data-kind={statement.kind}>
      <summary><span className="evidence-kind">{kindLabels[statement.kind]}</span> <span className="evidence-text"><Stressed text={statement.text}/></span></summary>
      <p className="evidence-detail"><span>{contributionText(statement)}</span> {statement.limitation}</p>
      <Sources statement={statement} evidence={evidence}/>
    </details>)}
  </aside>
}

/** Figures are labelled by basis and unit; a figure never stands alone as an outcome claim. */
export function FigureStrip({ figures }: { figures: NonNullable<Investigation['figures']> }) {
  if (!figures.length) return null
  return <section className="investigation-figures" aria-labelledby="investigation-figures-title">
    <h2 id="investigation-figures-title">Figures</h2>
    <ul>{figures.map(figure => <li key={figure.id}>
      <p className="investigation-figure-value"><strong>{figure.value}</strong> <span>{figure.unit}</span></p>
      <p className="investigation-figure-label">{figure.label}</p>
      <p className="investigation-figure-basis">{basisLabels[figure.basis] ? `${basisLabels[figure.basis]}. ` : ''}{figure.qualifier}</p>
    </li>)}</ul>
  </section>
}

/** Which part of the story each question tells, for the pinned before-and-after figure. */
const pinnedStates = { problem: 'before', 'how-i-knew': 'before', 'what-i-did': 'after', 'what-changed': 'after' } as const

const optionLabels = { considered: 'Considered', recommended: 'Recommended', chosen: 'Chosen', not_chosen: 'Not chosen' } as const
/** How far each implication is established. Shown in words beside every item, never by colour alone. */
export const implicationLabels = { resource: 'Resource implication', observed_change: 'Observed change', measured: 'Measured result', unproven: 'Not established' } as const

/** The institutional decision layer: stakes, options, ownership, what changed and how far each implication is established. */
export function DecisionLayer({ decision, composed = false }: { decision: NonNullable<Investigation['decision']>; composed?: boolean }) {
  return <section id="decision" className="investigation-decision" aria-labelledby="investigation-decision-title">
    <h2 id="investigation-decision-title">The decision</h2>
    <dl className="investigation-decision-facts">
      <div><dt>What was at stake</dt><dd><Stressed text={decision.stakes}/></dd></div>
      <div><dt>The explanation people held</dt><dd><Stressed text={decision.prevailing}/></dd></div>
    </dl>
    <h3>Options, and what became of each</h3>
    {composed ? <DecisionFork decision={decision}/> : null}
    <ul className="investigation-options" data-numbered={composed || undefined}>{decision.alternatives.map(item => <li key={item.option} data-status={item.status}><span className="investigation-option-status">{optionLabels[item.status]}</span> <strong>{item.option}.</strong> <Stressed text={item.note}/></li>)}</ul>
    <dl className="investigation-decision-facts">
      <div><dt>Who decided</dt><dd><Stressed text={decision.ownership}/></dd></div>
      <div><dt>What changed in practice</dt><dd><Stressed text={decision.implementation}/></dd></div>
    </dl>
    <h3>Resource implications</h3>
    <ul className="investigation-implications">{decision.implications.map(item => <li key={item.text} data-kind={item.kind}><span className="investigation-implication-kind">{implicationLabels[item.kind]}</span> <Stressed text={item.text}/></li>)}</ul>
  </section>
}

/** Contents for the reading's table of contents, in the order the case is told. The short read sits above the contents, so it is not listed. */
export function narrativeContents(narrative: Investigation) {
  return [
    ...(narrative.decision ? [{ id: 'decision', title: 'The decision' }] : []),
    ...(narrative.method ? [{ id: 'method', title: 'How the evidence was gathered' }] : []),
    ...(narrative.blueprint ? [{ id: 'blueprint', title: 'Service blueprint: before and after' }] : []),
    ...questions.filter(question => question.fields.some(key => narrative[key])).map(({ id, title }) => ({ id, title })),
    ...(narrative.artifacts?.length ? [{ id: 'artifacts', title: 'Working artifacts' }] : []),
    ...(narrative.differently ? [{ id: 'differently', title: 'What I’d do differently' }] : []),
    ...(caveats.some(([key]) => narrative[key]) || narrative.statements.some(statement => !statement.section) ? [{ id: 'how-i-know', title: 'How I know' }] : []),
  ]
}

/**
 * The short read: the first thing on every public case study, after the
 * owner's reference. Four numbered points, result first: what changed, the problem, what I did, how I knew.
 */
export function CaseGlance({ brief, sources = [], claims, subject }: { subject?: string; claims?: boolean; brief: NonNullable<Investigation['brief']>; sources?: PublicEvidence[] }) {
  const points = [['What changed', brief.result], ['The problem', brief.tension], ['What I did', brief.call], ['How I knew', brief.evidence]] as const
  return <section className="investigation-glance pc-short-read" aria-labelledby="investigation-glance-title">
    <h2 id="investigation-glance-title" className="pc-short-read-title"><span className="pc-short-read-rule" aria-hidden="true">{subject && <SpiralThread fold={foldFor(subject)}/>}</span>The short read</h2>
    {claims && <div className="rule-comparison">
      <p><strong>Earlier practice</strong> <span>Delivery</span> → <b>Payment</b> → Verification</p>
      <p><strong>Revised practice</strong> <span>Verification</span> + pickup → <b>Payment decision</b></p>
      <p>Adjusters release payment when eligibility and tracking requirements are met. The salvage partner decides whether the documents are sufficient.</p>
      <div className="rule-links"><a href="#blueprint">Compare the service blueprint</a> · <a href="#checkpoint-title">Move the checkpoint</a></div>
    </div>}
    <ol className="pc-short-read-list">{points.map(([term, detail], index) => <li key={term}>
      <h3><span className="pc-short-read-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {term}</h3>
      <p><Stressed text={detail}/>{term === 'How I knew' && sources.length ? <> <SourceCites sources={sources} idPrefix="glance-source"/></> : null}</p>
    </li>)}</ol>
  </section>
}

/** The three layers of How I Know, drawn from the case's own approved statements and decision. */
function caseLayers(narrative: Investigation) {
  const observed = narrative.statements.find(statement => statement.kind === 'direct_observation')?.text
  const interpreted = narrative.statements.find(statement => statement.kind === 'practitioner_interpretation')?.text ?? narrative.workingExplanation
  const chosen = narrative.decision?.alternatives.filter(item => item.status === 'chosen' || item.status === 'recommended')[0]
  return observed && interpreted && chosen ? { observed, interpreted, decided: `${chosen.option}. ${chosen.note}` } : null
}

/**
 * The case's distinction set as its intellectual centre (Specimen B): the words in heavy display and ink, and the sign
 * alone carrying the accent the whole phrase has today (a legacy accent narrowed, never added).
 */
export function CenterStatement({ text }: { text: string }) {
  return <Spoken text={text} signClass="investigation-center-sign"/>
}

/**
 * The case, told in order. The page renders the short read itself, above its contents list.
 *
 * `composition="c3"` is Specimen B (PC-WD-04 Creative and Experiential Amendment §11 and §20, proposed 15 December 2026,
 * for owner review), used only on its noindex /system/ address. The same approved words are composed around the case's
 * intellectual centre:
 * - the distinction leads its passage in heavy display;
 * - the lenses and the instrument share one numbered field;
 * - the instrument states its contract;
 * - the decision's own "Not established" limits sit beside what changed.
 * No word of the case is changed.
 */
export function InvestigationNarrative({ narrative, evidence, composition, slug }: { slug?: string; narrative: Investigation; evidence: PublicEvidence[]; composition?: 'c3' }) {
  const placed = new Set(fields.filter(key => narrative[key]))
  const loose = narrative.statements.filter(statement => !statement.section || !placed.has(statement.section as Field))
  const c3 = composition === 'c3'
  // The limits the decision layer already states, shown again beside the passage they qualify (§11: limitations alongside observations).
  const showFinding = c3 || !!slug
  const unproven = showFinding ? narrative.decision?.implications.filter(item => item.kind === 'unproven') ?? [] : []
  const passage = (key: Field, label: string) => {
    const threaded = narrative.statements.filter(statement => statement.section === key)
    const center = showFinding && key === 'relationshipDiscovered' ? narrative[key]!.match(/^==(.+?)==\s*([\s\S]*)$/) : null
    const checkpoint = key === 'relationshipDiscovered' && narrative.interactive === 'move-the-checkpoint'
    const lenses = checkpoint && narrative.blueprint ? <CaseLenses blueprint={narrative.blueprint} set={claimsLenses}/> : null
    return <React.Fragment key={key}>
      {center ? <><div className="investigation-center-frame" data-case={slug}><p className="investigation-center"><CenterStatement text={center[1]}/></p></div>{center[2] ? <p><Stressed text={center[2]}/></p> : null}</> : <p><Stressed text={narrative[key]!}/></p>}
      {slug === 'knowledge-binder' && key === 'response' && <ReadingStop name="binder-resources"><p><a href={publicPath('/investigations/claims-operations/#artifact-shared-routing')}>How shared routing changed the support administrators needed</a></p></ReadingStop>}
      {showFinding && key === 'consequence' && unproven.length ? <aside className="investigation-margin" aria-label={implicationLabels.unproven}>{unproven.map(item => <p key={item.text}><span className="investigation-margin-kind">{implicationLabels.unproven}</span> <Stressed text={item.text}/></p>)}</aside> : null}
      {threaded.length ? <EvidenceThread statements={threaded} evidence={evidence} label={label}/> : null}
      {key === 'relationshipDiscovered' && slug && <InquiryStudy slug={slug} narrative={narrative}/>}
      {checkpoint && c3 ? <div className="investigation-instruments">
        {lenses ? <p className="investigation-rail"><span aria-hidden="true">01</span> Lenses · what the process showed before the change</p> : null}
        {lenses}
        <p className="investigation-rail"><span aria-hidden="true">{lenses ? '02' : '01'}</span> Instrument · what moved, as a conceptual model</p>
        <MoveTheCheckpoint contract={checkpointContract}/>
      </div> : null}
      {checkpoint && !c3 ? <>{lenses}<MoveTheCheckpoint/></> : null}
      {key === 'relationshipDiscovered' && narrative.interactive === 'ask-it-differently' ? <AskItDifferently/> : null}
      {key === 'relationshipDiscovered' && narrative.interactive === 'proposals-to-problems' ? <ProposalsToProblems/> : null}
    </React.Fragment>
  }
  const hasCaveats = caveats.some(([key]) => narrative[key]) || loose.length > 0
  const layers = narrative.decision ? caseLayers(narrative) : null
  // The binder's evidence summary asks about authorship. Its observation is the source inventory.
  if (layers && slug === 'knowledge-binder' && narrative.observedCondition) {
    layers.observed = narrative.observedCondition
  }
  const questionSections = questions.map(question => question.fields.some(key => narrative[key])
    ? <section key={question.id} id={question.id} className="investigation-question"><h2>{question.title}</h2>{question.fields.filter(key => narrative[key]).map(key => passage(key, question.title))}</section>
    : null)
  const before = narrative.blueprint?.views[0], after = narrative.blueprint?.views[1]
  return <div className="investigation-narrative">
    {/* Claims shows its change in the pinned before-and-after figure; the other cases get the same idea up front. */}
    {!narrative.blueprint && narrative.decision && narrative.brief ? <BeforeAfter slug={slug} left={plainText(narrative.visual.left)} right={plainText(narrative.visual.right)} before={narrative.decision.prevailing} after={narrative.brief.result}/> : null}
    {narrative.decision ? <DecisionLayer decision={narrative.decision} composed={c3}/> : null}
    {layers ? <LayerStack {...layers}/> : null}
    {narrative.method ? <MethodProfile method={narrative.method}/> : null}
    {narrative.figures?.length ? <FigureStrip figures={narrative.figures}/> : null}
    {narrative.blueprint ? <ProcessDial blueprint={narrative.blueprint} noted={c3}/> : null}
    {narrative.blueprint ? <ServiceBlueprint blueprint={narrative.blueprint} composed={c3}/> : null}
    {before && after
      ? <PinnedStory states={[{ id: 'before', label: before.label, summary: before.summary }, { id: 'after', label: after.label, summary: after.summary }]} sectionState={pinnedStates} figure={c3 ? id => <ProcessThread view={id === 'before' ? before : after}/> : undefined}>{questionSections}</PinnedStory>
      : questionSections}
    {narrative.artifacts?.length ? <CaseArtifacts artifacts={narrative.artifacts}/> : null}
    {narrative.differently ? <section id="differently" className="investigation-question investigation-differently"><h2>What I’d do differently</h2><p><Stressed text={narrative.differently}/></p></section> : null}
    {hasCaveats ? <section id="how-i-know" className="investigation-how-i-know" aria-labelledby="how-i-know-title"><h2 id="how-i-know-title">How I know</h2>
      {slug === 'civic-service' && <p>My role is a firsthand account. <a href="https://www.valleyweeklyllc.com/ValleyWeekly10022020V7N4.pdf#page=4">The Valley Weekly, 2 October 2020, page 4 (PDF)</a> lists Vote Huntsville for voting information. The <a href="https://cfgreateratlanta.org/2020/10/05/vote-your-voice-second-round/">grant announcement</a> names United Women of Color as the recipient. Neither identifies my individual contribution.</p>}
      {caveats.map(([key, label]) => narrative[key] ? <section key={key}><h3>{label}</h3>{passage(key, label)}</section> : null)}
      {loose.length ? <section className="evidence-list"><h3>Other statements and their limits</h3><ul>{loose.map(statement=><li key={statement.id}>
        <strong>{kindLabels[statement.kind]}</strong><p><Stressed text={statement.text}/></p>
        <small>{contributionText(statement)} {statement.limitation}</small>
        <Sources statement={statement} evidence={evidence}/>
      </li>)}</ul></section> : null}
    </section> : null}
  </div>
}
