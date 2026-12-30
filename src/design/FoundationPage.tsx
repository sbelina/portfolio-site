import { examples, ReadingStop, TwoAnswers } from '../components/DecisionExamples'
import { SpiralThread } from './SpiralThread'
import { watchFigure } from './figure-motion'
import { CopyButton } from './CopyButton'
import { Resume } from './Experience'
import { changeInPlace, rememberReading, useReadingReturn } from '../components/localSelection'
import { PracticeArea } from './PracticeArea'
import { useInitialFragment } from '../components/usePublicHeader'
import { ConstructionSpecimens } from '../construction/ConstructionSpecimens'
import React, { useEffect, useRef, useState } from 'react'
import { CurrentShell } from './CurrentShell'
import { PracticeInMotion, type PracticeExample } from './PracticeInMotion'
import { publicPath } from '../public-path'
import { LensInterlude } from './LensInterlude'
import { AnnotatedPlate, StrandLine } from './Interactions'
import { archiveItems, writings } from '../content/writing'
import { contactDelivery, contactReasons, ctaOffer, aboutIdentity, recruiterContact, tagline } from '../content/recruiter'
import { ExternalArrow } from './ExternalArrow'
import { Traces } from './Traces'
import { ProjectionStudy } from './ProjectionStudy'
import { ConnectionsField } from './ConnectionsField'
import { IntroPiece, useIntroPiece } from '../components/IntroPiece'
import { CareerThread } from './CareerThread'
import { alsoInTheCareer, careerRecords, contextOf, education, methodAnchor, moves, periodOf, type Move } from '../content/career'
import { caseAreas, demonstratedAreas, methodFamilies, researchAgenda } from '../content/capabilities'
import { caseLabels, caseNames } from '../content/primary-evidence'
import { artifacts } from '../content/portfolio'
import { count, isLive } from '../analytics'
import { CountingChoice } from './CountingChoice'
import { inquirySpacePath, inquirySpacePhrase, inquirySpaceTitle } from '../inquiry-space/paths'
import { aboutLead, continuingQuestions, foundationalPrinciple, ownerStatements, positioningPoints, researchPhilosophy } from '../content/about'
import { areaStartingPoints, bringMeIn, engagementClose, engagementFormats, engagementIntro, engagementStages, practiceDimensions, takeaway, engagementFees, engagementLimits } from '../content/engagement'
import { conjunctionConjecture, type Essay } from '../content/essays/conjunction-conjecture'
import { Stressed } from '../content/emphasis'
import { foundationPages } from '../content/site-map'
import { FieldStudies, type StudiesData } from './FieldStudies'
import { SpiralSpecimen, type SpiralData } from './LivingSpiral'
import { QuestionFieldSpecimen, type QuestionFieldData } from './QuestionField'
import { RevelationStudies, type RevelationData } from './RevelationStudies'

export { foundationPages }
export type FoundationKind = keyof typeof foundationPages

const inquiry = [
  ['Notice', 'Identify a pattern, contradiction, or unexpected outcome.'],
  ['Frame', 'Examine the assumptions and categories through which the problem is being interpreted.'],
  ['Model', 'Represent relationships that might explain the outcome.'],
  ['Test', 'Compare the explanation against evidence, exceptions, and alternatives.'],
  ['Interrogate', 'Ask what has been excluded, and what makes this explanation appear true.'],
  ['Revise', 'Change the model in response to evidence, then consider what that changes about action.'],
] as const

/**
 * The three moves as six connected stages (evidence directive, 9 December §7): capabilities described as one
 * sequence, not separate job identities. Each stage links to one published case that shows it; a link is an
 * instance, not a credential, and not every piece of work needs every stage.
 */
const practiceStages = [
  { move: 'Test', stage: 'Contextual inquiry and framing', output: 'What the question is, before a method or a fix is chosen.', slug: 'claims-operations', example: 'the errors were real, but when they were found was the problem' },
  { move: 'Test', stage: 'Mixed-method research', output: 'Interviews, observation, surveys and records, each asked what it can answer.', slug: 'brand-research', example: 'interviews, then a survey that asked about agreement and trust influence separately' },
  { move: 'Show', stage: 'Opportunity synthesis and design', output: 'Scattered requests or findings turned into options a group can compare and choose among.', slug: 'enterprise-ai', example: '38 proposals synthesized into eight shared challenge areas' },
  { move: 'Show', stage: 'Feasibility and viability', output: 'What a tool, resource or format can do in practice, before an organization commits to it.', slug: 'accessibility-ai', example: 'what passing automated checks did and didn’t settle' },
  { move: 'Enable', stage: 'Implementation and adoption', output: 'A change people carry out and keep using: a checkpoint, a resource, a format.', slug: 'claims-operations', example: 'the guide built from administrators’ knowledge, still shared across all four offices' },
  { move: 'Enable', stage: 'Evaluation and learning', output: 'What changed, what was not measured, and the question that comes next.', slug: 'telematics', example: 'a usable app and a recommended program, evaluated as different questions' },
] as const

/**
 * One line per move: two career items that show it, linked into About's *By method* view (G3 revision, Proposal 4).
 * The links are the reviewed list in src/content/career.ts; nothing else on Practice points into the career.
 */
function AlsoInTheCareer({ move }: { move: Move }) {
  const line = alsoInTheCareer.find(entry => entry.move === move)
  if (!line) return null
  return <dd className="pc-practice-career"><em>Also in the career{line.note ? `, ${line.note}` : ''}:</em> {line.items.map((item, index) => {
    const record = 'record' in item ? careerRecords.find(entry => entry.id === item.record)! : null
    const where = record ? (line.note ? periodOf(record) : `${contextOf(record).short.toLowerCase()}, ${periodOf(record)}`) : null
    return <React.Fragment key={item.label}>{index ? ' and ' : ''}<a href={publicPath(`/about/#${methodAnchor(item)}`)}>{item.label}</a>{where ? ` (${where})` : ''}</React.Fragment>
  })}.</dd>
}

/** The anatomy of a public case page, for the annotated plate on Practice. Structural, with no case claims. */
const caseAnatomy = [
  { pin: 'At a glance', note: 'What changed, first.', detail: ' The result, then the problem, what I did and how I knew.' },
  { pin: 'The decision', note: 'What was at stake.', detail: ' The explanation people held, the options and what became of each, and who decided.' },
  { pin: 'Observed, interpreted, decided', note: 'How I Know, in layers.', detail: ' What was seen, what it was taken to mean, and what was chosen, kept apart.' },
  { pin: 'The four questions', note: 'The full account.', detail: ' What was the problem, how I knew, what I did, what changed.' },
  { pin: 'How I know', note: 'The limits, last but always there.', detail: ' What I didn’t own, how anything was measured, and what remains unproven.' },
] as const

