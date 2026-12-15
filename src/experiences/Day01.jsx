import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { days } from '../data/days.js'

gsap.registerPlugin(ScrollTrigger)

const Day01Scene = lazy(() => import('../scenes/Day01Scene.jsx'))

const day = days[0]
const nextDay = days[1]

/* ─────────────────────────────────────────────────
   TOP TICKER — running script at page top
───────────────────────────────────────────────── */
function TopTicker() {
  const items = [
    'DAY 01 / 90',
    'WHATSAPP WENT DOWN',
    'CREATIVITY DIDN\'T',
    '90 DAYS',
    '90 WEBSITES',
    '90 IDEAS',
    'DEC 14 2026',
    'RAJ NANDANI',
    'ACTIVE ON LINKEDIN',
  ]
  const text = items.join('  ·  ') + '  ·  '

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 28,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid rgba(0,212,255,0.12)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          animation: 'tickerScroll 28s linear infinite',
        }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 9,
              letterSpacing: '0.18em',
              color: 'rgba(0,212,255,0.6)',
              paddingRight: 0,
            }}
          >
            {text}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

/* ─────────────────────────────────────────────────
   HERO SECTION — Cinematic Glass Shatter
   Phase 1 (load)   : Premium WhatsApp glass interface
   Phase 2 (hover)  : Glass shatters with GSAP physics
   Phase 3 (reveal) : LinkedIn emerges with positive energy
───────────────────────────────────────────────── */

/* WhatsApp phone icon path */
const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

/* LinkedIn icon path */
const LI_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

/* 18 glass shards tiling the full viewport */
const SHARDS = [
  { clip: 'polygon(0% 0%, 36% 0%, 22% 42%, 0% 30%)',                              tx: -280, ty: -180, rot: -20, blur: 10 },
  { clip: 'polygon(36% 0%, 56% 0%, 48% 28%, 22% 42%)',                            tx:  -30, ty: -250, rot:   8, blur: 12 },
  { clip: 'polygon(56% 0%, 76% 0%, 66% 22%, 48% 28%)',                            tx:   50, ty: -260, rot:  -6, blur: 11 },
  { clip: 'polygon(76% 0%, 100% 0%, 100% 22%, 78% 30%, 66% 22%)',                 tx:  260, ty: -170, rot:  18, blur: 10 },
  { clip: 'polygon(0% 30%, 22% 42%, 14% 60%, 0% 54%)',                            tx: -300, ty:  -40, rot: -15, blur:  9 },
  { clip: 'polygon(22% 42%, 48% 28%, 44% 54%, 28% 62%, 14% 60%)',                 tx: -100, ty:  -60, rot:  12, blur:  8 },
  { clip: 'polygon(48% 28%, 66% 22%, 78% 30%, 70% 52%, 54% 58%, 44% 54%)',        tx:   10, ty:  -40, rot:  -8, blur:  9 },
  { clip: 'polygon(78% 30%, 100% 22%, 100% 50%, 82% 58%, 70% 52%)',               tx:  280, ty:  -20, rot:  20, blur:  9 },
  { clip: 'polygon(0% 54%, 14% 60%, 8% 78%, 0% 74%)',                             tx: -290, ty:   60, rot: -18, blur:  9 },
  { clip: 'polygon(14% 60%, 28% 62%, 22% 82%, 8% 78%)',                           tx: -170, ty:   90, rot:  -8, blur:  8 },
  { clip: 'polygon(28% 62%, 44% 54%, 54% 58%, 48% 78%, 34% 86%, 22% 82%)',        tx:  -40, ty:   70, rot:  10, blur:  9 },
  { clip: 'polygon(54% 58%, 70% 52%, 82% 58%, 74% 80%, 58% 86%, 48% 78%)',        tx:   50, ty:   65, rot:  -6, blur:  8 },
  { clip: 'polygon(82% 58%, 100% 50%, 100% 72%, 86% 78%, 74% 80%)',               tx:  260, ty:   60, rot:  16, blur:  9 },
  { clip: 'polygon(0% 74%, 8% 78%, 6% 100%, 0% 100%)',                            tx: -250, ty:  160, rot: -22, blur: 10 },
  { clip: 'polygon(8% 78%, 22% 82%, 18% 100%, 6% 100%)',                          tx: -150, ty:  200, rot:  -8, blur: 11 },
  { clip: 'polygon(22% 82%, 34% 86%, 58% 86%, 54% 100%, 18% 100%)',               tx:  -20, ty:  220, rot:   5, blur: 12 },
  { clip: 'polygon(58% 86%, 74% 80%, 86% 78%, 82% 100%, 54% 100%)',               tx:   70, ty:  210, rot:   8, blur: 11 },
  { clip: 'polygon(86% 78%, 100% 72%, 100% 100%, 82% 100%)',                      tx:  230, ty:  160, rot:  22, blur: 10 },
]

