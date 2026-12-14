import { useRef } from 'react'
import { Link } from 'react-router-dom'

const CATEGORY_COLORS = {
  CREATIVITY: '#00D4FF',
  DESIGN: '#e2e8f0',
  TECHNOLOGY: '#10b981',
  BUSINESS: '#f59e0b',
  LEADERSHIP: '#94a3b8',
  PHILOSOPHY: '#6b7280',
  'AI & INNOVATION': '#3b82f6',
  PRODUCT: '#06b6d4',
  'HUMAN THINKING': '#78716c',
  UX: '#ec4899',
}

export default function ArchiveCard({ day, isActive, onHoverStart, onHoverEnd }) {
  const cardRef = useRef(null)
  const isLive = day.status === 'live'
  const catColor = CATEGORY_COLORS[day.category] || '#00D4FF'

  const baseOpacity = !isLive ? 0.42 : 1

  const CardWrapper = ({ children }) =>
    isLive ? (
      <Link
        to={`/day/${day.slug}`}
        ref={cardRef}
        style={{ textDecoration: 'none', display: 'block', height: '100%' }}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
      >
        {children}
      </Link>
    ) : (
      <div
        ref={cardRef}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        style={{ height: '100%' }}
      >
        {children}
      </div>
    )

  return (
    <CardWrapper>
      <div
        style={{
          border: isActive && isLive
            ? `1px solid ${catColor}45`
            : '1px solid rgba(255,255,255,0.06)',
          background: '#090909',
          transition:
            'border-color 0.3s, transform 0.3s, opacity 0.4s, box-shadow 0.3s',
          transform: isActive && isLive ? 'translateY(-3px)' : 'none',
          boxShadow:
            isActive && isLive
              ? `0 24px 48px rgba(0,0,0,0.6), 0 0 0 1px ${catColor}15`
              : 'none',
          opacity: baseOpacity,
          cursor: isLive ? 'pointer' : 'default',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* ── Image placeholder area ──────────────────── */}
        <div
          style={{
            height: 185,
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0,
            background: '#0d0d0d',
          }}
        >
          {/* Category radial wash */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(ellipse 130% 130% at 110% 110%, ${catColor}28 0%, transparent 55%)`,
              opacity: isLive ? 1 : 0.3,
            }}
          />
          {/* Top-left tint */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(135deg, ${catColor}0a 0%, transparent 45%)`,
            }}
          />
          {/* Oversized day number watermark */}
          <div
            style={{
              position: 'absolute',
              right: -6,
              bottom: -24,
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: 118,
              lineHeight: 1,
              letterSpacing: '-0.06em',
              color: catColor,
              opacity: isLive ? 0.1 : 0.05,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            {day.day}
          </div>
          {/* Category label — top left */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 16,
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 9,
              letterSpacing: '0.18em',
              color: catColor,
              opacity: isLive ? 0.85 : 0.3,
            }}
          >
            {day.category}
          </div>
          {/* Status badge — top right */}
          {isLive ? (
            <div
              style={{
                position: 'absolute',
                top: 10,
                right: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 100,
                background: 'rgba(0,212,255,0.1)',
                border: '1px solid rgba(0,212,255,0.28)',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 9,
                letterSpacing: '0.14em',
                color: '#00D4FF',
              }}
            >
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: '#00D4FF',
                  boxShadow: '0 0 6px #00D4FF',
                  display: 'inline-block',
                }}
              />
              LIVE
            </div>
          ) : (
            <div
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 9,
                letterSpacing: '0.14em',
                color: 'rgba(248,248,248,0.18)',
              }}
            >
              UPCOMING
            </div>
          )}
          {/* GIF / image — shown when day.gif is provided */}
          {day.gif ? (
            <img
              src={day.gif}
              alt={`Day ${day.day} preview`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.72,
                mixBlendMode: 'screen',
              }}
            />
          ) : (
            <div
              style={{
                position: 'absolute',
                bottom: 10,
                left: 16,
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 9,
                letterSpacing: '0.1em',
                color: 'rgba(255,255,255,0.1)',
              }}
            >
              IMG — 420 × 185
            </div>
          )}
          {/* Bottom gradient stripe */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 2,
              background: `linear-gradient(to right, ${catColor}, transparent)`,
              opacity: isLive ? 0.65 : 0.1,
            }}
          />
          {/* Hover shimmer */}
          {isActive && isLive && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(to bottom, ${catColor}0a, transparent 60%)`,
              }}
            />
          )}
        </div>

        {/* ── Content area ──────────────────────────── */}
        <div
          style={{
            padding: '18px 22px 18px',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid rgba(255,255,255,0.04)',
          }}
        >
          {/* Day number */}
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'rgba(248,248,248,0.18)',
              marginBottom: 10,
            }}
          >
            DAY {day.day}
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 600,
              fontSize: 'clamp(14px, 1.9vw, 19px)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: isLive ? '#f0fffe' : 'rgba(248,248,248,0.45)',
              margin: '0 0 10px',
              whiteSpace: 'pre-line',
            }}
          >
            {day.shortTitle || day.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              lineHeight: 1.65,
              color: 'rgba(248,248,248,0.28)',
              margin: 0,
              flexGrow: 1,
            }}
          >
            {day.description}
          </p>

          {/* Footer */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 16,
              paddingTop: 14,
              borderTop: '1px solid rgba(255,255,255,0.04)',
            }}
          >
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 9,
                letterSpacing: '0.12em',
                color: 'rgba(248,248,248,0.18)',
              }}
            >
              {day.date}
            </span>
            {isLive && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  color: isActive ? catColor : 'rgba(248,248,248,0.25)',
                  transition: 'color 0.2s',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.12em',
                }}
              >
                <span>EXPLORE</span>
                <span
                  style={{
                    display: 'inline-block',
                    transform: isActive ? 'translateX(4px)' : 'translateX(0)',
                    transition: 'transform 0.2s',
                  }}
                >
                  →
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </CardWrapper>
  )
}
