import { hydrateRoot } from 'react-dom/client'
import { ReadingPage, type ReadingPageData } from './ReadingPage'
import { DiscoveryLoader } from './discovery/Discovery'
import './reading.css'
import '../design/foundation.css'
import { initCounting } from '../analytics'

const root = document.getElementById('reading-root')
const bootstrap = document.getElementById('reading-data')

if (root && bootstrap?.textContent) {
  try {
    const page = JSON.parse(bootstrap.textContent) as ReadingPageData
    // Only this browser entry can resolve the artwork's Vite template and styles.
    hydrateRoot(root, <DiscoveryLoader.Provider value={() => import('./discovery/instrument.js')}>
      <ReadingPage page={page} />
    </DiscoveryLoader.Provider>)
    // Native document navigation supplies history and scroll restoration. Do not
    // move focus/scroll during Back/Forward or a direct section link.
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigation?.type === 'navigate' && !location.hash && document.activeElement === document.body) {
      document.getElementById('reading-main')?.focus({ preventScroll: true })
    }
  } catch {
    // The initial HTML is already readable; a malformed enhancement payload must
    // not replace it with an empty client application or a failed loading state.
  }
}

// Anonymous usage counts; see src/analytics.ts. Never runs off the live site.
initCounting()
