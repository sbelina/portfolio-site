import React, { useEffect, useRef, useState } from 'react'
import { CurrentShell } from './CurrentShell'
import { PracticeInMotion } from './PracticeInMotion'
import { publicPath } from '../public-path'
import { LensInterlude } from './LensInterlude'
import { AnnotatedPlate, StrandLine } from './Interactions'
import { archiveItems, writings } from '../content/writing'
import { contactDelivery, contactReasons, ctaOffer, positioning, practiceAreas, professionalIdentity, recruiterContact, tagline, withheld } from '../content/recruiter'
import { ExternalArrow } from './ExternalArrow'
import { ConnectionsField } from './ConnectionsField'
import { CareerThread } from './CareerThread'
import { careerHistory, education, recognition, speaking } from '../content/career'
import { methodFamilies, researchAgenda } from '../content/capabilities'
import { caseLabels, caseNames } from '../content/primary-evidence'
import { technicalCase, technicalSections } from '../content/technical-case'
import { count, isLive } from '../analytics'
import { CountingChoice } from './CountingChoice'
import { inquirySpacePath, inquirySpacePhrase, inquirySpaceTitle } from '../inquiry-space/paths'
import { contributionAreas, differentiator, positioningPoints, professionalCapabilities, researchPhilosophy, stormWorkflow } from '../content/about'
import { accomplishTogether, bringMeIn, engagementClose, engagementFees, engagementFormats, engagementIntro, engagementLimits, engagementStages, entryPoints, practiceDimensions, takeaway } from '../content/engagement'
import { conjunctionConjecture, type Essay } from '../content/essays/conjunction-conjecture'
import { Stressed } from '../content/emphasis'

export const foundationPages = {
  practice: { path: '/practice/', title: 'Research methods and practice', description: 'Test. Show. Enable. A flexible inquiry practice for examining explanations, evidence, and useful action.', indexable: true },
  patterns: { path: '/patterns/', title: 'Related. Not equivalent.', description: 'Conceptual distinctions and questions for exploring how explanations change. Case-supported connections remain subject to evidence review.', indexable: true },
  writing: { path: '/writing/', title: 'Field Notes: essays and research writing', description: 'Field notes, essays, and earlier writing by Sami Belina: questions still being worked out, and how she got here.', indexable: true },
  about: { path: '/about/', title: 'About Sami Belina', description: 'Sami Belina, Applied Research & Systems Strategist: the thread from interface design to enterprise investigation, the proof behind it, and what comes next.', indexable: true },
  work: { path: '/work-with-me/', title: 'Work with me', description: 'Work with Sami Belina: organizational diagnosis, research strategy, strategic discovery, and knowledge enablement, and how an engagement unfolds.', indexable: true },
  conjunction: { path: '/writing/conjunction-conjecture/', title: 'Conjunction Conjecture', description: 'An essay by Sami Belina on how small words such as and, or, but, because, and even though shape what a question invites people to say.', indexable: true },
  technical: { path: technicalCase.path, title: technicalCase.title, description: 'How Sami Belina builds and evaluates technology for inquiry: architecture, an evidence information model, AI-assisted development under human judgment, testing, privacy, and the Atlas of Inquiry.', indexable: true },
  contact: { path: '/contact/', title: 'Contact', description: 'Contact Sami Belina about a role, an organizational problem, a research collaboration, or teaching and speaking.', indexable: true },
  observatory: { path: '/lab/', title: 'Experiments*', description: 'Experiments for exploring questions and connections: the Atlas of Inquiry, Inquiries, Edge Case, and Reveal the hidden work. Their contents are invented.', indexable: false },
  system: { path: '/system/', title: 'Design-system specimen', description: 'Inspect the current paper and observatory surfaces, typography, semantic states, and native disclosures.', indexable: false },
} as const
export type FoundationKind = keyof typeof foundationPages

const inquiry = [
  ['Notice', 'Identify a pattern, contradiction, or unexpected outcome.'],
  ['Frame', 'Examine the assumptions and categories through which the problem is being interpreted.'],
  ['Model', 'Represent relationships that might explain the outcome.'],
  ['Test', 'Compare the explanation against evidence, exceptions, and alternatives.'],
  ['Interrogate', 'Ask what has been excluded, and what makes this explanation appear true.'],
  ['Revise', 'Change the model in response to evidence, then consider what that changes about action.'],
] as const

/** Each move's output, with an example from a published investigation. */
const practiceOutputs = [
  { move: 'Test', output: 'A better explanation of what is causing the problem, tested against the record.', example: 'Insurance operations: the errors were real, but when they were found was the problem.', href: '/investigations/claims-operations/' },
  { move: 'Show', output: 'The evidence, alternatives, and uncertainty laid out so a decision-maker can weigh them.', example: 'Customer research: agreement and trust influence, measured and reported separately.', href: '/investigations/brand-research/' },
  { move: 'Enable', output: 'A change people can carry out and keep using: a checkpoint, a resource, a format.', example: 'Insurance operations: guides and training built from administrators’ knowledge, in use statewide.', href: '/investigations/claims-operations/' },
] as const

