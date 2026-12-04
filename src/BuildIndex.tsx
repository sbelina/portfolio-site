import React, { useEffect } from 'react'
import { CurrentShell } from './design/CurrentShell'
import { PracticeInMotion } from './design/PracticeInMotion'
import { FieldPreview, RelatedField } from './design/RelatedField'
import { ExternalArrow } from './design/ExternalArrow'
import { publicPath } from './public-path'
import { HomeIntroduction, useHomeIntroduction } from './components/HomeIntroduction'
import { caseFraming, caseLabel, caseLabels, primaryEvidenceHref, selectedInvestigations, type InvestigationSummary } from './content/primary-evidence'
import { technicalCase } from './content/technical-case'
import { accomplishTogether } from './content/engagement'
import { EvidenceOfWork } from './design/EvidenceOfWork'
import { legacyFragments } from './content/legacy-fragments'
import { ctaOffer, engagementPaths, homeHeadline, practiceAreas, professionalIdentity, recruiterContact, tagline, withheld } from './content/recruiter'
import { demonstratedCapabilities, workHref } from './content/capabilities'
import { CaseStatus } from './reading/CaseStatus'
import { LensInterlude } from './design/LensInterlude'
import { plainText, Stressed } from './content/emphasis'
import { CaseThumb } from './design/CaseFigures'

const explore = [
  { href: '/patterns/', kicker: 'Connections', title: 'Related. Not equivalent.', text: 'Distinctions that change how a problem is understood.' },
  { href: '/writing/', kicker: 'Field Notes', title: 'Writing and questions', text: 'Essays, notes, and ideas still being worked out.' },
  { href: '/lab/', kicker: 'Experiments*', title: 'The Observatory', text: 'Interactive ways of exploring questions. Optional, and invented.' },
  { href: '/lab/edge-case/', kicker: 'Experiments* · game', title: 'Edge Case', text: 'A prototype game about the limits of apparent rules.' },
] as const

/**
 * The homepage: institutional value first, then the evidence, the
 * practice, places to explore, a compact interlude and the call to action. Legacy fragments land on
 * their current pages; retired builds are never linked.
 */
