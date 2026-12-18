import { useEffect, useState } from 'react'
import { publicPath } from '../public-path'
import { originSpan, plainText, type OriginDisplay } from '../construction/origination'
import { caseOrigins, noOrigin, originSelections, originStatements, originationCopy as copy, studySurfaces, treatments, type StudySurface, type Treatment } from '../content/origination'
import { caseNames } from '../content/primary-evidence'
import { Stressed } from '../content/emphasis'
import { domainNames } from '../content/field-studies'

/** What the projection admitted, by selection id. Empty without data: every treatment then reads as ordinary text. */
export type OriginDisplays = Readonly<Record<string, OriginDisplay>>
/** How the hero in the band above is shown, chosen from the study. The published H1 is the default. */
export type HeroTreatment = 'published' | 'origination-span' | 'origination-lead' | 'ordinary'
/**
 * The band's hero as two independent choices (Specimen A, Creative and Experiential Amendment §10, proposed 15 December
 * 2026): what introduces the H1, and how the H1 is set. The study's four treatments are presets of the two.
 */
export type IntroId = 'none' | 'philosophy' | 'philosophy-origin' | 'principle' | 'principle-origin'
export type HeadlineId = 'published' | 'unaccented' | 'equal' | 'origin-span'
export type HeroComposition = { intro: IntroId; headline: HeadlineId }
export const heroPresets: Readonly<Record<HeroTreatment, HeroComposition>> = {
  published: { intro: 'none', headline: 'published' },
  'origination-span': { intro: 'none', headline: 'origin-span' },
  'origination-lead': { intro: 'philosophy-origin', headline: 'unaccented' },
  ordinary: { intro: 'none', headline: 'unaccented' },
}
const presetOf = (hero: HeroComposition) => (Object.keys(heroPresets) as HeroTreatment[]).find(id => heroPresets[id].intro === hero.intro && heroPresets[id].headline === hero.headline) ?? null
/** The entrance names the two ends of the inquiry. All three domains remain in the field. */
const dimensions = [domainNames.exists, domainNames.possible].map(text => text.toLowerCase())

/** An admitted passage, or nothing: only a review proposal or an adopted selection carries the origination role. */
const shown = (display: OriginDisplay | undefined) => display && display.kind !== 'ordinary' ? display : null
/** The site's accent (`==…==`) kept as emphasis in ink: the words and their weight, without the old orange. */
const inInk = (text: string) => text.replace(/==(.+?)==/g, '**$1**')

/**
 * A heading in a treatment. Published: as the site prints it, accent and all. Otherwise the accent is gone, and in the
 * origination-led treatment an admitted span of the heading takes the origination role.
 */
function Heading({ text, treatment, display, span }: { text: string; treatment: Treatment; display: OriginDisplay | undefined; span: boolean }) {
  if (treatment === 'published') return <Stressed text={text} heading/>
  const admitted = shown(display), parts = span && admitted && treatment === 'origination' ? originSpan(text, admitted.text) : null
  return parts ? <>{parts[0]}<span className="pc-origin">{parts[1]}</span>{parts[2]}</> : <>{plainText(text)}</>
}

