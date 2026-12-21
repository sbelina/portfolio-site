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
const currentDestinations: readonly { href: string; label: string }[] = ['investigations', 'practice', 'about', 'observatory', 'contact'].map(id => {
  const item = menuDestinations.find(destination => destination.id === id)!
  return { href: item.href, label: id === 'observatory' ? 'Explore' : item.label }
})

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
  const [compact, setCompact] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const list = React.useId()
  React.useEffect(() => {
    if (historical || !window.matchMedia) return
    const phone = matchMedia('(max-width: 42rem)')
    const sync = () => { setCompact(phone.matches); setOpen(false) }
    sync()
    phone.addEventListener('change', sync)
    return () => phone.removeEventListener('change', sync)
  }, [historical])
  return <nav className="public-navigation" aria-label="Primary navigation"
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
    onKeyDown={event => {
      if (open && event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        trigger.current?.focus()
      }
    }}>
    {compact && <button type="button" className="pc-menu-trigger" ref={trigger}
      onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={list}>Menu</button>}
    <ul id={compact ? list : undefined} hidden={compact && !open}>{destinations.map(({ href, label }) => <li key={href}>
      <a href={home && href.startsWith('/#') ? href.slice(1) : publicPath(href)} aria-current={historical ? undefined : currentState(href, currentPath)}>{label}</a>
    </li>)}{currentPath === '/' && <li><a href={publicPath('/resume/')}>Résumé</a></li>}</ul>
  </nav>
}

export function MoreDestinations({ route }: { route?: string }) {
  return <nav className="hire-footer" aria-label="More destinations">
    <a href={publicPath('/about/#about-history-title')}>Experience</a><a href={publicPath('/resume/')}>Résumé</a>
    <a href={publicPath('/writing/')} aria-current={route === '/writing/' ? 'page' : route?.startsWith('/writing/') ? 'true' : undefined}>Writing</a><a href={publicPath('/lab/')}>Experiments</a>
    <a href={publicPath('/work-with-me/')} aria-current={route === '/work-with-me/' ? 'page' : undefined}>Work with me</a><a href={publicPath('/contact/')}>Contact</a>
  </nav>
}