/** The anatomy of a public case page, for the annotated plate on Practice. Structural, with no case claims. */
const caseAnatomy = [
  { pin: 'At a glance', note: 'What changed, first.', detail: ' The result, then the problem, what I did, and how I knew.' },
  { pin: 'The decision', note: 'What was at stake.', detail: ' The explanation people held, the options and what became of each, and who decided.' },
  { pin: 'Observed, interpreted, decided', note: 'How I Know, in layers.', detail: ' What was seen, what it was taken to mean, and what was chosen, kept apart.' },
  { pin: 'The four questions', note: 'The full account.', detail: ' What was the problem, how I knew, what I did, what changed.' },
  { pin: 'How I know', note: 'The limits, last but always there.', detail: ' What I didn’t own, how anything was measured, and what remains unproven.' },
] as const

function Practice() {
  return <>
    <p className="pc-kicker">The practice</p><h1>Test. Show. Enable.</h1>
    <p className="pc-lead">Diagnose the gap, then design the conditions that close it.</p>
    <PracticeInMotion example={{ label: 'Insurance operations', href: publicPath('/investigations/claims-operations/'), left: 'Delivered', right: 'Verified', test: 'Paperwork could be marked delivered, and payment released, before anyone confirmed it was sufficient.', show: 'A delivery status records a handoff. Verification checks that the paperwork is sufficient.', enable: 'Payment now waits for verification, so problems are found before a claim looks finished. The guides and training have been used statewide, across all four offices, for 2+ years, and every quarter’s new hires learn from them.' }}/>
    <section className="pc-section"><h2>Investigate the system. Examine the explanation.</h2><p>One line of inquiry examines the structures and mechanisms producing observed behavior. Another examines the assumptions, categories, frameworks, and evidence shaping our explanation of that behavior.</p><blockquote>What way of looking at this makes it appear true?</blockquote><p>This question applies to my own interpretations and development decisions, too.</p></section>
    <section className="pc-section" aria-labelledby="inquiry-title"><p className="pc-kicker">A recurring reasoning practice</p><h2 id="inquiry-title">Notice → Frame → Model → Test → Interrogate → Revise</h2><p>Test. Show. Enable. describes what the work delivers to other people. This loop describes how the reasoning moves along the way; they are not competing processes to memorize.</p><p>A flexible loop, not a rigid sequence. Evidence can send the inquiry back to an earlier question. All six moves are available to read here without operating a model.</p><dl className="pc-inquiry-list">{inquiry.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl></section>
    <StrandLine caption="FIG · Conceptual illustration · the thread I follow through the strands; not data"/>
    <section className="pc-section" aria-labelledby="practice-outputs-title"><p className="pc-kicker">What each move produces</p><h2 id="practice-outputs-title">Decisions, not only findings.</h2>
      <dl className="pc-inquiry-list">{practiceOutputs.map(item => <div key={item.move}><dt>{item.move}</dt><dd>{item.output} <a href={publicPath(item.href)}>{item.example}</a></dd></div>)}</dl>
    </section>
    <section className="pc-section pc-methods" aria-labelledby="methods-title"><p className="pc-kicker">Methods, and where they are shown</p><h2 id="methods-title">Each method links to the <em className="pc-accent">work</em> that shows it.</h2>
      <p>Methods I have used in published case studies. A link shows one instance, not a formal credential in the method.</p>
      {methodFamilies.map(family => <section key={family.family} aria-labelledby={`methods-${family.family.split(' ')[0].toLowerCase()}`}><h3 id={`methods-${family.family.split(' ')[0].toLowerCase()}`}>{family.family}</h3>
        <dl className="pc-method-inventory">{family.methods.map(item => <div key={item.method}><dt>{item.method}</dt><dd>{item.slugs.map((slug, index) => <React.Fragment key={slug}>{index ? ' · ' : null}<a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug] ?? slug}</a></React.Fragment>)}</dd></div>)}</dl>
      </section>)}
    </section>
    <section className="pc-section pc-agenda" aria-labelledby="agenda-title"><p className="pc-kicker">Research agenda</p><h2 id="agenda-title">Questions I keep <em className="pc-accent">returning</em> to.</h2>
      <p>Continuing research interests, not established theories. Each links to the work where the question first came up, and to the writing and experiments that explore it.</p>
      <ol className="pc-agenda-list">{researchAgenda.map(item => <li key={item.theme}><h3>{item.theme}</h3><p className="pc-question">{item.question}</p><p className="pc-agenda-links">{item.slugs.map((slug, index) => <React.Fragment key={slug}>{index ? ' · ' : null}<a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug] ?? slug}</a></React.Fragment>)}</p></li>)}</ol>
      <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/writing/')}>Field Notes</a> <a className="pc-text-link" href={publicPath('/lab/')}>Experiments</a> <a className="pc-text-link" href={publicPath('/patterns/')}>Related. Not equivalent.</a></p>
    </section>
    <section className="pc-section" aria-labelledby="case-anatomy-title"><p className="pc-kicker">How a case is read</p><h2 id="case-anatomy-title">Every case, the same <em className="pc-accent">order</em>.</h2>
      <p>Each case study answers the same questions in the same order, so a reader can compare cases and find the limits quickly.</p>
      <AnnotatedPlate title="The parts of a case study page" caption="FIG · Artifact · the structure of every public case; schematic" parts={caseAnatomy}/>
    </section>
    <section className="pc-section"><p className="pc-kicker">How I Know</p><h2>Keep the account inspectable.</h2><p>Separate what was observed from what is inferred, proposed, implemented, or measured. Name the source, contribution, and limitation. Treat a connection as an editorial claim that needs its own explanation—not proof of equivalence or causation.</p><a className="pc-text-link" href={publicPath('/patterns/')}>Connections: explore the distinctions</a></section>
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
    <div className="pc-distinction-list">{distinctions.map(item => <section key={item.title}><h2><Distinction title={item.title}/></h2><p>{item.difference}</p><p className="pc-question">{item.question}</p><details className="pc-layer"><summary>Connection, evidence, and limits<span className="pc-sr-only"> for {item.title.replace(' ≠ ', ' is not ')}</span></summary><dl className="pc-distinction-detail"><div><dt>What connects them</dt><dd>{item.connection}</dd></div><div><dt>Evidence status</dt><dd>{item.evidence}{'case' in item ? <> <a href={publicPath(item.case)}>Read the case study</a></> : null}</dd></div><div><dt>Where it stops</dt><dd>{item.limits}</dd></div></dl></details></section>)}</div>
    <section className="pc-section"><h2>What makes a connection useful?</h2><p>Name what is connected, why the distinction matters, what supports the relationship, and where it stops explaining. Keep interpretations and hypotheses visible as such.</p><p>This overview does not generate or approve graph edges between investigations.</p><a className="pc-text-link" href={publicPath('/practice/')}>Read the inquiry practice</a></section>
  </>
}

