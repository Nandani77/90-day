import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { lenisRef } from '../lib/lenis.js'
import { CollectScene, CurdleScene, CutScene, HeatScene, PressScene, PROCESS_CSS } from './Day02Process.jsx'
import { Eyebrow, SplitChars } from './day02/Bits.jsx'
import {
  body, BROWN, CREAM, display, label, MILK, ORANGE, PACKS, revealIn, scrollToId, SECTIONS,
  useInView, usePointer, usePrefersReduced, wrap,
} from './day02/kit.js'
import { FinalSection, FreshSection, PackSection, QualitySection } from './day02/Story.jsx'
import './day02/day02.css'

gsap.registerPlugin(ScrollTrigger)

const Day02Scene = lazy(() => import('../scenes/Day02Scene.jsx'))
const Day02ProcessScene = lazy(() => import('../scenes/Day02ProcessScene.jsx'))

/* ─────────────────────────────────────────────────
   HEADER — marquee + brand bar + full-screen menu
───────────────────────────────────────────────── */
const MARQUEE = ['MALAI · FRESH PANEER', 'PRESSED AT DAWN', '18 G PROTEIN / 100 G', '0 PRESERVATIVES', 'DAIRY TO DOOR IN 6H', 'DAY 02 / 90', 'THREE.JS · REACT · GSAP', 'BUILT WITH CLAUDE']

function Header() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const tl = useRef(null)
  const closeRef = useRef(null)
  const menuBtnRef = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hd', { yPercent: -120, duration: 1.2, ease: 'expo.out', delay: 0.35 })
    })
  }, { scope: rootRef })

  /* menu in / out, built fresh each time so it can be interrupted cleanly */
  useEffect(() => {
    const root = rootRef.current
    const menu = root.querySelector('.mn')
    const links = root.querySelectorAll('.mn-link')
    const fades = root.querySelectorAll('.mn-fade')
    tl.current?.kill()
    if (open) {
      lenisRef.current?.stop()
      tl.current = gsap.timeline()
        .set(menu, { visibility: 'visible' })
        .fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'expo.inOut' })
        .fromTo(links, { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.055 }, 0.5)
        .fromTo(fades, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.05 }, 0.45)
      closeRef.current?.focus({ preventScroll: true })
    } else if (getComputedStyle(menu).visibility === 'visible') {
      lenisRef.current?.start()
      tl.current = gsap.timeline()
        .to(links, { yPercent: -115, duration: 0.45, ease: 'power3.in', stagger: 0.025 })
        .to(menu, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.7, ease: 'expo.inOut' }, 0.25)
        .set(menu, { visibility: 'hidden' })
      menuBtnRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenisRef.current?.start()
    }
  }, [])

  const go = (id) => {
    setOpen(false)
    setTimeout(() => scrollToId(id), 600)
  }

  const items = MARQUEE.map((t, i) => (
    <span key={i} className="mq-item" style={{ opacity: i % 2 ? 0.55 : 0.92 }}>
      {t}<i className="mq-dot" />
    </span>
  ))

  return (
    <div ref={rootRef}>
      <header className="hd">
        <div className="mq" aria-hidden="true">
          <div className="mq-track">{items}{items}</div>
        </div>
        <div className="hd-bar">
          <button type="button" className="hd-brand" onClick={() => scrollToId('d2-hero')} aria-label="MALAI, back to top">
            <span className="hd-mark" aria-hidden="true" />
            <span style={{ ...display, fontWeight: 700, fontSize: 19, letterSpacing: '0.06em', color: MILK }}>MALAI</span>
            <span className="hd-sub" style={{ ...label, fontSize: 9, color: 'rgba(255,248,239,0.45)' }}>FRESH PANEER</span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" className="hd-order" onClick={() => scrollToId('d2-product')}>ORDER</button>
            <button ref={menuBtnRef} type="button" className="hd-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className="mn" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <div className="mn-glow" aria-hidden="true" />
        <div className="mn-top">
          <span className="mn-fade" style={{ ...display, fontWeight: 700, fontSize: 19, letterSpacing: '0.06em', color: MILK }}>MALAI</span>
          <button ref={closeRef} type="button" className="mn-close mn-fade" onClick={() => setOpen(false)} aria-label="Close menu" tabIndex={open ? 0 : -1}>
            <span /><span />
          </button>
        </div>
        <nav className="mn-list">
          {SECTIONS.map(([id, name], i) => (
            <div key={id} className="mn-row">
              <button type="button" className="mn-link" onClick={() => go(id)} tabIndex={open ? 0 : -1}>
                <small>0{i + 1}</small>{name}
              </button>
            </div>
          ))}
        </nav>
        <div className="mn-foot mn-fade">
          <Link to="/" tabIndex={open ? 0 : -1}>← 90 DAYS ARCHIVE</Link>
          <span>DAY 02 · A CONCEPT BRAND BY RAJ NANDANI</span>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────
   HERO + PRODUCT share one sticky 3D canvas.
   The floating cubes drift to centre, then stack into the pack.
───────────────────────────────────────────────── */
function Seal() {
  return (
    <div className="d2-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120" width="132" height="132">
        <defs>
          <path id="d2circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text style={{ ...display, fontSize: 10, fontWeight: 700, letterSpacing: 3 }} fill={MILK}>
          <textPath href="#d2circle">100% FRESH ✦ PRESSED THIS MORNING ✦</textPath>
        </text>
      </svg>
      <span className="d2-seal-core">
        <b>6H</b>
        <small>DAIRY → DOOR</small>
      </span>
    </div>
  )
}

function HeroSection() {
  return (
    <section id="d2-hero" className="d2-hero">
      <div className="d2-curtain" aria-hidden="true" />
      <div className="d2-light" aria-hidden="true" />
      <div className="d2-grain" aria-hidden="true" />
      <div aria-hidden="true" className="d2-bigtype">FRESH</div>

      <div style={{ ...wrap, width: '100%', zIndex: 2 }} className="d2-hero-grid">
        <div className="d2-hero-copy">
          <div className="d2-hero-in d2-chip">
            <span className="d2-pulse" />
            DAY 02 · FRESH MALAI PANEER
          </div>

          <h1 className="d2-h1">
            <span className="d2-line"><span className="d2-l1">Soft.</span></span>
            <span className="d2-line"><SplitChars text="Fresh." /></span>
            <span className="d2-line"><span className="d2-l3">Cubed.</span></span>
          </h1>

          <p className="d2-hero-in" style={{ ...body, fontSize: 'clamp(15px, 1.25vw, 18px)', lineHeight: 1.6, color: 'rgba(255,248,239,0.9)', maxWidth: 410, margin: '28px 0 34px' }}>
            Malai paneer, pressed this morning. An everyday product, told the way premium brands tell theirs.
          </p>

          <div className="d2-hero-in" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => scrollToId('d2-product')} className="d2-btn d2-btn-milk">
              SEE THE PACKS <span aria-hidden="true">↓</span>
            </button>
            <button type="button" onClick={() => scrollToId('d2-process')} className="d2-btn d2-btn-ghost">
              EXPLORE THE STORY <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      <Seal />

      <div className="d2-hero-in d2-scrollcue" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  )
}

