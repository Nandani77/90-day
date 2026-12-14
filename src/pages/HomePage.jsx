import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import ArchiveCard from '../components/ArchiveCard.jsx'
import Footer from '../components/Footer.jsx'
import { CATEGORIES, days } from '../data/days.js'

gsap.registerPlugin(ScrollTrigger)

const HomeScene = lazy(() => import('../scenes/HomeScene.jsx'))

function HeroSection() {
  const containerRef = useRef()

  useGSAP(
    () => {
      const lines = containerRef.current.querySelectorAll('.hero-line')
      const sub = containerRef.current.querySelector('.hero-sub')
      const counter = containerRef.current.querySelector('.hero-counter')
      const scroll = containerRef.current.querySelector('.hero-scroll')

      gsap.set([lines, sub, counter, scroll], { opacity: 0 })
      gsap.set(lines, { y: 60 })
      gsap.set(sub, { y: 20 })
      gsap.set(counter, { y: 10 })

      const tl = gsap.timeline({ delay: 0.3 })
      tl.to(counter, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .to(lines, { opacity: 1, y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, '-=0.3')
        .to(sub, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to(scroll, { opacity: 1, duration: 0.6 }, '-=0.4')
    },
    { scope: containerRef },
  )

  return (
    <section
      ref={containerRef}
      style={{
        height: '100svh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: '#060606',
      }}
    >
      {/* 3D Background */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.65 }}>
        <Suspense fallback={null}>
          <HomeScene />
        </Suspense>
      </div>

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 55% 65% at 65% 45%, transparent 0%, rgba(6,6,6,0.5) 65%), linear-gradient(to bottom, rgba(6,6,6,0.2) 0%, transparent 20%, transparent 48%, rgba(6,6,6,0.98) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Aqua ambient glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '55%',
          height: '45%',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        className="container-wide"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          paddingTop: 100,
          paddingBottom: 48,
        }}
      >
        {/* Top bar: LinkedIn badge + counter */}
        <div
          className="hero-counter"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'auto',
          }}
        >
          <a
            href="https://www.linkedin.com/in/raj-nandani-819898200/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 16px',
              borderRadius: 100,
              border: '1px solid rgba(0,212,255,0.3)',
              background: 'rgba(0,212,255,0.08)',
              color: '#00D4FF',
              textDecoration: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.1em',
              backdropFilter: 'blur(12px)',
              transition: 'background 0.2s, border-color 0.2s',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#00D4FF',
                boxShadow: '0 0 8px #00D4FF',
                animation: 'aquaPulse 2s ease-in-out infinite',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            ACTIVE ON LINKEDIN ↗
          </a>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.16em',
              color: 'rgba(248,248,248,0.25)',
            }}
          >
            001 / 090
          </span>
        </div>

        {/* Main heading */}
        <div style={{ marginBottom: 24 }}>
          {[
            { text: '90 DAYS.', aqua: false },
            { text: '90 DIFFERENT', muted: true },
            { text: 'PERSPECTIVES.', aqua: true },
          ].map(({ text, aqua, muted }, i) => (
            <div
              key={i}
              className="hero-line"
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(52px, 10vw, 144px)',
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                color: aqua ? '#00D4FF' : muted ? 'rgba(248,248,248,0.55)' : '#f8f8f8',
                textShadow: aqua ? '0 0 60px rgba(0,212,255,0.3)' : 'none',
              }}
            >
              {text}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div
          className="hero-sub"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: 'rgba(248,248,248,0.25)',
            }}
          >
            PROGRESS
          </span>
          <div
            style={{
              flex: 1,
              maxWidth: 220,
              height: 1,
              background: 'rgba(255,255,255,0.08)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                width: '1.1%',
                background: 'linear-gradient(to right, #00D4FF, #00FFEE)',
                boxShadow: '0 0 10px #00D4FF',
              }}
            />
          </div>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: '#00D4FF',
            }}
          >
            01 / 90
          </span>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(14px, 1.5vw, 17px)',
                lineHeight: 1.6,
                color: 'rgba(248,248,248,0.45)',
                maxWidth: 400,
                margin: '0 0 8px',
              }}
            >
              One idea every day. Transformed into a digital experience.
            </p>
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 11,
                letterSpacing: '0.12em',
                color: 'rgba(248,248,248,0.2)',
                margin: 0,
              }}
            >
              CREATIVITY · TECHNOLOGY · BUSINESS · HUMAN THINKING
            </p>
          </div>
          <div
            className="hero-scroll"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              color: 'rgba(248,248,248,0.25)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.16em',
              paddingBottom: 4,
            }}
          >
            <div
              style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(to bottom, #00D4FF, rgba(255,255,255,0.1))',
                animation: 'scrollPulse 2s ease-in-out infinite',
              }}
            />
            <span>SCROLL</span>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          overflow: 'hidden',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          height: 36,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            animation: 'ticker 24s linear infinite',
          }}
        >
          {[...Array(2)].map((_, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.16em',
                color: 'rgba(248,248,248,0.2)',
              }}
            >
              RAJ NANDANI® &nbsp;&nbsp;—&nbsp;&nbsp; 90 DAYS OF DIGITAL CREATIVITY
              &nbsp;&nbsp;—&nbsp;&nbsp; CONNECT: linkedin.com/in/raj-nandani-819898200
              &nbsp;&nbsp;—&nbsp;&nbsp; DAY 01: THE DAY I STARTED &nbsp;&nbsp;—&nbsp;&nbsp;
              ONE IDEA EVERY DAY &nbsp;&nbsp;—&nbsp;&nbsp; TRANSFORMED INTO A DIGITAL
              EXPERIENCE &nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.7); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); }
        }
        @keyframes aquaPulse {
          0%, 100% { opacity: 0.5; box-shadow: 0 0 4px #00D4FF; }
          50% { opacity: 1; box-shadow: 0 0 12px #00D4FF; }
        }
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}

function IntroSection() {
  const ref = useRef()
  const daysRef = useRef()
  const ideasRef = useRef()
  const expRef = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.intro-cell'), {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 76%' },
      })

      /* Digit counter 0 → 90 */
      const counter = { val: 0 }
      gsap.to(counter, {
        val: 90,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 68%' },
        onUpdate() {
          const v = Math.round(counter.val)
          if (daysRef.current) daysRef.current.textContent = v
          if (ideasRef.current) ideasRef.current.textContent = v
          if (expRef.current) expRef.current.textContent = v
        },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        background: '#060606',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(44px, 5.5vw, 72px) 0',
      }}
    >
      {/* Subtle grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section eyebrow */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'rgba(248,248,248,0.2)',
            }}
          >
            01 — THE CHALLENGE
          </span>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: 'rgba(248,248,248,0.12)',
            }}
          >
            2026 — 2027
          </span>
        </div>

        {/* Bento grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 2,
          }}
        >
          {/* Cell 1 — 90 DAYS aqua */}
          <div
            className="intro-cell"
            style={{
              background:
                'linear-gradient(135deg, rgba(0,212,255,0.12) 0%, rgba(0,212,255,0.04) 60%, transparent 100%)',
              border: '1px solid rgba(0,212,255,0.15)',
              padding: 'clamp(24px, 3vw, 40px)',
              minHeight: 200,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Scanline sweep */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,212,255,0.06) 50%, transparent 100%)',
                backgroundSize: '100% 40px',
                animation: 'scanPass 4s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.18em',
                color: '#00D4FF',
                opacity: 0.8,
              }}
            >
              DAYS
            </span>
            <div>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(80px, 12vw, 160px)',
                  lineHeight: 0.85,
                  letterSpacing: '-0.05em',
                  color: '#00D4FF',
                }}
                ref={daysRef}
              >
                90
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  color: 'rgba(248,248,248,0.35)',
                  marginTop: 16,
                  lineHeight: 1.6,
                }}
              >
                One experience published every single day. No breaks.
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,212,255,0.14) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Cell 2 — 90 IDEAS outline */}
          <div
            className="intro-cell"
            style={{
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: 'clamp(24px, 3vw, 40px)',
              minHeight: 200,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.18em',
                color: 'rgba(248,248,248,0.25)',
              }}
            >
              IDEAS
            </span>
            <div>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(80px, 12vw, 160px)',
                  lineHeight: 0.85,
                  letterSpacing: '-0.05em',
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(248,248,248,0.35)',
                }}
                ref={ideasRef}
              >
                90
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  color: 'rgba(248,248,248,0.3)',
                  marginTop: 16,
                  lineHeight: 1.6,
                }}
              >
                Each one different. Each one honest. Each one worth making.
              </div>
            </div>
          </div>

          {/* Cell 3 — 90 EXPERIENCES ghost */}
          <div
            className="intro-cell dot-grid"
            style={{
              background: '#080808',
              border: '1px solid rgba(255,255,255,0.05)',
              padding: 'clamp(24px, 3vw, 40px)',
              minHeight: 200,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.18em',
                color: 'rgba(248,248,248,0.2)',
              }}
            >
              DIGITAL
            </span>
            <div>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(80px, 12vw, 160px)',
                  lineHeight: 0.85,
                  letterSpacing: '-0.05em',
                  color: 'rgba(248,248,248,0.06)',
                }}
                ref={expRef}
              >
                90
              </div>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: 'rgba(248,248,248,0.2)',
                  marginTop: 16,
                }}
              >
                EXPERIENCES
              </div>
            </div>
          </div>
        </div>

        {/* Category tag strip */}
        <div
          className="intro-cell"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            marginTop: 2,
            padding: '20px 0',
            display: 'flex',
            gap: 'clamp(12px, 2.5vw, 36px)',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          {[
            'CREATIVITY',
            'TECHNOLOGY',
            'DESIGN',
            'BUSINESS',
            'LEADERSHIP',
            'PHILOSOPHY',
            'AI & INNOVATION',
            'PRODUCT',
            'HUMAN THINKING',
            'UX',
          ].map((tag, i) => (
            <span
              key={tag}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.14em',
                color: i === 0 ? '#00D4FF' : 'rgba(248,248,248,0.18)',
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

function MarqueeDivider() {
  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: '#040404',
        padding: '16px 0',
      }}
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          animation: 'marqueeScroll 32s linear infinite',
        }}
      >
        {[...Array(2)].map((_, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(28px, 5vw, 56px)',
              letterSpacing: '-0.02em',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.08)',
            }}
          >
            CREATIVITY &nbsp;×&nbsp; TECHNOLOGY &nbsp;×&nbsp; DESIGN &nbsp;×&nbsp; BUSINESS
            &nbsp;×&nbsp; LEADERSHIP &nbsp;×&nbsp; PHILOSOPHY &nbsp;×&nbsp; AI &amp;
            INNOVATION &nbsp;×&nbsp; PRODUCT &nbsp;×&nbsp; HUMAN THINKING &nbsp;×&nbsp; UX
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        ))}
      </div>
    </div>
  )
}

