import { HiringLinks } from './components/HiringLinks'
import { rememberReading, useReadingReturn } from './components/localSelection'
import { useInitialFragment } from './components/usePublicHeader'
import React, { useEffect } from 'react'
import { CurrentShell } from './design/CurrentShell'
import { PracticeInMotion } from './design/PracticeInMotion'
import { RelatedField } from './design/RelatedField'
import { ExternalArrow } from './design/ExternalArrow'
import { publicPath } from './public-path'
import { caseLabels, practiceExampleOf, selectedInvestigations, type InvestigationSummary } from './content/primary-evidence'
import { legacyFragments } from './content/legacy-fragments'
import { engagementPaths, homeHeadline, homeProof, professionalIdentity, recruiterContact, tagline } from './content/recruiter'
import { demonstratedAreas, pathHref, publishedPaths } from './content/capabilities'
import { CareerOverview } from './design/CareerOverview'
import { readingHome, SpiralEntrance, SpiralReading, BAND_PROPOSED_ORIGIN, type SpiralData } from './design/LivingSpiral'
import { SelectedInquiries, ProfessionalReading } from './design/SelectedInquiries'
import { fieldComparison } from './public-routes'
import { LivingField } from './design/LivingField'
import { PracticeArea } from './design/PracticeArea'
import { plainText } from './content/emphasis'

const explore = [
  { href: '/writing/', kicker: 'Field Notes', title: 'Writing and questions', text: 'Essays, notes and ideas still being worked out.' },
  { href: '/lab/', kicker: 'Experiments*', title: 'The Observatory', text: 'Interactive ways of exploring questions. Optional, and invented.' },
  { href: '/lab/edge-case/', kicker: 'Experiments* · game', title: 'Edge Case', text: 'A prototype game about the limits of apparent rules.' },
] as const

function useReadingView(enabled: boolean) {
  const [reading, setReading] = React.useState(false)
  useEffect(() => {
    if (!enabled) return
    const syncView = () => {
      // Keep Read through in-page inquiry links and refresh. Back restores the
      // previous entry. No preference, question or identifier is stored.
      if (location.hash === '#spiral-reading') {
        const url = new URL(location.href)
        if (url.searchParams.get('view') !== 'read') {
          url.searchParams.set('view', 'read')
          try { history.replaceState(history.state, '', url) } catch { /* The native reading anchor still works. */ }
        }
      }
      setReading(readingHome())
    }
    syncView()
    window.addEventListener('hashchange', syncView)
    window.addEventListener('popstate', syncView)
    return () => {
      window.removeEventListener('hashchange', syncView)
      window.removeEventListener('popstate', syncView)
    }
  }, [enabled])
  const returnToReadingLink = React.useRef(false)
  useEffect(() => {
    const returning = returnToReadingLink.current && !reading
    returnToReadingLink.current = reading
    if (!returning && (!reading || location.hash !== '#spiral-reading')) return
    // Chromium defers the contents of a newly opened disclosure until layout.
    const restore = (retry: boolean) => {
      const target = returning
        ? document.querySelector<HTMLAnchorElement>('.pc-home-actions a[href="#spiral-reading"]')
        : document.getElementById('spiral-reading')
      const active = document.activeElement
      const leavingDisclosure = returning && active?.closest('#spiral-reading')
      if (!target || (active !== document.body && active !== target && !leavingDisclosure)) return
      // Forward may reopen <details> before its contents participate in layout.
      // Resolve the target box first. Retry once only while focus is unclaimed.
      if (target.getClientRects().length) target.focus({ preventScroll: true })
      if (document.activeElement !== target) {
        if (retry && document.activeElement === document.body) frame = requestAnimationFrame(() => restore(false))
        return
      }
      target.scrollIntoView({ block: returning ? 'nearest' : 'start', behavior: 'instant' })
    }
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => restore(true)) })
    return () => cancelAnimationFrame(frame)
  }, [reading])
  return reading
}