const observatory = [
  { href: '/lab/atlas/', title: 'Atlas of Inquiry', experimental: true, kind: 'Semantic layout', text: 'What does being nearby allow us to conclude? Six invented investigations, with the classification and calculations left inspectable.', also: { href: '/lab/atlas/text/', label: 'Read the Atlas as text' } },
  { href: inquirySpacePath, title: inquirySpaceTitle, experimental: false, kind: 'Editorial space', text: `${inquirySpacePhrase}: a space for what you notice before you know what you’re looking at. Its fragments are invented illustrations.` },
  { href: '/lab/edge-case/', title: 'Edge Case', experimental: true, kind: 'Prototype game', text: 'Every rule has an exception. Watch how a system repeats, change what you can, and find more than one way through. Not yet tested with players.' },
  { href: '/experiments/reveal-hidden-work/', title: 'Reveal the hidden work', experimental: false, kind: 'Interaction experiment', text: 'Reveal the work beneath a simplified process. Readable with or without animation.' },
] as const

function Observatory() {
  return <>
    <p className="pc-kicker">The Observatory · experimental</p><h1>Experiments<span aria-hidden="true">*</span></h1>
    <p className="pc-lead">A separate place for curiosity to operate: experiments that test ways of exploring questions and connections.</p>
    <p className="pc-boundary">The experiments below are invented or illustrative, and none of them is needed to read the rest of the site. The asterisk marks an experiment. The connections field maps my own work and writing.</p>
    <ConnectionsField/>
    <ul className="pc-observatory-index">{observatory.map(item => <li key={item.href}>
      <p className="pc-kicker">{item.kind}</p>
      <h2><a href={publicPath(item.href)} aria-label={item.experimental ? `${item.title} — experimental` : undefined}>{item.title}{item.experimental ? <span aria-hidden="true">*</span> : null}</a></h2>
      <p>{item.text}</p>
      {'also' in item ? <p><a className="pc-text-link" href={publicPath(item.also.href)}>{item.also.label}</a></p> : null}
    </li>)}</ul>
    <p className="pc-boundary">How these are built, tested, and kept honest about what they show: <a className="pc-text-link" href={publicPath(technicalCase.path)}>{technicalCase.title}</a>.</p>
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
  send: 'The message didn’t go through. Send it again, or write to me directly at the address below.',
}