const PAGE_SIZE = 9

function ArchiveGrid({ days: list, page }) {
  const [hoveredId, setHoveredId] = useState(null)
  const start = (page - 1) * PAGE_SIZE
  const slice = list.slice(start, start + PAGE_SIZE)

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 420px), 1fr))',
        gap: 16,
      }}
    >
      {slice.map((day) => (
        <ArchiveCard
          key={day.id}
          day={day}
          isActive={hoveredId === day.id}
          onHoverStart={() => setHoveredId(day.id)}
          onHoverEnd={() => setHoveredId(null)}
        />
      ))}
    </div>
  )
}

function ArchiveSection() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [page, setPage] = useState(1)
  const ref = useRef()

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return days.filter((d) => {
      const matchCat = activeCategory === 'ALL' || d.category === activeCategory
      if (!matchCat) return false
      if (!q) return true
      return (
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.day.includes(q)
      )
    })
  }, [search, activeCategory])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setPage(1)
  }

  const handleSearch = (val) => {
    setSearch(val)
    setPage(1)
  }

  useGSAP(
    () => {
      gsap.from(ref.current.querySelector('.archive-header'), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="archive"
      style={{ padding: 'clamp(44px, 5.5vw, 80px) 0' }}
    >
      <div className="container-wide">
        {/* Header */}
        <div
          className="archive-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 48,
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'rgba(248,248,248,0.3)',
                marginBottom: 10,
              }}
            >
              CREATIVE ARCHIVE
            </div>
            <h2
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(32px, 5vw, 64px)',
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#f8f8f8',
                margin: 0,
              }}
            >
              ALL 90 DAYS
            </h2>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', minWidth: 240 }}>
            <input
              type="text"
              placeholder="SEARCH..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 2,
                padding: '12px 16px 12px 40px',
                color: '#f8f8f8',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 11,
                letterSpacing: '0.12em',
                outline: 'none',
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = 'rgba(0,212,255,0.4)')
              }
              onBlur={(e) =>
                (e.target.style.borderColor = 'rgba(255,255,255,0.08)')
              }
            />
            <svg
              style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: 0.3,
                pointerEvents: 'none',
              }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f8f8f8"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
        </div>

        {/* Category filters */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              style={{
                background: activeCategory === cat ? '#00D4FF' : 'transparent',
                border:
                  activeCategory === cat
                    ? '1px solid #00D4FF'
                    : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 2,
                padding: '6px 14px',
                color: activeCategory === cat ? '#000' : 'rgba(248,248,248,0.4)',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.12em',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result count */}
        {(search || activeCategory !== 'ALL') && (
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.12em',
              color: 'rgba(248,248,248,0.3)',
              marginBottom: 28,
            }}
          >
            {filtered.length} {filtered.length === 1 ? 'RESULT' : 'RESULTS'}
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <>
            <ArchiveGrid days={filtered} page={page} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 48,
                  paddingTop: 32,
                  borderTop: '1px solid rgba(255,255,255,0.07)',
                  gap: 16,
                  flexWrap: 'wrap',
                }}
              >
                {/* Page counter */}
                <span
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 10,
                    letterSpacing: '0.16em',
                    color: 'rgba(248,248,248,0.25)',
                  }}
                >
                  PAGE {String(page).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
                </span>

                {/* Page buttons */}
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 2,
                      padding: '8px 18px',
                      color: page === 1 ? 'rgba(248,248,248,0.15)' : 'rgba(248,248,248,0.5)',
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 10,
                      letterSpacing: '0.12em',
                      cursor: page === 1 ? 'default' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      if (page !== 1) e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    }}
                  >
                    ← PREV
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      onClick={() => setPage(n)}
                      style={{
                        background: n === page ? '#00D4FF' : 'transparent',
                        border: n === page ? '1px solid #00D4FF' : '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 2,
                        width: 36,
                        height: 36,
                        color: n === page ? '#000' : 'rgba(248,248,248,0.4)',
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: 11,
                        letterSpacing: '0.08em',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        fontWeight: n === page ? 600 : 400,
                      }}
                    >
                      {n}
                    </button>
                  ))}

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 2,
                      padding: '8px 18px',
                      color: page === totalPages ? 'rgba(248,248,248,0.15)' : 'rgba(248,248,248,0.5)',
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 10,
                      letterSpacing: '0.12em',
                      cursor: page === totalPages ? 'default' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      if (page !== totalPages) e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    }}
                  >
                    NEXT →
                  </button>
                </div>

                {/* Total count */}
                <span
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 10,
                    letterSpacing: '0.16em',
                    color: 'rgba(248,248,248,0.2)',
                  }}
                >
                  {filtered.length} DAYS TOTAL
                </span>
              </div>
            )}
          </>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 0',
              color: 'rgba(248,248,248,0.2)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 13,
              letterSpacing: '0.12em',
            }}
          >
            NO RESULTS FOR "{search.toUpperCase()}"
          </div>
        )}
      </div>
    </section>
  )
}

function AboutSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.about-reveal'), {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })

      /* Animate skill bars on scroll */
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 65%',
        onEnter() {
          ref.current.querySelectorAll('.skill-bar-fill').forEach((el) => {
            el.style.animationPlayState = 'running'
          })
        },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="about"
      style={{
        padding: 'clamp(52px, 6.5vw, 88px) 0',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: '#080808',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Watermark number */}
      <div
        style={{
          position: 'absolute',
          right: -20,
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(140px, 22vw, 320px)',
          lineHeight: 1,
          letterSpacing: '-0.06em',
          color: 'rgba(255,255,255,0.025)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        03
      </div>

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <div
          className="about-reveal"
          style={{ marginBottom: 'clamp(48px, 6vw, 72px)' }}
        >
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'rgba(248,248,248,0.2)',
              marginBottom: 16,
            }}
          >
            03 — ABOUT
          </div>
          <div style={{ display: 'flex', gap: 'clamp(16px, 3vw, 32px)', flexWrap: 'wrap' }}>
            {['I OBSERVE.', 'I QUESTION.', 'I BUILD.'].map((word, i) => (
              <span
                key={word}
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(28px, 4.5vw, 60px)',
                  letterSpacing: '-0.03em',
                  color: i === 2 ? '#00D4FF' : '#f8f8f8',
                }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Two-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(32px, 5vw, 80px)',
            alignItems: 'start',
          }}
        >
          {/* Left: quote card + tags */}
          <div className="about-reveal">
            <div
              style={{
                background:
                  'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, transparent 60%)',
                border: '1px solid rgba(0,212,255,0.12)',
                padding: 'clamp(24px, 3vw, 36px)',
                marginBottom: 24,
                position: 'relative',
              }}
            >
              {/* Left accent bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 2,
                  height: '100%',
                  background: 'linear-gradient(to bottom, #00D4FF, transparent)',
                }}
              />
              <p
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(17px, 2.2vw, 22px)',
                  lineHeight: 1.4,
                  letterSpacing: '-0.01em',
                  color: 'rgba(248,248,248,0.8)',
                  margin: '0 0 16px',
                }}
              >
                "I don't just accept how things are. I ask why they work, what they assume, and what they miss."
              </p>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: '#00D4FF',
                  opacity: 0.6,
                }}
              >
                — RAJ NANDANI
              </div>
            </div>

            {/* Skill progress bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'PRODUCT DESIGN', pct: 92 },
                { label: 'FRONTEND DEV', pct: 85 },
                { label: 'CREATIVE TECH', pct: 78 },
                { label: 'STRATEGIC THINKING', pct: 70 },
              ].map(({ label, pct }) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.14em', color: 'rgba(248,248,248,0.35)' }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.08em', color: 'rgba(0,212,255,0.6)' }}>
                      {pct}%
                    </span>
                  </div>
                  <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
                    <div
                      className="skill-bar-fill"
                      style={{
                        position: 'absolute', top: 0, left: 0, height: '100%',
                        width: `${pct}%`,
                        background: 'linear-gradient(to right, #00D4FF, #7AE7FF)',
                        transformOrigin: 'left',
                        transform: 'scaleX(0)',
                        animation: 'barFill 1.4s cubic-bezier(0.16,1,0.3,1) forwards',
                        animationPlayState: 'paused',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: text + mini stats */}
          <div
            className="about-reveal"
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {[
              'Raj Nandani is a creative technologist obsessed with the intersection of design, technology, and human behavior.',
              'This 90-day project is a public record of how I think — not just what I build. Each day is a different question, perspective, or observation transformed into a digital experience.',
              "My background spans product design, frontend development, and strategic thinking. I'm drawn to problems that sit at the edge of what's technically possible and what's humanly meaningful.",
            ].map((para, i) => (
              <p
                key={i}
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

            {/* Mini stats strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                marginTop: 8,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {[
                ['90', 'DAYS'],
                ['10', 'CATEGORIES'],
                ['01', 'LIVE NOW'],
              ].map(([num, label], i) => (
                <div
                  key={label}
                  style={{
                    padding: '20px 16px',
                    borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontWeight: 700,
                      fontSize: 28,
                      letterSpacing: '-0.03em',
                      color: label === 'LIVE NOW' ? '#00D4FF' : '#f8f8f8',
                    }}
                  >
                    {num}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 9,
                      letterSpacing: '0.14em',
                      color: 'rgba(248,248,248,0.25)',
                      marginTop: 4,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PhilosophySection() {
  const ref = useRef()

  useGSAP(
    () => {
      const words = ref.current.querySelectorAll('.manifesto-word')
      gsap.from(words, {
        y: 60,
        opacity: 0,
        stagger: 0.06,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
      gsap.from(ref.current.querySelector('.phil-sub'), {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 65%' },
      })
      gsap.from(ref.current.querySelector('.phil-line'), {
        scaleX: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        transformOrigin: 'left',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
    },
    { scope: ref },
  )

  const lines = [
    "I DON'T JUST WANT",
    'TO BUILD WEBSITES.',
    'I WANT TO EXPRESS',
    'IDEAS THROUGH THEM.',
  ]

  return (
    <section
      ref={ref}
      id="philosophy"
      style={{
        padding: 'clamp(52px, 6.5vw, 88px) 0',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: '#060606',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background watermark */}
      <div
        style={{
          position: 'absolute',
          left: -20,
          bottom: -40,
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(200px, 30vw, 400px)',
          lineHeight: 1,
          letterSpacing: '-0.08em',
          color: 'rgba(0,212,255,0.025)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        04
      </div>

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 'clamp(24px, 4vw, 48px)', alignItems: 'flex-start' }}>
          {/* Rotated side label */}
          <div
            style={{
              flexShrink: 0,
              paddingTop: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.16em',
                color: 'rgba(248,248,248,0.15)',
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                transform: 'rotate(180deg)',
              }}
            >
              04 — MY PHILOSOPHY
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {/* Animated divider */}
            <div
              className="phil-line"
              style={{
                height: 1,
                background: 'linear-gradient(to right, #00D4FF, rgba(255,255,255,0.08))',
                marginBottom: 40,
              }}
            />

            <div style={{ marginBottom: 40 }}>
              {lines.map((line, li) => (
                <div key={li} style={{ overflow: 'hidden', lineHeight: 1.1 }}>
                  {line.split(' ').map((word, wi) => (
                    <span
                      key={wi}
                      className="manifesto-word"
                      style={{
                        display: 'inline-block',
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontWeight: 700,
                        fontSize: 'clamp(36px, 7vw, 100px)',
                        letterSpacing: '-0.03em',
                        color: li >= 2 ? '#00D4FF' : '#f8f8f8',
                        marginRight: '0.25em',
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 32,
              }}
            >
              <p
                className="phil-sub"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: 'rgba(248,248,248,0.4)',
                  maxWidth: 480,
                  margin: 0,
                }}
              >
                Every one of these 90 days is a proof of that statement. Technology is a medium,
                not an endpoint. What you say with it matters more than how you built it.
              </p>
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: 'rgba(248,248,248,0.15)',
                  textAlign: 'right',
                }}
              >
                <div>DEC 2026</div>
                <div style={{ color: '#00D4FF', marginTop: 4 }}>→ MAR 2027</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SocialSection() {
  const ref = useRef()

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.social-item'), {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(52px, 6.5vw, 80px) 0',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: '#080808',
      }}
    >
      <div className="container-wide">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 48,
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.18em',
                color: 'rgba(248,248,248,0.2)',
                marginBottom: 12,
              }}
            >
              05 — CONNECT
            </div>
            <h2
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4.5vw, 56px)',
                letterSpacing: '-0.03em',
                color: '#f8f8f8',
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              LET'S BUILD{' '}
              <span style={{ color: '#00D4FF' }}>SOMETHING.</span>
            </h2>
          </div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              lineHeight: 1.6,
              color: 'rgba(248,248,248,0.3)',
              maxWidth: 220,
              margin: 0,
              textAlign: 'right',
            }}
          >
            90 days of work.
            <br />
            Open to conversation.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 2,
          }}
        >
          {/* LinkedIn — featured */}
          <a
            href="https://www.linkedin.com/in/raj-nandani-819898200/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-item"
            style={{
              display: 'block',
              textDecoration: 'none',
              background:
                'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(0,212,255,0.03) 50%, transparent 100%)',
              border: '1px solid rgba(0,212,255,0.2)',
              padding: 'clamp(32px, 4vw, 48px)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'border-color 0.3s, transform 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0,212,255,0.5)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0,212,255,0.2)'
              e.currentTarget.style.transform = 'none'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  letterSpacing: '-0.02em',
                  color: '#00D4FF',
                }}
              >
                LINKEDIN
              </div>
              <span style={{ color: 'rgba(0,212,255,0.6)', fontSize: 24 }}>↗</span>
            </div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                lineHeight: 1.6,
                color: 'rgba(248,248,248,0.5)',
                margin: '0 0 28px',
              }}
            >
              Professional insights, project updates, and creative thinking. Follow the
              90-day journey live.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 20px',
                border: '1px solid rgba(0,212,255,0.3)',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.14em',
                color: '#00D4FF',
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: '#00D4FF',
                  boxShadow: '0 0 6px #00D4FF',
                  display: 'inline-block',
                  animation: 'aquaPulse 2s ease-in-out infinite',
                }}
              />
              FOLLOW NOW
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/rajnandani"
            target="_blank"
            rel="noopener noreferrer"
            className="social-item"
            style={{
              display: 'block',
              textDecoration: 'none',
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.07)',
              padding: 'clamp(32px, 4vw, 48px)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'border-color 0.3s, transform 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
              e.currentTarget.style.transform = 'none'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  letterSpacing: '-0.02em',
                  color: '#f8f8f8',
                }}
              >
                GITHUB
              </div>
              <span style={{ color: 'rgba(248,248,248,0.3)', fontSize: 24 }}>↗</span>
            </div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 15,
                lineHeight: 1.6,
                color: 'rgba(248,248,248,0.4)',
                margin: '0 0 28px',
              }}
            >
              Open source code, experiments, and all 90 day experiences. Everything is
              built in public.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 20px',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.14em',
                color: 'rgba(248,248,248,0.4)',
              }}
            >
              VIEW CODE
            </div>
            {/* Code decoration */}
            <div
              style={{
                position: 'absolute',
                top: 24,
                right: 28,
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.05)',
                userSelect: 'none',
                pointerEvents: 'none',
                lineHeight: 1.8,
                whiteSpace: 'pre',
              }}
            >{`{ day: 01,\n  status: 'live',\n  total: 90 }`}</div>
          </a>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <div style={{ background: '#080808', minHeight: '100svh' }}>
      <HeroSection />
      <IntroSection />
      <ArchiveSection />
      <MarqueeDivider />
      <AboutSection />
      <PhilosophySection />
      <SocialSection />
      <Footer />
    </div>
  )
}