/**
 * The homepage, in the owner's order of 9 December 2026 ("professional evidence first; intellectual exploration
 * remains accessible"): identity, value and contact over the living field (PC-EX-01 candidate, 13 December; the cosmos stays in the /lab/ intro); selected professional work, the largest
 * section, with the two paths; capabilities and what each delivers; professional experience; the practice and
 * independent inquiry, folded; next steps. Legacy fragments land on their current pages; retired builds are never
 * linked.
 */
export default function BuildIndex({ investigations = [], spiral }: { investigations?: readonly InvestigationSummary[]; spiral?: SpiralData }) {
  const reading = useReadingView(!!spiral)
  const selected = spiral?.inquiries?.[0]?.slug === 'enterprise-ai'
    ? spiral.inquiries.flatMap(item => investigations.filter(entry => entry.slug === item.slug))
    : selectedInvestigations(investigations)
  const areaList = React.useRef<HTMLUListElement>(null)
  const areaGroups = demonstratedAreas(investigations.map(entry => entry.slug).filter((slug): slug is string => !!slug))
  const paths = publishedPaths(investigations.map(entry => entry.slug).filter((slug): slug is string => !!slug))
  const pairs = investigations.filter(entry => entry.slug && entry.visual).map(entry => ({ slug: entry.slug!, label: caseLabels[entry.slug!] ?? plainText(entry.title), left: plainText(entry.visual!.left), right: plainText(entry.visual!.right), explanation: plainText(entry.visual!.explanation), ...(entry.brief ? { changed: plainText(entry.brief.result) } : {}), href: publicPath(entry.path), ...(entry.status ? { outcome: entry.status.kind } : {}) }))
  // Test. Show. Enable. is always shown on the Claims case, by name, never by the order of the selected work.
  const fromClaims = practiceExampleOf(investigations)
  const example = fromClaims ? { ...fromClaims, href: publicPath(fromClaims.href) } : undefined
  useEffect(() => {
    const followLegacyFragment = () => {
      let fragment: string
      try { fragment = decodeURIComponent(location.hash.slice(1)) } catch { return }
      if (Object.hasOwn(legacyFragments, fragment)) location.replace(publicPath(legacyFragments[fragment]))
    }
    followLegacyFragment()
    // A link or address that targets something inside a folded card opens that card first.
    const openTarget = () => { const id = location.hash.slice(1); const target = id ? document.getElementById(id) : null; const fold = target?.closest('details'); if (fold && !fold.open) { fold.open = true; target!.scrollIntoView() } }
    openTarget()
    window.addEventListener('hashchange', openTarget)
    window.addEventListener('hashchange', followLegacyFragment)
    return () => { window.removeEventListener('hashchange', followLegacyFragment); window.removeEventListener('hashchange', openTarget) }
  }, [])
  useInitialFragment(true)
  useReadingReturn(areaList, areaGroups.length > 0)
  const proof = <p className="pc-hero-proof" id="pc-hero-proof">{homeProof.lead}{homeProof.items.map((item, index) => <React.Fragment key={item.slug}>{index === homeProof.items.length - 1 ? 'and ' : null}<a href={publicPath(`/investigations/${item.slug}/`)}>{item.label}</a>{index < homeProof.items.length - 1 ? ', ' : '.'}</React.Fragment>)}</p>
  const credentials = <><a className="pc-text-link" href={publicPath('/about/#about-history-title')}>Professional experience</a> {recruiterContact.resumeHref ? <a className="pc-text-link" href={publicPath(recruiterContact.resumeHref)}>View my résumé (PDF)</a> : <a className="pc-text-link" href={publicPath('/contact/?reason=employment')}>Request my résumé</a>}</>
  const actions = <div className="pc-hero-action pc-cluster" id="pc-hero-work">
    <a className="pc-cta-primary" href={publicPath('/investigations/')} data-count="cta-hero">See the case studies</a>
    {spiral ? <details className="pc-credentials"><summary>Experience &amp; résumé</summary>{credentials}</details> : credentials}
    <a className="pc-text-link" href={publicPath('/contact/')}>Contact me</a>
  </div>
  const purpose = <p className="pc-tagline" id="pc-hero-purpose">{tagline}</p>
  const scope = <p className="pc-lead" id="pc-hero-lead">I investigate the human, informational, and operational conditions shaping outcomes—helping institutions uncover <strong>overlooked problems</strong>, redesign how their systems work, and strengthen people’s ability to make informed decisions and navigate change.</p>
  const value = <>{homeHeadline.lead}<em className="pc-accent">{homeHeadline.turn}</em>{homeHeadline.end}</>
  return <><CurrentShell route="/">
    <div className="build-index">
      {spiral ? <>
        <div className="pc-hero pc-home-entrance pc-document--encounter" data-surface="observatory">
          <SpiralEntrance spiral={spiral} reading={reading} band={BAND_PROPOSED_ORIGIN} introduction={<>
            <p className="pc-employment-intro">When a problem keeps coming back, I trace it across teams. I help the people doing the work test possible explanations and decide what to change.</p>
            <p className="pc-roles">Open to roles in applied research, service design, business analysis, organizational effectiveness and technology assessment.</p>
            <HiringLinks home/>
            <p id="pc-hero-proof" className="pc-hero-proof">In <a href={publicPath('/investigations/claims-operations/')}>claims operations</a>, I facilitated sessions behind a collective guide used across four offices for over two years.</p>
          </>} home={<>
            <ul className="pc-hero-proof" id="employment-evidence" tabIndex={-1}>
              <li>I grouped <a href={publicPath('/investigations/enterprise-ai/')}>38 AI proposals</a> into eight shared challenges for sprint teams.</li>
              <li>I originated and co-presented <a href={publicPath('/about/#ai-literacy')}>an AI literacy session</a> using real and generated images.</li>
              <li>Four peers adopted <a href={publicPath('/investigations/operational-friction/')}>the purchasing workflow</a> I automated.</li>
            </ul>
            <div className="pc-hero-action pc-cluster">
              <a className="pc-cta-primary" href={publicPath('/investigations/')} data-count="cta-hero">See the case studies</a>
              <a className="pc-text-link" href={publicPath('/contact/')}>Contact me</a>
            </div>
            <p className="pc-spiral-actions">
              <a href={publicPath('/work-with-me/')}>Work with me</a>
              {spiral.inquiries?.length ? <a className="pc-inquiry-entry" href={`#inquiry-${spiral.inquiries[0].slug}`}>Selected inquiries <span aria-hidden="true">↓</span></a> : null}
              {reading ? <a href={publicPath('/')}>Explore the spiral</a>
                : <a href="#spiral-reading">Read without the spiral</a>}
            </p>
          </>}/>
        </div>
        <details className="pc-home-reading" open={reading || undefined}>
          <summary>Read the destinations and paths</summary>
          <SpiralReading data={spiral}/>
          <a href={publicPath(fieldComparison)}>See the same destinations in the living field</a>
        </details>
      </> : <section className="pc-hero pc-night" data-surface="observatory" aria-labelledby="index-title">
        <div className="pc-hero-copy">
          <p className="pc-kicker pc-identity" id="pc-hero-identity"><span className="pc-identity-name">Sami Belina</span> <span aria-hidden="true">·</span> {professionalIdentity}</p>
          {purpose}
          <h1 id="index-title">{value}</h1>
          {proof}
          {scope}
          {/* One action group: the Work collection first, then professional experience (evidence directive, 9 December), the résumé by request (D5) and contact. */}
          {actions}
        </div>
        <LivingField caseCount={investigations.length}/>
      </section>}
      <div className="pc-band pc-band--evidence">
      {/* 2 · Capabilities and deliverables: the five practice areas (the one classification), each with what it delivers. */}
      {areaGroups.length ? <section className="pc-section pc-areas" aria-labelledby="pc-areas-title">
        <span id="pc-capabilities-title"/>{/* the earlier anchor still lands here */}
        <div className="pc-section-heading"><h2 id="pc-areas-title">What can you <em className="pc-accent">trust</em> Sami to do?</h2></div>
        <ul className="pc-area-list" ref={areaList} data-reading-scope="areas" onClick={rememberReading}>{areaGroups.map(group => <li key={group.id}><PracticeArea area={group}/></li>)}</ul>
        <a className="pc-text-link" href={publicPath('/work-with-me/')}>How an engagement works</a>
      </section> : null}
      {/* 3 · Selected professional work: the largest section. An unordered list in editorial order: no ranking is implied (directive §5). */}
      {selected.length ? <section className="pc-section pc-selected" id="selected-work" aria-labelledby="pc-selected-title">
        <div className="pc-section-heading"><h2 id="pc-selected-title">Selected investigations</h2></div>
        {spiral?.inquiries?.length && selected.every(entry => spiral.inquiries!.some(item => item.slug === entry.slug))
          ? <SelectedInquiries items={spiral.inquiries} records={selected}/>
          : <ul className="pc-selected-list">{selected.map(entry => <li key={entry.id}><ProfessionalReading entry={entry}/></li>)}</ul>}
        {selected[0]?.slug === 'enterprise-ai' && <p id="inquiry-civic-service"><a href={publicPath('/investigations/civic-service/')}>Vote Huntsville · civic service design</a></p>}
        {/* Two curated paths (evidence directive, 9 December; D02): plain links to anchors on Work. */}
        {paths.length ? <div className="pc-paths">
          <h3 id="pc-paths-title">Or follow one of two paths through the work</h3>
          <ul className="pc-path-list">{paths.map(path => <li key={path.id}><a href={publicPath(pathHref(path.id))}><strong>{path.label}</strong> <span className="pc-area-count">{path.slugs.length} case studies</span></a><span>{path.question}</span></li>)}</ul>
        </div> : null}
        <a className="pc-text-link" href={publicPath('/investigations/')}>See all {investigations.length} case studies</a>
        <p><a className="pc-text-link" href={spiral ? '#index-title' : publicPath('/system/compositions/encounter/')}>Explore the work through the living spiral*</a></p>
      </section> : <section className="pc-section" aria-labelledby="pc-selected-title"><p className="pc-kicker">Case studies</p><h2 id="pc-selected-title">Case studies are in review</h2><p>No case study is published in this edition yet.</p></section>}
      {/* 4 · Professional experience (directive §3.2): the eras, newest first, from the same record as About. */}
      <CareerOverview/>
      </div>
      {/* 5 · Next steps. */}
      <section id="contact" className="pc-section pc-cta" aria-labelledby="contact-title">
        <h2 id="contact-title">Have a <em className="pc-accent">role</em> in mind?</h2>
        <p className="pc-cta-lead">Tell me about the team, the decision ahead and what you need to understand before making it.</p>
        {/* Concise pathways (directive v2.1 §7.0, next steps): titles only; each reason's prompt is on Contact, and the
            employment pathway is where the résumé is requested. */}
        <ul className="pc-pathways" aria-label="Ways to work together">{engagementPaths.map(path => <li key={path.reason}><a href={publicPath(`/contact/?reason=${path.reason}`)}><strong>{path.title}</strong></a></li>)}</ul>
        <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/?reason=employment')} data-count="cta-end">Discuss a role</a> <a href={`mailto:${recruiterContact.email}`}>Email {recruiterContact.email}</a> <a href={recruiterContact.linkedin}>LinkedIn <ExternalArrow/></a></p>
      </section>
      {/* 6 · The practice and independent inquiry: optional depth, folded below the professional evidence. Native <details>, each opening independently. */}
      <div className="pc-band pc-band--thinking">
      {spiral ? <div className="pc-home-purpose">{purpose}<p>{value}</p>{scope}</div> : null}
      <section className="pc-section pc-folds" aria-labelledby="pc-folds-title">
        <h2 id="pc-folds-title" className="pc-kicker">Practice and independent inquiry</h2>
        <details className="pc-fold" id="practice-fold" data-count="practice-open">
          <summary>
            <svg className="pc-fold-glyph" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M2 12C18 12 22 20 32 20M2 28C18 28 22 20 32 20" className="pc-legend-ink" strokeDasharray="2 4"/><ellipse cx="32" cy="20" rx="4" ry="14" className="pc-legend-check"/><path d="M32 20H62" className="pc-legend-thread"/></svg>
            <span className="pc-fold-text"><h3 id="pc-practice-title">Test. Show. Enable.</h3><span className="pc-fold-teaser">Three moves, shown on the claims operations case: find the gap, make the evidence visible, and leave people able to act.</span></span>
            <span className="pc-fold-icon" aria-hidden="true"/>
          </summary>
          <div className="pc-fold-body">
            <PracticeInMotion example={example}/>
            <p className="pc-how-i-know"><strong>How I Know</strong> is the commitment behind every case study: it separates evidence, interpretation, contribution, implementation and measured outcomes, and says what remains open.</p>
            <p className="pc-purpose">The longer aim is to widen what people and communities can understand, question, imagine, and shape. That is an intention behind the work, not a measured result of it.</p>
            <a className="pc-text-link" href={publicPath('/practice/')}>How I investigate</a>
          </div>
        </details>
        {pairs.length ? <details className="pc-fold pc-pattern" id="pattern-fold">
          <summary>
            <svg className="pc-fold-glyph" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M4 20H24" className="pc-legend-ink" strokeDasharray="2 4"/><circle cx="24" cy="20" r="4" className="pc-legend-ink"/><path d="M28 20H40" className="pc-legend-thread"/><circle cx="44" cy="20" r="4" className="pc-legend-turn"/></svg>
            <span className="pc-fold-text"><h3 id="pc-pattern-title">Related. <em className="pc-accent">Not</em> equivalent.</h3><span className="pc-fold-teaser">Every case study here began where two related things had been taken for one. See where each pair parts.</span></span>
            <span className="pc-fold-icon" aria-hidden="true"/>
          </summary>
          <div className="pc-fold-body">
            <p className="pc-pattern-lead">Every case study here began where two related things had been <em>taken for one</em>. The work was finding <strong>where they part</strong>, and what that changes.</p>
            <RelatedField pairs={pairs}/>
            <a className="pc-text-link" href={publicPath('/patterns/')}>Read each distinction in full</a>
          </div>
        </details> : null}
        <details className="pc-fold" id="explore-fold" data-count="explore-open">
          <summary>
            <svg className="pc-fold-glyph" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M8 30L24 12L40 26L56 8" className="pc-legend-ink" strokeDasharray="2 4"/>{[[8, 30], [24, 12], [40, 26]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" className="pc-legend-ink"/>)}<circle cx="56" cy="8" r="3.5" className="pc-legend-turn"/></svg>
            <span className="pc-fold-text"><h3 id="pc-explore-title">Writing and experiments</h3><span className="pc-fold-teaser">Field Notes, the experiments and a prototype game: independent inquiry, open by choice.</span></span>
            <span className="pc-fold-icon" aria-hidden="true"/>
          </summary>
          <nav className="pc-fold-body pc-explore" aria-labelledby="pc-explore-title">
            <ul>{explore.map(item => <li key={item.href}><a href={publicPath(item.href)}><span className="pc-kicker">{item.kicker}</span><strong>{item.title}</strong><span>{item.text}</span></a></li>)}</ul>
          </nav>
        </details>
      </section>
      </div>
    </div>
  </CurrentShell></>
}