/**
 * Copies text to the clipboard; if the browser refuses, the text stays visible on the page to select by hand.
 * Used so a visitor whose email app does not open is never stuck (owner, 30 November).
 */
function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { try { navigator.clipboard.writeText(text).then(() => setCopied(true), () => setCopied(false)) } catch { setCopied(false) } }
  return <button type="button" className="pc-copy" onClick={copy} aria-live="polite">{copied ? 'Copied' : label}</button>
}

function Contact() {
  const [prepared, setPrepared] = useState(false)
  const [draft, setDraft] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'wait'>('idle')
  const [problem, setProblem] = useState('')
  const [reason, setReason] = useState<string>('employment')
  const [delivery, setDelivery] = useState(false)
  const [token, setToken] = useState('')
  const shown = useRef(Date.now())
  const challenge = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const value = new URLSearchParams(location.search).get('reason')
    if (value && contactReasons.some(item => item.value === value)) setReason(value)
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
  const current = contactReasons.find(item => item.value === reason) ?? contactReasons[0]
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
    const value = fields(event.currentTarget)
    count('contact-send')
    if (!delivery) return prepareEmail(value)
    // The same field rules the server applies (worker/contact-rules.ts), so a fixable problem is named here.
    const local = !emailPattern.test(value('email')) ? 'email' : (value('message').match(/https?:\/\/|www\./gi) ?? []).length > 3 ? 'links' : Date.now() - shown.current > 86_400_000 ? 'stale' : ''
    if (local) { setProblem(local); setState('error'); return }
    setState('sending'); setProblem('')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason, name: value('name'), email: value('email'), organization: value('organization'), message: value('message'), pc_hold: value('pc_hold'), elapsed: Date.now() - shown.current, token }) })
      if (response.status === 503) { setDelivery(false); setState('idle'); return prepareEmail(value) }
      if (response.ok) { setState('sent'); return }
      const answer = await response.json().catch(() => ({})) as { error?: string }
      freshChallenge()
      setProblem(answer.error ?? '')
      setState(response.status === 429 ? 'wait' : 'error')
    } catch { freshChallenge(); setProblem(''); setState('error') }
  }
  if (state === 'sent') return <>
    <p className="pc-kicker">Contact</p><h1>Thank you. Your message is on its <em className="pc-accent">way</em>.</h1>
    <p className="pc-lead" role="status">It went straight to my inbox, and I reply to every message, usually within a few days.</p>
    <p><a className="pc-text-link" href={publicPath('/investigations/')}>Back to the work</a></p>
  </>
  return <>
    <p className="pc-kicker">Contact</p><h1>What are you trying to <em className="pc-accent">understand</em>?</h1>
    <p className="pc-lead">A role to lead, a problem in your organization, a research collaboration, or an invitation to teach or speak: start with a conversation, not a commitment. I reply to every message.</p>
    <p><a className="pc-text-link" href={publicPath('/work-with-me/')}>How an engagement works</a></p>
    <ul className="pc-cta-offer">{ctaOffer.map(item => <li key={item.title}><strong>{item.title}</strong> {item.text}</li>)}</ul>
    <section className="pc-contact-form-section" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">Start a conversation</h2>
      <form className="pc-contact-form" action={`mailto:${recruiterContact.email}`} method="post" encType="text/plain" onSubmit={submit}>
        <label>What brings you here?<select name="reason" value={reason} onChange={event => setReason(event.currentTarget.value)}>{contactReasons.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
        <label>Your name<input name="name" autoComplete="name" maxLength={100} required/></label>
        <label>Your email<input name="email" type="email" autoComplete="email" maxLength={200} required/></label>
        <label><span>Organization <span className="pc-contact-optional">(optional)</span></span><input name="organization" autoComplete="organization" maxLength={150}/></label>
        <label>{current.prompt}<textarea name="message" rows={6} minLength={10} maxLength={5000} required/></label>
        {/* Left empty by people; bots that fill every field are refused (worker/contact.ts). */}
        <p className="pc-contact-trap" aria-hidden="true"><label>Leave this empty<input name="pc_hold" tabIndex={-1} autoComplete="off"/></label></p>
        <div ref={challenge} className="pc-contact-challenge"/>
        <p className="pc-contact-submit"><button type="submit" className="pc-cta-primary" disabled={state === 'sending' || (delivery && !token)}>{delivery ? (state === 'sending' ? 'Sending…' : 'Send message') : 'Prepare email'}</button></p>
        <p className="pc-contact-note">{delivery ? 'Your message goes straight to my inbox. Nothing is stored on this site. A quick automated check keeps out spam.' : 'This opens your email app with your message written out, ready for you to send. Nothing is sent from this page.'}</p>
        {state === 'wait' ? <p className="pc-contact-note" role="alert">To keep spam out, the site sends one message every five minutes. Please try again in a few minutes; your text is still here.</p> : null}
        {state === 'error' ? <p className="pc-contact-note" role="alert">{contactProblems[problem] ?? 'That didn’t go through. Please send it again, or write to me from your own email.'}</p> : null}
        {prepared ? <div className="pc-contact-prepared" role="status"><p className="pc-contact-note">Your email app should have opened with the message ready to send. If it didn’t, copy the message and send it to <strong>{recruiterContact.email}</strong> from any email account.</p>{draft ? <CopyButton text={draft} label="Copy message"/> : null}</div> : null}
        {/* The address in plain text, so no visitor depends on an email app opening. */}
        <p className="pc-contact-direct">Prefer your own email? Write to <a href={`mailto:${recruiterContact.email}`}>{recruiterContact.email}</a> <CopyButton text={recruiterContact.email} label="Copy address"/></p>
      </form>
    </section>
    <p className="pc-contact-elsewhere">Looking for my background first? <a href={publicPath('/about/')}>Career history and education</a> <a href={recruiterContact.linkedin}>LinkedIn <ExternalArrow/></a></p>
  </>
}

