import { HiringLinks } from '../components/HiringLinks'
import React, { type ReactNode } from 'react'
import { professionalIdentity } from '../content/recruiter'
import { PublicNavigation } from '../components/PublicNavigation'
import { ExperimentNote } from '../components/ExperimentNote'
import { usePublicHeader } from '../components/usePublicHeader'
import { publicPath } from '../public-path'

/**
 * Current-edition chrome; historical replay bytes never import this component. `covered`: the Observatory's intro
 * piece is open, so the page beneath takes no focus or clicks (only the skip link stays usable, and it also closes the piece).
 */
export function CurrentShell({ route, children, surface = 'observatory', onSkipIntro, inquirySpace = false, covered = false }: { route: string; children: ReactNode; surface?: 'paper' | 'observatory'; onSkipIntro?: () => void; covered?: boolean; inquirySpace?: boolean }) {
  const { header, compactHeader, headerMeasured, oversizedHeader } = usePublicHeader()
  const mainId = route === '/' ? 'index' : 'content'
  return <div className="pc-site" data-surface={surface}>
    <a className="pc-skip" href={`#${mainId}`} onClick={onSkipIntro}>Skip to main content</a>
    <header ref={header} inert={covered || undefined} className="pc-header" data-compact={compactHeader} data-measured={headerMeasured} data-oversized={oversizedHeader}>
      <a className="pc-wordmark" href={publicPath('/')}><span aria-hidden="true">*</span> Producing Curiosity</a>
      <PublicNavigation currentPath={route}/>
    </header>
    {route !== '/' && !covered && <HiringLinks resume={route === '/resume/'}/>}
    <main aria-label={route === '/' ? 'Sami Belina · Work and experience' : undefined} id={mainId} inert={covered || undefined} className="pc-main" tabIndex={-1}>{children}</main>
    <footer inert={covered || undefined} className="pc-footer site-footer build-index-footer">
      <nav className="hire-footer" aria-label="More destinations">
        <a href={publicPath('/about/#about-history-title')}>Experience</a><a href={publicPath('/resume/')}>Résumé</a>
        <a href={publicPath('/writing/')}>Writing</a><a href={publicPath('/lab/')}>Experiments</a>
        <a href={publicPath('/work-with-me/')}>Work with me</a><a href={publicPath('/contact/')}>Contact</a>
      </nav>
      <div className="pc-footer-line"><span>© {new Date().getFullYear()} Sami Belina{route !== '/' && route !== '/about/' ? <> · {professionalIdentity}</> : null}</span><a href={publicPath('/about/#counting')}>What this site counts</a><a href={`#${mainId}`}>Back to top ↑</a></div>
      <ExperimentNote inquirySpace={inquirySpace}/>
    </footer>
  </div>
}
