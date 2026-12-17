import { publicPath } from '../public-path'
import { menuDestinations, observatoryMembers } from '../content/site-map'
import React from 'react'

const legacyDestinations = [
  { href: '/#work', label: 'Investigations' },
  { href: '/#connections', label: 'Connections' },
  { href: '/#practice', label: 'Method' },
  { href: '/#field-notes', label: 'Field notes' },
  { href: '/#contact', label: 'Contact' },
] as const
const currentDestinations: readonly { href: string; label: string }[] = menuDestinations

export { observatoryMembers }
const currentState = (href: string, currentPath?: string) => href === currentPath ? 'page' as const
  : href === '/lab/' && currentPath && (observatoryMembers as readonly string[]).includes(currentPath) ? 'true' as const
  : href === '/investigations/' && currentPath?.startsWith(href) ? 'true' as const
  : href === '/writing/' && currentPath?.startsWith(href) ? 'true' as const
  : href === '/practice/' && currentPath === '/patterns/' ? 'true' as const : undefined

/** Native links remain available without hydration, including on unavailable URLs. */
export function PublicNavigation({ currentPath, home = false, legacy = false }: { currentPath?: string; home?: boolean; legacy?: boolean }) {
  const historical = legacy || home
  const destinations: readonly { href: string; label: string }[] = historical ? legacyDestinations : currentDestinations
  return <nav className="public-navigation" aria-label="Primary navigation">
    <ul>{destinations.map(({ href, label }) => <li key={href}>
      <a href={home && href.startsWith('/#') ? href.slice(1) : publicPath(href)} aria-label={href === '/lab/' ? 'Experiments — experimental' : undefined} aria-current={historical ? undefined : currentState(href, currentPath)}>{label}{href === '/lab/' ? <span aria-hidden="true">*</span> : null}</a>
    </li>)}</ul>
  </nav>
}
