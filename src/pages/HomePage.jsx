import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ArchiveCard from '../components/ArchiveCard.jsx'
import Footer from '../components/Footer.jsx'
import { CATEGORIES, days } from '../data/days.js'

gsap.registerPlugin(ScrollTrigger)

const LINKEDIN_URL = 'https://www.linkedin.com/in/raj-nandani-819898200/'
const LIVE_DAYS = days.filter((d) => d.status === 'live')
const LATEST = LIVE_DAYS[LIVE_DAYS.length - 1] || days[0]
const ACCENT = LATEST.accent || '#7AE7FF'
/* today's page sits on top of the book, the rest follow in order */
const BOOK_PAGES = [LATEST, ...days.filter((d) => d.id !== LATEST.id)].slice(0, 6)
const LIVE_N = String(LIVE_DAYS.length).padStart(2, '0')
const softGrad = { background: 'linear-gradient(90deg, #7AE7FF 0%, #00D4FF 40%, #a78bfa 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
const titleCase = (s) => s.toLowerCase().replace(/(^|[\s.])\S/g, (c) => c.toUpperCase())

/* Living connection network — nodes link to each other and to your cursor */
function useConnectionNetwork(canvasRef, mouseRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, nodes = [], raf = 0, visible = true

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width; H = r.height
      canvas.width = W * dpr; canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, (W * H) / 15000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const m = mouseRef.current
      for (const n of nodes) {
        if (!still) {
          n.x += n.vx; n.y += n.vy
          if (n.x < 0 || n.x > W) n.vx *= -1
          if (n.y < 0 || n.y > H) n.vy *= -1
        }
        if (m.active) {
          const dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy)
          if (d < 120 && d > 0.1) { n.x += (dx / d) * (120 - d) * 0.02; n.y += (dy / d) * (120 - d) * 0.02 }
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 130) {
            ctx.strokeStyle = `rgba(122,231,255,${(1 - d / 130) * 0.16})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        let glow = 0
        if (m.active) {
          const d = Math.hypot(n.x - m.x, n.y - m.y)
          if (d < 220) {
            glow = 1 - d / 220
            const g = ctx.createLinearGradient(m.x, m.y, n.x, n.y)
            g.addColorStop(0, `rgba(167,139,250,${glow * 0.7})`)
            g.addColorStop(1, `rgba(122,231,255,${glow * 0.5})`)
            ctx.strokeStyle = g
            ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(n.x, n.y); ctx.stroke()
          }
        }
        ctx.fillStyle = `rgba(${glow > 0 ? '190,240,255' : '200,220,255'},${0.35 + glow * 0.65})`
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + glow * 1.6, 0, Math.PI * 2); ctx.fill()
      }
      if (m.active) {
        ctx.fillStyle = 'rgba(122,231,255,0.9)'
        ctx.beginPath(); ctx.arc(m.x, m.y, 3, 0, Math.PI * 2); ctx.fill()
      }
    }

    const loop = () => { draw(); if (visible && !still) raf = requestAnimationFrame(loop) }
    resize()
    loop()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) loop()
    })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    mouseRef.current.redraw = () => { if (still) draw() }
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize) }
  }, [canvasRef, mouseRef])
}

/* One page of the post book — styled like a LinkedIn post */
function PostPage({ d, i }) {
  const live = d.status === 'live'
  const date = titleCase(d.date.split(' ').slice(0, 2).join(' '))
  const inner = (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 12, color: '#06101c' }}>RN</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#f8f8f8' }}>Raj Nandani</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: 'rgba(248,248,248,0.45)' }}>Day {d.day} · {date} · {live ? 'Public' : 'Scheduled'}</div>
        </div>
        <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', padding: '4px 9px', borderRadius: 999, color: live ? '#06101c' : 'rgba(248,248,248,0.55)', background: live ? 'linear-gradient(135deg, #7AE7FF, #a78bfa)' : 'rgba(255,255,255,0.06)' }}>
          {live ? 'LIVE' : 'SOON'}
        </span>
      </div>

      <div>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(15px,1.3vw,18px)', lineHeight: 1.2, color: '#f8f8f8', letterSpacing: '-0.01em' }}>{d.shortTitle || d.title}</div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, lineHeight: 1.5, color: 'rgba(248,248,248,0.55)', marginTop: 6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{d.description}</div>
      </div>

      <div style={{ flex: 1, minHeight: 0, borderRadius: 16, overflow: 'hidden', position: 'relative', background: live ? '#071226' : 'radial-gradient(circle at 30% 30%, rgba(122,231,255,0.18), transparent 60%), radial-gradient(circle at 75% 75%, rgba(167,139,250,0.2), transparent 60%), #0b1322' }}>
        {live && d.gif ? (
          <img src={d.gif} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 64, lineHeight: 1, color: 'transparent', WebkitTextStroke: '1px rgba(248,248,248,0.25)' }}>{d.day}</span>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.2em', color: 'rgba(248,248,248,0.4)' }}>PUBLISHING {d.date.split(' ').slice(0, 2).join(' ')}</span>
          </div>
        )}
        {i === 0 && <div className="pb-sheen" />}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex' }}>
            {['#378fe9', '#44b37f', '#e06b4c'].map((c, k) => <span key={c} style={{ width: 14, height: 14, borderRadius: '50%', background: c, border: '2px solid #0d1628', marginLeft: k ? -4 : 0, opacity: live ? 1 : 0.35 }} />)}
          </div>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(248,248,248,0.45)' }}>{live ? 'Be the first to react' : 'Coming soon'}</span>
        </div>
        {live && <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: '#7AE7FF' }}>OPEN →</span>}
      </div>
    </>
  )

  const style = {
    position: 'absolute', inset: 0, transformOrigin: 'left center', borderRadius: 24, padding: 18,
    display: 'flex', flexDirection: 'column', gap: 14, textDecoration: 'none',
    background: live ? 'linear-gradient(160deg, #18294a 0%, #0d1830 55%, #0a1224 100%)' : `linear-gradient(160deg, hsl(220 35% ${16 - i}%), hsl(222 40% ${10 - i * 0.5}%))`,
    border: `1px solid rgba(255,255,255,${live ? 0.16 : 0.08})`,
    boxShadow: live ? `0 40px 80px rgba(0,0,0,0.5), 0 0 70px ${i === 0 ? `${d.accent}40` : 'rgba(122,231,255,0.12)'}, inset 0 1px 0 rgba(255,255,255,0.18)` : '0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
    backfaceVisibility: 'hidden',
  }

  return live
    ? <Link to={`/day/${d.slug}`} className="pb-page pb-live" style={style} aria-label={`Open Day ${d.day}`}>{inner}</Link>
    : <div className="pb-page" style={style} aria-hidden="true">{inner}</div>
}

function HeroSection() {
  const sectionRef = useRef()
  const canvasRef  = useRef()
  const bookRef    = useRef()
  const mouseRef   = useRef({ x: 0, y: 0, active: false })
  const ctrl       = useRef(null)

  useConnectionNetwork(canvasRef, mouseRef)

  useGSAP(() => {
    const root = sectionRef.current
    const pages = gsap.utils.toArray(root.querySelectorAll('.pb-page'))
    const chips = gsap.utils.toArray(root.querySelectorAll('.pb-chip'))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    pages.forEach((p, i) => gsap.set(p, { x: i * 10, z: -i * 18, zIndex: pages.length - i }))
    gsap.set(bookRef.current, { rotationY: -24, rotationX: 8 })

    const spread = { v: still ? 7 : 0 }
    const applySpread = () => pages.forEach((p, i) => gsap.set(p, { rotationY: i * spread.v }))
    applySpread()
    if (still) return

    const tl = gsap.timeline({ delay: 0.2 })
    tl.from(root.querySelectorAll('.hh-el'), { y: 50, opacity: 0, filter: 'blur(10px)', stagger: 0.09, duration: 1.2, ease: 'expo.out', clearProps: 'filter' })
      .from(bookRef.current, { rotationY: -75, x: 160, opacity: 0, duration: 1.7, ease: 'expo.out' }, 0.25)
      .to(spread, { v: 7, duration: 1.6, ease: 'expo.out', onUpdate: applySpread }, 0.7)
      .from(chips, { scale: 0.4, opacity: 0, stagger: 0.18, duration: 0.8, ease: 'back.out(2.2)' }, 1.2)

    const rotY = gsap.quickTo(bookRef.current, 'rotationY', { duration: 1, ease: 'power3' })
    const rotX = gsap.quickTo(bookRef.current, 'rotationX', { duration: 1, ease: 'power3' })
    const chipTo = chips.map((c, i) => ({
      x: gsap.quickTo(c, 'x', { duration: 1.2, ease: 'power3' }),
      y: gsap.quickTo(c, 'y', { duration: 1.2, ease: 'power3' }),
      depth: (i + 1) * 14,
    }))
    let ready = false
    tl.call(() => { ready = true })

    ctrl.current = (nx, ny, overBook) => {
      if (!ready) return
      rotY(-24 + (nx - 0.5) * 22)
      rotX(8 - (ny - 0.5) * 12)
      gsap.to(spread, { v: overBook ? 17 : 4 + nx * 10, duration: 0.9, ease: 'power3.out', overwrite: true, onUpdate: applySpread })
      chipTo.forEach((c) => { c.x(-(nx - 0.5) * c.depth * 2); c.y(-(ny - 0.5) * c.depth) })
    }
  }, { scope: sectionRef })

  const onPointerMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    Object.assign(mouseRef.current, { x, y, active: true })
    mouseRef.current.redraw?.()
    const b = bookRef.current.getBoundingClientRect()
    const overBook = e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom
    sectionRef.current.style.setProperty('--gx', `${((e.clientX - b.left) / b.width) * 100}%`)
    sectionRef.current.style.setProperty('--gy', `${((e.clientY - b.top) / b.height) * 100}%`)
    ctrl.current?.(x / r.width, y / r.height, overBook)
  }

  const onPointerLeave = () => {
    mouseRef.current.active = false
    mouseRef.current.redraw?.()
    ctrl.current?.(0.5, 0.5, false)
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ minHeight: '100svh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#05070b' }}
    >
      {/* Soft light + connection network */}
      <div style={{ position: 'absolute', left: '-10%', top: '-20%', width: '50vw', height: '50vw', borderRadius: '50%', background: '#0a66c2', filter: 'blur(110px)', opacity: 0.35, animation: 'hhDrift 18s ease-in-out infinite alternate', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: '-8%', bottom: '-25%', width: '45vw', height: '45vw', borderRadius: '50%', background: ACCENT, filter: 'blur(130px)', opacity: 0.3, animation: 'hhDrift 22s ease-in-out infinite alternate-reverse', pointerEvents: 'none' }} />
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, rgba(5,7,11,0.75) 100%)', pointerEvents: 'none' }} />

      <div className="hh-grid" style={{
        position: 'relative', zIndex: 2, flex: 1, width: '100%', maxWidth: 1400, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1.05fr 1fr', alignItems: 'center', gap: 'clamp(24px,4vw,64px)',
        padding: '110px clamp(24px,5vw,72px) 56px',
      }}>
        {/* Copy */}
        <div>
          <div className="hh-el" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hh-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 999, border: '1px solid rgba(122,231,255,0.3)', background: 'rgba(122,231,255,0.08)', color: '#7AE7FF', textDecoration: 'none', fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7AE7FF', boxShadow: '0 0 10px #7AE7FF', animation: 'hhPulse 2s ease-in-out infinite' }} />
              POSTING DAILY ON LINKEDIN ↗
            </a>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: 'rgba(248,248,248,0.35)' }}>THE POST BOOK · VOL. 01</span>
          </div>

          <h1 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(46px,6.6vw,104px)', lineHeight: 0.94, letterSpacing: '-0.04em' }}>
            <div className="hh-el" style={{ color: '#f8f8f8' }}>90 POSTS.</div>
            <div className="hh-el" style={{ color: 'rgba(248,248,248,0.42)' }}>90 Design.</div>
            <div className="hh-el" style={{ ...softGrad, paddingBottom: 6 }}>ONE JOURNEY.</div>
          </h1>

          <p className="hh-el" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(15px,1.3vw,17px)', lineHeight: 1.7, color: 'rgba(248,248,248,0.55)', maxWidth: 470, margin: '26px 0 32px' }}>
            Every day I post on LinkedIn, and every post is a live website you can open, scroll and feel. Move your cursor to connect, and flip through the book.
          </p>

          <div className="hh-el" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to={`/day/${LATEST.slug}`} className="hh-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 28px', borderRadius: 999, textDecoration: 'none', fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#06101c', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', boxShadow: '0 12px 40px rgba(122,231,255,0.35)' }}>
              OPEN DAY {LATEST.day} <span>→</span>
            </Link>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hh-ghost" style={{ display: 'inline-flex', alignItems: 'center', padding: '15px 26px', borderRadius: 999, textDecoration: 'none', fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em', color: '#f8f8f8', border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)' }}>
              CONNECT ON LINKEDIN ↗
            </a>
          </div>

          <Link to={`/day/${LATEST.slug}`} className="hh-el hh-today" style={{ '--acc': ACCENT }} aria-label={`Open Day ${LATEST.day}`}>
            <span className="hh-today-media">
              {LATEST.gif ? <img src={LATEST.gif} alt="" /> : <b>{LATEST.day}</b>}
            </span>
            <span style={{ minWidth: 0 }}>
              <span className="hh-today-k"><i /> TODAY · DAY {LATEST.day} · {LATEST.category}</span>
              <span className="hh-today-t">{titleCase(LATEST.title.replace(/\n/g, ' ')).replace(/\b(\d)d\b/g, '$1D')}</span>
            </span>
            <span className="hh-today-go" aria-hidden="true">→</span>
          </Link>

          <div className="hh-el" style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 30 }}>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em', color: 'rgba(248,248,248,0.4)' }}>PAGES WRITTEN</span>
            <div style={{ width: 160, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ width: `${(LIVE_DAYS.length / 90) * 100}%`, minWidth: 6, height: '100%', borderRadius: 2, background: 'linear-gradient(90deg, #7AE7FF, #a78bfa)', boxShadow: '0 0 10px #7AE7FF' }} />
            </div>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em', color: '#7AE7FF' }}>{LIVE_N} / 90</span>
          </div>
        </div>

        {/* 3D post book */}
        <div className="hh-stage" style={{ position: 'relative', height: 'clamp(420px,52vw,560px)', perspective: 1600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div ref={bookRef} style={{ position: 'relative', width: 'clamp(270px,25vw,350px)', aspectRatio: '0.78', transformStyle: 'preserve-3d' }}>
            <div style={{ position: 'absolute', left: -6, top: 10, bottom: 10, width: 10, borderRadius: 6, background: 'linear-gradient(180deg, #7AE7FF, #a78bfa)', boxShadow: '0 0 24px rgba(122,231,255,0.6)', transform: 'translateZ(-40px)' }} />
            {BOOK_PAGES.map((d, i) => <PostPage key={d.id} d={d} i={i} />)}
          </div>

          <div className="pb-chip-wrap" style={{ position: 'absolute', top: '8%', right: '2%', zIndex: 5 }}>
            <div className="pb-chip" style={chipStyle}>
              <span style={{ ...chipIcon, background: '#7AE7FF' }}>+</span> New connection
            </div>
          </div>
          <div className="pb-chip-wrap" style={{ position: 'absolute', bottom: '12%', left: '0%', zIndex: 5 }}>
            <div className="pb-chip" style={chipStyle}>
              <span style={{ ...chipIcon, background: ACCENT, color: '#fff' }}>✦</span> Day {LATEST.day} is live
            </div>
          </div>
          <div className="pb-chip-wrap" style={{ position: 'absolute', bottom: '3%', right: '8%', zIndex: 5 }}>
            <div className="pb-chip" style={{ ...chipStyle, background: 'rgba(10,102,194,0.3)', borderColor: 'rgba(122,231,255,0.35)' }}>
              <span style={{ ...chipIcon, background: '#0a66c2', color: '#fff' }}>in</span> {90 - LIVE_DAYS.length} pages to go
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div style={{ position: 'relative', zIndex: 2, overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(5,7,11,0.6)', backdropFilter: 'blur(10px)', height: 38, display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'ticker 30s linear infinite' }}>
          {[0, 1].map((k) => (
            <span key={k} style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.18em', color: 'rgba(248,248,248,0.3)' }}>
              RAJ NANDANI® &nbsp;✦&nbsp; THE POST BOOK &nbsp;✦&nbsp; 90 DAYS OF DIGITAL CREATIVITY &nbsp;✦&nbsp; DAY 01: SOFT DESIGN, THE NEW ERA &nbsp;✦&nbsp; DAY 02: PANEER, TOLD LIKE A LUXURY BRAND &nbsp;✦&nbsp; TOLD THROUGH WEBSITES, NOT SLIDES &nbsp;✦&nbsp; CONNECT ON LINKEDIN &nbsp;✦&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ticker { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes hhPulse { 0%,100% { opacity: .45 } 50% { opacity: 1 } }
        @keyframes hhDrift { from { transform: translate(0,0) scale(1) } to { transform: translate(5vw,4vw) scale(1.15) } }
        .pb-sheen { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen;
          background: radial-gradient(260px circle at var(--gx, 30%) var(--gy, 20%), rgba(255,255,255,0.28), transparent 60%); }
        .pb-live { cursor: pointer; transition: border-color .4s; }
        .pb-live:hover { border-color: rgba(122,231,255,0.5) !important; }
        .hh-cta, .hh-ghost, .hh-pill { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s, border-color .3s, background .3s; }
        .hh-cta:hover { transform: translateY(-2px); box-shadow: 0 18px 50px rgba(122,231,255,0.55) !important; }
        .hh-ghost:hover { transform: translateY(-2px); border-color: #7AE7FF !important; }
        .hh-pill:hover { background: rgba(122,231,255,0.16) !important; }
        .hh-today { display: flex; align-items: center; gap: 14px; max-width: 470px; margin-top: 26px; padding: 8px 18px 8px 8px; border-radius: 20px; text-decoration: none;
          background: linear-gradient(120deg, color-mix(in srgb, var(--acc) 16%, transparent), rgba(255,255,255,0.03));
          border: 1px solid color-mix(in srgb, var(--acc) 35%, transparent); backdrop-filter: blur(10px);
          transition: transform .4s cubic-bezier(.2,.8,.2,1), border-color .3s, box-shadow .4s; }
        .hh-today:hover { transform: translateY(-3px); border-color: var(--acc); box-shadow: 0 18px 50px color-mix(in srgb, var(--acc) 30%, transparent); }
        .hh-today-media { position: relative; flex: 0 0 auto; width: 92px; height: 58px; border-radius: 13px; overflow: hidden; background: var(--acc); display: grid; place-items: center; }
        .hh-today-media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
        .hh-today:hover .hh-today-media img { transform: scale(1.08); }
        .hh-today-media b { font: 700 22px 'Space Grotesk', sans-serif; color: #fff; }
        .hh-today-k { display: flex; align-items: center; gap: 7px; font: 700 9px 'Space Grotesk', sans-serif; letter-spacing: .18em; color: var(--acc); margin-bottom: 5px; }
        .hh-today-k i { width: 6px; height: 6px; border-radius: 50%; background: var(--acc); box-shadow: 0 0 10px var(--acc); animation: hhPulse 2s ease-in-out infinite; }
        .hh-today-t { display: block; font: 600 14px/1.3 'Space Grotesk', sans-serif; color: #f8f8f8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .hh-today-go { margin-left: auto; flex: 0 0 auto; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: var(--acc); font-size: 14px; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
        .hh-today:hover .hh-today-go { transform: translateX(3px) rotate(-8deg); }
        @media (max-width: 900px) {
          .hh-grid { grid-template-columns: 1fr !important; padding-top: 96px !important; }
          .hh-stage { height: 440px !important; }
          .pb-chip-wrap { display: none; }
        }
      `}</style>
    </section>
  )
}