function ProductSection({ sizeRef }) {
  const [pick, setPick] = useState(1)
  const [added, setAdded] = useState(false)
  const priceRef = useRef(null)
  const priceVal = useRef({ v: PACKS[1].price })

  useEffect(() => {
    sizeRef.current = PACKS[pick].size
    const tw = gsap.to(priceVal.current, {
      v: PACKS[pick].price, duration: 0.7, ease: 'power3.out',
      onUpdate: () => { if (priceRef.current) priceRef.current.textContent = `₹${Math.round(priceVal.current.v)}` },
    })
    return () => tw.kill()
  }, [pick, sizeRef])

  useEffect(() => {
    if (!added) return
    const id = setTimeout(() => setAdded(false), 1800)
    return () => clearTimeout(id)
  }, [added])

  return (
    <section id="d2-product" className="d2-product d2-card">
      <div aria-hidden="true" className="d2-outline">MALAI</div>

      <div style={{ ...wrap, width: '100%', zIndex: 2 }} className="d2-prod-grid">
        <div className="d2-prod-left" aria-hidden="true">
          <span className="d2-prod-tag">{PACKS[pick].w} · {PACKS[pick].note.toUpperCase()}</span>
        </div>

        <div>
          <Eyebrow n="01">THE PRODUCT</Eyebrow>
          <h2 style={{ ...display, fontWeight: 700, fontSize: 'clamp(40px, 5vw, 76px)', lineHeight: 0.96, letterSpacing: '-0.05em', color: BROWN, margin: 0 }}>
            <span className="d2-mask"><span className="d2-reveal" style={{ display: 'block' }}>Pressed at dawn.</span></span>
            <span className="d2-mask"><span className="d2-reveal" style={{ display: 'block', color: ORANGE }}>On your plate by noon.</span></span>
          </h2>

          <div className="d2-reveal d2-stats">
            {[['18g', 'Protein / 100g'], ['0', 'Preservatives'], ['6h', 'Dairy to door']].map(([n, l]) => (
              <div key={l} className="d2-stat">
                <b>{n}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>

          <div className="d2-reveal d2-packs" role="radiogroup" aria-label="Choose a pack size">
            <span className="d2-pack-pill" style={{ transform: `translateX(${pick * 100}%)` }} aria-hidden="true" />
            {PACKS.map((p, i) => (
              <button key={p.w} type="button" role="radio" aria-checked={pick === i} onClick={() => setPick(i)} className={`d2-pack ${pick === i ? 'is-on' : ''}`}>
                <b>{p.w}</b>
                <span>{p.note}</span>
              </button>
            ))}
          </div>

          <div className="d2-reveal" style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <div>
              <div style={{ ...label, fontSize: 9, color: 'rgba(36,18,7,0.45)' }}>PRICE</div>
              <div ref={priceRef} style={{ ...display, fontWeight: 700, fontSize: 'clamp(44px, 4.4vw, 60px)', letterSpacing: '-0.05em', color: BROWN, lineHeight: 1 }}>₹{PACKS[1].price}</div>
            </div>
            <button type="button" onClick={() => setAdded(true)} className={`d2-btn d2-btn-orange ${added ? 'is-added' : ''}`} aria-live="polite">
              {added ? 'ADDED TO CART ✓' : 'ADD TO CART'}
            </button>
          </div>
          <div className="d2-reveal" style={{ ...body, fontSize: 11, color: 'rgba(36,18,7,0.42)', marginTop: 16 }}>
            Concept store for Day 02. Pick a size and watch the block change.
          </div>
        </div>
      </div>
    </section>
  )
}

function StoryStage({ reduced }) {
  const stageRef = useRef(null)
  const progressRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const sizeRef = useRef(1)
  const inView = useInView(stageRef, '100px')
  usePointer(mouseRef)

  useGSAP(() => {
    const root = stageRef.current
    const product = root.querySelector('#d2-product')

    ScrollTrigger.create({
      trigger: product, start: 'top bottom', end: 'top 15%',
      onUpdate: (s) => { progressRef.current = s.progress },
    })

    gsap.fromTo(root, { backgroundColor: ORANGE }, {
      backgroundColor: CREAM, ease: 'none',
      scrollTrigger: { trigger: product, start: 'top 80%', end: 'top 25%', scrub: true },
    })

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.05 })
      tl.to('.d2-curtain', { yPercent: -100, duration: 1.25, ease: 'expo.inOut' })
        .from('.d2-bigtype', { yPercent: 25, opacity: 0, duration: 1.8, ease: 'expo.out' }, 0.55)
        .from('.d2-l1', { yPercent: 118, duration: 1.2, ease: 'expo.out' }, 0.8)
        .from('.d2-ch', { yPercent: 118, rotate: 10, duration: 1.1, ease: 'expo.out', stagger: 0.045 }, 0.92)
        .fromTo('.d2-l3', { yPercent: 118, color: MILK }, { yPercent: 0, duration: 1.2, ease: 'expo.out' }, 1.1)
        .to('.d2-l3', { color: BROWN, duration: 1, ease: 'power2.out' }, 1.55)
        .from('.d2-hero-in', { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' }, 1.25)
        .from('.d2-seal', { scale: 0.4, opacity: 0, rotate: -120, duration: 1.4, ease: 'expo.out' }, 1.35)

      const out = { trigger: '#d2-hero', start: 'top top', end: 'bottom 25%', scrub: true }
      gsap.to('.d2-hero-copy', { yPercent: -28, opacity: 0, ease: 'none', scrollTrigger: out })
      gsap.to('.d2-seal', { y: -120, opacity: 0, ease: 'none', scrollTrigger: out })
      gsap.to('.d2-bigtype', { xPercent: -14, yPercent: -10, ease: 'none', scrollTrigger: { ...out, end: 'bottom top' } })
      gsap.from('.d2-outline', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: product, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => { gsap.set('.d2-curtain', { display: 'none' }) })
    revealIn(root)
  }, { scope: stageRef })

  return (
    <div ref={stageRef} style={{ position: 'relative', isolation: 'isolate', background: ORANGE }}>
      <div style={{ position: 'sticky', top: 0, height: '100svh', marginBottom: '-100svh', zIndex: 1, pointerEvents: 'none' }}>
        <Suspense fallback={null}>
          <Day02Scene progressRef={progressRef} mouseRef={mouseRef} sizeRef={sizeRef} reduced={reduced} active={inView} />
        </Suspense>
      </div>
      <HeroSection />
      <ProductSection sizeRef={sizeRef} />
    </div>
  )
}

/* ─────────────────────────────────────────────────
   PROCESS — the main attraction.
   One pinned 3D stage, five cinematic steps, fully scroll-driven.
───────────────────────────────────────────────── */
const STEPS = [
  { name: 'MILK', line: 'It all begins with fresh milk.', meta: '5:00 AM · 40 LITRES', tint: '#FFFAF3', spot: '#ffffff', V: CollectScene },
  { name: 'HEAT', line: 'Gently heated to the right temperature.', meta: '20 MIN · 90°C', tint: '#FFDCC2', spot: '#ffab6e', V: HeatScene },
  { name: 'CURDLE', line: 'Milk separates into soft curds and whey.', meta: 'LEMON · 2 MIN', tint: '#FBEFC6', spot: '#fff0a0', V: CurdleScene },
  { name: 'PRESS', line: 'Pressed into a firm, fresh block.', meta: 'MUSLIN · 60 MIN', tint: '#F5E5D0', spot: '#ffffff', V: PressScene },
  { name: 'CUT', line: 'One firm block. Perfectly cut cubes.', meta: '2.5 CM · EQUAL CUBES', tint: '#FBE3C6', spot: '#ffc98f', V: CutScene },
]

const DUR = [3.4, 3.6, 3.8, 4, 4.6] // seconds per step
const END = 4.92 // stop with the cubes floating above the board

/* blend step colours: each change starts at step+0.75 and lasts 0.5 */
const colorAt = (arr, p) => {
  const k = Math.max(-1, Math.min(arr.length - 2, Math.floor(p - 0.75)))
  if (k < 0) return arr[0]
  const f = Math.min(1, Math.max(0, (p - 0.75 - k) / 0.5))
  return gsap.utils.interpolate(arr[k], arr[k + 1], f)
}

function ProcessSection({ reduced }) {
  const secRef = useRef(null)
  const progressRef = useRef(-0.3)
  const mouseRef = useRef({ x: 0, y: 0 })
  const tlRef = useRef(null)
  const userPaused = useRef(false)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [lite] = useState(() => typeof window !== 'undefined' && window.innerWidth < 760)
  const inView = useInView(secRef, '500px')
  usePointer(mouseRef)

  useGSAP(() => {
    if (reduced) return
    const root = secRef.current
    const fog = root.querySelector('.px-fog')
    const rings = root.querySelector('.px-rings')
    const n = STEPS.length
    const bgs = STEPS.map((s) => s.tint)
    const spots = STEPS.map((s) => s.spot)
    const proxy = { p: -0.3, fade: 1 }

    const render = () => {
      const p = proxy.p
      progressRef.current = p
      const steam = Math.max(0, 1 - Math.abs(p - 1.95) / 0.16) * 0.92
      fog.style.opacity = String(Math.max(steam, proxy.fade))
      root.style.backgroundColor = colorAt(bgs, p)
      root.style.setProperty('--spot', colorAt(spots, p))
      const step = Math.min(n - 1, Math.max(0, Math.floor(p)))
      root.style.setProperty('--step', String(Math.min(1, Math.max(0, (p - step) / (step === n - 1 ? END - step : 1)))))
      gsap.set(rings, { rotate: p * 22, scale: 0.92 + 0.03 * Math.max(0, p) })
      setActive(step)
    }

    /* the whole journey plays on its own — scroll only decides when */
    const tl = gsap.timeline({ paused: true, repeat: -1, onUpdate: render })
    tl.set(proxy, { p: -0.3, fade: 1 })
      .to(proxy, { fade: 0, duration: 0.8, ease: 'power1.out' }, 0)
      .to(proxy, { p: 0, duration: 1.3, ease: 'power2.out' }, 0.1)
    STEPS.forEach((_, i) => {
      tl.addLabel(`s${i}`)
      tl.to(proxy, { p: i === n - 1 ? END : i + 1, duration: DUR[i], ease: 'sine.inOut' })
    })
    tl.to({}, { duration: 2.6 }) // let the cubes float
      .to(proxy, { fade: 1, duration: 0.8, ease: 'power1.in' })
    tlRef.current = tl
    render()

    ScrollTrigger.create({
      trigger: root, start: 'top 65%', end: 'bottom 35%',
      onToggle: (self) => {
        if (self.isActive && !userPaused.current) tl.play()
        else tl.pause()
      },
    })
  }, { scope: secRef, dependencies: [reduced] })

  const goTo = (i) => {
    const tl = tlRef.current
    if (!tl) return
    userPaused.current = false
    setPlaying(true)
    tl.seek(`s${i}`).play()
  }
  const toggle = () => {
    const tl = tlRef.current
    if (!tl) return
    if (tl.paused()) {
      userPaused.current = false
      tl.play()
      setPlaying(true)
    } else {
      userPaused.current = true
      tl.pause()
      setPlaying(false)
    }
  }

  if (reduced) {
    return (
      <section id="d2-process" style={{ background: CREAM, padding: '120px 0 90px' }}>
        <div style={wrap}>
          <Eyebrow n="02" className="">HOW PANEER IS MADE</Eyebrow>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {STEPS.map(({ name, line, V }, i) => (
              <div key={name} style={{ background: '#fff', borderRadius: 24, padding: 20 }}>
                <div style={{ height: 200 }}><V /></div>
                <div style={{ ...label, fontSize: 10, color: ORANGE, margin: '12px 0 6px' }}>0{i + 1} / 05</div>
                <h3 style={{ ...display, fontWeight: 700, fontSize: 28, color: BROWN, margin: '0 0 6px' }}>{name}</h3>
                <p style={{ ...body, fontSize: 14, color: 'rgba(36,18,7,0.62)', margin: 0 }}>{line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={secRef} id="d2-process" className="px d2-card" style={{ background: STEPS[0].tint, '--spot': STEPS[0].spot }}>
      <div className="px-spot" aria-hidden="true" />
      <svg className="px-rings" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" />
        <circle cx="100" cy="100" r="78" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="62" />
        <circle cx="196" cy="100" r="2.4" className="px-ring-dot" />
      </svg>
      <div className="px-canvas" aria-hidden="true">
        {inView && (
          <Suspense fallback={null}>
            <Day02ProcessScene progressRef={progressRef} mouseRef={mouseRef} lite={lite} active={inView} />
          </Suspense>
        )}
      </div>
      <div className="px-fog" aria-hidden="true" />

      <div className="px-ui">
        <div className="px-top" style={wrap}>
          <span style={{ ...label, color: ORANGE, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 26, height: 1.5, background: ORANGE }} /> 02 — HOW PANEER IS MADE
          </span>
        </div>
        <div className="px-ctl" role="group" aria-label="Paneer making animation">
          {STEPS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              className={`px-dot ${i === active ? 'is-on' : ''} ${i < active ? 'is-done' : ''}`}
              aria-label={`Step ${i + 1}: ${s.name.toLowerCase()}`}
              aria-current={i === active ? 'step' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
          <button type="button" className="px-play" aria-label={playing ? 'Pause animation' : 'Play animation'} onClick={toggle}>
            {playing
              ? <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2.5" y="2" width="2.4" height="8" rx="1" /><rect x="7.1" y="2" width="2.4" height="8" rx="1" /></svg>
              : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2v7.6L10 6z" /></svg>}
          </button>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────────────── */
export default function Day02() {
  const reduced = usePrefersReduced()

  const rootRef = useRef(null)

  useEffect(() => {
    let alive = true
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh() })
    return () => { alive = false }
  }, [])

  /* page-wide polish: progress line, sections that open like cards, magnetic buttons */
  useGSAP(() => {
    gsap.to('.d2-progress i', {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.4 },
    })
    if (reduced) return
    gsap.utils.toArray('.d2-card').forEach((el) => {
      gsap.fromTo(el,
        { clipPath: 'inset(0% 5% 0% 5% round 56px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 12%', scrub: 0.6 },
        })
    })
    if (!window.matchMedia('(pointer: fine)').matches) return
    const btns = gsap.utils.toArray('.d2-btn')
    const offs = btns.map((b) => {
      const move = (e) => {
        const r = b.getBoundingClientRect()
        b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 14}px`)
        b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`)
      }
      const leave = () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px') }
      b.addEventListener('pointermove', move)
      b.addEventListener('pointerleave', leave)
      return () => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave) }
    })
    return () => offs.forEach((off) => off())
  }, { scope: rootRef, dependencies: [reduced] })

  return (
    <div ref={rootRef} className="d2" style={{ background: CREAM }}>
      <div className="d2-progress" aria-hidden="true"><i /></div>
      <Header />
      <main>
        <StoryStage reduced={reduced} />
        <ProcessSection reduced={reduced} />
        <FreshSection />
        <PackSection reduced={reduced} />
        <QualitySection />
        <FinalSection />
      </main>
      <style>{PROCESS_CSS}</style>
    </div>
  )
}
