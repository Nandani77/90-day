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

/* ── Cinematic title reveal ──────────────────────── */

function HeroTitle({ children, delay = 0 }) {
  return (
    <div
      style={{ overflow: 'hidden', lineHeight: 0.95 }}
      className="reveal-wrap"
    >
      <div
        className="reveal-inner"
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(48px, 10vw, 140px)',
          letterSpacing: '-0.03em',
          color: '#f8f8f8',
          display: 'block',
        }}
        data-delay={delay}
      >
        {children}
      </div>
    </div>
  )
}

/* ── Sections ───────────────────────────────────── */

function HeroSection() {
  const ref = useRef()

  useGSAP(
    () => {
      const inners = ref.current.querySelectorAll('.reveal-inner')
      const meta = ref.current.querySelector('.hero-meta')
      const badge = ref.current.querySelector('.day-badge')

      gsap.set([inners, meta, badge], { opacity: 0 })
      gsap.set(inners, { y: 80 })
      gsap.set(meta, { y: 20 })

      const tl = gsap.timeline({ delay: 0.4 })
      tl.to(badge, { opacity: 1, duration: 0.5, ease: 'power2.out' })
        .to(
          inners,
          { opacity: 1, y: 0, duration: 1.3, ease: 'power4.out', stagger: 0.1 },
          '-=0.2',
        )
        .to(meta, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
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
      }}
    >
      {/* 3D scene */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.75,
        }}
      >
        <Suspense fallback={null}>
          <Day01Scene />
        </Suspense>
      </div>

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 55% 65% at 70% 50%, transparent 0%, rgba(6,6,6,0.65) 70%), linear-gradient(to bottom, rgba(6,6,6,0.3) 0%, transparent 30%, transparent 55%, rgba(6,6,6,1) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Purple glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '-20%',
          width: '60%',
          height: '40%',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%)',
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
        {/* Badge */}
        <div
          className="day-badge"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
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
              }}
            />
            CREATIVITY
          </span>
        </div>

        {/* Main title */}
        <div>
          <HeroTitle delay={0}>WHATSAPP</HeroTitle>
          <HeroTitle delay={0.1}>IS QUIET.</HeroTitle>
          <div style={{ height: 'clamp(8px, 1.5vw, 20px)' }} />
          <HeroTitle delay={0.2}>
            <span style={{ color: '#00D4FF' }}>MY IDEAS</span>
          </HeroTitle>
          <HeroTitle delay={0.3}>
            <span style={{ color: '#00D4FF' }}>AREN'T.</span>
          </HeroTitle>
        </div>

        {/* Meta */}
        <div
          className="hero-meta"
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
              fontSize: 'clamp(14px, 1.5vw, 17px)',
              lineHeight: 1.65,
              color: 'rgba(248,248,248,0.4)',
              maxWidth: 380,
              margin: 0,
            }}
          >
            {day.description}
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
    </section>
  )
}

function ContextSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.ctx-reveal'), {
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
        padding: 'clamp(64px, 8vw, 120px) 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(32px, 5vw, 80px)',
            alignItems: 'start',
          }}
        >
          <div>
            <div
              className="ctx-reveal"
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'rgba(248,248,248,0.3)',
                marginBottom: 24,
              }}
            >
              THE STORY
            </div>
            <h2
              className="ctx-reveal"
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 52px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                color: '#f8f8f8',
                marginBottom: 0,
                margin: 0,
              }}
            >
              A PLATFORM WENT SILENT. A DECISION DIDN'T.
            </h2>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {[
              "Today, WhatsApp went quiet. A technical issue, an outage, or something in between — it doesn't matter which. What matters is what I noticed in that silence.",
              "Without the usual stream of messages, notifications, and noise, there was space. And in that space, I found a question: what would happen if I stopped waiting for the right moment and just started something?",
              "So I did. 90 days. 90 unique websites. 90 different perspectives on creativity, technology, business, leadership, and life.",
              "Each day will be a different question. A different visual language. A different way of thinking through something that matters to me.",
            ].map((para, i) => (
              <p
                key={i}
                className="ctx-reveal"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 15,
                  lineHeight: 1.75,
                  color: 'rgba(248,248,248,0.5)',
                  margin: 0,
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ChallengeSection() {
  const ref = useRef()

  useGSAP(
    () => {
      const items = ref.current.querySelectorAll('.chal-item')
      gsap.from(items, {
        x: -40,
        opacity: 0,
        stagger: 0.18,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
      // Animated line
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
        padding: 'clamp(80px, 10vw, 140px) 0',
        background: '#050505',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
        }}
      >
        {[
          { num: '90', label: 'DAYS', accent: false },
          { num: '90', label: 'IDEAS', accent: false },
          { num: '90', label: 'DIGITAL EXPERIENCES', accent: true },
        ].map(({ num, label, accent }) => (
          <div key={label}>
            <div
              className="chal-item"
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 'clamp(16px, 3vw, 48px)',
                padding: 'clamp(20px, 3vw, 36px) 0',
              }}
            >
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(72px, 14vw, 180px)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.04em',
                  color: accent ? '#00D4FF' : '#f8f8f8',
                  minWidth: 'clamp(100px, 20vw, 260px)',
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(18px, 3.5vw, 48px)',
                  letterSpacing: '0.02em',
                  color: accent ? '#00D4FF' : 'rgba(248,248,248,0.6)',
                }}
              >
                {label}
              </span>
            </div>
            <div
              className="chal-line"
              style={{
                height: 1,
                background: 'rgba(255,255,255,0.07)',
              }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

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
        padding: 'clamp(64px, 8vw, 120px) 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 clamp(24px, 4vw, 48px)',
        }}
      >
        <div
          className="persp-reveal"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 11,
            letterSpacing: '0.16em',
            color: 'rgba(248,248,248,0.3)',
            marginBottom: 48,
          }}
        >
          THREE THINGS I KNOW ON DAY ONE
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 1,
          }}
        >
          {thoughts.map((t) => (
            <div
              key={t.num}
              className="persp-reveal"
              style={{
                padding: '32px 32px 32px 0',
                paddingRight: 32,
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
                  marginBottom: 12,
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
        padding: 'clamp(80px, 10vw, 140px) 0',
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

        {nextDay ? (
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
                letterSpacing: '0',
              }}
            >
              {nextDay.shortTitle}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default function Day01() {
  return (
    <div style={{ background: '#060606', minHeight: '100svh' }}>
      <HeroSection />
      <ContextSection />
      <ChallengeSection />
      <PerspectiveSection />
      <ClosingSection />
      <DayNavigation />
      {/* Signature */}
      <div
        style={{
          padding: 'clamp(32px, 4vw, 48px) 0',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: '0 auto',
            padding: '0 clamp(24px, 4vw, 48px)',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 11,
            letterSpacing: '0.16em',
            color: 'rgba(248,248,248,0.15)',
          }}
        >
          RAJ NANDANI® — 90 DAYS OF DIGITAL CREATIVITY — DEC 14 2026
        </div>
      </div>
    </div>
  )
}