const chipStyle = {
  display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 14px 9px 9px', borderRadius: 999,
  background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(14px)',
  boxShadow: '0 16px 40px rgba(0,0,0,0.4)', fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#f8f8f8', whiteSpace: 'nowrap',
}
const chipIcon = { width: 20, height: 20, borderRadius: '50%', color: '#06101c', fontSize: 11, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }

/* ─────────────────────────────────────────────────
   SHARED — soft design helpers for the home sections
───────────────────────────────────────────────── */
const homeWrap = { maxWidth: 1320, margin: '0 auto', padding: '0 clamp(24px,5vw,72px)', position: 'relative', zIndex: 1 }
const softGlass = {
  background: 'linear-gradient(160deg, rgba(255,255,255,0.055), rgba(255,255,255,0.015))',
  border: '1px solid rgba(255,255,255,0.09)',
  boxShadow: '0 30px 70px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
}

const homeMotion = (fn) => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', fn)
}

const homeReveal = (root, start = 'top 78%') => gsap.from(root.querySelectorAll('.h-reveal'), {
  y: 32, opacity: 0, filter: 'blur(8px)', stagger: 0.08, duration: 1.1, ease: 'expo.out', clearProps: 'filter,transform',
  scrollTrigger: { trigger: root, start },
})

const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

