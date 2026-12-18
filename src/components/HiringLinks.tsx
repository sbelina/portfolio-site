import React from 'react' // Studio's Worker uses the classic JSX transform.
import { recruiterContact } from '../content/recruiter'
import { publicPath } from '../public-path'

export function HiringLinks({ home = false, resume = false }: { home?: boolean; resume?: boolean }) {
  return <nav id={home ? "pc-hero-work" : undefined} aria-label="Employment" className={home ? 'pc-hiring pc-hiring--home' : 'pc-hiring'}>
    <a href={publicPath('/about/#about-history-title')}>{home ? 'View experience' : 'Experience'}</a>
    <a aria-current={resume ? 'page' : undefined} href={publicPath('/resume/')}>{home ? 'View résumé' : 'Résumé'}</a>
    <a href={'mailto:' + recruiterContact.email}>Email Sami</a>
  </nav>
}