/** One surface in one treatment, with the same words in all three. */
export function OriginSpecimen({ surface, treatment, display }: { surface: StudySurface; treatment: Treatment; display: OriginDisplay | undefined }) {
  const admitted = shown(display), lead = surface.placement === 'lead' && admitted && treatment !== 'published'
  return <div className="pc-origin-specimen">
    {surface.kicker ? <p className="pc-kicker">{surface.kicker}</p> : null}
    {lead ? <p className="pc-origin-lead">{treatment === 'origination' ? <span className="pc-origin">{admitted.text}</span> : admitted.text}</p> : null}
    <p className={`pc-origin-heading${surface.ground === 'graphite' && surface.id.startsWith('hero') ? ' pc-origin-heading--hero' : ''}`}><Heading text={surface.heading} treatment={treatment} display={display} span={surface.placement === 'heading-span'}/></p>
    {surface.body ? <p className="pc-origin-body"><Stressed text={treatment === 'published' ? surface.body : inInk(surface.body)}/></p> : null}
    {surface.list ? <ol className="pc-origin-body">{surface.list.map(item => <li key={item}>{item}</li>)}</ol> : null}
    {surface.id === 'functional' ? <div className="pc-origin-controls" role="group" aria-label="Form controls, as on Contact">
      <span className="pc-origin-field">{copy.contactField}</span>
      <span className="pc-origin-button">{copy.contactButton}</span>
      <a className="pc-origin-focus" href={publicPath('/contact/')}>{copy.contactLink}</a>
    </div> : null}
    {treatment === 'origination' && admitted?.kind === 'review-proposal' ? <p className="pc-origin-attribution">{copy.proposal} · {admitted.attribution}</p> : null}
  </div>
}

/** Where a selection's words come from, said plainly: the case and field, or the statement and where it is published. */
function sourceLine(selectionId: string | null) {
  const selection = originSelections.find(item => item.id === selectionId)
  if (!selection) return null
  const source = selection.source
  if (source.kind === 'case') { const origin = caseOrigins.find(item => item.entryId === source.entryId); return `${caseNames[origin?.slug ?? ''] ?? 'A case'}, ${source.field}, revision ${source.revision}: “${plainText(source.excerpt)}”` }
  if (source.kind === 'statement') { const statement = originStatements[source.statementId as keyof typeof originStatements]; return `${statement?.provenance ?? source.statementId}: “${source.excerpt}”` }
  return `${source.attribution}: “${source.text}”`
}

/**
 * Spiral · origination study (PC-WD-04 Structural Revision v3 §3.3.7; docs/codex/DEC-14-ORIGINATION.md): the same words
 * on representative surfaces in three treatments: as published, origination-led and ordinary. Complete without
 * JavaScript; with it, the ground can be switched and the band above can show any treatment of the hero, live.
 */