/* Crack lines radiating from ~50%, 46% (WhatsApp logo center) */
const CRACKS = [
  'M50 46 L18 8', 'M50 46 L44 0', 'M50 46 L62 2', 'M50 46 L80 10',
  'M50 46 L96 24', 'M50 46 L100 46', 'M50 46 L92 68',
  'M50 46 L70 92', 'M50 46 L54 100', 'M50 46 L36 100',
  'M50 46 L14 82', 'M50 46 L2 60', 'M50 46 L0 38',
  'M18 8 L8 0', 'M80 10 L92 0', 'M96 24 L100 14',
  'M92 68 L100 76', 'M70 92 L78 100', 'M14 82 L4 96',
]

function HeroSection() {
  const sectionRef  = useRef()
  const shardsRef   = useRef()
  const waLayerRef  = useRef()
  const waCardRef   = useRef()
  const liLayerRef  = useRef()
  const crackSvgRef = useRef()
  const flashRef    = useRef()
  const [shattered, setShattered] = useState(false)

  /* Stable particle data */
  const particles = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => ({
      x: (i * 47 + 11) % 100,
      y: (i * 61 + 23) % 100,
      size: (i % 3) + 1.5,
      opacity: 0.08 + (i % 5) * 0.06,
      dur: 3 + (i % 4),
      del: (i % 5) * 0.4,
    })), [])

  /* Entrance: WhatsApp card floats in */
  useGSAP(() => {
    const card = waCardRef.current
    const hint = waLayerRef.current?.querySelector('.wa-hint')
    gsap.from(card, { opacity: 0, y: 30, scale: 0.92, duration: 1, ease: 'power3.out', delay: 0.4 })
    if (hint) {
      gsap.from(hint, { opacity: 0, y: 8, duration: 0.6, delay: 1.6, ease: 'power2.out' })
      gsap.to(hint, { opacity: 0.25, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.2 })
    }
  }, { scope: sectionRef })

  const triggerShatter = () => {
    if (shattered) return
    setShattered(true)

    const tl = gsap.timeline()

    /* 1 — Draw crack lines fast */
    crackSvgRef.current.querySelectorAll('path').forEach((p, i) => {
      const len = p.getTotalLength ? p.getTotalLength() : 200
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 })
      tl.to(p, { strokeDashoffset: 0, duration: 0.1, ease: 'none' }, i * 0.018)
    })

    /* 2 — Impact flash */
    tl.to(flashRef.current, { opacity: 0.7, duration: 0.04 }, 0.14)
    tl.to(flashRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' }, 0.18)

    /* 3 — WA card micro-shake */
    tl.to(waCardRef.current, { x: -6, duration: 0.04, ease: 'none' }, 0.12)
    tl.to(waCardRef.current, { x: 8,  duration: 0.04, ease: 'none' }, 0.16)
    tl.to(waCardRef.current, { x: 0,  duration: 0.04, ease: 'none' }, 0.20)

    /* 4 — Shards fly apart */
    shardsRef.current.querySelectorAll('.shard').forEach((el, i) => {
      const d = SHARDS[i]
      tl.to(el, {
        x: d.tx, y: d.ty,
        rotation: d.rot,
        scale: 0.85,
        filter: `blur(${d.blur}px) brightness(1.8)`,
        opacity: 0,
        duration: 0.65 + (i % 3) * 0.08,
        ease: 'power3.in',
      }, 0.18 + i * 0.022)
    })

    /* 5 — WA layer fades out */
    tl.to(waLayerRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.3)

    /* 6 — Fade crack lines */
    tl.to(crackSvgRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.52)

    /* 7 — Reveal LinkedIn */
    tl.to(liLayerRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.58)
    const liLines = liLayerRef.current.querySelectorAll('.li-line')
    const liSub   = liLayerRef.current.querySelector('.li-sub')
    const liCta   = liLayerRef.current.querySelector('.li-cta')
    const liCard  = liLayerRef.current.querySelector('.li-card')
    gsap.set([liLines, liSub, liCta, liCard], { opacity: 0, y: 40 })
    tl.to(liCard,  { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.65)
    tl.to(liLines, { opacity: 1, y: 0, stagger: 0.09, duration: 0.8, ease: 'power4.out' }, 0.75)
    tl.to(liSub,   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.95)
    tl.to(liCta,   { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.05)
  }

  /* Mobile: tap to trigger */
  const handleTap = () => triggerShatter()

  return (
    <section
      ref={sectionRef}
      onMouseEnter={triggerShatter}
      onClick={handleTap}
      style={{
        height: '100svh',
        position: 'relative',
        overflow: 'hidden',
        background: '#060606',
        paddingTop: 28,
        cursor: shattered ? 'default' : 'crosshair',
      }}
    >

      {/* ══ LAYER A: LinkedIn reveal (underneath everything) ══ */}
      <div
        ref={liLayerRef}
        style={{ position: 'absolute', inset: 0, opacity: 0, zIndex: 1 }}
      >
        {/* 3D scene bg */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.65 }}>
          <Suspense fallback={null}><Day01Scene /></Suspense>
        </div>
        {/* Blue neon glow */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 40%, rgba(0,119,181,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,6,6,0.15) 0%, transparent 25%, transparent 55%, rgba(6,6,6,1) 100%)', pointerEvents: 'none' }} />
        {/* Aqua accent glow */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '50%', height: '45%', background: 'radial-gradient(ellipse, rgba(0,212,255,0.09) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* LinkedIn content */}
        <div
          style={{
            position: 'absolute', inset: 0, zIndex: 5,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            maxWidth: 1400, margin: '0 auto', width: '100%',
            padding: 'clamp(72px,8vw,110px) clamp(24px,4vw,52px) clamp(36px,5vw,56px)',
          }}
        >
          {/* Top badge */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.16em', color: 'rgba(248,248,248,0.3)' }}>DAY 01 / 090</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#00D4FF', boxShadow: '0 0 10px #00D4FF', display: 'inline-block', animation: 'heroPulse 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em', color: '#00D4FF' }}>LINKEDIN — ACTIVE</span>
            </div>
          </div>

          {/* LinkedIn logo card + headline side by side */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'clamp(24px,4vw,56px)', flexWrap: 'wrap' }}>

            {/* LinkedIn logo */}
            <div
              className="li-card"
              style={{
                width: 'clamp(80px,10vw,130px)',
                height: 'clamp(80px,10vw,130px)',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #0A66C2 0%, #0077B5 60%, #00A0DC 100%)',
                boxShadow: '0 0 60px rgba(0,119,181,0.5), 0 0 120px rgba(0,119,181,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                position: 'relative',
              }}
            >
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="white">
                <path d={LI_PATH} />
              </svg>
              {/* Shine */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', borderRadius: '20px 20px 0 0', background: 'linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)', pointerEvents: 'none' }} />
            </div>

            {/* Headline text */}
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: 'rgba(0,212,255,0.6)', marginBottom: 16 }}>
                GOOD MORNING — STAY CONNECTED
              </div>
              {[
                { text: 'PLATFORMS', color: 'rgba(248,248,248,0.5)' },
                { text: 'GO DOWN.', color: '#f8f8f8' },
                { text: 'YOUR WORK', color: '#00D4FF' },
                { text: 'NEVER STOPS.', color: '#00D4FF' },
              ].map(({ text, color }, i) => (
                <div key={i} style={{ overflow: 'hidden', lineHeight: 0.88 }}>
                  <div className="li-line" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(36px,7vw,106px)', letterSpacing: '-0.03em', color, display: 'block' }}>
                    {text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
            <p className="li-sub" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(13px,1.4vw,16px)', lineHeight: 1.65, color: 'rgba(248,248,248,0.38)', maxWidth: 380, margin: 0 }}>
              Stay connected. Keep building. Keep growing.
            </p>
            <a
              className="li-cta"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em',
                color: '#000', background: '#00D4FF',
                padding: '10px 24px', textDecoration: 'none', fontWeight: 600,
                whiteSpace: 'nowrap',
              }}
            >
              LET'S CONNECT ON LINKEDIN →
            </a>
          </div>
        </div>
      </div>

      {/* ══ LAYER B: WhatsApp glass interface ══ */}
      <div
        ref={waLayerRef}
        style={{
          position: 'absolute', inset: 0, zIndex: 10,
          background: 'radial-gradient(ellipse 70% 70% at 50% 46%, rgba(6,20,8,0.95) 0%, #030806 100%)',
          display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Floating particles */}
        {particles.map((p, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            borderRadius: '50%',
            background: `rgba(37,211,102,${p.opacity})`,
            animation: `waFloat ${p.dur}s ease-in-out ${p.del}s infinite alternate`,
            pointerEvents: 'none',
          }} />
        ))}

        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: 'clamp(72px,8vw,110px) clamp(24px,4vw,52px) 0', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.16em', color: 'rgba(248,248,248,0.2)' }}>DAY 01 / 090</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,70,70,0.9)', display: 'inline-block', boxShadow: '0 0 10px rgba(255,70,70,0.6)', animation: 'heroPulse 1.4s ease-in-out infinite' }} />
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em', color: 'rgba(255,80,80,0.55)' }}>WHATSAPP — SERVER DOWN</span>
          </div>
        </div>

        {/* Center: WhatsApp logo card */}
        <div
          ref={waCardRef}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 24, padding: '0 24px',
          }}
        >
          {/* Time stamp */}
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.22em', color: 'rgba(255,80,80,0.4)', marginBottom: 8 }}>
            09:17 AM — DEC 14, 2026
          </div>

          {/* Glass logo orb */}
          <div style={{ position: 'relative' }}>
            {/* Outer glow rings */}
            <div style={{ position: 'absolute', inset: -28, borderRadius: '50%', border: '1px solid rgba(37,211,102,0.08)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: -14, borderRadius: '50%', border: '1px solid rgba(37,211,102,0.14)', pointerEvents: 'none' }} />

            {/* Main glass orb */}
            <div style={{
              width: 'clamp(140px, 20vw, 220px)',
              height: 'clamp(140px, 20vw, 220px)',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 32%, rgba(37,211,102,0.32) 0%, rgba(10,30,12,0.9) 55%, rgba(4,14,6,0.98) 100%)',
              border: '1.5px solid rgba(37,211,102,0.35)',
              boxShadow: '0 0 60px rgba(37,211,102,0.18), 0 0 120px rgba(37,211,102,0.07), inset 0 2px 0 rgba(255,255,255,0.18), inset 0 -4px 20px rgba(0,0,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* Glass specular highlight */}
              <div style={{ position: 'absolute', top: '8%', left: '14%', width: '36%', height: '24%', borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.22) 0%, transparent 100%)', transform: 'rotate(-20deg)', pointerEvents: 'none' }} />
              {/* WA phone icon */}
              <svg width="46%" height="46%" viewBox="0 0 24 24" fill="rgba(37,211,102,0.95)">
                <path d={WA_PATH} />
              </svg>
            </div>
          </div>

          {/* Story text */}
          <div style={{ textAlign: 'center', maxWidth: 480 }}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: 'clamp(18px, 2.5vw, 28px)', letterSpacing: '-0.02em', color: 'rgba(248,248,248,0.65)', lineHeight: 1.3, marginBottom: 12 }}>
              Just another day.
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(20px, 3vw, 36px)', letterSpacing: '-0.03em', color: 'rgba(255,80,80,0.75)', lineHeight: 1.2 }}>
              Until WhatsApp decided to go down.
            </div>
          </div>

          {/* Error status strip */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '8px 18px',
            border: '1px solid rgba(255,80,80,0.18)',
            background: 'rgba(255,80,80,0.04)',
          }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1, 0.4, 0.15].map((o, i) => (
                <div key={i} style={{ width: 22, height: 2, background: `rgba(255,80,80,${o})` }} />
              ))}
            </div>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,80,80,0.5)' }}>
              MESSAGES UNDELIVERED — RETRYING
            </span>
          </div>

          {/* Hint */}
          <div className="wa-hint" style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <div style={{ width: 24, height: 1, background: 'rgba(37,211,102,0.2)' }} />
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(37,211,102,0.4)' }}>HOVER / TAP TO BREAK FREE</span>
            <div style={{ width: 24, height: 1, background: 'rgba(37,211,102,0.2)' }} />
          </div>

          {/* The day started differently */}
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(248,248,248,0.2)', letterSpacing: '0.02em', marginTop: -8 }}>
            The day started differently.
          </div>
        </div>
      </div>

      {/* ══ LAYER C: 18 glass shards (fly apart on shatter) ══ */}
      <div ref={shardsRef} style={{ position: 'absolute', inset: 0, zIndex: 18, pointerEvents: 'none' }}>
        {SHARDS.map((s, i) => (
          <div
            key={i}
            className="shard"
            style={{
              position: 'absolute', inset: 0,
              clipPath: s.clip,
              background: `linear-gradient(
                ${135 + i * 12}deg,
                rgba(255,255,255,0.28) 0%,
                rgba(37,211,102,0.14) 25%,
                rgba(10,22,12,0.92) 55%,
                rgba(37,211,102,0.08) 100%
              )`,
              borderRight: '0.5px solid rgba(255,255,255,0.35)',
              backdropFilter: 'blur(1px)',
            }}
          />
        ))}
      </div>

      {/* ══ LAYER D: Crack SVG lines ══ */}
      <svg
        ref={crackSvgRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 22, opacity: 0 }}
      >
        {CRACKS.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="rgba(0,212,255,0.95)"
            strokeWidth="0.2"
            fill="none"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 2px rgba(0,212,255,1))' }}
          />
        ))}
      </svg>

      {/* ══ LAYER E: Impact flash ══ */}
      <div
        ref={flashRef}
        style={{ position: 'absolute', inset: 0, zIndex: 25, background: 'white', opacity: 0, pointerEvents: 'none' }}
      />

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.2; }
        }
        @keyframes waFloat {
          from { transform: translateY(0px); }
          to   { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   OBSERVATION SECTION — split screen concept
───────────────────────────────────────────────── */
function ObservationSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.obs-reveal'), {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
      gsap.from(ref.current.querySelector('.obs-divider'), {
        scaleY: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        transformOrigin: 'top',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(52px, 7vw, 100px) 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: '#080808',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background watermark */}
      <div
        style={{
          position: 'absolute',
          right: -40,
          bottom: -40,
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(120px, 20vw, 280px)',
          lineHeight: 1,
          letterSpacing: '-0.06em',
          color: 'rgba(255,255,255,0.018)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        02
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(24px, 4vw, 48px)', position: 'relative', zIndex: 1 }}>
        {/* Section eyebrow */}
        <div
          className="obs-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(248,248,248,0.2)',
            marginBottom: 36,
          }}
        >
          02 — THE OBSERVATION
        </div>

        {/* Big headline */}
        <h2
          className="obs-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(28px, 5vw, 72px)',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: '#f8f8f8',
            margin: '0 0 clamp(40px, 6vw, 72px)',
            maxWidth: 760,
          }}
        >
          A SERVER CAN GO DOWN.{' '}
          <span style={{ color: '#00D4FF' }}>IDEAS DON'T.</span>
        </h2>

        {/* Split screen grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1px 1fr',
            gap: 0,
            alignItems: 'stretch',
          }}
        >
          {/* Left — Offline / Broken */}
          <div className="obs-reveal" style={{ paddingRight: 'clamp(24px, 4vw, 56px)', paddingBottom: 8 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'rgba(255,100,100,0.5)',
                  boxShadow: '0 0 10px rgba(255,80,80,0.4)',
                }}
              />
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(255,100,100,0.5)',
                }}
              >
                PLATFORM — OFFLINE
              </span>
            </div>

            {/* Broken interface mockup */}
            <div
              style={{
                background: '#0d0d0d',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: 'clamp(20px, 3vw, 32px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Crack overlay */}
              <svg
                viewBox="0 0 100 60"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.3, pointerEvents: 'none' }}
              >
                <path d="M 30 0 L 45 25 L 20 40 L 50 60" stroke="rgba(255,80,80,0.5)" strokeWidth="0.4" fill="none" />
                <path d="M 70 0 L 55 20 L 80 50" stroke="rgba(255,80,80,0.4)" strokeWidth="0.3" fill="none" />
                <path d="M 45 25 L 65 35" stroke="rgba(255,80,80,0.3)" strokeWidth="0.3" fill="none" />
              </svg>
              {/* Fake message lines */}
              {[1, 0.4, 0.7, 0.3, 0.6].map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 8,
                    background: `rgba(255,255,255,0.05)`,
                    marginBottom: 10,
                    width: `${w * 100}%`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(90deg, transparent, rgba(255,80,80,0.08), transparent)',
                      animation: `shimmer ${1.5 + i * 0.3}s ease infinite`,
                    }}
                  />
                </div>
              ))}
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.12em',
                  color: 'rgba(255,100,100,0.4)',
                  marginTop: 16,
                }}
              >
                CONNECTION FAILED — RETRY?
              </div>
            </div>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                lineHeight: 1.75,
                color: 'rgba(248,248,248,0.4)',
                margin: 'clamp(20px, 3vw, 28px) 0 0',
              }}
            >
              WhatsApp was unavailable for around 3–4 hours due to a server disruption. A reminder that our digital lives depend on platforms — but our creativity doesn't have to.
            </p>
          </div>

          {/* Center divider */}
          <div
            className="obs-divider"
            style={{
              width: 1,
              background: 'rgba(255,255,255,0.07)',
              margin: '0 clamp(24px, 4vw, 48px)',
            }}
          />

          {/* Right — Active / Creating */}
          <div className="obs-reveal" style={{ paddingLeft: 'clamp(24px, 4vw, 56px)', paddingBottom: 8 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#00D4FF',
                  boxShadow: '0 0 10px rgba(0,212,255,0.6)',
                  animation: 'heroPulse 2s ease-in-out infinite',
                }}
              />
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color: 'rgba(0,212,255,0.7)',
                }}
              >
                CREATOR — ACTIVE
              </span>
            </div>

            {/* Active workspace mockup */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.06) 0%, #0d0d0d 60%)',
                border: '1px solid rgba(0,212,255,0.12)',
                padding: 'clamp(20px, 3vw, 32px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Code lines */}
              {[
                { w: '85%', color: 'rgba(0,212,255,0.3)' },
                { w: '60%', color: 'rgba(248,248,248,0.08)' },
                { w: '75%', color: 'rgba(0,212,255,0.2)' },
                { w: '45%', color: 'rgba(248,248,248,0.06)' },
                { w: '90%', color: 'rgba(0,212,255,0.25)' },
              ].map(({ w, color }, i) => (
                <div
                  key={i}
                  style={{
                    height: 8,
                    background: color,
                    marginBottom: 10,
                    width: w,
                  }}
                />
              ))}
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.12em',
                  color: '#00D4FF',
                  opacity: 0.7,
                  marginTop: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    width: 4,
                    height: 10,
                    background: '#00D4FF',
                    display: 'inline-block',
                    animation: 'blink 1s step-end infinite',
                  }}
                />
                BUILDING DAY 01...
              </div>
            </div>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                lineHeight: 1.75,
                color: 'rgba(248,248,248,0.4)',
                margin: 'clamp(20px, 3vw, 28px) 0 0',
              }}
            >
              I wasn't waiting for WhatsApp to come back. I was busy building something — the first of 90 digital experiences, each one a different question, a different perspective.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   CHALLENGE SECTION — 90 × 90 × 90
