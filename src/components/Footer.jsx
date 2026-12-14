import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        background: '#030303',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Large ghost branding */}
      <div
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          padding: 'clamp(48px, 6vw, 80px) 0 clamp(32px, 4vw, 56px)',
          position: 'relative',
        }}
      >
        <div className="container-wide">
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(40px, 8vw, 120px)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: 'rgba(255,255,255,0.07)',
              userSelect: 'none',
            }}
          >
            RAJ NANDANI®
          </div>
          <div
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.14em',
              color: 'rgba(248,248,248,0.2)',
              marginTop: 16,
            }}
          >
            90 DAYS OF DIGITAL CREATIVITY
          </div>
        </div>

        {/* Live status badge */}
        <div
          style={{
            position: 'absolute',
            top: 'clamp(24px, 4vw, 40px)',
            right: 'clamp(24px, 4vw, 48px)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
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
              boxShadow: '0 0 8px #00D4FF',
              display: 'inline-block',
              animation: 'aquaPulse 2s ease-in-out infinite',
            }}
          />
          DAY 01 — ACTIVE
        </div>
      </div>

      {/* Bottom nav + copyright */}
      <div
        className="container-wide"
        style={{ padding: 'clamp(28px, 4vw, 40px) 24px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}
          >
            {[
              { label: 'HOME', to: '/' },
              { label: 'ARCHIVE', to: '/#archive' },
              { label: 'ABOUT', to: '/#about' },
            ].map((l) => (
              <Link
                key={l.label}
                to={l.to}
                style={{
                  color: 'rgba(248,248,248,0.2)',
                  textDecoration: 'none',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f8f8f8')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(248,248,248,0.2)')}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://www.linkedin.com/in/raj-nandani-819898200/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#00D4FF',
                textDecoration: 'none',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 10,
                letterSpacing: '0.14em',
                opacity: 0.8,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.opacity = '1')}
              onMouseLeave={(e) => (e.target.style.opacity = '0.8')}
            >
              LINKEDIN ↗
            </a>
          </div>

          <span
            style={{
              color: 'rgba(248,248,248,0.12)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.1em',
            }}
          >
            © {year} RAJ NANDANI — BUILT ONE IDEA AT A TIME.
          </span>
        </div>
      </div>

      <style>{`
        @keyframes aquaPulse {
          0%, 100% { opacity: 0.5; box-shadow: 0 0 4px #00D4FF; }
          50% { opacity: 1; box-shadow: 0 0 12px #00D4FF; }
        }
      `}</style>
    </footer>
  )
}