export function OriginationStudy({ origins, hero, setHero }: { origins: OriginDisplays; hero: HeroComposition; setHero: (next: HeroComposition) => void }) {
  const [enhanced, setEnhanced] = useState(false)
  const [ground, setGround] = useState<'site' | 'paper' | 'graphite'>('site')
  useEffect(() => setEnhanced(true), [])
  const groundOf = (surface: StudySurface) => (ground === 'site' ? surface.ground : ground) === 'graphite' ? 'observatory' : undefined
  return <section className="pc-section pc-origination" id="origination" aria-labelledby="pc-origination-title">
    <h2 id="pc-origination-title"><Stressed text={copy.title} heading/></h2>
    <p className="pc-origination-intro">{copy.intro}</p>
    <ul className="pc-origination-rules">{copy.rules.map(rule => <li key={rule}>{rule}</li>)}</ul>
    {enhanced ? <div className="pc-origination-controls">
      <fieldset className="pc-spiral-set">
        <legend>{copy.groundLegend}</legend>
        {(['site', 'paper', 'graphite'] as const).map(id => <button type="button" key={id} aria-pressed={ground === id} onClick={() => setGround(id)}>{copy.grounds[id]}</button>)}
      </fieldset>
      <fieldset className="pc-spiral-set">
        <legend>{copy.heroLegend}</legend>
        {(['published', 'origination-span', 'origination-lead', 'ordinary'] as const).map(id => <button type="button" key={id} aria-pressed={presetOf(hero) === id} onClick={() => setHero(heroPresets[id])}>{copy.heroOptions[id]}</button>)}
      </fieldset>
    </div> : null}
    {studySurfaces.map(surface => <article key={surface.id} className="pc-origination-surface" aria-labelledby={`pc-origination-${surface.id}`}>
      <h3 id={`pc-origination-${surface.id}`}>{surface.label}</h3>
      <p className="pc-origination-note"><span className="pc-qf-what">{copy.testsLabel}</span> {surface.tests} <a href={publicPath(surface.route)}>{copy.see(surface.routeLabel)}</a></p>
      <div className="pc-origination-row">
        {treatments.map(treatment => <figure key={treatment} className="pc-sample pc-origination-cell" data-surface={groundOf(surface)} data-treatment={treatment}>
          <figcaption><span className="pc-origination-column">{copy.columns[treatment]}</span> {copy.columnNotes[treatment]}</figcaption>
          <OriginSpecimen surface={surface} treatment={treatment} display={surface.selection ? origins[surface.selection] : undefined}/>
        </figure>)}
      </div>
      <p className="pc-origination-note"><span className="pc-qf-what">{copy.sourceLabel}</span> {sourceLine(surface.selection)}</p>
    </article>)}
    <h3><Stressed text={copy.works.title} heading/></h3>
    <p>{copy.works.intro}</p>
    <ul className="pc-qf-list">
      {caseOrigins.map(origin => { const display = shown(origins[`inspector:${origin.slug}`]); return <li key={origin.slug}>
        <span className="pc-qf-what">{caseNames[origin.slug]}</span> {display ? <span className="pc-origin">{display.text}</span> : plainText(origin.excerpt)} <span className="pc-qf-status">{copy.formLabel}: {origin.form}. {origin.field}, revision {origin.revision}.</span>
      </li> })}
      {Object.entries(noOrigin).map(([slug, why]) => <li key={slug}><span className="pc-qf-what">{caseNames[slug]}</span> <span className="pc-qf-status">{why}</span></li>)}
    </ul>
    <h3 id="pc-origin-compare"><Stressed text={copy.compare.title} heading/></h3>
    <p>{copy.compare.intro}</p>
    <div className="pc-qf-table" role="region" aria-labelledby="pc-origin-compare" tabIndex={0}><table>
      <thead><tr>{copy.compare.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{copy.compare.rows.map(([term, ...cells]) => <tr key={term}><th scope="row">{term}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
    </table></div>
  </section>
}
/** The band's H1 in the chosen treatment of the hero; the published H1 unless the study changes it. */
export function HeroHeadline({ text, headline, origins }: { text: string; headline: HeadlineId; origins: OriginDisplays }) {
  if (headline === 'published') return <Stressed text={text} heading/>
  if (headline === 'equal') return <EqualDimensions text={plainText(text)}/>
  const span = shown(origins['hero:span']), parts = headline === 'origin-span' && span ? originSpan(text, span.text) : null
  return parts ? <>{parts[0]}<span className="pc-origin">{parts[1]}</span>{parts[2]}</> : <>{plainText(text)}</>
}
/**
 * The H1 with its two phrases set alike in italics, so none is singled out. If the words do not contain
 * both in order, the H1 is printed plain (fails closed).
 */
function EqualDimensions({ text }: { text: string }) {
  const [from, to] = dimensions
  const lower = text.toLowerCase()
  const first = lower.indexOf(from)
  const second = lower.indexOf(to, first + from.length)
  if (first < 0 || second < 0) return <>{text}</>
  // Keep the connecting words in the text flow even when set on their own line.
  return <>{text.slice(0, first)}
    <span className="pc-dimension">{text.slice(first, first + from.length)}</span>
    <span className="pc-inquiry-verb">{text.slice(first + from.length, second)}</span>
    <span className="pc-dimension">{text.slice(second, second + to.length)}</span>
    {text.slice(second + to.length)}</>
}
/** What introduces the H1: nothing, or an admitted statement, in ink or as an introduction (orange). Fails closed to nothing. */
export function HeroLead({ intro, origins }: { intro: IntroId; origins: OriginDisplays }) {
  if (intro === 'none') return null
  const lead = shown(origins[intro.startsWith('principle') ? 'hero:principle' : 'hero:lead'])
  if (!lead) return null
  return <p className="pc-origin-lead pc-origin-lead--hero" data-intro={intro}>{intro.endsWith('-origin') ? <span className="pc-origin">{lead.text}</span> : lead.text}</p>
}