───────────────────────────────────────────────── */
function ChallengeSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.chal-item'), {
        x: -40,
        opacity: 0,
        stagger: 0.18,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
      gsap.from(ref.current.querySelectorAll('.chal-line'), {
        scaleX: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: 'power3.inOut',
        transformOrigin: 'left',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(52px, 7vw, 100px) 0',
        background: '#050505',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Section label */}
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
        }}
      >
        <div
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(248,248,248,0.2)',
            marginBottom: 40,
          }}
        >
          03 — THE CHALLENGE
        </div>

        {[
          { num: '90', label: 'DAYS', desc: 'Starting Dec 14, 2026', accent: false },
          { num: '90', label: 'WEBSITES', desc: 'One unique experience daily', accent: false },
          { num: '90', label: 'PERSPECTIVES', desc: 'On creativity, tech & life', accent: true },
        ].map(({ num, label, desc, accent }) => (
          <div key={label}>
            <div
              className="chal-item"
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 'clamp(16px, 3vw, 48px)',
                padding: 'clamp(16px, 2.5vw, 28px) 0',
              }}
            >
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(64px, 12vw, 160px)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.04em',
                  color: accent ? '#00D4FF' : '#f8f8f8',
                  minWidth: 'clamp(90px, 18vw, 230px)',
                }}
              >
                {num}
              </span>
              <div>
                <span
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontWeight: 500,
                    fontSize: 'clamp(18px, 3vw, 44px)',
                    letterSpacing: '0.02em',
                    color: accent ? '#00D4FF' : 'rgba(248,248,248,0.6)',
                    display: 'block',
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 13,
                    color: 'rgba(248,248,248,0.2)',
                    letterSpacing: 0,
                  }}
                >
                  {desc}
                </span>
              </div>
            </div>
            <div className="chal-line" style={{ height: 1, background: 'rgba(255,255,255,0.07)' }} />
          </div>
        ))}

        {/* Category tags */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            marginTop: 40,
          }}
        >
          {['CREATIVE DESIGN', '3D EXPERIENCES', 'AI & TECH', 'BUSINESS', 'LEADERSHIP', 'PSYCHOLOGY', 'PRODUCT THINKING'].map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 9,
                letterSpacing: '0.14em',
                color: 'rgba(248,248,248,0.25)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '5px 12px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   PERSPECTIVE SECTION — 3 thoughts
───────────────────────────────────────────────── */
function PerspectiveSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.persp-reveal'), {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    },
    { scope: ref },
  )

  const thoughts = [
    {
      num: '—01',
      title: 'On starting',
      body: "Waiting for the right conditions is a strategy for never starting. The right moment is always some version of now.",
    },
    {
      num: '—02',
      title: 'On consistency',
      body: "90 days isn't a sprint. It's a commitment to showing up even when nothing feels ready, inspired, or finished.",
    },
    {
      num: '—03',
      title: 'On expression',
      body: "Technology should communicate ideas, not just execute functions. Every decision — font, color, motion — is a form of speech.",
    },
  ]

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(52px, 7vw, 100px) 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: '#080808',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(24px, 4vw, 48px)' }}>
        <div
          className="persp-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(248,248,248,0.2)',
            marginBottom: 44,
          }}
        >
          04 — THREE THINGS I KNOW ON DAY ONE
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 1 }}>
          {thoughts.map((t) => (
            <div
              key={t.num}
              className="persp-reveal"
              style={{
                padding: '32px 32px 32px 0',
                borderRight: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  color: '#00D4FF',
                  marginBottom: 16,
                }}
              >
                {t.num}
              </div>
              <h3
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 600,
                  fontSize: 18,
                  letterSpacing: '-0.01em',
                  color: '#f8f8f8',
                  margin: '0 0 12px',
                }}
              >
                {t.title}
              </h3>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  lineHeight: 1.75,
                  color: 'rgba(248,248,248,0.45)',
                  margin: 0,
                }}
              >
                {t.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   LINKEDIN CTA SECTION
───────────────────────────────────────────────── */
function LinkedInSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.li-reveal'), {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(52px, 7vw, 100px) 0',
        background: '#060606',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background aqua glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70%',
          height: '70%',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(24px, 4vw, 48px)', position: 'relative', zIndex: 1 }}>
        <div
          className="li-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(248,248,248,0.2)',
            marginBottom: 32,
          }}
        >
          05 — FOLLOW THE JOURNEY
        </div>

        {/* Big statement */}
        <div
          className="li-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(32px, 6vw, 88px)',
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
            color: '#f8f8f8',
            marginBottom: 'clamp(32px, 5vw, 56px)',
            maxWidth: 800,
          }}
        >
          I'M NOT OFFLINE.{' '}
          <span style={{ color: '#00D4FF' }}>I'M JUST CREATING.</span>
        </div>

        {/* Two-column: text + card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(32px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          {/* Left text */}
          <div className="li-reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                lineHeight: 1.75,
                color: 'rgba(248,248,248,0.5)',
                margin: 0,
              }}
            >
              WhatsApp might be quiet, but you'll find me active on LinkedIn — sharing every experiment, creative process, idea, failure and learning from this 90-day challenge.
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                lineHeight: 1.75,
                color: 'rgba(248,248,248,0.5)',
                margin: 0,
              }}
            >
              Day 01 is live. 89 more to go. If you want to see what consistent creativity can build — this is the place to be.
            </p>
            {/* CTA chips */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <a
                href="https://linkedin.com/in/rajnandani"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  color: '#000',
                  background: '#00D4FF',
                  padding: '10px 24px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                FOLLOW ON LINKEDIN →
              </a>
              <Link
                to="/"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  color: 'rgba(248,248,248,0.4)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '10px 24px',
                  textDecoration: 'none',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#f8f8f8'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(248,248,248,0.4)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                }}
              >
                SEE ALL 90 DAYS
              </Link>
            </div>
          </div>

          {/* Right LinkedIn card */}
          <div
            className="li-reveal"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(0,212,255,0.03) 60%, transparent 100%)',
              border: '1px solid rgba(0,212,255,0.18)',
              padding: 'clamp(24px, 3.5vw, 40px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* LinkedIn wordmark */}
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'rgba(0,212,255,0.6)',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#00D4FF',
                  boxShadow: '0 0 8px #00D4FF',
                  animation: 'heroPulse 2s ease-in-out infinite',
                  display: 'inline-block',
                }}
              />
              LINKEDIN — ACTIVE
            </div>

            <blockquote
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(16px, 2vw, 22px)',
                lineHeight: 1.4,
                letterSpacing: '-0.01em',
                color: 'rgba(248,248,248,0.85)',
                margin: '0 0 20px',
                borderLeft: '2px solid #00D4FF',
                paddingLeft: 16,
              }}
            >
              "Day 01 starts today. 89 more to go. Let's see what 90 days of consistent creativity can build."
            </blockquote>

            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.14em',
                color: 'rgba(248,248,248,0.25)',
              }}
            >
              — RAJ NANDANI · DEC 14 2026
            </div>

            {/* Corner decoration */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 60,
                height: 60,
                background: 'linear-gradient(225deg, rgba(0,212,255,0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   CLOSING SECTION
───────────────────────────────────────────────── */
function ClosingSection() {
  const ref = useRef()

  useGSAP(
    () => {
      const lines = ref.current.querySelectorAll('.close-line')
      const sub = ref.current.querySelector('.close-sub')

      gsap.from(lines, {
        y: 80,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
      gsap.from(sub, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 65%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        minHeight: '90svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(72px, 10vw, 140px) 0',
        background: '#060606',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70%',
          height: '70%',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: 32 }}>
          {['THIS IS', 'ONLY', 'DAY ONE.'].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden', lineHeight: 0.95 }}>
              <div
                className="close-line"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(60px, 13vw, 180px)',
                  letterSpacing: '-0.04em',
                  color: i === 2 ? '#00D4FF' : '#f8f8f8',
                  display: 'block',
                }}
              >
                {line}
              </div>
            </div>
          ))}
        </div>

        <p
          className="close-sub"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(14px, 1.5vw, 17px)',
            lineHeight: 1.7,
            color: 'rgba(248,248,248,0.4)',
            maxWidth: 420,
          }}
        >
          89 days remain. 89 more ideas. 89 more digital experiences, each one different, each one honest, each one a little closer to understanding what I think.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   DAY NAVIGATION