function Practice({ example }: { example?: PracticeExample }) {
  return <>
    <p className="pc-kicker">The practice</p><h1>Test. Show. Enable.</h1>
    <p className="pc-lead">Diagnose the gap, then design the conditions that close it.</p>
    {/* About's lead until 10 December 2026; it describes the practice, so it moved here (G3 revision). */}
    {/* Read from the Claims case's approved record (practiceExampleOf), never written here: a copy kept on this page
        once outlived a correction to the case. */}
    <PracticeInMotion showStages example={example ? { ...example, href: publicPath(example.href) } : undefined}/>
    <ReadingStop name="practice-example"><p className="example-next"><a href={publicPath(examples.exercise)}>Try separating two answers in one survey question</a></p></ReadingStop>
    <nav className="pc-ways" aria-label="Follow the practice">
      <a href="#practice-outputs-title">Trace the six stages</a>
      <a href="#methods-title">Find a method in use</a>
      <a href="#agenda-title">Research questions</a>
    </nav>
    <p className="pc-practice-scope">I investigate the human, informational, and operational conditions shaping outcomes—helping institutions uncover <strong>overlooked problems</strong>, redesign how their systems work, and strengthen people’s ability to make informed decisions and navigate change.</p>
    {/* Methods and usable outputs first, philosophical depth afterward (directive PC-2026-12-08 §6). */}
    <section className="pc-section" aria-labelledby="practice-outputs-title"><SpiralThread fold="practice"/><p className="pc-kicker">Six connected stages</p><h2 id="practice-outputs-title">Decisions, not only findings.</h2>
      <p>The three moves unfold as connected stages, from framing the question to learning what changed. Not every piece of work needs all six; each links to a case study that shows it.</p>
      <dl className="pc-inquiry-list pc-practice-stages">{moves.map(({ move }) => <div key={move} id={'stages-' + move.toLowerCase()}><dt>{move}</dt>{practiceStages.filter(item => item.move === move).map(item => <dd key={item.stage}><strong>{item.stage}.</strong> {item.output} <a href={publicPath(`/investigations/${item.slug}/`)}>{caseNames[item.slug]}: {item.example}</a></dd>)}<AlsoInTheCareer move={move}/></div>)}</dl>
    </section>
    <section className="pc-section pc-methods" aria-labelledby="methods-title"><p className="pc-kicker">Methods, and where they are shown</p><h2 id="methods-title">Each method links to the <em className="pc-accent">work</em> that shows it.</h2>
      <p>Methods I have used in published case studies. A link shows one instance, not a formal credential in the method.</p>
      {methodFamilies.map(family => <section key={family.family} aria-labelledby={`methods-${family.family.split(' ')[0].toLowerCase()}`}><h3 id={`methods-${family.family.split(' ')[0].toLowerCase()}`}>{family.family}</h3>
        <dl className="pc-method-inventory">{family.methods.map(item => <div key={item.id} id={`method-${item.id}`}><dt>{item.method}</dt><dd>{item.slugs.map((slug, index) => <React.Fragment key={slug}>{index ? ' · ' : null}<a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug] ?? slug}</a></React.Fragment>)}</dd></div>)}</dl>
      </section>)}
    </section>
    <section className="pc-section" aria-labelledby="case-anatomy-title"><p className="pc-kicker">How a case is read</p><h2 id="case-anatomy-title">Every case, the same <em className="pc-accent">order</em>.</h2>
      <p>Each case study answers the same questions in the same order, so a reader can compare cases and find the limits quickly.</p>
      <AnnotatedPlate title="The parts of a case study page" caption="FIG · Artifact · the structure of every public case; schematic" parts={caseAnatomy}/>
    </section>
    <section className="pc-section"><p className="pc-kicker">How I Know</p><h2>Keep the account inspectable.</h2><p>Separate what was observed from what is inferred, proposed, implemented, or measured. Name the source, contribution, and limitation. Treat a connection as an editorial claim that needs its own explanation—not proof of equivalence or causation.</p><a className="pc-text-link" href={publicPath('/patterns/')}>Connections: explore the distinctions</a></section>
    <section className="pc-section" aria-labelledby="practice-philosophy-title"><figure className="pc-principle"><blockquote><p>{foundationalPrinciple}</p></blockquote><figcaption>The foundational principle</figcaption></figure><h2 id="practice-philosophy-title">Investigate the system. Examine the explanation.</h2><p>One line of inquiry examines the structures and mechanisms producing observed behavior. Another examines the assumptions, categories, frameworks, and evidence shaping our explanation of that behavior.</p><blockquote>What way of looking at this makes it appear true?</blockquote><p>This question applies to my own interpretations and development decisions, too.</p></section>
    {/* Moved from About with the lead above (G3 revision, 10 December 2026): they describe the practice, not the person. */}
    <section className="pc-section pc-positioning" aria-labelledby="practice-begins-title">
      <h2 id="practice-begins-title">Where my work <em className="pc-accent">begins</em></h2>
      <p className="pc-positioning-philosophy">{researchPhilosophy}</p>
      <dl className="pc-positioning-list">{positioningPoints.map(point => <div key={point.term}><dt>{point.term}</dt><dd>{point.detail}</dd></div>)}</dl>
    </section>
    <section className="pc-section" aria-labelledby="inquiry-title"><p className="pc-kicker">A recurring reasoning practice</p><h2 id="inquiry-title">Notice → Frame → Model → Test → Interrogate → Revise</h2><p>Test. Show. Enable. describes what the work delivers to other people. This loop describes how the reasoning moves along the way; they are not competing processes to memorize.</p><p>A flexible loop, not a rigid sequence. Evidence can send the inquiry back to an earlier question. All six moves are available to read here without operating a model.</p><dl className="pc-inquiry-list">{inquiry.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl></section>
    <p><a className="pc-text-link" href={publicPath('/system/question-field/#pc-qf-thread-claims-operations')}>Follow the Claims inquiry through its questions and sources</a></p>
    <StrandLine caption="FIG · Conceptual illustration · the thread I follow through the strands; not data"/>
    <section className="pc-section pc-agenda" aria-labelledby="agenda-title"><p className="pc-kicker">Research agenda</p><h2 id="agenda-title">Questions I keep <em className="pc-accent">returning</em> to.</h2>
      <p>Continuing research interests, not established theories. Each links to the work where the question first came up, and to the writing and experiments that explore it.</p>
      <ol className="pc-agenda-list">{researchAgenda.map(item => <li key={item.theme}><h3>{item.theme}</h3><p className="pc-question">{item.question}</p><p className="pc-agenda-links">{item.slugs.map((slug, index) => <React.Fragment key={slug}>{index ? ' · ' : null}<a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug] ?? slug}</a></React.Fragment>)}</p></li>)}</ol>
      <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/writing/')}>Writing: Field Notes</a> <a className="pc-text-link" href={publicPath('/lab/')}>Interactive studies: Experiments</a> <a className="pc-text-link" href={publicPath('/patterns/')}>The distinctions: Related. Not equivalent.</a></p>
    </section>
  </>
}

