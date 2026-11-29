import React, { type ReactNode } from 'react'
import { PublicNavigation } from '../components/PublicNavigation'
import { ExperimentNote } from '../components/ExperimentNote'
import { usePublicHeader } from '../components/usePublicHeader'
import { publicPath } from '../public-path'

/**
 * Current-edition chrome; historical replay bytes never import this component. `covered`: the intro overlay is
 * open, so the page beneath takes no focus or clicks (only the skip link stays usable, and it also skips the intro).
 */
export function CurrentShell({ route, children, surface = 'paper', onSkipIntro, onReplayIntro, inquirySpace = false, covered = false }: { route: string; children: ReactNode; surface?: 'paper' | 'observatory'; onSkipIntro?: () => void; covered?: boolean; onReplayIntro?: () => void; inquirySpace?: boolean }) {
  const { header, compactHeader, headerMeasured, oversizedHeader } = usePublicHeader()
  const mainId = route === '/' ? 'index' : 'content'
  return <div className="pc-site" data-surface={surface}>
    <a className="pc-skip" href={`#${mainId}`} onClick={onSkipIntro}>Skip to main content</a>
    <header ref={header} inert={covered || undefined} className="pc-header" data-compact={compactHeader} data-measured={headerMeasured} data-oversized={oversizedHeader}>
      <a className="pc-wordmark" href={publicPath('/')}><span aria-hidden="true">*</span> Producing Curiosity</a>
      <PublicNavigation currentPath={route}/>
    </header>
    <main id={mainId} inert={covered || undefined} className="pc-main" tabIndex={-1}>{children}</main>
    <footer inert={covered || undefined} className="pc-footer site-footer build-index-footer">
      <div className="pc-footer-line"><span>© {new Date().getFullYear()} Sami Belina</span><a href={publicPath('/about/#counting')}>What this site counts</a>{onReplayIntro ? <button type="button" className="pc-replay" onClick={onReplayIntro}>Replay introduction</button> : null}<a href={`#${mainId}`}>Back to top ↑</a></div>
      <ExperimentNote inquirySpace={inquirySpace}/>
    </footer>
  </div>
}
