import React from 'react'

/**
 * Headline emphasis, one meaning per treatment (docs/design-system/DECK-FOUNDATION.md §1, owner patterns of
 * 30 November and 4 December 2026):
 * - in a page's statement headline, the action is bold, the subject italic, and the turn orange;
 * - in a subhead that asks the reader to act, the verb of action is orange;
 * - a label (a section name) carries no emphasis and no full stop.
 * No word is emphasized for decoration, and a headline has at most one orange phrase.
 */
export type HeadlinePart = { readonly text: string; readonly kind?: 'bold' | 'italic' | 'turn' }

export function Emphasized({ parts }: { parts: readonly HeadlinePart[] }) {
  return <>{parts.map((part, index) => part.kind === 'bold' ? <strong key={index} className="pc-weight">{part.text}</strong>
    : part.kind === 'turn' ? <em key={index} className="pc-accent">{part.text}</em>
    : part.kind === 'italic' ? <em key={index}>{part.text}</em>
    : <React.Fragment key={index}>{part.text}</React.Fragment>)}</>
}

/** A directive subhead: the verb of action, which must occur in the text, carries the orange accent. */
export function ActionVerb({ text, verb }: { text: string; verb: string }) {
  const at = text.indexOf(verb)
  if (at < 0) return <>{text}</>
  return <>{text.slice(0, at)}<em className="pc-accent">{verb}</em>{text.slice(at + verb.length)}</>
}

/** A directive headline's verb of action: its first word ("Understand what influences customer trust."). */
export const leadVerb = (text: string) => text.split(' ')[0]
