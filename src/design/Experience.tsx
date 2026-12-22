import React from 'react'
import { CopyButton } from './CopyButton'
import { careerContexts, careerRecords, education, recognition } from '../content/career'
import { professionalIdentity, recruiterContact, resumeRequest } from '../content/recruiter'
import { publicPath } from '../public-path'

const context = (id: string) => careerContexts.find(item => item.id === id)!
const insurer = context('auto-insurer')
const technology = context('consumer-technology')
const publishing = technology.assignments!.find(item => item.id === 'publishing')!
const session = careerRecords.find(item => item.id === 'is-it-real-or-ai')!
const achievement = (id: string) => careerRecords.find(item => item.id === id)!

export function ExperienceSummary({ resume = false }: { resume?: boolean }) {
  return <div className="pc-experience-summary">
    <section>
      <h3>Insurance operations and enterprise initiatives</h3>
      <p className="pc-years">{insurer.years}</p>
      <p>My day-to-day work is claims operations and administrative support. Alongside it, I’ve taken on research, AI experiments, sprint coaching and training assignments.</p>
      {resume && <p>{recognition[0].year} · {recognition[0].text}</p>}
      {!resume && <p id="ai-literacy"><strong>{session.year} · {session.talk!.title}</strong> I originated this session and co-presented it with a colleague. We used pairs of real and generated images to practice five checks and discuss trust.</p>}
    </section>
    <section>
      <h3>Consumer technology and commercial enablement</h3>
      <p className="pc-years">{technology.years}</p>
      <p>{technology.role} in retail sales, with assignments in customer support and publishing. In chat support, I traced delivery questions to one shipping hub and helped build a shared response with an escalation path.</p>
      <p id={resume ? undefined : 'publishing-assignment'}>{publishing.years} · On a six-month publishing assignment I audited learning resources with two colleagues. I reorganized reporting tags and led a quarter’s learning collections for four partner audiences.</p>
    </section>
    <section>
      <h3>Digital services and civic leadership</h3>
      <p className="pc-years">{context('web-design-firm').years} · Web design</p>
      <p>I introduced wireframes and mockups and set accessibility standards for a design department.</p>
      <p>May–December {context('vote-huntsville').years} · Alongside my technology work, I co-founded <a href={publicPath('/investigations/civic-service/')}>Vote Huntsville</a> and served as its volunteer creative director and technical lead.</p>
    </section>
  </div>
}

// Downloadable copy of this public page. The full résumé remains available by request.
export const publicResumePdf = '/resume/Sami-Belina-Resume.pdf'

export function Resume() {
  return <article className="pc-resume">
    <header>
      <p className="pc-kicker">Résumé · {professionalIdentity}</p>
      <h1>Sami Belina</h1>
      <p className="pc-contact-direct"><a href={'mailto:' + recruiterContact.email}>{recruiterContact.email}</a> <CopyButton text={recruiterContact.email} label="Copy address"/></p>
      <a className="pc-resume-download pc-cta-primary" href={publicPath(publicResumePdf)} download>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M10 2v11m-5-5 5 5 5-5M3 14v3h14v-3"/>
        </svg>
        Download résumé (PDF)
      </a>
      <p>I investigate where work breaks down, test how technology changes it and turn findings into processes and training that teams can use.</p>
    </header>
    <p className="pc-resume-request"><a href={resumeRequest}>Email Sami for the full résumé</a> <a href={publicPath('/contact/?reason=employment')}>Use the employment form</a></p>
    <h2>Selected contributions</h2>
    <ul>{['ai-proposal-synthesis', 'claims-guide', 'operational-automation'].map(id => {
      const item = achievement(id)
      return <li key={id}>{item.text}. <a href={publicPath(item.proof!.href)}>{item.proof!.label}</a></li>
    })}</ul>
    <h2>Experience</h2>
    <p>Employers are described by field. Claims operations describes my function.</p>
    <ExperienceSummary resume/>
    <h2>Methods and tools</h2>
    <p>Survey design, workflow analysis, synthesis and facilitation. Exception logs, metadata spreadsheets, text shortcuts and human review of AI-generated work. <a href={publicPath('/practice/')}>Methods in practice</a></p>
    <h2>Education</h2>
    <p>{education.degree} · {education.school}, {education.completed}. {education.minors}.</p>
    <p className="pc-resume-end"><a href={publicPath('/about/#about-history-title')}>Full career history</a> · <a href={publicPath('/investigations/')}>All investigations</a></p>
  </article>
}
