import { useEffect, useState } from 'react'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, set] = useState<'static' | 'idle' | 'copied' | 'denied'>('static')
  useEffect(() => set('idle'), [text])
  if (state === 'static') return null
  async function copy() {
    try { await navigator.clipboard.writeText(text); set('copied') }
    catch { set('denied') }
  }
  return <>
    <button type="button" className="pc-copy" onClick={copy} aria-live="polite">{state === 'copied' ? 'Copied' : label}</button>
    {state === 'denied' && <span role="status">Copy unavailable. Select the text to copy it manually.</span>}
  </>
}