/** Where I can contribute: four areas, each linked to the published cases that show it (About and Work with me). */
function ContributionAreas({ id }: { id: string }) {
  return <section className="pc-section" aria-labelledby={id}>
    <h2 id={id}>{contributionAreas.title}</h2>
    <p>{contributionAreas.intro}</p>
    <dl className="pc-readiness">{contributionAreas.items.map(item => <div key={item.area}><dt>{item.area}</dt><dd><p>{item.text}</p><p className="pc-readiness-shown">Shown in {item.shown.map((slug, index) => <React.Fragment key={slug}>{index ? (index === item.shown.length - 1 && !('also' in item) ? ' and ' : ', ') : null}<a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug]}</a></React.Fragment>)}{'also' in item ? <> and <a href={publicPath(item.also.href)}>{item.also.label}</a></> : null}.</p></dd></div>)}</dl>
  </section>
}

/** About: the portrait, the thread in place of a résumé, and what the site counts. */
function About() {
  const { portrait } = recruiterContact
  return <>
    <p className="pc-kicker">About · Sami Belina · {professionalIdentity}</p>
    <h1>I investigate why outcomes and their <em className="pc-accent">explanations</em> part ways.</h1>
    <div className="pc-about-intro">
      {portrait ? <figure className="pc-portrait"><img src={publicPath(portrait.src)} alt={portrait.alt} width={portrait.width} height={portrait.height}/></figure> : null}
      <div>
        <p className="pc-lead pc-about-central">{positioning.central}</p>
        <p className="pc-lead">I investigate the human, informational, and operational conditions shaping outcomes—helping institutions uncover <strong>overlooked problems</strong>, redesign how their systems work, and strengthen people’s ability to make informed decisions and navigate change.</p>
        <p className="pc-about-tagline">{tagline} <span className="pc-about-areas">{practiceAreas.join(' · ')}</span></p>
        <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/practice/')}>How I investigate</a> <a className="pc-text-link" href={publicPath('/investigations/')}>The case studies</a></p>
      </div>
    </div>
    <section className="pc-section pc-positioning" aria-labelledby="about-approach-title">
      <h2 id="about-approach-title">Where my work <em className="pc-accent">begins</em></h2>
      <p className="pc-positioning-philosophy">{researchPhilosophy}</p>
      <dl className="pc-positioning-list">{positioningPoints.map(point => <div key={point.term}><dt>{point.term}</dt><dd>{point.detail}</dd></div>)}</dl>
      <p className="pc-positioning-differentiator">{differentiator.lead} <strong>{differentiator.turn}</strong></p>
    </section>
    <section className="pc-section" aria-labelledby="about-capabilities-title">
      <h2 id="about-capabilities-title">Five overlapping capabilities</h2>
      <dl className="pc-positioning-list">{professionalCapabilities.map(item => <div key={item.role}><dt>{item.role}</dt><dd>{item.text}</dd></div>)}</dl>
    </section>
    <ContributionAreas id="about-lead-title"/>
    <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/contact/?reason=employment')}>Discuss a role</a> <a className="pc-text-link" href={publicPath('/work-with-me/')}>How we could work together</a></p>
    <CareerThread/>
    <section className="pc-section pc-history" aria-labelledby="about-history-title">
      <h2 id="about-history-title">Career history</h2>
      <p>Each role added a capability the next one used: commercial, technical, human-centered, and investigative.</p>
      <p className="pc-withheld"><strong>{withheld.resume.gets}</strong> {withheld.resume.why} <a className="pc-text-link" href={publicPath(withheld.resume.href)} data-count="resume-request">{withheld.resume.action}</a></p>
      <div className="pc-history-scroll" role="region" aria-labelledby="about-history-title" tabIndex={0}>
        <table className="pc-history-table">
          <thead><tr><th scope="col">Years</th><th scope="col">Role</th><th scope="col">Setting</th><th scope="col">What it added</th></tr></thead>
          <tbody>{careerHistory.map(item => <tr key={item.role}><td>{item.years}</td><th scope="row">{item.role}{'note' in item ? <span className="pc-history-note">{item.note}</span> : null}</th><td>{item.setting}</td><td>{item.adds}</td></tr>)}</tbody>
        </table>
      </div>
      <h3>Recognition</h3>
      <ul className="pc-recognition">{recognition.map(item => <li key={item.text}><span className="pc-recognition-year">{item.year}</span> {item.text}</li>)}</ul>
      <h3>Speaking</h3>
      <ul className="pc-speaking">{speaking.map(item => <li key={item.title}><strong>{item.title}</strong> <span className="pc-speaking-where">{item.where}</span>{item.text ? <> {item.text}</> : null}</li>)}</ul>
      <h3>Education</h3>
      <p><strong>{education.degree}</strong>, {education.school}. {education.minors}.</p>
      <p><a className="pc-text-link" href={publicPath('/contact/?reason=employment')}>Discuss a role</a></p>
    </section>
    <section className="pc-section pc-storm" aria-labelledby="about-storm-title">
      <h2 id="about-storm-title">{stormWorkflow.title}</h2>
      <p>{stormWorkflow.context}</p>
      <figure className="pc-storm-figure" aria-labelledby="about-storm-label">
        <p id="about-storm-label" className="pc-storm-label">{stormWorkflow.label}</p>
        <ol className="pc-storm-steps">{stormWorkflow.steps.map(step => <li key={step.title}><strong>{step.title}</strong> <span>{step.text}</span></li>)}</ol>
      </figure>
      <p>{stormWorkflow.outcome}</p>
      <p className="pc-storm-why">{stormWorkflow.why}</p>
    </section>
    <CountingChoice/>
  </>
}

