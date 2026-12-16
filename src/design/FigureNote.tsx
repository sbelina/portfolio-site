import type { ReactNode } from 'react'

/**
 * A figure's legend and context behind an asterisk at the figure's bottom-right corner (Sami Belina, 15 December 2026):
 * the mark sits on the figure; the note drops down beneath it, pushing what follows rather than covering it. Native
 * <details>, closed by default: it opens by click, touch, Enter or Space, with no script, and its name says what it
 * holds. Place it as the figure's last element, right after the graphic, so its mark lands on the graphic's corner.
 */
export function FigureNote({ label = 'Legend and context for this figure', children }: { label?: string; children: ReactNode }) {
  return <details className="pc-figure-note">
    <summary><span className="pc-figure-note-mark"><span aria-hidden="true">*</span><span className="pc-figure-note-label">{label}</span></span></summary>
    <div className="pc-figure-note-body">{children}</div>
  </details>
}