───────────────────────────────────────────────── */
function DayNavigation() {
  return (
    <div
      style={{
        padding: 'clamp(32px, 4vw, 48px) 0',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 11,
            letterSpacing: '0.14em',
            color: 'rgba(248,248,248,0.4)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.target.style.color = '#f8f8f8')}
          onMouseLeave={(e) => (e.target.style.color = 'rgba(248,248,248,0.4)')}
        >
          ← BACK TO ARCHIVE
        </Link>

        <span
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 11,
            letterSpacing: '0.14em',
            color: 'rgba(248,248,248,0.2)',
          }}
        >
          DAY 01 / 090
        </span>

        {nextDay && (
          <div
            style={{
              textAlign: 'right',
              color: 'rgba(248,248,248,0.25)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.14em',
            }}
          >
            <div style={{ marginBottom: 4 }}>DAY {nextDay.day} — UPCOMING</div>
            <div
              style={{
                fontSize: 13,
                color: 'rgba(248,248,248,0.15)',
                letterSpacing: 0,
              }}
            >
              {nextDay.shortTitle || nextDay.title}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────────────── */
export default function Day01() {
  return (
    <div style={{ background: '#060606', minHeight: '100svh' }}>
      <TopTicker />
      <HeroSection />
      <ObservationSection />
      <ChallengeSection />
      <PerspectiveSection />
      <LinkedInSection />
      <ClosingSection />
      <DayNavigation />
    </div>
  )
}
