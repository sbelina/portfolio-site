import React, { createContext, useContext, useEffect, useState } from 'react'
import { plainActivation, rememberReading } from '../../components/localSelection'
import { publicPath } from '../../public-path'

export type Pair = [boolean, boolean]
export type Selection = { pair: Pair } | { request: number }
type Receiver = (choice: Selection) => void

// Only two bits describing a fictional example. The existing Work entry
// also owns its scroll and disclosure state. Never put answers in a URL.
type NavigationState = {
  updateCurrentEntry: (options: {state: object}) => void
  currentEntry: {getState(): object | undefined}
  activation?: {navigationType: string; from?: {url: string; getState(): {trustExample?: number[]} | undefined}}
}
function navigation() {
  return (window as Window & { navigation?: NavigationState }).navigation
}

export function leaveWork(event: React.MouseEvent<HTMLElement>) {
  rememberReading(event)
  if (!plainActivation(event)) return
  const link = (event.target as Element).closest('a')
  const nav = navigation()
  if (!nav?.currentEntry || !link || link.target || link.origin !== location.origin ||
      link.pathname !== publicPath('/investigations/brand-research/')) return
  const pair = history.state?.pair
  if (pair) nav.updateCurrentEntry({state: { ...nav.currentEntry.getState(), trustExample: pair }})
}

function fromWork(): Pair | undefined {
  const activation = navigation()?.activation
  const from = activation?.from
  if (!from?.url || activation?.navigationType !== 'push' ||
      new URL(from.url).pathname !== publicPath('/investigations/')) return
  const pair = from.getState()?.trustExample
  if (Array.isArray(pair) && pair.length === 2 && pair.every(n => n === 0 || n === 1)) {
    return [!!pair[0], !!pair[1]]
  }
}

export type SelectionLink = {
  current?: Selection
  receive?: Receiver
  publish: Receiver
  choose: Receiver
}
const SelectionContext = createContext<{link: SelectionLink; choice?: Selection} | null>(null)
export const useSelection = () => useContext(SelectionContext)

// The drawing is lazy. Either the reading or the drawing may be used first.
// One instance per case, with no shared mutable data between visits.
export function SelectionProvider({ slug, children }: {slug?: string | null; children: React.ReactNode}) {
  const [choice, setChoice] = useState<Selection>()
  const [link] = useState<SelectionLink>(() => ({
    publish(value) {
      this.current = value
      setChoice(value)
    },
    choose(value) {
      if (this.receive) this.receive(value)
      else this.publish(value)
    },
  }))
  useEffect(() => {
    if (link.current) return
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigation?.type === 'back_forward') {
      const saved = history.state?.readingPoint?.example
      if (slug === 'brand-research' && Array.isArray(saved?.pair) && saved.pair.length === 2 &&
          saved.pair.every((v: unknown) => typeof v === 'boolean')) link.choose({pair: saved.pair})
      if (slug === 'enterprise-ai' && Number.isInteger(saved?.request) && saved.request >= 0 && saved.request < 38)
        link.choose({request: saved.request})
      return
    }
    if (slug !== 'brand-research') return
    const pair = fromWork()
    if (pair) link.choose({pair})
  }, [slug, link])
  return <SelectionContext.Provider value={{link, choice}}>{children}</SelectionContext.Provider>
}
