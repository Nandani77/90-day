import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/#about' },
  { label: 'CREATIVE ARCHIVE', href: '/#archive' },
  { label: 'MY PHILOSOPHY', href: '/#philosophy' },
]

const EXT_LINKS = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/raj-nandani-819898200/' },
  { label: 'GITHUB', href: 'https://github.com/nandani77' },
]

function MenuIcon({ isOpen }) {
  return (
    <div
      style={{
        width: 24,
        height: 14,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <motion.span
        animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
        style={{
          display: 'block',
          height: 1,
          background: '#f8f8f8',
          transformOrigin: 'center',
        }}
      />
      <motion.span
        animate={isOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        style={{ display: 'block', height: 1, background: '#f8f8f8' }}
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
        style={{
          display: 'block',
          height: 1,
          background: '#f8f8f8',
          transformOrigin: 'center',
        }}
      />
    </div>
  )
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleNavClick = (href) => {
    setIsOpen(false)
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }

  // Day 02 is a full brand experience with its own header + menu
  if (location.pathname.startsWith('/day/everyday-product-premium-story')) return null

  return (
    <>
      {/* Fixed bar */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 72,
          display: 'flex',
          alignItems: 'center',
          transition: 'background 0.4s, border-color 0.4s',
          background: scrolled || isOpen ? 'rgba(8,8,8,0.95)' : 'transparent',
          backdropFilter: scrolled || isOpen ? 'blur(24px)' : 'none',
          borderBottom: scrolled && !isOpen ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div
          className="container-wide"
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            style={{
              color: '#f8f8f8',
              textDecoration: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: '0.1em',
            }}
          >
            RAJ NANDANI®
          </Link>

          <span
            style={{
              color: 'rgba(248,248,248,0.35)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 11,
              letterSpacing: '0.14em',
              display: 'none',
            }}
            className="hidden md:block"
          >
            90 DAYS / DIGITAL CREATIVITY
          </span>

          <button
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MenuIcon isOpen={isOpen} />
          </button>
        </div>
      </nav>

      {/* Full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }}
            animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: '#080808',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '100px 24px 48px',
            }}
          >
            <div className="container-wide" style={{ width: '100%' }}>
              {/* Primary nav */}
              <ul style={{ listStyle: 'none', marginBottom: 48 }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: i * 0.07 + 0.15, duration: 0.5, ease: 'easeOut' }}
                    style={{ overflow: 'hidden', paddingBottom: 2 }}
                  >
                    {link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                      <Link
                        to={link.href}
                        onClick={() => handleNavClick(link.href)}
                        style={{
                          display: 'inline-block',
                          fontFamily: 'Space Grotesk, sans-serif',
                          fontWeight: 600,
                          fontSize: 'clamp(32px, 6vw, 72px)',
                          color: '#f8f8f8',
                          textDecoration: 'none',
                          lineHeight: 1.1,
                          letterSpacing: '-0.02em',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => (e.target.style.color = '#00D4FF')}
                        onMouseLeave={(e) => (e.target.style.color = '#f8f8f8')}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href.replace('/#', '#')}
                        onClick={() => handleNavClick(link.href)}
                        style={{
                          display: 'inline-block',
                          fontFamily: 'Space Grotesk, sans-serif',
                          fontWeight: 600,
                          fontSize: 'clamp(32px, 6vw, 72px)',
                          color: '#f8f8f8',
                          textDecoration: 'none',
                          lineHeight: 1.1,
                          letterSpacing: '-0.02em',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => (e.target.style.color = '#00D4FF')}
                        onMouseLeave={(e) => (e.target.style.color = '#f8f8f8')}
                      >
                        {link.label}
                      </a>
                    )}
                  </motion.li>
                ))}
              </ul>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                style={{
                  height: 1,
                  background: 'rgba(255,255,255,0.08)',
                  marginBottom: 32,
                  transformOrigin: 'left',
                }}
              />

              {/* External links */}
              <div style={{ display: 'flex', gap: 32 }}>
                {EXT_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06 + 0.45 }}
                    style={{
                      color: 'rgba(248,248,248,0.5)',
                      textDecoration: 'none',
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 13,
                      letterSpacing: '0.1em',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#f8f8f8')}
                    onMouseLeave={(e) => (e.target.style.color = 'rgba(248,248,248,0.5)')}
                  >
                    {link.label} ↗
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Footer row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="container-wide"
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <span
                style={{
                  color: 'rgba(248,248,248,0.2)',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                }}
              >
                © 2026 RAJ NANDANI
              </span>
              <span
                style={{
                  color: 'rgba(248,248,248,0.2)',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                }}
              >
                90 DAYS OF DIGITAL CREATIVITY
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