function SoftLabel({ n, children }) {
  return (
    <div className="h-reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '7px 14px 7px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, fontWeight: 700, color: '#06101c' }}>{n}</span>
      <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, color: 'rgba(248,248,248,0.6)', letterSpacing: '0.2em' }}>{children}</span>
    </div>
  )
}

/* ─────────────────────────────────────────────────
   01 — THE CHALLENGE · compact glass strip
───────────────────────────────────────────────── */
function IntroSection() {
  const ref = useRef()

  useGSAP(() => {
    homeMotion(() => {
      homeReveal(ref.current)
      ref.current.querySelectorAll('.ch-num').forEach((el) => {
        const o = { v: 0 }
        gsap.to(o, {
          v: 90, duration: 2, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(2, '0') },
        })
      })
    })
  }, { scope: ref })

  const cells = [
    ['DAYS', 'One experience, every single day.', softGrad],
    ['IDEAS', 'Each one different. Each one honest.', { color: '#f8f8f8' }],
    ['WEBSITES', 'Told through the web, not slides.', { color: 'transparent', WebkitTextStroke: '1.5px rgba(248,248,248,0.5)' }],
  ]
  const cats = CATEGORIES.filter((c) => c !== 'ALL')

  return (
    <section ref={ref} style={{ padding: 'clamp(48px,6vw,80px) 0 clamp(36px,4vw,56px)', background: '#05070b', position: 'relative', overflow: 'hidden' }}>
      <div style={homeWrap}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
          <SoftLabel n="01">THE CHALLENGE</SoftLabel>
          <span className="h-reveal" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: 'rgba(248,248,248,0.35)' }}>DEC 2026 — MAR 2027</span>
        </div>

        <div className="h-reveal ch-panel" onPointerMove={spotlight} style={{ ...softGlass, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderRadius: 28, position: 'relative', overflow: 'hidden' }}>
          {cells.map(([label, desc, numStyle], i) => (
            <div key={label} className="ch-cell" style={{ position: 'relative', padding: 'clamp(22px,2.6vw,34px)', borderLeft: i ? '1px solid rgba(255,255,255,0.07)' : 'none', display: 'flex', alignItems: 'center', gap: 'clamp(14px,1.6vw,22px)' }}>
              <span className="ch-num" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(48px,5.4vw,80px)', lineHeight: 0.9, letterSpacing: '-0.05em', ...numStyle }}>90</span>
              <div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: '#f8f8f8' }}>{label}</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, lineHeight: 1.5, color: 'rgba(248,248,248,0.5)', marginTop: 6, maxWidth: 190 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-reveal" style={{ marginTop: 16, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
          <div style={{ display: 'flex', gap: 10, width: 'max-content', animation: 'chScroll 45s linear infinite' }}>
            {[...cats, ...cats].map((c, i) => (
              <span key={i} style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.16em', color: 'rgba(248,248,248,0.55)', padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', whiteSpace: 'nowrap' }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ch-panel::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .4s;
          background: radial-gradient(380px circle at var(--x,50%) var(--y,50%), rgba(122,231,255,0.1), transparent 60%); }
        .ch-panel:hover::before { opacity: 1; }
        @keyframes chScroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @media (max-width: 820px) {
          .ch-panel { grid-template-columns: 1fr !important; }
          .ch-cell { border-left: none !important; border-top: 1px solid rgba(255,255,255,0.07); }
          .ch-cell:first-child { border-top: none; }
        }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   Slim divider — words drift with scroll
───────────────────────────────────────────────── */
function MarqueeDivider() {
  const ref = useRef()

  useGSAP(() => {
    homeMotion(() => {
      gsap.fromTo(ref.current.querySelector('.md-row'), { xPercent: 0 }, {
        xPercent: -30, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    })
  }, { scope: ref })

  const words = ['ONE IDEA', 'ONE WEBSITE', 'EVERY DAY', 'SOFT DESIGN', 'BUILT IN PUBLIC']

  return (
    <div ref={ref} style={{ padding: 'clamp(22px,3vw,36px) 0', overflow: 'hidden', background: '#05070b', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="md-row" style={{ display: 'flex', alignItems: 'center', gap: '0.45em', whiteSpace: 'nowrap', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(30px,4.6vw,64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45em' }}>
            <span style={i % 2 ? { color: 'transparent', WebkitTextStroke: '1px rgba(248,248,248,0.25)' } : softGrad}>{w}</span>
            <span style={{ fontSize: '0.4em', color: 'rgba(167,139,250,0.6)' }}>✦</span>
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

/* ─────────────────────────────────────────────────
   03 — ABOUT · 3D profile card + skills
───────────────────────────────────────────────── */
const SKILLS = [['PRODUCT DESIGN', 92], ['FRONTEND DEV', 85], ['CREATIVE TECH', 78], ['STRATEGIC THINKING', 70]]

function AboutSection() {
  const ref = useRef()
  const cardRef = useRef()
  const tilt = useRef(null)

  useGSAP(() => {
    homeMotion(() => {
      homeReveal(ref.current)
      gsap.from(ref.current.querySelectorAll('.sk-fill'), {
        scaleX: 0, stagger: 0.12, duration: 1.6, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.sk-list'), start: 'top 88%' },
      })
      tilt.current = {
        x: gsap.quickTo(cardRef.current, 'rotationX', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(cardRef.current, 'rotationY', { duration: 0.8, ease: 'power3' }),
      }
      return () => { tilt.current = null }
    })
  }, { scope: ref })

  const onCardMove = (e) => {
    spotlight(e)
    if (!tilt.current) return
    const r = e.currentTarget.getBoundingClientRect()
    tilt.current.y(((e.clientX - r.left) / r.width - 0.5) * 12)
    tilt.current.x(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onCardLeave = () => { tilt.current?.x(0); tilt.current?.y(0) }

  return (
    <section ref={ref} id="about" style={{ padding: 'clamp(56px,7vw,96px) 0', background: '#05070b', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: '-10%', top: '20%', width: '36vw', height: '36vw', borderRadius: '50%', background: '#0a66c2', filter: 'blur(110px)', opacity: 0.22, pointerEvents: 'none' }} />
      <div className="ab-grid" style={{ ...homeWrap, display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 'clamp(32px,5vw,80px)', alignItems: 'center' }}>
        {/* Profile card */}
        <div className="h-reveal" style={{ perspective: 1200 }}>
          <div ref={cardRef} className="ab-card" onPointerMove={onCardMove} onPointerLeave={onCardLeave} style={{ ...softGlass, position: 'relative', overflow: 'hidden', borderRadius: 30, padding: 'clamp(24px,2.8vw,34px)', transformStyle: 'preserve-3d' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: -3, borderRadius: '50%', background: 'conic-gradient(#7AE7FF, #a78bfa, #0a66c2, #7AE7FF)', animation: 'abSpin 6s linear infinite' }} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(135deg, #12223d, #0a1222)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 20, color: '#f8f8f8' }}>RN</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 20, color: '#f8f8f8' }}>Raj Nandani</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(248,248,248,0.5)' }}>Creative technologist</div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 999, background: 'rgba(122,231,255,0.1)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.14em', color: '#7AE7FF' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#7AE7FF', boxShadow: '0 0 8px #7AE7FF' }} />OPEN TO COLLABORATE
              </span>
            </div>

            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500, fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: 1.45, color: 'rgba(248,248,248,0.88)', margin: '26px 0', letterSpacing: '-0.01em' }}>
              “I don't just accept how things are. I ask why they work, what they assume, and <span style={softGrad}>what they miss.</span>”
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[['90', 'DAYS'], ['10', 'CATEGORIES'], [LIVE_N, 'LIVE NOW']].map(([n, l]) => (
                <div key={l} style={{ padding: '14px 12px', borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 24, lineHeight: 1, ...(l === 'LIVE NOW' ? softGrad : { color: '#f8f8f8' }) }}>{n}</div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.16em', color: 'rgba(248,248,248,0.4)', marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copy + skills */}
        <div>
          <SoftLabel n="03">ABOUT</SoftLabel>
          <h2 style={{ margin: '22px 0 0', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(34px,4.4vw,64px)', lineHeight: 1, letterSpacing: '-0.035em' }}>
            <span className="h-reveal" style={{ display: 'block', color: '#f8f8f8' }}>I observe.</span>
            <span className="h-reveal" style={{ display: 'block', color: 'rgba(248,248,248,0.42)' }}>I question.</span>
            <span className="h-reveal" style={{ display: 'block', ...softGrad, paddingBottom: 4 }}>I build.</span>
          </h2>
          <p className="h-reveal" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.75, color: 'rgba(248,248,248,0.55)', maxWidth: 500, margin: '22px 0 30px' }}>
            A creative technologist at the meeting point of design, technology and human behaviour. This project is a public record of how I think, not just what I build.
          </p>
          <div className="sk-list h-reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 28px', maxWidth: 540 }}>
            {SKILLS.map(([label, pct]) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.14em', marginBottom: 8 }}>
                  <span style={{ color: 'rgba(248,248,248,0.65)' }}>{label}</span>
                  <span style={{ color: '#7AE7FF' }}>{pct}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <div className="sk-fill" style={{ width: `${pct}%`, height: '100%', borderRadius: 3, transformOrigin: 'left', background: 'linear-gradient(90deg, #7AE7FF, #a78bfa)', boxShadow: '0 0 12px rgba(122,231,255,0.5)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ab-card::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .4s;
          background: radial-gradient(340px circle at var(--x,50%) var(--y,50%), rgba(167,139,250,0.14), transparent 60%); }
        .ab-card:hover::before { opacity: 1; }
        @keyframes abSpin { to { transform: rotate(360deg) } }
        @media (max-width: 900px) { .ab-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 520px) { .sk-list { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   04 — PHILOSOPHY · scroll-lit statement, light follows cursor
───────────────────────────────────────────────── */
const PHILOSOPHY = "I don't just want to build websites. I want to *express* *ideas* through them."

function PhilosophySection() {
  const ref = useRef()
  const orbRef = useRef()
  const follow = useRef(null)

  useGSAP(() => {
    homeMotion(() => {
      homeReveal(ref.current)
      gsap.fromTo(ref.current.querySelectorAll('.ph-word'), { opacity: 0.15, filter: 'blur(4px)' }, {
        opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: ref.current.querySelector('.ph-text'), start: 'top 82%', end: 'bottom 55%', scrub: true },
      })
      follow.current = {
        x: gsap.quickTo(orbRef.current, 'x', { duration: 1.6, ease: 'power3' }),
        y: gsap.quickTo(orbRef.current, 'y', { duration: 1.6, ease: 'power3' }),
      }
      return () => { follow.current = null }
    })
  }, { scope: ref })

  const onMove = (e) => {
    if (!follow.current) return
    const r = ref.current.getBoundingClientRect()
    follow.current.x(e.clientX - r.left - r.width / 2)
    follow.current.y(e.clientY - r.top - r.height / 2)
  }

  return (
    <section ref={ref} id="philosophy" onPointerMove={onMove} style={{ padding: 'clamp(64px,8vw,112px) 0', background: '#05070b', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0 }}>
        <div ref={orbRef} style={{ position: 'absolute', width: '42vw', height: '42vw', left: '-21vw', top: '-21vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.35), rgba(10,102,194,0.25) 45%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      </div>
      <div style={homeWrap}>
        <SoftLabel n="04">PHILOSOPHY</SoftLabel>
        <p className="ph-text" style={{ margin: '28px auto 0', maxWidth: 980, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(30px,4.4vw,64px)', lineHeight: 1.08, letterSpacing: '-0.035em', color: '#f8f8f8' }}>
          {PHILOSOPHY.split(' ').map((w, i) => {
            const hot = w.startsWith('*')
            return <span key={i} className="ph-word" style={hot ? softGrad : undefined}>{w.replace(/\*/g, '')} </span>
          })}
        </p>
        <p className="h-reveal" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: 'rgba(248,248,248,0.5)', maxWidth: 460, margin: '26px auto 0' }}>
          Technology is the medium. The idea is the message. Every one of these 90 days is proof of that.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   05 — CONNECT · magnetic glass cards
───────────────────────────────────────────────── */
function SocialSection() {
  const ref = useRef()

  useGSAP(() => {
    homeMotion(() => {
      homeReveal(ref.current)
      gsap.from(ref.current.querySelectorAll('.so-card'), {
        y: 50, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out', clearProps: 'transform',
        scrollTrigger: { trigger: ref.current.querySelector('.so-grid'), start: 'top 85%' },
      })
    })
  }, { scope: ref })

  const magnet = (e) => {
    spotlight(e)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    gsap.to(e.currentTarget, { x: (e.clientX - r.left - r.width / 2) * 0.05, y: (e.clientY - r.top - r.height / 2) * 0.08, duration: 0.6, ease: 'power3.out' })
  }
  const release = (e) => gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })

  return (
    <section ref={ref} style={{ padding: 'clamp(56px,7vw,96px) 0', background: '#05070b', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={homeWrap}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 'clamp(28px,3.5vw,44px)' }}>
          <div>
            <SoftLabel n="05">CONNECT</SoftLabel>
            <h2 style={{ margin: '22px 0 0', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(34px,4.4vw,64px)', lineHeight: 1, letterSpacing: '-0.035em', color: '#f8f8f8' }}>
              <span className="h-reveal" style={{ display: 'block' }}>Let's build something</span>
              <span className="h-reveal" style={{ display: 'block', ...softGrad, paddingBottom: 4 }}>meaningful.</span>
            </h2>
          </div>
          <p className="h-reveal" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: 'rgba(248,248,248,0.5)', maxWidth: 340, margin: 0 }}>
            Open to conversation, collaboration and good ideas. Say hello where I post every day.
          </p>
        </div>

        <div className="so-grid" style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 16 }}>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="so-card" onPointerMove={magnet} onPointerLeave={release} style={{
            background: 'radial-gradient(circle at 85% 15%, rgba(122,231,255,0.28), transparent 45%), linear-gradient(145deg, #0d3a6e 0%, #0a2550 50%, #081733 100%)',
            border: '1px solid rgba(122,231,255,0.25)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(145deg, #2a96f5, #0a66c2)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(10,102,194,0.6), inset 0 1px 0 rgba(255,255,255,0.35)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28z" /></svg>
              </div>
              <span className="so-arrow">↗</span>
            </div>
            <div>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.2em', color: '#7AE7FF', marginBottom: 8 }}>DAILY POSTS · PRIMARY</div>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(26px,2.6vw,36px)', color: '#f8f8f8', letterSpacing: '-0.02em' }}>LinkedIn</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: 'rgba(248,248,248,0.65)', marginTop: 8, maxWidth: 380 }}>Every new website lands here first, with the idea behind it. Follow the journey and join the conversation.</div>
            </div>
          </a>

          <a href="https://github.com/nandani77" target="_blank" rel="noopener noreferrer" className="so-card" onPointerMove={magnet} onPointerLeave={release} style={{ ...softGlass }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#f8f8f8"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.8 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
              </div>
              <span className="so-arrow">↗</span>
            </div>
            <div>
              <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 11, color: 'rgba(122,231,255,0.8)', marginBottom: 10 }}>{`{ day: ${LIVE_N}, status: "live", total: 90 }`}</div>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(26px,2.6vw,36px)', color: '#f8f8f8', letterSpacing: '-0.02em' }}>GitHub</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: 'rgba(248,248,248,0.55)', marginTop: 8 }}>The open code behind every one of the 90 experiences.</div>
            </div>
          </a>
        </div>
      </div>

      <style>{`
        .so-card { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; gap: 36px;
          min-height: 260px; padding: clamp(24px,2.8vw,34px); border-radius: 30px; text-decoration: none; transition: border-color .4s, box-shadow .4s; }
        .so-card::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .4s;
          background: radial-gradient(360px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.12), transparent 60%); }
        .so-card:hover { border-color: rgba(122,231,255,0.45) !important; box-shadow: 0 30px 80px rgba(10,102,194,0.3); }
        .so-card:hover::before { opacity: 1; }
        .so-card > * { position: relative; }
        .so-arrow { width: 42px; height: 42px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 16px; color: #f8f8f8; border: 1px solid rgba(255,255,255,0.2); transition: transform .4s cubic-bezier(.2,.8,.2,1), background .3s, color .3s; }
        .so-card:hover .so-arrow { transform: rotate(45deg); background: #7AE7FF; color: #06101c; border-color: transparent; }
        @media (max-width: 820px) { .so-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

export default function HomePage() {
  return (
    <div style={{ background: '#05070b', minHeight: '100svh' }}>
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
