import { strand, watchFigure } from './figure-motion'
import { rampCss } from '../construction/materials'

// Optical studies. Pigment and line density are expressive only. The phase
// moves with a selection and has no relation to case data or evidential weight.
export function Traces({ form, phase = 0 }: {
  form: 'work' | 'thread' | 'opening' | 'conversation'; phase?: number
}) {
  const loop = form === 'work' || form === 'thread'
  const count = form === 'conversation' ? 23 : 61
  return <svg ref={form === 'work' ? undefined : watchFigure} data-form={form} aria-hidden="true" className="pc-traces" viewBox={loop ? '0 0 600 540' : '0 0 600 320'} fill="none">
    {Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1)
      const pigment = rampCss('spectral', .15 + .84 * t)
      const a = Math.PI * (2 * t + phase)
      if (form === 'work') return <ellipse key={i} stroke={pigment} cx={300 + 52 * Math.cos(a)} cy={270 + 46 * Math.sin(a)}
        rx={192 + 32 * Math.cos(a)} ry={81 + 17 * Math.cos(2 * a)} transform={`rotate(${180 * t + phase * 72} 300 270)`}/>
      if (form === 'thread') return <ellipse key={i} style={strand(t)} stroke={pigment}
        cx={120 + t * 360} cy={273 + 98 * Math.cos(Math.PI * t)} rx={48 + 36 * Math.sin(a)} ry={125 + 33 * Math.cos(a)}
        transform={`rotate(${-24 + t * 48} ${120 + t * 360} ${273 + 98 * Math.cos(Math.PI * t)})`}/>
      if (form === 'opening') return <path key={i} style={strand(t)} stroke={pigment} d={`M0 ${302 - 284 * t} C276 ${320 + 60 * t} 290 ${-120 + 565 * t} 600 ${30 + 262 * t}`}/>
      return <path key={i} style={strand(t)} stroke={i === 11 ? 'var(--signal)' : 'var(--ink)'} opacity={i === 11 ? 1 : .42}
        d={`M0 ${18 + 284 * t} Q${120 + phase * 42} ${312 - 304 * t} 300 160 T600 ${78 + 164 * t}`}/>
    })}
    {form === 'conversation' ? <circle cx="300" cy="160" r="10" fill="var(--signal)"/> : null}
  </svg>
}
