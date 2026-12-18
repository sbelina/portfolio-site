import React from 'react'

/**
 * Verbal stress in text. Case and page copy may mark three kinds of
 * spoken emphasis; nothing else is interpreted, and no HTML is ever passed through.
 *
 *   ==term==   the turn: the distinction a passage hinges on, in the accent colour (orange) and bold
 *   **term**   the finding: what a reader should retain, in bold
 *   *term*     a label people used, or a word stressed when spoken, in italics
 *
 * Underlines are reserved for links and are never used for emphasis.
 */
const pattern = /(==[^=\n]+==|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g

/**
 * "≠" is read aloud as "is not" (directive PC-2026-12-08 §5): the sign is hidden from screen readers and the words
 * are visually hidden, so a comparison title such as "Participation ≠ access." is never heard as a symbol name.
 */
export function Spoken({ text, signClass }: { text: string; signClass?: string }) {
  if (!text.includes('≠')) return <>{text}</>
  return <>{text.split('≠').map((piece, index) => <React.Fragment key={index}>{index ? <><span className={signClass} aria-hidden="true">≠</span><span className="pc-sr-only">is not</span></> : null}{piece}</React.Fragment>)}</>
}

/** In headings, `heading` renders the turn as the headline accent (orange, headline weight) instead of bold. */
export function Stressed({ text, heading = false }: { text: string; heading?: boolean }) {
  const parts = text.split(pattern)
  return <>{parts.map((part, index) => {
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) return heading ? <em key={index} className="pc-accent"><Spoken text={part.slice(2, -2)}/></em> : <strong key={index} className="pc-turn"><Spoken text={part.slice(2, -2)}/></strong>
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={index}><Spoken text={part.slice(2, -2)}/></strong>
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={index}><Spoken text={part.slice(1, -1)}/></em>
    return <Spoken key={index} text={part}/>
  })}</>
}

/** The same text with its stress marks removed, for titles, metadata, search and aria labels. */
export function plainText(text: string) {
  return text.replace(/==([^=\n]+)==/g, '$1').replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/\*([^*\n]+)\*/g, '$1')
}

/** Presentation only. Preserve release wording, revisions and the original stress in source quotations. */
export function caseTitleText(title: string, slug?: string) {
  return slug === 'enterprise-ai' ? title.replace('==eight== shared challenges', 'eight ==shared challenges==')
    : slug === 'knowledge-binder' ? title.replace('==one== shared binder', 'one ==shared binder==')
    : title
}

export function CaseTitle({ title, slug }: { title: string; slug?: string }) {
  return <Stressed text={caseTitleText(title, slug)} heading/>
}
