import { SpiralThread } from '../design/SpiralThread'
import { foldFor } from '../construction/reading-thread'
import { useInitialFragment } from '../components/usePublicHeader'
import { ExternalArrow } from '../design/ExternalArrow'
import { SelectionProvider, leaveWork } from './discovery/selection'
import { Discovery } from './discovery/Discovery'
import { artifacts } from '../content/portfolio'
import { HiringLinks } from '../components/HiringLinks'
import { changeInPlace, rememberReading, useReadingReturn } from '../components/localSelection'
import { publicPath } from '../public-path'
import { InvestigationVisual } from '../visuals/InvestigationVisual'
import { CaseGlance, InvestigationNarrative, narrativeContents } from './InvestigationNarrative'
import { IntegratedBody, IntegratedInvestigation, integratedContents, integratedSlugs } from './IntegratedInvestigation'
import { CaseStatus } from './CaseStatus'
import { recruiterContact } from '../content/recruiter'
import { AssumedObserved } from '../visuals/AssumedObserved'
import { ExperimentNote } from '../components/ExperimentNote'
import { professionalIdentity } from '../content/recruiter'
import { PublicNavigation, MoreDestinations } from '../components/PublicNavigation'
import { inquiryForms, inquiryModes, pairingLevels } from '../inquiry-space/labels'
import { inquirySpaceTitle } from '../inquiry-space/paths'
import React, { type ReactNode } from 'react'
import type { PublicEntry, PublicEvidence } from '../content/model'
import type { ReadingPageData, ReadingContext } from './page-data'
import { CaseTitle, plainText, Spoken, Stressed } from '../content/emphasis'
import { caseLabel, caseLabels, caseNames, caseWork, selectedSlugs } from '../content/primary-evidence'
import { areaLabel, areasOf, caseAreas, demonstratedAreas, methodHref, methodsOf, publishedPaths, resolveArea, workHref } from '../content/capabilities'
import { InquiryPlate } from '../design/InquiryPlate'
import { RoleMap } from './RoleMap'
import { caseRoles } from '../content/case-roles'
import { useCurrentSection } from './useCurrentSection'
export type { ReadingPageData } from './page-data'

type Block = PublicEntry['blocks'][number]

const relationWords = {
  supports: 'supports', challenges: 'challenges', extends: 'extends', illustrates: 'illustrates',
  contradicts: 'contradicts', depends_on: 'depends on', emerged_from: 'emerged from', shares_pattern: 'shares a pattern with', paired_with: 'is paired with',
} as const

/** Month and year only: no day dates in public. */

function dateLabel(value: string | null) {
  return value ? new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(value)) : 'Not recorded'
}

