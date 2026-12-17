import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDayBySlug } from '../data/days.js'

const Day01 = lazy(() => import('../experiences/Day01.jsx'))
const Day02 = lazy(() => import('../experiences/Day02.jsx'))

const EXPERIENCE_MAP = {
  'the-day-i-started': Day01,
  'everyday-product-premium-story': Day02,
}

function UpcomingPlaceholder({ day }) {
  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080808',
        padding: '100px 24px 48px',
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 11,
          letterSpacing: '0.16em',
          color: 'rgba(248,248,248,0.25)',
          marginBottom: 24,
          display: 'block',
        }}
      >
        DAY {day.day} / {day.category}
      </span>

      <h1
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(32px, 6vw, 80px)',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          color: '#f8f8f8',
          maxWidth: 800,
          marginBottom: 24,
          whiteSpace: 'pre-line',
        }}
      >
        {day.title}
      </h1>

      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 16,
          lineHeight: 1.7,
          color: 'rgba(248,248,248,0.4)',
          maxWidth: 480,
          marginBottom: 48,
        }}
      >
        {day.description}
      </p>

      <div
        style={{
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 2,
          padding: '14px 24px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 11,
          letterSpacing: '0.14em',
          color: 'rgba(248,248,248,0.3)',
          marginBottom: 48,
        }}
      >
        COMING {day.date}
      </div>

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
    </div>
  )
}

function NotFound() {
  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080808',
        padding: '100px 24px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(60px, 12vw, 140px)',
          letterSpacing: '-0.04em',
          color: 'rgba(248,248,248,0.08)',
          marginBottom: 24,
        }}
      >
        404
      </div>
      <p
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 13,
          letterSpacing: '0.12em',
          color: 'rgba(248,248,248,0.3)',
          marginBottom: 32,
        }}
      >
        DAY NOT FOUND
      </p>
      <Link
        to="/"
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 11,
          letterSpacing: '0.14em',
          color: 'rgba(248,248,248,0.4)',
          textDecoration: 'none',
        }}
        onMouseEnter={(e) => (e.target.style.color = '#f8f8f8')}
        onMouseLeave={(e) => (e.target.style.color = 'rgba(248,248,248,0.4)')}
      >
        ← BACK TO ARCHIVE
      </Link>
    </div>
  )
}

export default function DayPage() {
  const { slug } = useParams()
  const day = getDayBySlug(slug)

  if (!day) return <NotFound />

  const Experience = EXPERIENCE_MAP[slug]

  if (!Experience) return <UpcomingPlaceholder day={day} />

  return (
    <Suspense
      fallback={
        <div
          style={{
            height: '100svh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#060606',
            color: 'rgba(248,248,248,0.2)',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 11,
            letterSpacing: '0.15em',
          }}
        >
          LOADING
        </div>
      }
    >
      <Experience />
    </Suspense>
  )
}