const conceptual = 'Conceptual distinction. No case relationship is asserted here.'
const caseRelated = 'Related to a published case study, which shows one instance. The distinction itself is conceptual, not a general finding.'
const distinctions = [
  { title: 'Delivered ≠ verified', connection: 'Both describe the end of a handoff.', difference: 'A delivered status records that something arrived. It does not establish that anyone checked it was sufficient and ready for the next step.', case: '/investigations/claims-operations/', evidence: caseRelated, limits: 'A delivered item can also be verified; the distinction only matters where the two are assumed to coincide.', question: 'What does this status establish—and what does it leave unverified?' },
  { title: 'Agreement ≠ trust', connection: 'Both are responses to the same statement about an organization.', difference: 'Agreeing that an attribute is true is a different question from reporting that the attribute influences trust.', case: '/investigations/brand-research/', evidence: caseRelated, limits: 'Neither answer, alone, identifies what produces trust or shows that trust changed.', question: 'Are we asking about agreement, or about its reported influence on trust?' },
  { title: 'Automation ≠ judgment', connection: 'Both are ways of checking work.', difference: 'An automated check tests a defined condition. A person can notice a question the check was never written to ask.', case: '/investigations/accessibility-ai/', evidence: caseRelated, limits: 'This is not a claim that either is generally better; they answer different questions.', question: 'Which question did the check answer, and which questions remain?' },
  { title: 'Usability ≠ retention', connection: 'Both are read as signs that a service works for people.', difference: 'A usability score describes an experience during a task. Whether people keep using a service is a separate behaviour over time.', evidence: conceptual, limits: 'A score taken during a task does not observe behaviour over time.', question: 'What would we need to observe to know whether people stay?' },
  { title: 'Compliance ≠ comprehension', connection: 'Both are expected outcomes of guidance and rules.', difference: 'Following a required step can be observed. Understanding why it is required, and when it does not apply, usually cannot be seen in the same record.', evidence: conceptual, limits: 'Compliance can reflect comprehension; the gap matters when one is taken as proof of the other.', question: 'What would someone need to understand to handle the exception correctly?' },
  { title: 'Participation ≠ influence', connection: 'Both describe people taking part in a decision.', difference: 'Being present, consulted, or counted does not establish that someone changed what was decided.', evidence: conceptual, limits: 'Participation can lead to influence; showing it requires tracing a contribution to a decision.', question: 'Where, specifically, did someone’s input change the outcome?' },
  { title: 'Shared language ≠ shared understanding', connection: 'Both are signs that a group is aligned.', difference: 'Using the same words can hide different meanings, steps, or exceptions behind them.', evidence: conceptual, limits: 'Shared vocabulary is often useful; the risk is treating it as evidence that practice is the same.', question: 'If each person described what this term requires them to do, would the descriptions match?' },
  { title: 'Reuse ≠ demonstrated effectiveness', connection: 'Both are read as signs that a resource is valuable.', difference: 'A resource that keeps being used shows that people return to it. Whether it improves the work is a separate claim that needs its own evidence.', evidence: conceptual, limits: 'A resource can be both reused and effective; the gap matters when one is read as proof of the other.', question: 'What would show that the work is better because of this resource, rather than only that it is used?' },
] as const

/** Speak "≠" as "is not" at every screen-reader punctuation level. */
function Distinction({ title }: { title: string }) {
  const [left, right] = title.split(' ≠ ')
  return <>{left} <span aria-hidden="true">≠</span><span className="pc-sr-only">is not</span> {right}</>
}

function Patterns() {
  return <>
    <p className="pc-kicker">Explore connections</p><h1>Related. Not equivalent.</h1>
    <p className="pc-lead">A useful connection preserves the difference between the things it brings together.</p>
    <p className="pc-boundary">These are conceptual starting questions, not universal findings or a map of verified case relationships. Three link to a published case study that shows one instance.</p>
    <div className="pc-distinction-list">{distinctions.map(item => <section ref={watchFigure} key={item.title}><h2><Distinction title={item.title}/></h2><p>{item.difference}</p><p className="pc-question">{item.question}</p><details className="pc-layer"><summary>Connection, evidence and limits<span className="pc-sr-only"> for {item.title.replace(' ≠ ', ' is not ')}</span></summary><dl className="pc-distinction-detail"><div><dt>What connects them</dt><dd>{item.connection}</dd></div><div><dt>Evidence status</dt><dd>{item.evidence}{'case' in item ? <> <a href={publicPath(item.case)}>Read the case study</a></> : null}</dd></div><div><dt>Where it stops</dt><dd>{item.limits}</dd></div></dl></details></section>)}</div>
    <section className="pc-section"><h2>What makes a connection useful?</h2><p>Name what is connected, why the distinction matters, what supports the relationship, and where it stops explaining. Keep interpretations and hypotheses visible as such.</p><p>This overview does not generate or approve graph edges between investigations.</p><a className="pc-text-link" href={publicPath('/practice/')}>Read the inquiry practice</a></section>
  </>
}

const observatory = [
  { href: foundationPages.spiral.path, title: 'Living spiral', experimental: true, kind: 'Spiral · S01–S09', text: 'Turn the same destinations into a cone or a vortex. Change the viewpoint, motion and light, then compare the result with the entrance.' },
  { href: '/lab/atlas/', title: 'Atlas of Inquiry', experimental: true, kind: 'Semantic layout', text: 'What does being nearby allow us to conclude? Six invented investigations, with the classification and calculations left inspectable.', also: { href: '/lab/atlas/text/', label: 'Read the Atlas as text' } },
  { href: inquirySpacePath, title: inquirySpaceTitle, experimental: false, kind: 'Editorial space', text: `${inquirySpacePhrase}: a space for what you notice before you know what you’re looking at. Its fragments are invented illustrations.` },
  { href: '/lab/edge-case/', title: 'Edge Case', experimental: true, kind: 'Prototype game', text: 'Every rule has an exception. Watch how a system repeats, change what you can, and find more than one way through. Not yet tested with players.' },
  { href: '/experiments/reveal-hidden-work/', title: 'Reveal the hidden work', experimental: false, kind: 'Interaction experiment', text: 'Reveal the work beneath a simplified process. Readable with or without animation.' },
] as const