/** Field Notes: the writing preserved from the previous edition, now in the current one. Full texts are not published yet. */
function Writing() {
  return <>
    <p className="pc-kicker">Field Notes</p><h1>Questions still being <em className="pc-accent">worked</em> out.</h1>
    <p className="pc-lead">Essays, notes, and earlier work: the thinking behind the case studies, kept separate from them.</p>
    <p className="pc-boundary"><a href={publicPath(conjunctionConjecture.path)}>{conjunctionConjecture.title}</a> is published in full. The others are descriptions and excerpts; their full texts will be published here once they are recovered from their originals, and nothing is reconstructed from summaries.</p>
    <LensInterlude/>
    <section className="pc-section" aria-labelledby="writing-notes-title"><h2 id="writing-notes-title">Field notes and essays</h2>
      <ul className="pc-writing-list">{writings.map(item => <li key={item.id} id={item.id}><p className="pc-kicker">{item.kind}</p><h3>{item.id === conjunctionConjecture.slug ? <a href={publicPath(conjunctionConjecture.path)}>{item.title}</a> : item.title}</h3><p className="pc-writing-subtitle">{item.subtitle}</p><blockquote><p>{item.excerpt}</p></blockquote><p>{item.context}</p></li>)}</ul>
    </section>
    <section className="pc-section" id="earlier-work" aria-labelledby="writing-earlier-title"><h2 id="writing-earlier-title">Earlier work</h2>
      <ul className="pc-writing-list">{archiveItems.map(item => <li key={item.id} id={item.id}><p className="pc-kicker">{item.type.replace(/\s*·\s*\d{4}$/, '')}</p><h3>{item.title}</h3><p>{item.note}</p></li>)}</ul>
    </section>
  </>
}

