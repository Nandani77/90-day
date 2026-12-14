import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useRef } from 'react'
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
   GLASS SHATTER SVG overlay
───────────────────────────────────────────────── */
function GlassShatter() {
  /* Crack lines radiating from bottom-center */
  const cracks = [
    'M 50 100 L 20 65',
    'M 50 100 L 8 55',
    'M 50 100 L 35 40',
    'M 50 100 L 55 30',
    'M 50 100 L 70 50',
    'M 50 100 L 85 42',
    'M 50 100 L 92 68',
    'M 50 100 L 15 80',
    'M 20 65 L 5 42',
    'M 20 65 L 28 48',
    'M 35 40 L 22 20',
    'M 55 30 L 48 10',
    'M 55 30 L 72 18',
    'M 70 50 L 88 28',
    'M 85 42 L 78 20',
    'M 8 55 L 0 35',
    'M 92 68 L 100 50',
  ]

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
        opacity: 0.35,
      }}
    >
      {cracks.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="rgba(0,212,255,0.6)"
          strokeWidth="0.18"
          fill="none"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 2px rgba(0,212,255,0.8))' }}
        />
      ))}
      {/* Shard fill accent */}
      <polygon
        points="50,100 35,40 55,30"
        fill="rgba(0,212,255,0.04)"
        stroke="none"
      />
      <polygon
        points="50,100 55,30 70,50"
        fill="rgba(0,212,255,0.03)"
        stroke="none"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef()

  useGSAP(
    () => {
      const lines = ref.current.querySelectorAll('.hero-line')
      const sub = ref.current.querySelector('.hero-sub')
      const badge = ref.current.querySelector('.day-badge')
      const shards = ref.current.querySelectorAll('path')

      gsap.set([lines, sub, badge], { opacity: 0 })
      gsap.set(lines, { y: 80 })
      gsap.set(sub, { y: 20 })
      gsap.set(shards, { opacity: 0, strokeDasharray: '200', strokeDashoffset: '200' })

      const tl = gsap.timeline({ delay: 0.5 })
      tl.to(badge, { opacity: 1, duration: 0.5, ease: 'power2.out' })
        .to(lines, { opacity: 1, y: 0, duration: 1.3, ease: 'power4.out', stagger: 0.1 }, '-=0.2')
        .to(sub, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to(
          shards,
          { opacity: 1, strokeDashoffset: 0, duration: 1.2, stagger: 0.04, ease: 'power2.inOut' },
          '-=0.8',
        )
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        height: '100svh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        background: '#060606',
        paddingTop: 28,
      }}
    >
      {/* 3D scene */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.7 }}>
        <Suspense fallback={null}>
          <Day01Scene />
        </Suspense>
      </div>

      {/* Glass shatter overlay */}
      <GlassShatter />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 55% 65% at 70% 50%, transparent 0%, rgba(6,6,6,0.65) 70%), linear-gradient(to bottom, rgba(6,6,6,0.3) 0%, transparent 30%, transparent 50%, rgba(6,6,6,1) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Aqua glow bottom-left */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '-20%',
          width: '60%',
          height: '45%',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.09) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 1400,
          margin: '0 auto',
          padding: 'clamp(80px, 8vw, 120px) clamp(24px, 4vw, 48px) clamp(40px, 5vw, 64px)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Badge row */}
        <div
          className="day-badge"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}
        >
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.16em',
              color: 'rgba(248,248,248,0.3)',
            }}
          >
            DAY 01 / 090
          </span>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.14em',
              color: '#00D4FF',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                background: '#00D4FF',
                display: 'inline-block',
                boxShadow: '0 0 8px #00D4FF',
                animation: 'heroPulse 2s ease-in-out infinite',
              }}
            />
            CREATIVITY
          </span>
        </div>

        {/* Main title */}
        <div>
          {[
            { text: 'WHEN THE', color: '#f8f8f8' },
            { text: 'WORLD GOES', color: '#f8f8f8' },
            { text: 'OFFLINE,', color: 'rgba(248,248,248,0.5)' },
            { text: 'CREATIVITY', color: '#00D4FF' },
            { text: 'STAYS ONLINE.', color: '#00D4FF' },
          ].map(({ text, color }, i) => (
            <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
              <div
                className="hero-line"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(36px, 7.5vw, 110px)',
                  letterSpacing: '-0.03em',
                  color,
                  display: 'block',
                }}
              >
                {text}
              </div>
            </div>
          ))}
        </div>

        {/* Meta bottom bar */}
        <div
          className="hero-sub"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(13px, 1.4vw, 16px)',
              lineHeight: 1.65,
              color: 'rgba(248,248,248,0.38)',
              maxWidth: 380,
              margin: 0,
            }}
          >
            WhatsApp went quiet for a few hours. My ideas didn't. So I started something.
          </p>
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.14em',
              color: 'rgba(248,248,248,0.2)',
            }}
          >
            {day.date}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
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