/**
 * The introduction is one of the Observatory's pieces, not the site's opener (owner, 8 December 2026). A
 * visitor starts it by choice; its three steps and Dive keep their rules (docs/INTRO-STATES.md). The
 * sequence is also written out, so it reads without JavaScript or motion.
 */
function IntroductionPiece({ enhanced, start }: { enhanced: boolean; start: (trigger: HTMLButtonElement) => void }) {
  return <li className="pc-observatory-piece">
    <p className="pc-kicker">Interactive sequence</p>
    <h2 id="intro-piece-title">How does one produce curiosity?</h2>
    <p>Three steps and a dive: notice what doesn’t add up, test the explanation, and show where the two part. Each step waits for you.</p>
    {enhanced ? <p><button type="button" className="pc-piece-start" onClick={event => start(event.currentTarget)}>Start the sequence</button></p> : null}
    <details className="pc-layer"><summary>Read the sequence as text</summary><ol>
      <li>Notice what doesn’t add up: an outcome and its explanation, taken as one.</li>
      <li>Test the explanation: the explanation and what happened come apart.</li>
      <li>Show where they part: related, not equivalent.</li>
    </ol></details>
  </li>
}

function Observatory({ enhanced, startIntro }: { enhanced: boolean; startIntro: (trigger: HTMLButtonElement) => void }) {
  return <>
    <p className="pc-kicker">The Observatory · experimental</p><h1>Experiments<span aria-hidden="true">*</span></h1>
    <p className="pc-lead">Turn the chain. Can you tell which strands are joined and which only appear to cross?</p>
    <p className="pc-boundary">The experiments below are invented or illustrative, and none of them is needed to read the rest of the site. The asterisk marks an experiment. The connections field maps my own work and writing.</p>
    <nav className="pc-ways" aria-label="Explore experiments">
      <a href="#entanglement">Turn the chain</a>
      <a href={publicPath(foundationPages.spiral.path + '#spiral-studies')}>Study the spiral</a>
      <a href="#connections-field">Follow connections</a>
      <a href={publicPath('/system/compositions/atlas-of-inquiry/#map-title')}>Explore the optical Atlas</a>
      <a href="#intro-piece-title">Try the other experiments</a>
    </nav>
    <ProjectionStudy layered/>
    <p className="pc-area-bridge"><a href={publicPath('/writing/#how-i-got-here')}>Trace another construction in Field Notes</a></p>
    <div id="connections-field"><ConnectionsField/></div>
    <ul className="pc-observatory-index"><IntroductionPiece enhanced={enhanced} start={startIntro}/>{observatory.map(item => <li key={item.href}>
      <p className="pc-kicker">{item.kind}</p>
      <h2><a href={publicPath(item.href)} aria-label={item.experimental ? `${item.title} — experimental` : undefined}>{item.title}{item.experimental ? <span aria-hidden="true">*</span> : null}</a></h2>
      <p>{item.text}</p>
      {'also' in item ? <p><a className="pc-text-link" href={publicPath(item.also.href)}>{item.also.label}</a></p> : null}
    </li>)}</ul>
  </>
}

/**
 * Contact: a reason for getting in touch, a prompt
 * that fits it, and an honest action. The form needs no server: "Prepare email" opens the visitor's email
 * app with the message written out, and the address stays visible for anyone without one. Nothing is
 * stored or sent from this page, so nothing here claims a message was delivered. Career history lives on About.
 */
const turnstile = () => (window as unknown as { turnstile?: { render(el: HTMLElement, options: Record<string, unknown>): void; reset(el?: HTMLElement): void } }).turnstile
const emailPattern = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i
/** What to tell the visitor for each refusal the server names, so they know what to change. */
const contactProblems: Record<string, string> = {
  email: 'Check your email address. It needs a name, an @ and a domain, such as name@example.com.',
  links: 'Please include at most three links.',
  message: 'Please write at least a sentence (10 characters or more).',
  name: 'Please add your name, on one line.',
  organization: 'Please keep the organization on one line.',
  'too-fast': 'That was very quick. Wait a moment, then send again.',
  stale: 'This page has been open a long time. Reload it, then send again; copy your message first.',
  challenge: 'The spam check didn’t finish. Send again; the check refreshes itself.',
  unknown: 'Delivery could not be confirmed. Your message is still here. Check your connection or email me directly.',
  send: 'The message didn’t go through. Send it again, or write to me directly at the address above.',
}

// An explicit entry point, never inferred from a visitor’s route or form data.
// The fragment is local. It supplies a return link, never part of the message.
function ContactContext() {
  return <>{demonstratedAreas(Object.keys(caseAreas)).map(area =>
    <aside className="pc-contact-context" id={'from-' + area.id} key={area.id} aria-label={area.label}>
      <p className="pc-kicker">{area.label}</p>
      <p>{areaStartingPoints[area.id].line}</p>
      <a href={publicPath('/work-with-me/#' + area.id)}>Return to this starting point</a>
    </aside>
  )}</>
}

