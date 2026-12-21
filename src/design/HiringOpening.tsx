import { ExternalArrow } from '../design/ExternalArrow'
import React from 'react'
import { professionalIdentity, recruiterContact } from '../content/recruiter'
import { publicPath } from '../public-path'
import { LivingSpiral, type SpiralData, BAND_PROPOSED_ORIGIN } from './LivingSpiral'

const location = 'Madison, WI'
const availability = 'Open to new roles'

// The review host picks the descriptor before first paint. Both versions retain
// the same DOM order, actions, examples and field, even without JavaScript.
export function HiringOpening({ spiral, reading }: { spiral: SpiralData; reading: boolean }) {
  const signature = <h1 id="index-title">I investigate <em>what exists</em> to discover <em>what else is possible.</em></h1>
  return <section className="pc-spiral-band hire" aria-labelledby="index-title">
    <div className="hire-copy">
      <p id="pc-hero-identity">
        <strong>Sami Belina</strong>
        <span className="first">{professionalIdentity}</span>
        <span className="second">Applied Research &amp; Systems Strategy</span>
      </p>
      <p className="hire-place">{location} · <a href={publicPath('/contact/?reason=employment')}>{availability}</a></p>
      <p className="hire-intro">I study how people work, test where AI can help and turn what we learn into better processes, tools and training.</p>
      <nav id="pc-hero-work" aria-label="Employment">
        <a href={publicPath('/resume/')}>View résumé</a>
        <a href={publicPath('/about/#about-history-title')}>Experience</a>
        <a href={'mailto:' + recruiterContact.email}>Email Sami</a>
      </nav>
      <ul id="employment-evidence" tabIndex={-1}>
        <li id="pc-hero-proof"><a href={publicPath('/investigations/claims-operations/#blueprint')}>Business analysis <span>Service blueprint <ExternalArrow/></span></a>
          I traced claims paperwork errors across <strong>three departments</strong> and recommended an earlier check. Leadership moved verification ahead of payment.</li>
        <li><a href={publicPath('/investigations/enterprise-ai/')}>AI strategy and facilitation <span>Enterprise AI <ExternalArrow/></span></a>
          I identified <strong>eight shared challenges</strong> across 38 AI proposals and coached teams during the innovation sprint.</li>
      </ul>

    </div>
    <div className="hire-field">
      {reading ? <>{signature}<a className="second hire-signature" href={publicPath('/about/')}>{professionalIdentity}</a> <a href={publicPath('/')}>Explore the spiral</a></>
        : <LivingSpiral data={spiral} material={BAND_PROPOSED_ORIGIN.material} signature={signature} homeActions={<>
          <a className="second hire-signature" href={publicPath('/about/')}>{professionalIdentity} <ExternalArrow/></a>
          <a href="#spiral-reading">Read without the spiral</a>
        </>}/>}
    </div>
  </section>
}