/** Work with me: what bringing Sami in looks like (src/content/engagement.ts). */
function WorkWithMe() {
  const caseLink = (slug: string) => <a href={publicPath(`/investigations/${slug}/`)}>{caseNames[slug] ?? slug}</a>
  return <>
    <p className="pc-kicker">{engagementIntro.kicker}</p>
    <h1>{engagementIntro.lead} <em className="pc-accent">{engagementIntro.accent}</em>.</h1>
    <p className="pc-lead">{engagementIntro.text}</p>
    <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/?reason=employment')}>Discuss a role on your team</a> <a className="pc-text-link" href={publicPath('/contact/?reason=organization')}>Discuss an independent engagement</a> <a className="pc-text-link" href={publicPath('/investigations/')}>Explore the case studies</a></p>
    <section className="pc-section" aria-labelledby="work-together-title"><h2 id="work-together-title">{accomplishTogether.title}</h2>
      <p>{accomplishTogether.intro}</p>
      <ol className="pc-stages">{accomplishTogether.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
    <ContributionAreas id="work-contribute-title"/>
    <section className="pc-section" aria-labelledby="work-when-title"><h2 id="work-when-title">For an independent engagement: when to bring me in</h2>
      <ul className="pc-work-when">{bringMeIn.map(text => <li key={text}>{text}</li>)}</ul>
    </section>
    <section className="pc-section" aria-labelledby="work-entry-title"><h2 id="work-entry-title">Where we might begin</h2>
      <p>Four common starting points, each named for what you need to understand. They are not fixed packages.</p>
      <div className="pc-entry-points">{entryPoints.map(point => <article key={point.id} id={point.id} className="pc-entry-point" aria-labelledby={`entry-${point.id}`}>
        <h3 id={`entry-${point.id}`}>{point.title}</h3>
        <p className="pc-entry-line">{point.line}</p>
        <dl>
          <div><dt>When to bring me in</dt><dd>{point.when}</dd></div>
          <div><dt>What I investigate</dt><dd>{point.investigate}</dd></div>
          <div><dt>What you receive</dt><dd><ul>{point.receive.map(item => <li key={item}>{item}</li>)}</ul></dd></div>
          <div><dt>Demonstrated through</dt><dd>{point.shown.map((slug, index) => <React.Fragment key={slug}>{index ? ', ' : null}{caseLink(slug)}</React.Fragment>)}{'alsoShown' in point ? <>, <a href={publicPath(point.alsoShown.href)}>{point.alsoShown.label}</a></> : null}</dd></div>
        </dl>
      </article>)}</div>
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
    <section className="pc-section" aria-labelledby="work-proof-title"><h2 id="work-proof-title">The work behind the practice</h2>
      <p>Each case study shows the evidence, my part, what changed, and its limits.</p>
      <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/investigations/')}>Explore the case studies</a> <a className="pc-text-link" href={publicPath('/practice/')}>How I investigate</a></p>
    </section>
    <section className="pc-section" aria-labelledby="work-dimensions-title"><h2 id="work-dimensions-title">Where the practice is going</h2>
      <p>Three connected dimensions. Consulting brings me consequential institutional questions; research develops new ways of investigating them; teaching carries those capabilities beyond my direct involvement.</p>
      <dl className="pc-positioning-list">{practiceDimensions.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text} {item.form}</dd></div>)}</dl>
      <p>{engagementClose.aim}</p>
    </section>
    <section className="pc-section" aria-labelledby="work-close-title"><h2 id="work-close-title">{engagementClose.title}</h2>
      <p>{engagementClose.text}</p>
      <p className="pc-cta-actions"><a className="pc-cta-primary" href={publicPath('/contact/?reason=organization')}>Start a conversation</a> <a className="pc-text-link" href={publicPath('/contact/?reason=teaching')}>Teaching or speaking</a> <a className="pc-text-link" href={publicPath('/contact/?reason=research')}>Research collaboration</a></p>
    </section>
  </>
}

/** The independent technical case: the site itself as evidence, written from the repository. */
function TechnicalCase() {
  return <article className="pc-technical" aria-labelledby="technical-title">
    <p className="pc-kicker">Technical case · {technicalCase.capability}</p>
    <h1 id="technical-title">Building technology that expands human <em className="pc-accent">inquiry</em>.</h1>
    <p className="pc-lead">{technicalCase.headline}</p>
    <p className="pc-selected-distinction"><strong>{technicalCase.distinction.left}</strong> <span aria-hidden="true">≠</span><span className="pc-sr-only">is not</span> <strong className="pc-turn">{technicalCase.distinction.right}</strong></p>
    <p><span className="pc-selected-label">My part:</span> {technicalCase.part}</p>
    {technicalSections.map(section => <section key={section.id} className="pc-section" aria-labelledby={`technical-${section.id}`}>
      <h2 id={`technical-${section.id}`}>{section.title}</h2>
      {'paragraphs' in section ? section.paragraphs.map(text => <p key={text}>{text}</p>) : null}
      {'items' in section ? <ul className="pc-technical-list">{section.items.map(text => <li key={text}>{text}</li>)}</ul> : null}
    </section>)}
    <p className="pc-cta-actions"><a className="pc-text-link" href={publicPath('/lab/atlas/')}>Open the Atlas of Inquiry</a> <a className="pc-text-link" href={publicPath('/lab/')}>All experiments</a> <a className="pc-text-link" href={publicPath('/contact/?reason=technology')}>Discuss a technology collaboration</a></p>
  </article>
}

