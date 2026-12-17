import { label, ORANGE } from './kit.js'

export function Eyebrow({ n, children, color = ORANGE, className = 'd2-reveal' }) {
  return (
    <div className={className} style={{ ...label, color, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
      <span style={{ width: 26, height: 1.5, background: color, display: 'inline-block' }} />
      {n} — {children}
    </div>
  )
}

/* Text split into letters (for staggered reveals), readable as one word */
export function SplitChars({ text, className = 'd2-ch' }) {
  return (
    <span aria-label={text} style={{ display: 'inline-block' }}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden="true" className={className} style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
      ))}
    </span>
  )
}

const FACES = ['front', 'back', 'right', 'left', 'top', 'bottom']

/* A real CSS 3D paneer cube. Outer element is free for GSAP; the inner one turns on its own. */
export function CssCube({ size = 120, speed = 18, delay = 0, stamp, className = '' }) {
  return (
    <div className={`cc ${className}`} style={{ '--s': `${size}px`, width: size, height: size }}>
      <div className="cc-rot" style={{ animationDuration: `${speed}s`, animationDelay: `${-delay}s` }}>
        {FACES.map((f) => (
          <div key={f} className={`cc-face cc-${f}`}>
            {stamp && f === 'front' && <span className="cc-stamp">{stamp}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* The concept pack in CSS 3D (used where a second WebGL scene would be overkill) */
export function CssPack({ className = '' }) {
  return (
    <div className={`cp ${className}`}>
      <div className="cp-rot">
        <div className="cp-face cp-front">
          <div className="cp-band"><b>MALAI</b><span>FRESH DAIRY</span></div>
          <div className="cp-body">
            <div className="cp-name">Fresh<br /><em>Paneer.</em></div>
            <div className="cp-line">Pressed this morning.</div>
            <div className="cp-foot"><b>200 g</b><span>18 g PROTEIN / 100 g</span></div>
          </div>
        </div>
        <div className="cp-face cp-back"><div className="cp-band"><b>MALAI</b></div></div>
        <div className="cp-face cp-right" />
        <div className="cp-face cp-left" />
        <div className="cp-face cp-top" />
        <div className="cp-face cp-bottom" />
      </div>
    </div>
  )
}