function blockLabel(block: Block, index: number, projection: ReadingContext) {
  switch (block.type) {
    case 'assumed_observed': return block.title
    case 'verse': return `Verse ${index + 1}`
    case 'callout': return block.label
    case 'prose': return block.markdown.match(/^#{1,6}\s+(.+)$/m)?.[1] ?? `Reading section ${index + 1}`
    case 'evidence': return projection.evidence.find(evidence => evidence.id === block.evidenceId)?.title ?? 'Evidence'
    case 'image': return block.caption ?? 'Supporting image'
    case 'interaction': return 'Assumption comparison'
  }
}

function blockAnchor(block: Block, entry: PublicEntry) {
  const limitations = entry.blocks.find(item => item.type === 'callout' && item.label.toLowerCase() === 'limitations')
  return limitations?.id === block.id ? 'limitations' : `block-${block.id}`
}

function SafeMarkdown({ block, html }: { block: Extract<Block, { type: 'prose' | 'callout' }>; html: Record<string, string> }) {
  // The build renders and sanitizes Markdown once. The identical prepared payload is
  // used for prerender and hydration, without shipping a sanitizer or private store.
  return html[block.id] === undefined
    ? <p>{block.markdown}</p>
    : <div className="reading-prose" dangerouslySetInnerHTML={{ __html: html[block.id] }} />
}

function EvidenceDisclosure({ evidence }: { evidence: PublicEvidence }) {
  const locatorIsLink = /^https?:\/\//i.test(evidence.locator)
  return (
    <details className="reading-evidence">
      <summary>Evidence: {evidence.title}</summary>
      <dl>
        <div><dt>Source</dt><dd>{evidence.source}</dd></div>
        <div><dt>Source locator</dt><dd>{locatorIsLink ? <a href={evidence.locator}>{evidence.locator}</a> : evidence.locator}</dd></div>
        <div><dt>Observed or recorded</dt><dd><time dateTime={evidence.observedAt}>{dateLabel(evidence.observedAt)}</time></dd></div>
        <div><dt>Evidence role</dt><dd>{evidence.role}</dd></div>
        <div><dt>Limitations</dt><dd>{evidence.limitations}</dd></div>
      </dl>
    </details>
  )
}

function ContentBlock({ block, page }: { block: Block; page: ReadingPageData }) {
  switch (block.type) {
    case 'assumed_observed': return <AssumedObserved block={block} evidence={page.projection.evidence}/>
    case 'verse': return <p className="reading-verse">{block.text}</p>
    case 'prose': return <SafeMarkdown block={block} html={page.renderedMarkdown} />
    case 'callout': return <aside className="reading-callout"><h2>{block.label}</h2><SafeMarkdown block={block} html={page.renderedMarkdown} /></aside>
    case 'evidence': {
      const evidence = page.projection.evidence.find(item => item.id === block.evidenceId)
      return evidence ? <EvidenceDisclosure evidence={evidence} /> : null
    }
    case 'image': {
      const asset = page.projection.assets.find(item => item.id === block.assetId)
      return asset ? (
        <figure className="reading-figure">
          <img src={publicPath(asset.url)} alt={asset.decorative ? '' : asset.alt} width={asset.width} height={asset.height} loading="lazy" decoding="async" />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          <p className="reading-credit">Credit: {asset.credit}</p>
        </figure>
      ) : null
    }
    case 'interaction': return (
      <section className="reading-comparison" aria-label="Assumption comparison">
        <div><h2>Starting assumption</h2><p>{block.props.before}</p></div>
        <div><h2>Compared account</h2><p>{block.props.after}</p></div>
      </section>
    )
  }
}

function Connections({ entry, projection }: { entry: PublicEntry; projection: ReadingContext }) {
  const relationships = projection.relationships.filter(item => item.fromId === entry.id || item.toId === entry.id)
  if (!relationships.length) return null
  return (
    <section className="reading-connections" id="connections" aria-labelledby="reading-connections-title">
      <p className="reading-kicker">Follow the reasoning</p>
      <h2 id="reading-connections-title">Explained connections</h2>
      <p>A connection describes a particular interpretation. A backlink offers a way to read it from the other end; it does not reverse the claim.</p>
      <ul>
        {relationships.map(relationship => {
          const source = projection.entries.find(item => item.id === relationship.fromId)
          const target = projection.entries.find(item => item.id === relationship.toId)
          if (!source || !target) return null
          const other = source.id === entry.id ? target : source
          const direction = relationship.exploration ? pairingLevels[relationship.exploration.level] : relationship.type === 'shares_pattern' ? 'Shared association' : source.id === entry.id ? 'Outgoing relationship' : 'Incoming relationship'
          return (
            <li key={relationship.id}>
              <p className="reading-relation-type">{direction}</p>
              <p className="reading-relation-statement"><strong>{source.title}</strong> {relationWords[relationship.type]} <strong>{target.title}</strong>.</p>
              <p>{relationship.rationale}</p>
              {relationship.exploration ? <>
                <p><strong>Where the comparison breaks:</strong> {relationship.exploration.boundary}</p>
                {relationship.exploration.usefulQuestion ? <p><strong>A question it opens:</strong> {relationship.exploration.usefulQuestion}</p> : null}
                <p>{relationship.exploration.level === 'supported' ? relationship.evidenceIds.length ? 'Inspect the cited evidence and its limits. This pairing does not create an Atlas map edge.' : 'Support has not been supplied; publication validation will reject this draft claim.' : 'This is an authored comparison, not evidence of a shared mechanism or equivalent effects.'}</p>
              </> : null}
              {relationship.evidenceIds.map(id => {
                const evidence = projection.evidence.find(item => item.id === id)
                return evidence ? <EvidenceDisclosure evidence={evidence} key={id}/> : null
              })}
              <a className="reading-related-link" href={publicPath(other.path)}>{plainText(other.title)}</a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function EntryView({ entry, page }: { entry: PublicEntry; page: ReadingPageData }) {
  const poetry = entry.format === 'poetry'
  const fragment = entry.inquirySpace?.presentation === 'fragment'
  const inquiry = entry.inquirySpace
  const showContribution = !poetry && !fragment
  const extraEvidence = page.projection.evidence.filter(evidence => entry.evidenceIds.includes(evidence.id) && !entry.blocks.some(block => block.type === 'evidence' && block.evidenceId === evidence.id))
  // Case pages carry their evidence in How I know; the generic provenance list added nothing there (owner, 30 November).
  const showExtraEvidence = !poetry && !entry.investigation && extraEvidence.length > 0
  const here = useCurrentSection('.reading-contents a[href^="#"]')
  const mark = (id: string) => here === id ? 'location' as const : undefined
  const roles = entry.kind === 'investigation' && !page.fixture && !page.candidate && entry.slug ? caseRoles[entry.slug] : undefined
  // The integrated reading (owner, 15 December; DEC-16) on the investigations composed that way; every other case keeps its narrative.
  const integrated = !!entry.investigation && !!entry.slug && !page.fixture && !page.candidate && !page.composition && integratedSlugs.includes(entry.slug)
  const discovery = entry.investigation && !page.fixture && !page.candidate && !page.composition &&
    (entry.slug === 'brand-research' || entry.slug === 'enterprise-ai')
  const study = entry.slug && !page.fixture && !page.composition && !page.candidate && !discovery && entry.investigation ? artifacts[entry.slug] : undefined
  const figure = entry.investigation ? <InvestigationVisual composition={entry.investigation.composition} {...entry.investigation.visual} slug={page.fixture ? undefined : entry.slug} /> : null
  const contents = entry.investigation ? integrated ? integratedContents(entry.investigation) : narrativeContents(entry.investigation) : []
  return (
    <article className={`reading-article${poetry ? ' reading-article--poetry' : ''}${fragment ? ' reading-article--fragment' : ''}`} data-composition={page.composition ?? (integrated ? 'integrated' : undefined)}>
      {page.composition ? <p className="reading-specimen-notice" role="note">Specimen B · a composition for review by Sami Belina, not the published page. The words are the approved case at revision {entry.revision}; only how they are composed differs. <a href={publicPath(entry.path)}>Read the published case</a></p> : null}
      <nav className="reading-breadcrumbs" aria-label="Breadcrumb">
        <a href={publicPath("/")}>Home</a><span aria-hidden="true">/</span>
        {entry.kind === 'investigation' ? <><a href={publicPath("/investigations/")}>Investigations</a><span aria-hidden="true">/</span></> : null}
        {inquiry && page.inquirySpacePath ? <><a href={publicPath(page.inquirySpacePath)}>{inquirySpaceTitle}</a><span aria-hidden="true">/</span></> : null}
        <span aria-current="page"><Spoken text={entry.kind === 'investigation' && entry.slug && !page.fixture ? caseNames[entry.slug] ?? plainText(entry.title) : plainText(entry.title)}/></span>
      </nav>
      <header className="reading-entry-header">


        <p className="reading-kicker">{inquiry ? inquiryForms[inquiry.form] : poetry ? 'Poetry' : entry.kind === 'investigation' ? (page.fixture ? 'Investigation' : `Case study${entry.investigation?.descriptor && entry.slug && caseLabels[entry.slug] ? ` · ${caseLabels[entry.slug]}` : caseLabel(entry.slug) ? ` · ${caseLabel(entry.slug)}` : ''}`) : entry.kind}{page.fixture ? ' · synthetic fixture' : page.illustrative ? ' · invented example' : page.candidate ? ' · unapproved candidate' : ''}</p>
        {/* The professional descriptor sits with the distinctive title, never in place of it (directive PC-2026-12-08 §5). */}
        {entry.investigation?.descriptor ? <hgroup className="reading-title-group">
          <p className="reading-descriptor">{entry.investigation.descriptor}</p>
          <h1 id="reading-title" style={!page.fixture ? { viewTransitionName: `case-${entry.slug}` } as React.CSSProperties : undefined}><CaseTitle title={entry.title} slug={entry.slug}/></h1>
        </hgroup> : <h1 id="reading-title" style={entry.kind === 'investigation' && !page.fixture ? { viewTransitionName: `case-${entry.slug}` } as React.CSSProperties : undefined}><CaseTitle title={entry.title} slug={entry.slug}/></h1>}
        {page.candidate ? <p className="reading-candidate-notice" role="note">Owner-review preview. This candidate is not approved or published, and no statement has an attached source yet.</p> : null}
        <Discovery slug={discovery ? entry.slug : undefined}>
        <p className="reading-summary"><Stressed text={entry.summary}/></p>

        </Discovery>
        {study && <div className="case-front">
          <InquiryPlate slug={entry.slug!}/>
          <a href={'#' + study.anchor}>{study.label} <ExternalArrow/></a>
        </div>}

        {showContribution && entry.investigation?.brief && !page.fixture && !page.candidate && !page.composition &&
          <nav className="pc-case-path" aria-label="Evaluate the work">
            <a href="#contribution">My contribution</a>
            <a href="#investigation-glance-title">The short read</a>
            <a href="#how-i-know">Evidence and limits</a>
          </nav>}

        {!study && !discovery && figure}
        <dl className="reading-metadata">
          <div><dt>{page.fixture ? 'Fixture revision date' : page.illustrative ? 'Illustration revision date' : page.candidate ? 'Candidate drafted' : 'Created'}</dt><dd><time dateTime={entry.createdAt ?? undefined}>{dateLabel(entry.createdAt)}</time></dd></div>
          {entry.updatedAt !== entry.createdAt ? <div><dt>Updated</dt><dd><time dateTime={entry.updatedAt ?? undefined}>{dateLabel(entry.updatedAt)}</time></dd></div> : null}
          <div><dt>Revision</dt><dd>{entry.revision}</dd></div>
        </dl>
        {inquiry && inquiry.epistemicMode !== 'expression' ? <p className="reading-inquiry-mode">{inquiryModes[inquiry.epistemicMode]}</p> : null}
        {inquiry?.prompt ? <p className="reading-inquiry-prompt">{inquiry.prompt}</p> : null}
        {showContribution ? <section className="reading-contribution" id="contribution" aria-labelledby="reading-contribution-title">
          <h2 id="reading-contribution-title">Contribution and scope</h2>
          {study && entry.investigation && <details className="case-reading">
            <summary>Read the distinction in words</summary>
            <p>{entry.investigation.visual.left} · {entry.investigation.visual.right}</p>
            <p>{entry.investigation.visual.explanation}</p>
          </details>}
          <p><Stressed text={entry.contribution!}/></p>
          {entry.kind === 'investigation' && !page.fixture && !page.candidate ? <CaseScope slug={entry.slug} howIKnow={contents.some(item => item.id === 'how-i-know')}/> : null}
          {roles ? <RoleMap roles={roles}/> : null}
        </section> : null}
      </header>
      {/* The short read comes first: a reader gets the result, the problem, my part and the evidence before the contents list. */}
      {entry.investigation?.brief ? <CaseGlance subject={!page.fixture && !page.candidate ? entry.slug : undefined} claims={entry.slug === 'claims-operations' && !!entry.investigation.blueprint && !page.composition} brief={entry.investigation.brief} sources={page.projection.evidence}/> : null}
      {!fragment || entry.blocks.length > 1 ? <nav className="reading-contents" aria-label="On this page">
        <h2>In this reading</h2>
        <ol>
          {showContribution ? <li><a href="#contribution" aria-current={mark('contribution')}>Contribution and scope</a></li> : null}
          {entry.investigation ? contents.map(item => <li key={item.id}><a href={`#${item.id}`} aria-current={mark(item.id)}>{item.title}</a></li>) : null}
          {entry.blocks.map((block, index) => <li key={block.id}><a href={`#${blockAnchor(block, entry)}`} aria-current={mark(blockAnchor(block, entry))}>{blockLabel(block, index, page.projection)}</a></li>)}
          {showExtraEvidence ? <li><a href="#evidence" aria-current={mark('evidence')}>Evidence and provenance</a></li> : null}
          {page.projection.relationships.some(item => item.fromId === entry.id || item.toId === entry.id) ? <li><a href="#connections" aria-current={mark('connections')}>Explained connections</a></li> : null}
        </ol>
      </nav> : null}
      {entry.investigation?.status ? <p className="reading-case-status"><span className="reading-case-status-label">What became of it:</span> <CaseStatus status={entry.investigation.status}/></p> : null}
      {entry.investigation?.deepDive && !page.candidate && !page.fixture ? <p className="reading-version-switch"><span className="reading-version-current">You are reading the public version.</span> <a href={publicPath(`/deep-dive/${entry.slug}/`)}>Open the deep dive <span className="reading-deep-dive-note">(password)</span></a></p> : null}
      {entry.investigation && integrated ? <IntegratedBody entry={entry} page={page} published section={here}/> : entry.investigation ? <InvestigationNarrative slug={page.fixture || page.candidate || page.composition ? undefined : entry.slug} narrative={entry.investigation} evidence={page.projection.evidence} composition={page.composition === 'c3' ? 'c3' : undefined} /> : null}
      {entry.investigation?.deepDive ? <section className="reading-deep-dive" id="deep-dive" aria-labelledby="deep-dive-title">
        <h2 id="deep-dive-title">Deep dive</h2>
        <p>This page is the public version. A longer version, with the process, working artifacts and sources in more detail, is available on request.</p>
        <p><a href={publicPath(`/deep-dive/${entry.slug}/`)}>Open the deep dive</a> <span className="reading-deep-dive-note">Password required.</span></p>
        <p><a href={`mailto:${recruiterContact.email}?subject=${encodeURIComponent(`Deep dive access: ${plainText(entry.title)}`)}`}>Request access by email</a></p>
      </section> : null}
      <div className="reading-body">
        {entry.blocks.map(block => <section className={`reading-block reading-block--${block.type}`} id={blockAnchor(block, entry)} key={block.id}><ContentBlock block={block} page={page} /></section>)}
      </div>
      {inquiry && [inquiry.origin, inquiry.observation, inquiry.possibleExplanations, inquiry.competingInterpretations, inquiry.unresolvedQuestion].some(value => value?.trim()) ? <details className="reading-inquiry-context"><summary>Read the surrounding thought</summary><dl>{([
        ['Origin', inquiry.origin], ['What caught attention', inquiry.observation], ['Possible explanations', inquiry.possibleExplanations], ['Other interpretations', inquiry.competingInterpretations], ['What remains open', inquiry.unresolvedQuestion],
      ] as const).filter(([, value]) => value?.trim()).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></details> : null}
      {showExtraEvidence ? <section id="evidence" className="reading-extra-evidence"><h2>Evidence and provenance</h2>{extraEvidence.map(evidence => <EvidenceDisclosure evidence={evidence} key={evidence.id} />)}</section> : null}
      <Connections entry={entry} projection={page.projection} />
      {page.related && entry.slug ? <NextActions slug={entry.slug} related={page.related}/> : null}
      {!page.fixture && !page.candidate && !page.composition && selectedSlugs.some(slug => slug === entry.slug) ?
        <p className="reading-back"><a href={publicPath('/#selected-work')}>Selected investigations on the homepage</a>
          {entry.slug === 'brand-research' ? <> · <a href={publicPath('/#inquiry-brand-research')}>Return to the customer trust finding</a></> : null}</p> : null}
      <p className="reading-back">{inquiry && page.inquirySpacePath ? <a href={publicPath(page.inquirySpacePath)}>← Return to {inquirySpaceTitle}</a> : <a href={publicPath("/investigations/")}>← All case studies</a>}</p>
    </article>
  )
}

/**
 * The opening block's method and classification (directive PC-2026-12-08 §4): the methods this case shows, each
 * linking to its place on Practice (which links back here), its practice areas, each linking to the filtered
 * Work collection, and How I know, so the evidence and its limits are one click from the top.
 */
function CaseScope({ slug, howIKnow }: { slug?: string; howIKnow: boolean }) {
  const methods = methodsOf(slug), areas = areasOf(slug)
  if (!methods.length && !areas.length && !howIKnow) return null
  return <dl className="reading-scope">
    {methods.length ? <div><dt>Methods</dt><dd>{methods.map((item, index) => <React.Fragment key={item.id}>{index ? ' · ' : null}<a href={publicPath(methodHref(item.id))}>{item.method}</a></React.Fragment>)}</dd></div> : null}
    {areas.length ? <div><dt>Practice areas</dt><dd>{areas.map((area, index) => <React.Fragment key={area.id}>{index ? ' · ' : null}<a href={publicPath(workHref(area.id))}>{area.label}</a></React.Fragment>)}</dd></div> : null}
    {howIKnow ? <div><dt>Evidence</dt><dd><a href="#how-i-know">How I know: sources, my part and the limits</a></dd></div> : null}
  </dl>
}

/**
 * After a case: more work in the same practice areas, each with what became of it, the method,
 * and a way to discuss a similar question. Grouped by shared practice area, which is a classification,
 * not a claim that the cases influenced each other.
 */
function NextActions({ slug, related }: { slug: string; related: NonNullable<ReadingPageData['related']> }) {
  const suggest = artifacts[slug]
  const mine = caseAreas[slug] ?? []
  const groups = mine.map(id => ({ id, label: areaLabel(id)!, cases: related.filter(item => caseAreas[item.slug]?.includes(id)) })).filter(group => group.cases.length)
  return <section className="reading-next" aria-labelledby="reading-next-title">
    <h2 id="reading-next-title">Where to go next</h2>
    {groups.length ? <dl className="reading-next-groups">{groups.map(group => <div key={group.id}><dt>More {group.label}</dt><dd><ul>{group.cases.map(item => <li key={item.slug}><a href={publicPath(item.path)}><CaseTitle title={item.title} slug={item.slug}/></a> <span className="reading-next-meta">{item.status ? <CaseStatus status={item.status}/> : null} <span className="reading-next-setting">{caseLabel(item.slug)}</span></span></li>)}</ul><a href={publicPath(workHref(group.id))}>All {group.label} case studies</a></dd></div>)}</dl> : null}
    {suggest && related.some(item => item.slug === suggest.next) && <p className="case-bridge">{suggest.bridge} <a href={publicPath('/investigations/' + suggest.next + '/')}>{caseNames[suggest.next]} →</a></p>}
    {suggest && <p>Does your team need someone to {suggest.task}?</p>}
    <p className="reading-next-actions"><a href={publicPath('/contact/?reason=employment')}>Discuss a role</a> <a href={publicPath('/practice/')}>How I investigate: methods and practice</a> <a href={publicPath('/contact/?reason=organization')}>Discuss a similar question</a></p>
  </section>
}

function TrustPair({ href }: { href: string }) {
  const [pair, set] = React.useState<number[]>()
  React.useEffect(() => set(history.state?.pair ?? [1, 0]), [])

  return <details className="trust-pair"><summary>Try two answers</summary>
    <p>“This company keeps its promises.” Try two illustrative answers. Hold one steady as you change the other.</p>
    {pair && ['Agreement', 'Reported influence'].map((label, i) => <button key={label} aria-pressed={!!pair[i]}
      onClick={e => changeInPlace(e.currentTarget, () => {
        const next = pair.map((v, n) => n === i ? 1 - v : v)
        history.replaceState({ ...history.state, pair: next }, '')
        set(next)
      })}>{label} · {i === 0 ? pair[i] ? 'Agree' : 'Disagree' : pair[i] ? 'Strong' : 'Little'}</button>)}
    {pair && <p role="status">{pair[0] ? 'I agree.' : 'I disagree.'} {pair[1] ? 'It shapes my trust.' : 'It barely affects my trust.'}</p>}
    <p><a href={href}>Investigate customer trust →</a></p>
  </details>
}

/** The title opens the full case, the visual opens the decision, and the brief names the contribution first. */
function CaseCard({ entry, fixture, candidate }: { entry: ReadingContext['entries'][number]; fixture: boolean; candidate: boolean }) {
  const brief = entry.brief
  const artifact = !fixture && !candidate && entry.slug ? artifacts[entry.slug] : null
  const areas = fixture ? [] : areasOf(entry.slug)
  return <li className={artifact ? "work-edition" : undefined} data-areas={areas.map(area => area.id).join(' ')}>

    {artifact && <SpiralThread fold={foldFor(entry.slug)}/>}
    <p className="reading-kicker">{caseLabel(entry.slug) ?? 'Case study'}{candidate ? ' · unapproved candidate' : ''}</p>
    <h2 style={entry.slug && !fixture ? { viewTransitionName: `case-${entry.slug}` } as React.CSSProperties : undefined}><a href={publicPath(entry.path)}><CaseTitle title={entry.title} slug={entry.slug}/></a></h2>
    {artifact && entry.slug && <div className="case-print">
      <a href={publicPath(entry.path + '#' + artifact.anchor)} className="decision-link">
        <InquiryPlate slug={entry.slug}/>
        <span className="decision-question">{artifact.question}</span>
        <span className="decision-kind">{artifact.label} <ExternalArrow/></span>
      </a>
    </div>}
    {brief ? <dl className="reading-card-brief">
      <div className="decision-role"><dt>My part</dt><dd><Stressed text={brief.call}/></dd></div>
      <div><dt>The problem</dt><dd><Stressed text={brief.tension}/></dd></div>
      <div><dt>What changed</dt><dd><Stressed text={brief.result}/></dd></div>
    </dl> : <>{entry.stakes ? <p className="reading-card-stakes"><span className="reading-card-label">At stake:</span> <Stressed text={entry.stakes}/></p> : null}<p><Stressed text={entry.summary ?? ''}/></p></>}

    {entry.slug === 'brand-research' && <TrustPair href={publicPath(entry.path)}/>}
    {artifact && <p className="artifact-link">I can {artifact.task}.</p>}
    {areas.length ? <details className="reading-card-areas"><summary>Practice areas</summary>{areas.map(area => area.label).join(' · ')}</details> : null}
    <a className="brief-source" href={publicPath(entry.path + '#how-i-know')}>Evidence and limits · {entry.slug && caseNames[entry.slug]}</a>
  </li>
}

/**
 * Optional practice-area filter: every case shows by default and without JavaScript; the filter appears once
 * the page is interactive, keeps its state in the address (?area=…), announces the result count, and always
 * offers All work. Links made before the migration (?capability=…, or an earlier area id) resolve through the
 * aliases and are rewritten to the current address in place.
 */
function useAreaFilter(available: readonly string[]) {
  const [enhanced, setEnhanced] = React.useState(false)
  const [active, setActive] = React.useState<string | null>(null)
  React.useEffect(() => {
    setEnhanced(true)
    const read = () => {
      const params = new URLSearchParams(location.search)
      const asked = params.get('area') ?? params.get('capability')
      const value = resolveArea(asked)
      setActive(value && available.includes(value) ? value : null)
      if (asked && (params.has('capability') || value !== asked)) {
        const url = new URL(location.href)
        url.searchParams.delete('capability')
        if (value) url.searchParams.set('area', value); else url.searchParams.delete('area')
        history.replaceState(history.state, '', url)
      }
    }
    read(); addEventListener('popstate', read)
    return () => removeEventListener('popstate', read)
  }, [available.join(' ')])
  const choose = (value: string | null) => {
    if (value === active) return
    setActive(value)
    const url = new URL(location.href)
    url.searchParams.delete('capability')
    if (value) url.searchParams.set('area', value); else url.searchParams.delete('area')
    // The shareable area filter retains its existing Back/Forward contract.
    // Individual turns and comparisons only update this entry.
    history.pushState(null, '', url)
  }
  return { enhanced, active, choose }
}

// A way into the current set of cases. The filter owns the set and its URL.
// Keep the complete reading list and both curated paths available independently.
function WorkOpening({ cases, enhanced }: { cases: ReadingContext['entries']; enhanced: boolean }) {
  // Remember only this history entry. Browser Back restores the same case
  // without recording a trail or adding a history stop for every turn.
  const [selected, setSelected] = React.useState<string>()
  const [other, setOther] = React.useState<string>()
  const fields = ['tension', 'method', 'call', 'authority', 'result', 'limits'] as const
  const [aspect, setAspect] = React.useState<typeof fields[number]>('tension')
  React.useEffect(() => {
    const restore = () => {
      setSelected(history.state?.workCase)
      setOther(history.state?.workPair)
      setAspect(history.state?.workAspect ?? 'tension')
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  const choose = (next: number) => {
    const workCase = cases[next].id
    history.replaceState({ ...history.state, workCase }, '')
    setSelected(workCase)
  }
  const opening = React.useRef<HTMLElement>(null)
  // Wait for the area, both cases and the comparison axis before restoring a deep link.
  useReadingReturn(opening, enhanced && selected === history.state?.workCase &&
    other === history.state?.workPair && aspect === (history.state?.workAspect ?? 'tension'))
  const compare = (id?: string) => {
    setOther(id)
    history.replaceState({ ...history.state, workPair: id }, '')
  }
  const index = Math.max(0, cases.findIndex(item => item.id === selected))
  const entry = cases[index]
  if (!entry) return null
  const paired = cases.find(item => item.id === other && item !== entry)
  const renderCase = (item: typeof entry) => <>
    <h2><CaseTitle title={item.title} slug={item.slug}/></h2>
    {aspect === 'authority' ? caseRoles[item.slug ?? '']?.filter(r => r.decided).map(r =>
      <p key={r.who}><strong>{r.who}</strong> · {r.decided}</p>) :
      <p><Stressed text={(aspect === 'limits' || aspect === 'method' ? item[aspect] : item.brief?.[aspect]) ?? 'See the full record for context.'}/></p>}
    <a data-work-id={item.id} href={publicPath(item.path)}>Read the case study · {item.slug && caseNames[item.slug]}</a>
  </>
  if (!enhanced || cases.length < 2) return null
  return <section ref={opening} data-reading-scope="comparison" onClick={rememberReading} className="hire-compare" aria-label="Compare investigations">
    <button type="button" aria-expanded={!!paired} onClick={e => changeInPlace(e.currentTarget, () => compare(paired ? undefined : cases[(index + 1) % cases.length].id))}>Compare cases</button>
    {paired && <div>{[entry, paired].map((current, which) => <label key={which}>{which ? 'Second case' : 'First case'}
      <select value={current.id} onChange={e => changeInPlace(e.currentTarget, () => which ? compare(e.target.value) : choose(e.target.selectedIndex))}>
        {cases.map(item => <option value={item.id} disabled={item === (which ? entry : paired)} key={item.id}>{item.slug && caseNames[item.slug] || plainText(item.title)}</option>)}
      </select></label>)}</div>}
    {paired ? <>
      <div className="pc-compare-views" role="group" aria-label="Compare the same part of both accounts">
        {fields.map((key, n) => <button type="button" key={key}
          aria-pressed={key === aspect} onClick={e => changeInPlace(e.currentTarget, () => {
            setAspect(key)
            history.replaceState({ ...history.state, workAspect: key }, '')
          })}>{['The problem', 'Method', 'My part', 'Decision authority', 'What changed', 'Limits'][n]}</button>)}
      </div>
      <div className="pc-pair" aria-live="polite" aria-atomic="true">
        {[entry, paired].map(item => <div key={item.id}>
          <p className="pc-kicker">{item.slug && caseNames[item.slug]}</p>
          {renderCase(item)}
        </div>)}
      </div>
      <p className="pc-work-position">Each account has its own evidence and limits. No relationship is inferred from this pairing.</p>
    </> : null}
  </section>
}

function Collection({ projection, fixture, candidate = false }: { projection: ReadingContext; fixture: boolean; candidate?: boolean }) {
  const investigations = projection.entries.filter(entry => entry.kind === 'investigation')
  const patterns = projection.entries.filter(entry => entry.kind === 'pattern')
  const groups = fixture ? [] : demonstratedAreas(investigations.map(entry => entry.slug).filter((slug): slug is string => !!slug))
  const paths = fixture ? [] : publishedPaths(investigations.map(entry => entry.slug).filter((slug): slug is string => !!slug))
  const bySlug = new Map(investigations.map(entry => [entry.slug, entry]))
  const filter = useAreaFilter(groups.map(group => group.id))
  const shown = filter.active ? investigations.filter(entry => entry.slug && caseAreas[entry.slug]?.includes(filter.active as never)) : investigations
  const cards = React.useRef<HTMLUListElement>(null)
  useReadingReturn(cards, filter.enhanced)
  const disclosure = React.useRef<HTMLDetailsElement>(null)
  // Reveal the filter on direct entry and history traversal. Clearing the
  // selection must leave the disclosure and its focused button in place.
  React.useLayoutEffect(() => {
    if (filter.active && disclosure.current) disclosure.current.open = true
  }, [filter.active])
  const activeLabel = filter.active ? areaLabel(filter.active) : undefined
  return (
    <>
      <header className="reading-collection-header"><h1 id="reading-title">{fixture ? 'Investigations' : 'Case studies'}</h1></header>
      {!fixture && !candidate && investigations.length ? <>
        <nav className="pc-ways" aria-label="Ways through the work">
          <a href="#by-area">{filter.enhanced ? 'Browse by practice area' : `All ${investigations.length} case studies`}</a>
          {paths.length ? <a href="#reading-paths-title">Follow a reading path</a> : null}
          <a href={publicPath('/system/question-field/')}>Explore by question</a>
        </nav>
        <div id="browse-findings"><WorkOpening key={filter.active ?? 'all'} cases={shown} enhanced={filter.enhanced}/></div>
      </> : null}
      <span id="by-area"/>
      {filter.enhanced && groups.length ? <details className="reading-filter" ref={disclosure} aria-labelledby="reading-filter-label">
        <summary id="reading-filter-label">Practice areas · {activeLabel ?? 'All work'} ({shown.length})</summary>
        <ul>
          <li><button type="button" aria-pressed={!filter.active} onClick={e => changeInPlace(e.currentTarget, () => filter.choose(null))}>All work <span className="reading-filter-count">{investigations.length}</span></button></li>
          {groups.map(group => <li key={group.id}><button type="button" aria-pressed={filter.active === group.id} onClick={e => changeInPlace(e.currentTarget, () => filter.choose(group.id))}>{group.label} <span className="reading-filter-count">{group.slugs.length}</span></button></li>)}
        </ul>
        <p className="reading-filter-status" role="status">{activeLabel ? `Showing ${shown.length} of ${investigations.length} case studies: ${activeLabel}.` : `Showing all ${investigations.length} case studies.`}</p>
      </details> : null}
      {!fixture && !candidate && filter.active && shown.length ? <div className="pc-area-bridge">
        <a href="#browse-findings">Compare the selected investigations ↑</a>
        <a href={publicPath('/work-with-me/#' + filter.active)}>How an engagement in this area could begin →</a>
      </div> : null}
      <span id="reading-by-capability-title"/>{/* the earlier by-capability anchor lands on the collection */}
      {shown.length ? <ul className="reading-cards" ref={cards} data-reading-scope="cards" onClick={leaveWork}>{shown.map(entry => <CaseCard key={entry.id} entry={entry} fixture={fixture} candidate={candidate}/>)}</ul> : investigations.length ? <div className="reading-empty"><p>No case study matches that practice area.</p><p><button type="button" className="reading-filter-reset" onClick={e => changeInPlace(e.currentTarget, () => filter.choose(null))}>Show all work</button></p></div> : <div className="reading-empty"><p>No case study is published in this edition yet. Each awaits source, privacy and publication review.</p><p><a href={publicPath('/practice/')}>Read the inquiry practice</a></p></div>}
      {/* Two curated paths (evidence directive, 9 December; D02): plain anchored links to the canonical cases, read without JavaScript. */}
      {paths.length ? <section className="reading-paths" aria-labelledby="reading-paths-title">
        <h2 id="reading-paths-title">Two paths through the work</h2>
        <div className="reading-paths-list">{paths.map(path => <section key={path.id} id={path.id} className="reading-path" aria-labelledby={`${path.id}-title`}>
          <h3 id={`${path.id}-title`}>{path.label}</h3>
          <p>{path.question}</p>
          <ol>{path.slugs.map(slug => { const entry = bySlug.get(slug)!; return <li key={slug}><a href={publicPath(entry.path)}>{caseNames[slug] ?? plainText(entry.title)}</a>{caseWork[slug] && caseWork[slug] !== caseNames[slug] ? <span className="reading-path-work"><span className="reading-path-sep"> · </span>{caseWork[slug]}</span> : null}</li> })}</ol>
          {path.id === 'process-transformation' && bySlug.has('accessibility-ai') && <p>Another question · <a href={publicPath('/investigations/accessibility-ai/#review-map')}>When could a specialist help?</a></p>}
        </section>)}</div>
      </section> : null}
      {patterns.length ? <section className="reading-patterns" aria-labelledby="reading-patterns-title"><p className="reading-kicker">Connected interpretation</p><h2 id="reading-patterns-title">Patterns to investigate</h2><ul>{patterns.map(entry => <li key={entry.id}><a href={publicPath(entry.path)}>{entry.title}</a><p>{entry.summary}</p></li>)}</ul></section> : null}
    </>
  )
}

export function ReadingPage({ page }: { page: ReadingPageData }) {
  useInitialFragment('reading')
  const entry = page.kind === 'entry' ? page.entry : undefined
  const current = !page.fixture || !!entry?.inquirySpace
  let content: ReactNode
  if (page.kind === 'collection') content = <Collection projection={page.projection} fixture={page.fixture} candidate={page.candidate} />
  else if (entry && page.composition === 'integrated' && entry.investigation && entry.slug) content = <IntegratedInvestigation entry={entry} page={page} />
  else if (entry) content = <SelectionProvider key={entry.id} slug={entry.slug}><EntryView entry={entry} page={page} /></SelectionProvider>
  else content = <section className="reading-not-found"><p className="reading-kicker">404 · Page not found</p><h1 id="reading-title">This reading is not available.</h1><p>The address may have changed, or this page may not be selected for public reading.</p><p><a href={publicPath("/investigations/")}>Browse case studies</a> or <a href={publicPath("/")}>return home</a>.</p></section>
  return (
    <div data-surface={current ? 'observatory' : undefined} className={`reading-page${current ? ' pc-site pc-reading' : ''}`}>
      <a className="reading-skip" href="#reading-main">Skip to reading</a>
      <header className="reading-site-header"><a className="reading-wordmark" href={publicPath("/")}><span aria-hidden="true">{current ? '*' : '△'}</span> Producing Curiosity</a><PublicNavigation legacy={!current} currentPath={page.kind === 'collection' ? '/investigations/' : entry?.kind === 'investigation' && !page.fixture && !page.candidate && !page.composition ? entry.path : undefined} /></header>
      {current && <HiringLinks/>}
      {page.fixture ? <aside className="reading-fixture" aria-label="Development fixture"><strong>Development fixture — not publication-approved content.</strong><p>This synthetic reading demonstrates templates and connections. It is not Sami’s manuscript, source evidence, or a measured project outcome. Fixtures are excluded from production builds.</p></aside> : null}
      {page.illustrative ? <aside className="reading-fixture" aria-label="Synthetic inquiry experiment"><strong>Experimental illustration — invented writing.</strong><p>This is a synthetic example, not Sami’s manuscript, project evidence or an observed response. Its revision date records the illustration; it is not a research date.</p></aside> : null}
      {current && entry?.investigation ? <div className="pc-progress" aria-hidden="true"/> : null}
      <main id="reading-main" tabIndex={-1}>{content}</main>
      <footer className="reading-footer">{current && <MoreDestinations/>}<span>Sami Belina · {professionalIdentity}</span><a href={publicPath("/")}>Producing Curiosity home</a><a href={publicPath("/about/#counting")}>What this site counts</a><span>Questions are connected. Their evidence remains distinct.</span><ExperimentNote inquirySpace={!!entry?.inquirySpace} /></footer>
    </div>
  )
}