/** A Field Notes essay, published word for word from the author's manuscript. */
function EssayPage({ essay }: { essay: Essay & { path: string } }) {
  const month = (value: string) => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}-01T00:00:00Z`))
  return <article className="pc-essay" aria-labelledby="essay-title">
    <p className="pc-kicker"><a href={publicPath('/writing/')}>Field Notes</a> · Essay</p>
    <h1 id="essay-title">{essay.title}</h1>
    <p className="pc-essay-subtitle">{essay.subtitle}</p>
    <p className="pc-essay-byline"><strong>{essay.author}</strong><br/>Originally written <time dateTime={essay.written}>{month(essay.written)}</time> · Revised <time dateTime={essay.revised}>{month(essay.revised)}</time></p>
    {essay.blocks.map((block, index) => block.kind === 'h2' ? <h2 key={index}>{block.text}</h2> : <p key={index}><Stressed text={block.text}/></p>)}
    <p className="pc-essay-back"><a className="pc-text-link" href={publicPath('/writing/')}>More Field Notes</a></p>
  </article>
}

function SystemSpecimen({ enhanced, surface, setSurface }: { enhanced: boolean; surface: 'paper' | 'observatory'; setSurface: (value: 'paper' | 'observatory') => void }) {
  return <>
    <p className="pc-kicker">Foundation specimen · interface examples</p><h1>Precision without rigidity.</h1>
    <p className="pc-lead">Inspect the reading surface, native controls, and evidence language. These are interface examples, not case evidence.</p>
    <p>The asterisk is a temporary typographic placeholder; final owner artwork is pending. Geom, Elms Sans, and IBM Plex Mono remain candidates. This specimen uses local system fonts until font files and licenses are verified.</p>
    {enhanced ? <fieldset className="pc-surface-control"><legend>Reading surface</legend>{(['paper', 'observatory'] as const).map(value => <label key={value}><input type="radio" name="surface" value={value} checked={surface === value} onChange={() => setSurface(value)}/>{value === 'paper' ? 'Paper reading surface' : 'Observatory surface'}</label>)}</fieldset> : <p className="pc-boundary">Paper is the static baseline. An observatory sample is also available below; optional surface controls appear when JavaScript is available.</p>}
    <section className="pc-section"><h2>State has a name.</h2><p>Orange supplies emphasis. Violet, coral, and teal retain separate semantic roles, always accompanied by words.</p><ul className="pc-state-list"><li className="pc-state pc-state--unresolved">? Unresolved question</li><li className="pc-state pc-state--friction">↶ Friction / pressure</li><li className="pc-state pc-state--learning">◇ Learning / what holds</li></ul></section>
    <section className="pc-section"><h2>Useful before interaction.</h2><p>The primary explanation stays visible. Supporting context opens in place, and closing it keeps focus on the same control.</p><details className="pc-disclosure"><summary>Inspect this illustration</summary><dl className="pc-inquiry-list"><div><dt>Source</dt><dd>Constructed for this interface specimen; no project manuscript or operational data.</dd></div><div><dt>Interpretation</dt><dd>Optional detail can extend an explanation without replacing its main statement.</dd></div><div><dt>Limitation</dt><dd>Working controls do not establish improved reader comprehension.</dd></div></dl></details></section>
    <aside className="pc-sample" data-surface="observatory" aria-label="Static observatory sample"><p className="pc-kicker">Observatory sample</p><h2>The same reading, another surface.</h2><p>Observation, interpretation, and uncertainty remain distinct when the surface changes.</p><a href={publicPath('/practice/')}>Read the inquiry practice</a></aside>
    <section className="pc-section"><h2>Readable at every depth.</h2><p className="pc-type-sample">“What way of looking at this makes it appear true?”</p><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>abcdefghijklmnopqrstuvwxyz<br/>0123456789 · punctuation: , . : ; — ≠ →</p><p className="pc-meta">System-font specimen / no licensed typeface claimed</p></section>
  </>
}

export function FoundationPage({ kind }: { kind: FoundationKind }) {
  const [enhanced, setEnhanced] = useState(false)
  const [surface, setSurface] = useState<'paper' | 'observatory'>('paper')
  useEffect(() => setEnhanced(true), [])
  return <CurrentShell route={foundationPages[kind].path} surface={surface}><div className={`pc-document pc-document--${kind}`}>
    <a className="pc-breadcrumb" href={publicPath('/')}>Producing Curiosity home</a>
    {kind === 'practice' ? <Practice/> : kind === 'patterns' ? <Patterns/> : kind === 'writing' ? <Writing/> : kind === 'observatory' ? <Observatory/> : kind === 'contact' ? <Contact/> : kind === 'about' ? <About/> : kind === 'work' ? <WorkWithMe/> : kind === 'technical' ? <TechnicalCase/> : kind === 'conjunction' ? <EssayPage essay={conjunctionConjecture}/> : <SystemSpecimen enhanced={enhanced} surface={surface} setSurface={setSurface}/>}
  </div></CurrentShell>
}
