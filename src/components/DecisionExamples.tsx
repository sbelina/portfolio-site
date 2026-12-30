import { useSelection } from '../reading/discovery/selection'
import React, { useRef } from 'react'
import { publicPath, siteOrigin } from '../public-path'
import { recruiterContact } from '../content/recruiter'
import { rememberReading, useReadingReturn } from './localSelection'

export const examples = {
  claims: '/investigations/claims-operations/#blueprint',
  trust: '/investigations/brand-research/#ask-differently-title',
  proposals: '/investigations/enterprise-ai/#proposals-title',
  exercise: '/investigations/brand-research/#two-answers',
  essay: '/writing/conjunction-conjecture/#try-it-out',
  experience: '/about/#about-history-title',
} as const

// Keep the return scope independent of the lazy drawings and their changing links.
export function ReadingStop({ name, children }: { name: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const study = useSelection()
  useReadingReturn(ref, true)
  return <div className="reading-stop" ref={ref} data-reading-scope={name} onClick={event => rememberReading(event, study?.choice)}>{children}</div>
}

export function ExampleLinks({ item }: { item: keyof typeof examples }) {
  const address = examples[item]
  return <div className="example-links">
    <a href={publicPath(address)}>Permanent link</a>
    <a href={publicPath('/resume/')}>Résumé</a>
    <a href={'mailto:' + recruiterContact.email}><span>Email Sami</span><span className="print-address">{recruiterContact.email}</span></a>
    <span className="print-address">{siteOrigin}{address}</span>
  </div>
}

function TeachingCredit() {
  return <p className="example-credit">Teaching example by Sami Belina · Invented for this exercise.
    {' '}<a href="https://www.pewresearch.org/writing-survey-questions/">Pew Research Center</a> explains why survey questions should ask about one concept at a time.</p>
}

// The essay and the case share the same teaching example. The source manuscript
// stays independent. No form, answer storage, timer or analytics.
export function TwoAnswers({ essay = false }: { essay?: boolean }) {
  return <ReadingStop name={essay ? 'essay-exercise' : 'trust-exercise'}>
    <aside className="example-note" id="two-answers" aria-labelledby="two-answers-title">
      <p className="example-key">New exercise · 1 minute · Invented example</p>
      {React.createElement(essay ? 'h2' : 'h3', { id: 'two-answers-title' }, 'Can someone give you two different answers?')}
      <div className="example-voices">
        <p>“Was it easy to request help <em>and</em> get what you needed?”</p>
        <p>“I found the form in seconds. I’m still waiting for a reply.”</p>
      </div>
      <p>Which decision would one rating support? What would you check before redesigning the form?</p>
      <details><summary>Ask about each part</summary>
        <dl>
          <div><dt>Access</dt><dd>How easy or difficult was it to request help?</dd></div>
          <div><dt>Resolution</dt><dd>What, if anything, has been resolved so far?</dd></div>
          <div><dt>Context</dt><dd>What happened after you made the request?</dd></div>
        </dl>
        <p>A low rating might send a team back to the form. The person who asked for help might need a reply.</p>
        <p>Choose a question your team uses. What decision depends on it? Which two judgments could vary independently? Ask about each. What would you do if the answers differed?</p>
      </details>
      <TeachingCredit/>
      <p className="example-next">{essay
        ? <a href={publicPath(examples.trust)}>Try two different answers in the customer trust study</a>
        : <a href={publicPath(examples.essay)}>Try the language exercise in Conjunction Conjecture</a>}</p>
      {!essay && <><FiveMinutes/><p className="example-next"><a href={publicPath(examples.proposals)}>What if different requests hide the same need?</a></p></>}
      <ExampleLinks item={essay ? 'essay' : 'exercise'}/>
    </aside>
  </ReadingStop>
}

function FiveMinutes() {
  return <details className="example-meeting"><summary>Five minutes with a team · When would you split or combine?</summary>
    <p>Use the help request above for the first minute. The next two requests are also fictional.</p>
    <p><strong>Two minutes.</strong> A service team wants an automatic reply writer. A warehouse team wants a status dashboard. Both spend time finding out who owns the next step. What could they investigate together?</p>
    <details><summary>One minute · Change the conditions</summary>
      <p>The service team can see only customer-safe updates. The warehouse needs restricted routing details. What could they still share?</p>
    </details>
    <p><strong>Last minute.</strong> Finish “We would change our decision if we learned ___.” Name the person who could find out.</p>
    <details><summary>Compare your reasoning</summary>
      <p>A shared ownership record could help both teams identify the next person to act. Their access rules might require different views. What evidence would make you reconsider?</p>
    </details>
  </details>
}

export function ClaimsMemo() {
  return <ReadingStop name="claims-memo">
    <details className="example-note" id="decision-memo"><summary>Decision memo · When should a team check the paperwork?</summary>
      <p className="example-key">Sami Belina · Firsthand account</p>
      <p>I initiated a study of administrative workload in claims. One concern was total-loss documentation. I traced recurring problems in claim notes across three departments. When did someone still have a chance to catch a missing requirement?</p>
      <p>Compare the same incomplete file with pickup, tracking and eligibility requirements met. This is a reconstruction.</p>
      <div className="example-voices">
        <p><strong>Earlier practice</strong>The documents arrived. Payment could go out before someone discovered the gap.</p>
        <p><strong>Revised practice</strong>The documents arrive. Someone checks the file before payment and can hold it for correction.</p>
      </div>
      <p>I recommended the earlier check. Leadership moved it. Training now makes the expectation clearer.</p>
      <p>I brought administrators together to compare how they handled exceptions. We built a guide from those conversations. I organized and delivered a cross-department roadshow, and trainers adapted the deck I wrote. Four offices continued using the guide for more than two years.</p>
      <p>I’d next look at when missing requirements surface, how often customers resubmit paperwork and whether complete files wait longer for payment. Several changes overlapped. I can’t attribute a reduction in rework to one change.</p>
      <p><strong>Try it.</strong> Find a status that can appear on both a complete and an incomplete file. Who can tell the difference? Where might an earlier check move the delay?</p>
      <p className="example-credit">Based on my workload study, claim notes, walkthroughs with adjusters, administrative staff and the salvage partner, and knowledge-sharing sessions with administrators.</p>
    </details>
  </ReadingStop>
}

export function SharedNeed() {
  return <ReadingStop name="shared-need">
    <div className="example-note">
      <p className="example-key">Two invented requests · Sami Belina</p>
      <div className="example-voices"><p>“Write a reply for our service team.”</p><p>“Build a status dashboard for our warehouse.”</p></div>
      <p>Hide the suggested tools. What decision does each team need to make? What difference in risk, access or timing would justify keeping them separate?</p>
      <details><summary>Compare the needs</summary>
        <p>Both teams need to find out who owns the next step. A shared record might help. Only the warehouse can see restricted routing details, so a shared screen could expose information to the wrong people.</p>
        <p>In the sprint, I checked proposed groups against the original requests and tested the groupings with the facilitator. These two requests are teaching examples, separate from the sprint.</p>
      </details>
      <p className="example-next"><a href={publicPath(examples.trust)}>What if one answer hides two judgments?</a></p>
    </div>
  </ReadingStop>
}
