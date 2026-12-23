import { ExternalArrow } from '../design/ExternalArrow'
import React from 'react'
import { professionalIdentity, recruiterContact } from '../content/recruiter'
import { publicPath } from '../public-path'
import { LivingSpiral, type SpiralData, BAND_PROPOSED_ORIGIN } from './LivingSpiral'

const location = 'Madison, WI'
const availability = 'Open to new roles'

export function HiringOpening({ spiral, reading }: { spiral: SpiralData; reading: boolean }) {
  const signature = <h1 id="index-title">I investigate <em>what exists</em> to discover <em>what else is possible.</em></h1>
  return <section className="pc-spiral-band hire" aria-labelledby="index-title">
    <div className="hire-copy">
      <p id="pc-hero-identity">
        <strong>Sami Belina</strong>
        <span className="pc-identity-role">{professionalIdentity}</span>
      </p>
      <p className="hire-place">{location} · <a href={publicPath('/contact/?reason=employment')}>{availability}</a></p>
      <p className="hire-intro">I investigate whether the information organizations use to make decisions accurately represents the conditions people experience, and develop ways to close the gaps.</p>
      <nav id="pc-hero-work" aria-label="Employment">
        <a href={publicPath('/resume/')}>View résumé</a>
        <a href={publicPath('/about/#about-history-title')}>Experience</a>
        <a href={'mailto:' + recruiterContact.email}>Email Sami</a>
      </nav>
      <ul id="employment-evidence" tabIndex={-1}>
        <li id="pc-hero-proof"><a href={publicPath('/investigations/claims-operations/#blueprint')}>Business analysis <span>Service blueprint <ExternalArrow/></span></a>
          Delivery confirmed arrival. Could we pay? I traced exceptions across <strong>three departments</strong> and recommended checking earlier. Leadership moved verification ahead of payment.</li>
        <li><a href={publicPath('/investigations/enterprise-ai/#proposals-title')}>AI strategy and facilitation <span>Enterprise AI <ExternalArrow/></span></a>
          Which teams could work together? I led the synthesis of 38 AI proposals into eight <strong>shared challenges</strong> and coached a combined team.</li>
      </ul>

    </div>
    <div className="hire-field">
      {reading ? <>{signature}<a className="hire-signature" href={publicPath('/about/')}>About Sami</a> <a href={publicPath('/')}>Explore the spiral</a></>
        : <LivingSpiral data={spiral} material={BAND_PROPOSED_ORIGIN.material} signature={signature} homeActions={<>
          <a className="hire-signature" href={publicPath('/about/')}>About Sami <ExternalArrow/></a>
          <a href="#spiral-reading">Read without the spiral</a>
        </>}/>}
    </div>
  </section>
}