export default function BuildIndex({ investigations = [] }: { investigations?: readonly InvestigationSummary[] }) {
  const introduction = useHomeIntroduction()
  const evidenceHref = primaryEvidenceHref(investigations)
  const selected = selectedInvestigations(investigations)
  const capabilityGroups = demonstratedCapabilities(investigations.map(entry => entry.slug).filter((slug): slug is string => !!slug))
  const pairs = investigations.filter(entry => entry.slug && entry.visual).map(entry => ({ slug: entry.slug!, label: caseLabels[entry.slug!] ?? plainText(entry.title), left: plainText(entry.visual!.left), right: plainText(entry.visual!.right), explanation: plainText(entry.visual!.explanation), ...(entry.brief ? { changed: plainText(entry.brief.result) } : {}), href: publicPath(entry.path), ...(entry.status ? { outcome: entry.status.kind } : {}) }))
  // Test. Show. Enable. walked through the first selected case, in its own approved words.
  const lead = selected.find(entry => entry.brief && entry.visual && entry.slug)
  const example = lead ? { label: caseLabels[lead.slug!] ?? plainText(lead.title), href: publicPath(lead.path), left: plainText(lead.visual!.left), right: plainText(lead.visual!.right), test: lead.brief!.tension, show: lead.visual!.explanation, enable: lead.brief!.result } : undefined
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
  return <>{introduction.visible ? <HomeIntroduction replayKey={introduction.replayKey} complete={introduction.complete}/> : null}<CurrentShell route="/" covered={introduction.visible} onSkipIntro={introduction.visible ? introduction.complete : undefined} onReplayIntro={introduction.ready ? introduction.replay : undefined}>
    <div className="build-index">
      <section className="pc-hero" aria-labelledby="index-title">
        <div className="pc-hero-copy">
          <p className="pc-kicker pc-identity"><span className="pc-identity-name">Sami Belina</span> <span aria-hidden="true">·</span> {professionalIdentity}</p>
          <h1 id="index-title">{homeHeadline.map((part, index) => 'kind' in part ? part.kind === 'bold' ? <strong key={index} className="pc-weight">{part.text}</strong> : part.kind === 'turn' ? <em key={index} className="pc-accent">{part.text}</em> : <em key={index}>{part.text}</em> : <React.Fragment key={index}>{part.text}</React.Fragment>)}</h1>
          <p className="pc-lead">{tagline}</p>
          <p className="pc-tagline">{practiceAreas.join(' · ')}</p>
          <p className="pc-hero-action pc-cluster"><a className="pc-cta-primary" href={publicPath('/investigations/')} data-count="cta-hero">Explore my work</a> <a className="pc-text-link" href={publicPath(recruiterContact.resumeHref ?? withheld.resume.href)} data-count="resume-request">{recruiterContact.resumeHref ? 'View my résumé (PDF)' : withheld.resume.action}</a> <a className="pc-text-link" href={publicPath('/about/#about-history-title')}>Career history</a></p>
        </div>
        {pairs.length ? <FieldPreview pairs={pairs} href="#pc-pattern-title"/> : null}
      </section>
      {/* Spacing follows meaning: the figures and the case studies are one band. */}
      <div className="pc-band pc-band--evidence">
      {selected.length ? <section className="pc-section pc-selected" aria-labelledby="pc-selected-title">
        <div className="pc-section-heading"><h2 id="pc-selected-title">Selected <em className="pc-accent">work</em>.</h2></div>
        <p className="pc-selected-intro">Research, strategy, technology, and organizational work. Each card names the capability, what someone was trying to accomplish, and the distinction the work turned on.</p>
        <ol className="pc-selected-list">{selected.map(entry => { const framing = entry.slug ? caseFraming[entry.slug] : undefined; return <li key={entry.id}>
          {entry.visual && entry.composition ? <CaseThumb composition={entry.composition} left={plainText(entry.visual.left)} right={plainText(entry.visual.right)} slug={entry.slug}/> : null}
          <p className="pc-selected-domain">{framing?.capability ?? caseLabel(entry.slug)}</p>
          <h3 style={entry.slug ? { viewTransitionName: `case-${entry.slug}` } as React.CSSProperties : undefined}><a href={publicPath(entry.path)}>{framing ? framing.headline : <Stressed text={entry.title} heading/>}</a></h3>
          {/* The distinction is the third layer; the thumbnail already captions it, so it is written out only without one. */}
          {entry.visual && !entry.composition ? <p className="pc-selected-distinction"><strong>{plainText(entry.visual.left)}</strong> <span aria-hidden="true">≠</span><span className="pc-sr-only">is not</span> <strong className="pc-turn">{plainText(entry.visual.right)}</strong></p> : null}
          {entry.brief ? <p><span className="pc-selected-label">My part:</span> <Stressed text={entry.brief.call}/></p> : <p><Stressed text={entry.summary}/></p>}
          {entry.status ? <p className="pc-selected-status"><CaseStatus status={entry.status}/></p> : null}
          <p className="pc-selected-links"><a href={publicPath(entry.path)} data-count="case-open" data-count-detail={entry.slug}>Read the case study</a>{entry.deepDive && entry.slug ? <> <a href={publicPath(`/deep-dive/${entry.slug}/`)} data-count="deep-dive-open" data-count-detail={entry.slug}>Deep dive</a></> : null}</p>
        </li> })}
          <li className="pc-selected-technical">
            <p className="pc-selected-domain">{technicalCase.capability}</p>
            <h3><a href={publicPath(technicalCase.path)}>{technicalCase.headline}</a></h3>
            <p className="pc-selected-distinction"><strong>{technicalCase.distinction.left}</strong> <span aria-hidden="true">≠</span><span className="pc-sr-only">is not</span> <strong className="pc-turn">{technicalCase.distinction.right}</strong></p>
            <p><span className="pc-selected-label">My part:</span> {technicalCase.part}</p>
            <p className="pc-selected-evidence">{technicalCase.evidence}</p>
            <p className="pc-selected-links"><a href={publicPath(technicalCase.path)}>Read the technical case</a></p>
          </li>
        </ol>
        <a className="pc-text-link" href={publicPath('/investigations/')}>All case studies</a>
      </section> : <section className="pc-section" aria-labelledby="pc-selected-title"><p className="pc-kicker">Case studies</p><h2 id="pc-selected-title">Case studies are in review</h2><p>No case study is published in this edition yet.</p></section>}
      <EvidenceOfWork/>
      {capabilityGroups.length ? <section className="pc-section pc-capabilities" aria-labelledby="pc-capabilities-title">
        <div className="pc-section-heading"><h2 id="pc-capabilities-title">Find the work by <em className="pc-accent">capability</em>.</h2></div>
        <ul className="pc-capability-list">{capabilityGroups.map(group => <li key={group.id}><a href={publicPath(workHref(group.id))}><strong>{group.label}</strong> <span className="pc-capability-count">{group.slugs.length} {group.slugs.length === 1 ? 'case study' : 'case studies'}</span></a><span>{group.text}</span></li>)}</ul>
      </section> : null}
      </div>
      <div className="pc-band pc-band--thinking">
      {pairs.length ? <section className="pc-section pc-pattern" aria-labelledby="pc-pattern-title">
        <div className="pc-section-heading"><h2 id="pc-pattern-title">Related. <em className="pc-accent">Not</em> equivalent.</h2></div>
        <p className="pc-pattern-lead">Every case study here began where two related things had been <em>taken for one</em>. The work was finding <strong>where they part</strong>, and what that changes.</p>
        <RelatedField pairs={pairs}/>
        <a className="pc-text-link" href={publicPath('/patterns/')}>Explore the distinctions</a>
      </section> : null}
      {/* Optional depth folds into cards. What every reader needs stays open:
          the call to action, figures, case studies and the pattern. Native <details>, each opening independently. */}
      <section className="pc-section pc-folds" aria-label="Go deeper">
        <details className="pc-fold" id="practice-fold" data-count="practice-open">
          <summary>
            <svg className="pc-fold-glyph" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M2 12C18 12 22 20 32 20M2 28C18 28 22 20 32 20" className="pc-legend-ink" strokeDasharray="2 4"/><ellipse cx="32" cy="20" rx="4" ry="14" className="pc-legend-check"/><path d="M32 20H62" className="pc-legend-thread"/></svg>
            <span className="pc-fold-text"><h2 id="pc-practice-title">Test. Show. Enable.</h2><span className="pc-fold-teaser">Three moves, shown on one case study: find the gap, make the evidence visible, and leave people able to act.</span></span>
            <span className="pc-fold-icon" aria-hidden="true"/>
          </summary>
          <div className="pc-fold-body">
            <PracticeInMotion example={example}/>
            <p className="pc-how-i-know"><strong>How I Know</strong> is the commitment behind every case study: it separates evidence, interpretation, contribution, implementation, and measured outcomes, and says what remains open.</p>
            <p className="pc-purpose">The longer aim is to widen what people and communities can understand, question, imagine, and shape. That is an intention behind the work, not a measured result of it.</p>
            <a className="pc-text-link" href={publicPath('/practice/')}>How I investigate</a>
          </div>
        </details>
        <details className="pc-fold" id="explore-fold" data-count="explore-open">
          <summary>
            <svg className="pc-fold-glyph" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M8 30L24 12L40 26L56 8" className="pc-legend-ink" strokeDasharray="2 4"/>{[[8, 30], [24, 12], [40, 26]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" className="pc-legend-ink"/>)}<circle cx="56" cy="8" r="3.5" className="pc-legend-turn"/></svg>
            <span className="pc-fold-text"><h2 id="pc-explore-title">Connections, writing, and experiments</h2><span className="pc-fold-teaser">The distinctions behind the work, Field Notes, the experiments, and a prototype game.</span></span>
            <span className="pc-fold-icon" aria-hidden="true"/>
          </summary>
          <nav className="pc-fold-body pc-explore" aria-labelledby="pc-explore-title">
            <ul>{explore.map(item => <li key={item.href}><a href={publicPath(item.href)}><span className="pc-kicker">{item.kicker}</span><strong>{item.title}</strong><span>{item.text}</span></a></li>)}</ul>
          </nav>
        </details>
      </section>
      </div>
      <LensInterlude compact/>
      <section id="contact" className="pc-section pc-cta" aria-labelledby="contact-title">
        <h2 id="contact-title">What could we accomplish on your <em className="pc-accent">team</em>?</h2>
        <p className="pc-cta-lead">{accomplishTogether.intro} I’m looking for a role where research, strategy, and technology meet, and I’m open to independent engagements and collaborations.</p>
        <ul className="pc-cta-offer pc-cta-offer--list">{ctaOffer.map(item => <li key={item.title}><strong>{item.title}</strong> {item.text}</li>)}</ul>
        <ul className="pc-pathways" aria-label="Ways to work together">{engagementPaths.map(path => <li key={path.reason}><a href={publicPath(`/contact/?reason=${path.reason}`)}><strong>{path.title}</strong></a><span>{path.text}</span></li>)}</ul>
        <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/')} data-count="cta-end">Start a conversation</a> <a href={`mailto:${recruiterContact.email}`}>Email {recruiterContact.email}</a> <a href={recruiterContact.linkedin}>LinkedIn <ExternalArrow/></a></p>
        <p className="pc-cta-proof">Worked in research and insights, commercial enablement, enterprise innovation, AI evaluation, operations, civic information, and independent technology development.</p>
      </section>
    </div>
  </CurrentShell></>
}
