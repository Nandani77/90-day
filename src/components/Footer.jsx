import { Link } from 'react-router-dom'
import { days } from '../data/days.js'
import { lenisRef } from '../lib/lenis.js'

const LIVE_N = String(days.filter((d) => d.status === 'live').length).padStart(2, '0')

const LINKEDIN_URL = 'https://www.linkedin.com/in/raj-nandani-819898200/'
const linkStyle = { fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em', textDecoration: 'none' }

export default function Footer() {
  const year = new Date().getFullYear()

  const toTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const spot = (e) => {
    const brand = e.currentTarget.querySelector('.ft-brand')
    const r = brand.getBoundingClientRect()
    brand.style.setProperty('--x', `${e.clientX - r.left}px`)
    brand.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <footer onPointerMove={spot} className="ft" style={{ background: '#04060a', borderTop: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '50%', bottom: '-60%', width: '70vw', height: '40vw', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(122,231,255,0.12), rgba(167,139,250,0.08) 40%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: 'clamp(40px,5vw,64px) clamp(24px,5vw,72px) 28px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div className="ft-brand" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(44px,8vw,120px)', lineHeight: 0.9, letterSpacing: '-0.045em', userSelect: 'none' }}>
              RAJ NANDANI®
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: 'rgba(248,248,248,0.4)', marginTop: 14 }}>
              90 DAYS OF DIGITAL CREATIVITY · TOLD THROUGH WEBSITES
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: 'rgba(122,231,255,0.08)', border: '1px solid rgba(122,231,255,0.25)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em', color: '#7AE7FF' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7AE7FF', animation: 'aquaPulse 2s ease-in-out infinite' }} />
              DAY {LIVE_N} — LIVE
            </span>
            <button type="button" onClick={toTop} className="ft-top" aria-label="Back to top">↑</button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginTop: 'clamp(28px,3.5vw,44px)', paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <nav style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
            {[['HOME', '/'], ['ARCHIVE', '/#archive'], ['ABOUT', '/#about']].map(([label, to]) => (
              <Link key={label} to={to} className="ft-link" style={linkStyle}>{label}</Link>
            ))}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="ft-link ft-accent" style={linkStyle}>LINKEDIN ↗</a>
            <a href="https://github.com/nandani77" target="_blank" rel="noopener noreferrer" className="ft-link" style={linkStyle}>GITHUB ↗</a>
          </nav>
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.12em', color: 'rgba(248,248,248,0.3)' }}>
            © {year} RAJ NANDANI — BUILT ONE IDEA AT A TIME.
          </span>
        </div>
      </div>

      <style>{`
        @keyframes aquaPulse {
          0%, 100% { opacity: 0.5; box-shadow: 0 0 4px #7AE7FF; }
          50% { opacity: 1; box-shadow: 0 0 12px #7AE7FF; }
        }
        .ft-brand {
          color: transparent; -webkit-text-stroke: 1px rgba(248,248,248,0.16);
          background: radial-gradient(260px circle at var(--x, -100px) var(--y, -100px), #7AE7FF, #a78bfa 45%, transparent 70%);
          -webkit-background-clip: text; background-clip: text;
        }
        .ft-link { color: rgba(248,248,248,0.45); transition: color .25s; }
        .ft-link:hover { color: #f8f8f8; }
        .ft-accent { color: #7AE7FF; }
        .ft-top { width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 15px; color: #f8f8f8;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.16);
          transition: transform .35s cubic-bezier(.2,.8,.2,1), background .3s, color .3s; }
        .ft-top:hover { transform: translateY(-3px); background: #7AE7FF; color: #06101c; border-color: transparent; }
      `}</style>
    </footer>
  )
}