function Contact() {
  const [prepared, setPrepared] = useState(false)
  const [draft, setDraft] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'wait'>('idle')
  const [problem, setProblem] = useState('')
  const confirmation = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (state === 'sent') confirmation.current?.focus() }, [state])
  // The static form offers employment first. A direct generic visit still invites all four reasons.
  const [reason, setReason] = useState<string>('employment')
  const [chosen, setChosen] = useState(false)
  const [delivery, setDelivery] = useState(false)
  const [token, setToken] = useState('')
  const shown = useRef(Date.now())
  const challenge = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const restore = () => {
      const selected = contactReasons.find(item => item.value === new URLSearchParams(location.search).get('reason'))
      setChosen(!!selected)
      setReason((selected ?? contactReasons[1]).value)
    }
    restore()
    window.addEventListener('popstate', restore)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('popstate', restore)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
  function chooseReason(control: HTMLSelectElement) {
    const url = new URL(location.href)
    // Only the public reason belongs in the address. Keep the same history entry.
    url.searchParams.set('reason', control.value)
    history.replaceState(history.state, '', url)
    changeInPlace(control, () => {
      setReason(control.value)
      setChosen(true)
      setPrepared(false)
      setDraft('')
    })
  }
  useEffect(() => {
    shown.current = Date.now()
    const siteKey = contactDelivery.turnstileSiteKey
    // The widget is registered to the live hostname and the server accepts only live origins, so previews
    // and local builds keep the dependable Prepare email path.
    if (!siteKey || !isLive()) return
    // Server delivery: load Cloudflare Turnstile only on this page, only when configured.
    // If the check itself fails, fall back to preparing an email so the visitor is never stuck.
    const mount = () => { if (challenge.current && turnstile()) { turnstile()!.render(challenge.current, { sitekey: siteKey, callback: (value: string) => setToken(value), 'expired-callback': () => setToken(''), 'error-callback': () => { setToken(''); setDelivery(false) }, appearance: 'interaction-only' }); setDelivery(true) } }
    if (turnstile()) { mount(); return }
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true; script.onload = mount
    document.head.append(script)
  }, [])
  const current = contactReasons.find(item => item.value === reason) ?? contactReasons[1]
  /** Turnstile tokens work once: after any refusal, ask for a fresh one. */
  const freshChallenge = () => { setToken(''); try { turnstile()?.reset(challenge.current ?? undefined) } catch { /* the widget is optional */ } }
  const fields = (form: HTMLFormElement) => { const data = new FormData(form); return (name: string) => String(data.get(name) ?? '').trim() }
  const prepareEmail = (value: (name: string) => string) => {
    const subject = `${current.label}${value('organization') ? `: ${value('organization')}` : ''}`
    const body = [`Name: ${value('name')}`, `Email: ${value('email')}`, `Organization: ${value('organization')}`, `Reason: ${current.label}`, '', value('message')].join('\n')
    setDraft(`To: ${recruiterContact.email}\nSubject: ${subject}\n\n${body}`)
    location.href = `mailto:${recruiterContact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setPrepared(true)
  }
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (state === 'sending') return
    const value = fields(event.currentTarget)
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'draft') return prepareEmail(value)
    count('contact-send')
    if (!delivery) return prepareEmail(value)
    // The same field rules the server applies (worker/contact-rules.ts), so a fixable problem is named here.
    const local = !emailPattern.test(value('email')) ? 'email' : (value('message').match(/https?:\/\/|www\./gi) ?? []).length > 3 ? 'links' : Date.now() - shown.current > 86_400_000 ? 'stale' : ''
    if (local) { setProblem(local); setState('error'); return }
    setState('sending'); setProblem('')
    try {
      const response = await fetch('/api/contact', { signal: AbortSignal.timeout(15_000), method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason, name: value('name'), email: value('email'), organization: value('organization'), message: value('message'), pc_hold: value('pc_hold'), elapsed: Date.now() - shown.current, token }) })
      if (response.status === 503) { setDelivery(false); setState('idle'); return prepareEmail(value) }
      if (response.ok) { setState('sent'); return }
      const answer = await response.json().catch(() => ({})) as { error?: string }
      freshChallenge()
      setProblem(answer.error ?? '')
      setState(response.status === 429 ? 'wait' : 'error')
    } catch { freshChallenge(); setProblem('unknown'); setState('error') }
  }
  if (state === 'sent') return <>
    <p className="pc-kicker">Contact</p><h1 ref={confirmation} tabIndex={-1}>Thank you. Your message is on its <em className="pc-accent">way</em>.</h1>
    <p className="pc-lead" role="status">It went straight to my inbox, and I reply to every message, usually within a few days.</p>
    <p><a className="pc-text-link" href={publicPath('/investigations/')}>Back to the work</a></p>
  </>
  return <>
    <div className="pc-contact-invite">
      <p className="pc-kicker">Contact</p>
      {chosen && reason === 'employment' ? <><h1>Have a <em className="pc-accent">role</em> in mind?</h1>
        <p className="pc-lead">Tell me about the team, the role and the first problem you’d like me to investigate. A job posting is welcome.</p></> : <><h1>What are you trying to <em className="pc-accent">understand</em>?</h1>
      <p className="pc-lead">A role to lead, a problem in your organization, a research collaboration, or an invitation to teach or speak: start with a conversation, not a commitment. I reply to every message.</p></>}
      <p className="pc-contact-direct"><a href={'mailto:' + recruiterContact.email}>{recruiterContact.email}</a> <CopyButton text={recruiterContact.email} label="Copy address"/></p>
      <p className="pc-area-bridge"><a href="#contact-form-title">Go to the form ↓</a>
        {reason !== 'employment' && <a className="pc-text-link" href={publicPath('/work-with-me/')}>How an engagement works</a>}</p>
      {(!chosen || reason === 'organization') && <ContactContext/>}
      <Traces form="conversation" phase={contactReasons.findIndex(item => item.value === reason)}/>
      {reason !== 'employment' && <ul className="pc-cta-offer">{ctaOffer.map(item => <li key={item.title}><strong>{item.title}</strong> {item.text}</li>)}</ul>}
    </div>
    <section className="pc-contact-form-section" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" tabIndex={-1}>Start a conversation</h2>
      <form className="pc-contact-form" action={`mailto:${recruiterContact.email}`} method="post" encType="text/plain" onSubmit={submit}>
        <label>What brings you here?<select name="reason" value={reason} onChange={event => chooseReason(event.currentTarget)}>{contactReasons.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
        <label>Your name<input name="name" autoComplete="name" maxLength={100} required/></label>
        <label>Your email<input name="email" type="email" autoComplete="email" maxLength={200} required/></label>
        <label><span>Organization <span className="pc-contact-optional">(optional)</span></span><input name="organization" autoComplete="organization" maxLength={150}/></label>
        {reason === 'employment' && <p id="pc-position-help">What decision is your team trying to make? A general description is enough. Please leave out confidential details. You can include a position title or posting URL in your message.</p>}
        <label>{current.prompt}<textarea aria-describedby={reason === 'employment' ? 'pc-position-help' : undefined} name="message" rows={6} minLength={10} maxLength={5000} required/></label>
        {/* Left empty by people; bots that fill every field are refused (worker/contact.ts). */}
        <p className="pc-contact-trap" aria-hidden="true"><label>Leave this empty<input name="pc_hold" tabIndex={-1} autoComplete="off"/></label></p>
        <div ref={challenge} className="pc-contact-challenge"/>
        <p className="pc-contact-submit"><button type="submit" className="pc-cta-primary" disabled={state === 'sending' || (delivery && !token)}>{delivery ? (state === 'sending' ? 'Sending…' : 'Send message') : 'Prepare email'}</button>
          {delivery && reason === 'employment' && <button type="submit" value="draft" className="pc-text-link" disabled={state === 'sending'}>Prepare an email</button>}</p>
        {delivery && reason === 'employment' && <p className="pc-contact-note">Prepare an email opens your email app. You decide whether to send it.</p>}
        <p className="pc-contact-note">{delivery ? 'Your message goes straight to my inbox. Nothing is stored on this site. A quick automated check keeps out spam.' : 'This opens your email app with your message written out, ready for you to send. Nothing is sent from this page.'}</p>
        {state === 'wait' ? <p className="pc-contact-note" role="alert">To keep spam out, the site sends one message every five minutes. Please try again in a few minutes; your text is still here.</p> : null}
        {state === 'error' ? <p className="pc-contact-note" role="alert">{contactProblems[problem] ?? 'That didn’t go through. Please send it again, or write to me from your own email.'}</p> : null}
        {prepared ? <div className="pc-contact-prepared" role="status"><p className="pc-contact-note">Your email app should have opened with the message ready to send. If it didn’t, copy the message and send it to <strong>{recruiterContact.email}</strong> from any email account.</p>{draft && <><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', font: 'inherit' }}>{draft}</pre><CopyButton text={draft} label="Copy message"/></>}</div> : null}
      </form>
    </section>
    <p className="pc-contact-elsewhere">Looking for my background first? <a href={publicPath('/about/')}>Career history and education</a> <a href={recruiterContact.linkedin}>LinkedIn <ExternalArrow/></a></p>
  </>
}

/** About: the portrait, the thread in place of a résumé, and what the site counts. */
function About() {
  const { portrait } = recruiterContact
  return <>
    <div className="pc-biography">
      <Traces form="thread"/>
      <p className="pc-kicker">About · Sami Belina, {aboutIdentity}</p>
      <h1>I investigate why outcomes and their <em className="pc-accent">explanations</em> part ways.</h1>
    </div>
    <nav className="pc-ways" aria-label="Explore the career">
      <a href="#about-history-title">Trace the career by time or method</a>
      <a href={publicPath('/practice/#methods-title')}>See the methods in use</a>
      <a href={publicPath('/writing/#how-i-got-here')}>From design and philosophy to research</a>
    </nav>
    <div className="pc-about-intro">
      {portrait ? <figure className="pc-portrait"><img src={publicPath(portrait.src)} alt={portrait.alt} width={portrait.width} height={portrait.height}/></figure> : null}
      <div>
        <p className="pc-lead">{aboutLead}</p>
        <p>For me, applied polymathy means bringing different disciplines to the same question. In claims, I used research to trace the exceptions, design to make the decision visible and teaching to help others use it.</p>
        <p className="pc-about-tagline">{tagline}</p>
        <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/practice/')}>How I investigate</a> <a className="pc-text-link" href={publicPath('/investigations/')}>The case studies</a></p>
      </div>
    </div>
    <section className="pc-section pc-about-practice" aria-labelledby="about-practice-title">
      <h2 id="about-practice-title">What I <em className="pc-accent">specialize</em> in</h2>
      <p className="pc-about-specialization">{ownerStatements.specialization}</p>
      <p>{ownerStatements.practice}</p>
      <figure className="pc-principle pc-principle--secondary"><blockquote><p>{ownerStatements.guidingPrinciple}</p></blockquote><figcaption>My guiding principle</figcaption></figure>
      {/* The owner's three clauses, as the practice's three moves (10 December 2026). */}
      <dl className="pc-principle-moves">{moves.map(item => <div key={item.move}><dt>{item.move}</dt><dd>{item.clause}</dd></div>)}</dl>
      <p>{ownerStatements.purpose}</p>
      {/* About's earlier role list folds into the practice areas and this narrative (directive PC-2026-12-08 §6). */}
      <p id="about-capabilities-title">{continuingQuestions} <a href={publicPath('/practice/#agenda-title')}>The research agenda</a> and <a href={publicPath('/writing/')}>my writing in Field Notes</a> hold them. <a href={publicPath('/investigations/')}>The case studies</a> can be filtered by practice area.</p>
    </section>
    <CareerThread/>
    <section className="pc-section" aria-labelledby="about-education-title">
      <h2 id="about-education-title">Education</h2>
      <p><strong>{education.degree}</strong>, {education.school}, {education.completed}. {education.minors}.</p>
    </section>
    <CountingChoice/>
  </>
}

/** Field Notes: the writing preserved from the previous edition, now in the current one. Full texts are not published yet. */
/** Arrange only the supplied excerpt. Every fragment stays in source order. */
function WritingExcerpt({ item }: { item: typeof writings[number] }) {
  const { id, excerpt } = item
  const parts = id === 'calculus-of-syntax' ? excerpt.split(/(S → V → O)/)
    : id === 'conjunction-conjecture' ? excerpt.split(/(?= Or | Because | Even though )/)
    : id === 'the-bends' ? excerpt.split(/(?=Who gets to know)/)
    : id === 'tool-vs-toy' ? excerpt.split(/(?= stimulate | and foster )/)
    : [excerpt]
  return <blockquote><p>{parts.map((part, i) => <span key={i}>{part}</span>)}</p></blockquote>
}

function Writing() {
  return <>
    <p className="pc-kicker">Field Notes</p><h1><em className="pc-accent">Questions</em> still being worked out.</h1>
    <p className="pc-lead">Essays, notes and earlier work: the thinking behind the case studies, kept separate from them.</p>
    <p className="pc-boundary"><a href={publicPath(conjunctionConjecture.path)}>{conjunctionConjecture.title}</a> is published in full. The other works appear as descriptions or excerpts. No text has been reconstructed from a summary.</p>
    <nav className="pc-ways" aria-label="Explore the writing">
      <a href={publicPath(conjunctionConjecture.path)}>Read the complete essay</a>
      <a href="#how-i-got-here">Geometry and poetry</a>
      <a href="#writing-notes-title">Field notes and essays</a>
      <a href="#earlier-work">Earlier work</a>
    </nav>
    <LensInterlude/>
    <p><a className="pc-text-link" href={publicPath('/lab/#entanglement')}>Try the distinction between seeing a crossing and finding a connection</a></p>
    <section className="pc-section" aria-labelledby="writing-notes-title"><h2 id="writing-notes-title">Field notes and essays</h2>
      <ul className="pc-writing-list">{writings.map(item => <li key={item.id} id={item.id}><p className="pc-kicker">{item.kind}</p><h3>{item.id === conjunctionConjecture.slug ? <a href={publicPath(conjunctionConjecture.path)}>{item.title}</a> : item.title}</h3><p className="pc-writing-subtitle">{item.subtitle}</p><WritingExcerpt item={item}/><p>{item.context}</p></li>)}</ul>
    </section>
    <section className="pc-section" id="earlier-work" aria-labelledby="writing-earlier-title"><h2 id="writing-earlier-title">Earlier work</h2>
      <ul className="pc-writing-list">{archiveItems.map(item => <li key={item.id} id={item.id}><p className="pc-kicker">{item.type.replace(/\s*·\s*\d{4}$/, '')}</p><h3>{item.title}</h3><p>{item.note}</p></li>)}</ul>
    </section>
  </>
}

const roleExamples = [
  ['Research strategy', 'brand-research'],
  ['Service transformation', 'claims-operations'],
  ['Technology assessment', 'accessibility-ai'],
] as const

/** Work with me: what bringing Sami in looks like (src/content/engagement.ts). */
function WorkWithMe() {
  const areaList = React.useRef<HTMLDivElement>(null)
  useReadingReturn(areaList, true)
  const areas = demonstratedAreas(Object.keys(caseAreas))
  return <>
    <div className="pc-engage">
      <Traces form="opening"/>
      <p className="pc-kicker">{engagementIntro.kicker}</p>
      <h1>{engagementIntro.lead} <em className="pc-accent">{engagementIntro.accent}</em>.</h1>
      <p className="pc-lead">Where could I help your team?</p>
      <ul className="pc-roles-list">
        {roleExamples.map(([label, slug]) => {
          const example = artifacts[slug]
          return example && <li key={slug}><a href={publicPath(`/investigations/${slug}/#${example.anchor}`)}>{label}</a> · I can {example.task}.</li>
        })}
      </ul>
      <p className="pc-cta-actions"><a href={publicPath('/resume/')}>View résumé</a> <a href={'mailto:' + recruiterContact.email}>{recruiterContact.email}</a> <a href={publicPath('/contact/?reason=employment')}>Discuss a role</a></p>
      <p>{engagementIntro.text}</p>
      <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/?reason=organization')}>Discuss an engagement</a> <a className="pc-text-link" href={publicPath('/investigations/')}>See the case studies</a></p>
    </div>
    <nav className="pc-ways" aria-label="Plan an engagement">
      <a href="#work-entry-title">Find a starting point</a>
      <a href="#work-how-title">Follow the process</a>
      <a href="#work-formats-title">Compare formats and timing</a>
    </nav>
    <section className="pc-section" aria-labelledby="work-when-title"><h2 id="work-when-title">When to bring me in</h2>
      <ul className="pc-work-when">{bringMeIn.map(text => <li key={text}>{text}</li>)}</ul>
    </section>
    <section className="pc-section" aria-labelledby="work-entry-title"><h2 id="work-entry-title">Where we might begin</h2>
      <p>One starting point for each practice area, each named for what you need to understand. They are not fixed packages.</p>
      <nav className="pc-starting-questions" aria-label="Choose a starting point">
        {areas.map(area => <a key={area.id} href={'#' + area.id}>{areaStartingPoints[area.id].line}</a>)}
      </nav>
      <div className="pc-entry-points" ref={areaList} data-reading-scope="areas" onClick={rememberReading}>{areas.map(area => <PracticeArea key={area.id} area={area} engagement/>)}</div>
    </section>
    <section className="pc-section" aria-labelledby="work-how-title"><h2 id="work-how-title">How an engagement unfolds</h2>
      <p>The practice is Test. Show. Enable.; in an engagement those three stages sit between framing the question and handing the work over. Not every engagement needs all six: some organizations need only an investigation, others continued collaboration through implementation.</p>
      <ol className="pc-stages">{engagementStages.map(stage => <li key={stage.title}><h3>{stage.title}</h3><p>{stage.text}</p><p className="pc-stage-output"><strong>Output:</strong> {stage.output}</p></li>)}</ol>
    </section>
    <section className="pc-section" aria-labelledby="work-formats-title"><h2 id="work-formats-title">Ways to work together</h2>
      <p>The same practice, sized to the question. Lengths are typical, not commitments; the complexity of the investigation sets its scope.</p>
      <div className="pc-history-scroll" role="region" aria-labelledby="work-formats-title" tabIndex={0}>
        <table className="pc-history-table">
          <thead><tr><th scope="col">Format</th><th scope="col">Typical purpose</th><th scope="col">Typical length</th></tr></thead>
          <tbody>{engagementFormats.map(item => <tr key={item.format}><th scope="row">{item.format}</th><td>{item.purpose}</td><td>{item.duration}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="pc-work-fees">{engagementFees.text} <a className="pc-text-link" href={publicPath('/contact/?reason=organization')}>{engagementFees.action}</a></p>
    </section>
    <section className="pc-section" aria-labelledby="work-take-title"><h2 id="work-take-title">What you take away</h2>{takeaway.map(text => <p key={text}>{text}</p>)}</section>
    <section className="pc-section" aria-labelledby="work-limits-title"><h2 id="work-limits-title">What an engagement doesn’t include</h2>
      <ul className="pc-work-limits">{engagementLimits.map(item => <li key={item.title}><strong>{item.title}</strong> {item.text}</li>)}</ul>
    </section>
    <section className="pc-section" aria-labelledby="work-dimensions-title"><h2 id="work-dimensions-title">Where the practice is going</h2>
      <p>The practice has three connected dimensions: I {practiceDimensions.map(item => item.title.charAt(0).toLowerCase() + item.title.slice(1)).join(', ').replace(/, ([^,]+)$/, ', and $1')}. Consulting brings me consequential institutional questions; research develops new ways of investigating them; teaching carries those capabilities beyond my direct involvement.</p>
      <p>{engagementClose.aim}</p>
    </section>
    <section className="pc-section" aria-labelledby="work-close-title"><h2 id="work-close-title">{engagementClose.title}</h2>
      <p>{engagementClose.text}</p>
      <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/?reason=organization')}>Start a conversation</a> <a className="pc-text-link" href={publicPath('/contact/?reason=teaching')}>Teaching or speaking</a> <a className="pc-text-link" href={publicPath('/contact/?reason=research')}>Research collaboration</a></p>
    </section>
  </>
}

/** A Field Notes essay, published word for word from the author's manuscript. */
function EssayPage({ essay }: { essay: Essay & { path: string } }) {
  const month = (value: string) => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}-01T00:00:00Z`))
  return <><article className="pc-essay" aria-labelledby="essay-title">
    <p className="pc-kicker"><a href={publicPath('/writing/')}>Field Notes</a> · Essay</p>
    <h1 id="essay-title">{essay.title}</h1>
    <p className="pc-essay-subtitle">{essay.subtitle}</p>
    <p className="pc-essay-byline"><strong>{essay.author}</strong><br/>Originally written <time dateTime={essay.written}>{month(essay.written)}</time> · Revised <time dateTime={essay.revised}>{month(essay.revised)}</time></p>
    {essay.blocks.map((block, index) => block.kind === 'h2' ? <h2 key={index} id={block.text === 'Try It Out' ? 'try-it-out' : undefined}>{block.text}</h2> : <p key={index}><Stressed text={block.text}/></p>)}
    <p className="pc-essay-back"><a className="pc-text-link" href={publicPath('/writing/')}>More Field Notes</a></p>
  </article>
  {essay.path === '/writing/conjunction-conjecture/' && <TwoAnswers essay/>}</>
}

function SystemSpecimen({ enhanced, surface, setSurface }: { enhanced: boolean; surface: 'paper' | 'observatory'; setSurface: (value: 'paper' | 'observatory') => void }) {
  return <>
    <p className="pc-kicker">Foundation specimen · interface examples</p><h1>Precision without rigidity.</h1>
    <p className="pc-lead">Inspect the reading surface, native controls, and evidence language. These are interface examples, not case evidence.</p>
    <p>The asterisk is a temporary typographic placeholder; final owner artwork is pending. Type is Spline Sans for reading and Montserrat for headlines, both self-hosted under the SIL Open Font License.</p>
    {enhanced ? <fieldset className="pc-surface-control"><legend>Reading surface</legend>{(['paper', 'observatory'] as const).map(value => <label key={value}><input type="radio" name="surface" value={value} checked={surface === value} onChange={() => setSurface(value)}/>{value === 'paper' ? 'Paper reading surface' : 'Observatory surface'}</label>)}</fieldset> : <p className="pc-boundary">Paper is the static baseline. An observatory sample is also available below; optional surface controls appear when JavaScript is available.</p>}
    <section className="pc-section"><h2>State has a name.</h2><p>Orange supplies emphasis. Violet, coral, and teal retain separate semantic roles, always accompanied by words.</p><ul className="pc-state-list"><li className="pc-state pc-state--unresolved">? Unresolved question</li><li className="pc-state pc-state--friction">↶ Friction / pressure</li><li className="pc-state pc-state--learning">◇ Learning / what holds</li></ul></section>
    <section className="pc-section"><h2>Useful before interaction.</h2><p>The primary explanation stays visible. Supporting context opens in place, and closing it keeps focus on the same control.</p><details className="pc-disclosure"><summary>Inspect this illustration</summary><dl className="pc-inquiry-list"><div><dt>Source</dt><dd>Constructed for this interface specimen; no project manuscript or operational data.</dd></div><div><dt>Interpretation</dt><dd>Optional detail can extend an explanation without replacing its main statement.</dd></div><div><dt>Limitation</dt><dd>Working controls do not establish improved reader comprehension.</dd></div></dl></details></section>
    <aside className="pc-sample" data-surface="observatory" aria-label="Static observatory sample"><p className="pc-kicker">Observatory sample</p><h2>The same reading, another surface.</h2><p>Observation, interpretation, and uncertainty remain distinct when the surface changes.</p><a href={publicPath('/practice/')}>Read the inquiry practice</a></aside>
    <section className="pc-section"><h2>Readable at every depth.</h2><p className="pc-type-sample">“What way of looking at this makes it appear true?”</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>abcdefghijklmnopqrstuvwxyz<br/>0123456789 · punctuation: , . : ; — ≠ →</p><p className="pc-meta">Headline sample in Montserrat; alphabet in Spline Sans; both under the SIL Open Font License</p></section>
    <ConstructionSpecimens enhanced={enhanced}/>
  </>
}

/**
 * Data a foundation page reads from the approved case records. The prerender passes it in and writes it into the page
 * as JSON, so the client hydrates from the same values (src/design/client.tsx).
 */
export type FoundationData = { practiceExample?: PracticeExample; studies?: StudiesData; spiral?: SpiralData; questions?: QuestionFieldData; revelation?: RevelationData }

export function FoundationPage({ kind, data = {} }: { kind: FoundationKind; data?: FoundationData }) {
  const [enhanced, setEnhanced] = useState(false)
  const [surface, setSurface] = useState<'paper' | 'observatory'>('paper')
  useInitialFragment()
  const piece = useIntroPiece()
  useEffect(() => setEnhanced(true), [])
  const openPiece = kind === 'observatory' && piece.visible
  return <>{openPiece ? <IntroPiece runKey={piece.runKey} complete={piece.complete}/> : null}<CurrentShell route={foundationPages[kind].path} surface={kind === 'system' ? surface : 'observatory'} covered={openPiece} onSkipIntro={openPiece ? piece.complete : undefined}><div className={`pc-document pc-document--${kind}`}>
    {data.spiral?.encounter || ['practice', 'writing', 'observatory', 'contact', 'about', 'work', 'resume'].includes(kind) ? null : <a className="pc-breadcrumb" href={publicPath('/')}>Producing Curiosity home</a>}
    {kind === 'resume' ? <Resume/> : kind === 'practice' ? <Practice example={data.practiceExample}/> : kind === 'patterns' ? <Patterns/> : kind === 'writing' ? <Writing/> : kind === 'observatory' ? <Observatory enhanced={enhanced} startIntro={piece.start}/> : kind === 'contact' ? <Contact/> : kind === 'about' ? <About/> : kind === 'work' ? <WorkWithMe/> : kind === 'conjunction' ? <EssayPage essay={conjunctionConjecture}/> : kind === 'studies' ? <FieldStudies data={data.studies}/> : kind === 'spiral' || kind === 'encounter' ? <SpiralSpecimen data={data.spiral}/> : kind === 'questions' ? <QuestionFieldSpecimen data={data.questions}/> : kind === 'revelation' ? <RevelationStudies data={data.questions} revelation={data.revelation}/> : <SystemSpecimen enhanced={enhanced} surface={surface} setSurface={setSurface}/>}
  </div></CurrentShell></>
}
