import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { days } from '../data/days.js'

gsap.registerPlugin(ScrollTrigger)

const Day01Scene = lazy(() => import('../scenes/Day01Scene.jsx'))

const nextDay = days[1]

/* ─────────────────────────────────────────────────
   TOP TICKER — running script at page top
───────────────────────────────────────────────── */
function TopTicker() {
  const items = [
    'DAY 01 / 90',
    'WHATSAPP SLOWED DOWN',
    'MY IDEAS DIDN\'T',
    'SOFT DESIGN · THE NEW ERA',
    '90 DAYS',
    '90 WEBSITES',
    '90 IDEAS',
    'LIVE · DEC 15 2026',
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
   HERO — CINEMATIC GLASS SHATTER
   Phase 1 : WhatsApp glass logo   (on load)
   Phase 2 : Glass shatters        (on hover / tap)
   Phase 3 : LinkedIn GIF revealed (neon energy)
───────────────────────────────────────────────── */

/* WhatsApp phone icon path */
const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

/* LinkedIn icon path */
const rand = (a, b) => a + Math.random() * (b - a)

/* Radial fracture pattern around the impact point (px, py) */
function buildShatter(W, H, px, py) {
  const RAYS = 9
  const maxR = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)) * 1.25
  const base = Math.random() * Math.PI * 2
  const angles = Array.from({ length: RAYS }, (_, i) => base + (i + rand(-0.32, 0.32)) * ((Math.PI * 2) / RAYS))
  const RINGS = [48, 150, 330, maxR]
  const pts = RINGS.map((r, k) => angles.map((a) => {
    const rr = k === RINGS.length - 1 ? r : r * rand(0.72, 1.32)
    return [px + Math.cos(a) * rr, py + Math.sin(a) * rr]
  }))

  const polys = []
  const cracks = []
  for (let i = 0; i < RAYS; i++) {
    const j = (i + 1) % RAYS
    polys.push({ ring: 0, p: [[px, py], pts[0][i], pts[0][j]] })
    for (let k = 1; k < RINGS.length; k++) {
      const q = [pts[k - 1][i], pts[k][i], pts[k][j], pts[k - 1][j]]
      if (k >= 2 && (i + k) % 2 === 0) {
        polys.push({ ring: k, p: [q[0], q[1], q[2]] })
        polys.push({ ring: k, p: [q[0], q[2], q[3]] })
        if (k === 2) cracks.push({ d: `M${q[0][0]} ${q[0][1]} L${q[2][0]} ${q[2][1]}`, start: rand(0.62, 0.72), span: 0.22 })
      } else {
        polys.push({ ring: k, p: q })
      }
    }
  }

  angles.forEach((_, i) => {
    let d = `M${px} ${py}`
    pts.forEach((ring) => { d += ` L${ring[i][0].toFixed(1)} ${ring[i][1].toFixed(1)}` })
    cracks.push({ d, start: rand(0, 0.06), span: 0.85, ray: true })
  })
  for (let k = 0; k < RINGS.length - 1; k++) {
    angles.forEach((_, i) => {
      const j = (i + 1) % RAYS
      const [x1, y1] = pts[k][i]
      const [x2, y2] = pts[k][j]
      const mx = (x1 + x2) / 2 + rand(-10, 10)
      const my = (y1 + y2) / 2 + rand(-10, 10)
      cracks.push({ d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, start: 0.14 + k * 0.2 + rand(0, 0.08), span: 0.24 })
    })
  }

  const shards = polys.map(({ ring, p }) => {
    const xs = p.map((q) => q[0])
    const ys = p.map((q) => q[1])
    const bx = Math.floor(Math.min(...xs))
    const by = Math.floor(Math.min(...ys))
    const bw = Math.ceil(Math.max(...xs)) - bx
    const bh = Math.ceil(Math.max(...ys)) - by
    const cx = xs.reduce((s, v) => s + v, 0) / xs.length
    const cy = ys.reduce((s, v) => s + v, 0) / ys.length
    const rel = p.map(([x, y]) => `${(x - bx).toFixed(1)},${(y - by).toFixed(1)}`)
    return { ring, bx, by, bw, bh, cx, cy, rel }
  })

  return { W, H, px, py, shards, cracks }
}

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  x: 50 + ((i * 43 + 7) % 50),
  y: (i * 61 + 23) % 100,
  size: (i % 3) + 1,
  opacity: 0.08 + (i % 5) * 0.05,
  dur: 2.5 + (i % 5) * 0.6,
  del: (i % 7) * 0.3,
}))

const label = { fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.2em' }

/* The WhatsApp screen — rendered once live, and again inside every glass shard */
function WaScreen({ stage, leftRef, cardRef, meterRef, frozen }) {
  return (
    <div className={frozen ? 'wa-frozen' : undefined} style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse 55% 75% at 72% 52%, #0e4d21 0%, #072a12 42%, #030c06 100%)',
    }}>
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
          borderRadius: '50%', background: `rgba(90,245,150,${p.opacity})`,
          animation: `waFloat ${p.dur}s ease-in-out ${p.del}s infinite alternate`,
        }} />
      ))}

      <div className="wa-grid" style={{
        position: 'relative', height: '100%', maxWidth: 1400, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center',
        gap: 'clamp(24px,4vw,64px)', padding: '90px clamp(24px,5vw,72px) 48px',
      }}>
        <div ref={leftRef}>
          <div className="wa-text-el" style={{ ...label, fontSize: 10, color: 'rgba(248,248,248,0.4)', marginBottom: 22 }}>DAY 01 · 90 DAYS OF DIGITAL CREATIVITY</div>
          <h1 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 0.92 }}>
            <div className="wa-text-el" style={{ fontSize: 'clamp(38px,5.6vw,84px)', color: 'rgba(248,248,248,0.55)' }}>MY DAY STARTED.</div>
            <div className="wa-text-el" style={{ fontSize: 'clamp(38px,5.6vw,84px)', color: '#f8f8f8' }}>WHATSAPP</div>
            <div className="wa-text-el" style={{ fontSize: 'clamp(38px,5.6vw,84px)', color: '#25D366', textShadow: '0 0 40px rgba(37,211,102,0.35)' }}>SLOWED DOWN.</div>
          </h1>
          <p className="wa-text-el" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(14px,1.3vw,16px)', lineHeight: 1.7, color: 'rgba(248,248,248,0.55)', maxWidth: 420, margin: '26px 0 0' }}>
            Yesterday morning: coffee ready, ideas loaded. One tap on WhatsApp… and everything crawled. Every message stuck on a single grey tick.
          </p>
          <div className="wa-text-el" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 26, padding: '9px 16px', background: 'rgba(255,70,70,0.08)', border: '1px solid rgba(255,90,90,0.28)', borderRadius: 999 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ff4d4d', boxShadow: '0 0 10px #ff4d4d', animation: 'heroPulse 1.3s ease-in-out infinite' }} />
            <span style={{ ...label, letterSpacing: '0.14em', fontSize: 10, color: '#ff8a8a' }}>RUNNING SLOW · DEC 14 · 09:17 AM</span>
          </div>
          <div className="wa-text-el" style={{ marginTop: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 1, background: 'rgba(37,211,102,0.5)' }} />
              <span style={{ ...label, letterSpacing: '0.24em', fontSize: 9, color: '#25D366' }}>
                {stage === 'idle' ? 'MOVE YOUR CURSOR OVER THE GLASS · OR TAP' : 'KEEP MOVING — THE GLASS IS BREAKING'}
              </span>
            </div>
            <div style={{ width: 180, height: 2, background: 'rgba(37,211,102,0.15)', marginTop: 12, marginLeft: 42, overflow: 'hidden' }}>
              <div ref={meterRef} style={{ width: '100%', height: '100%', background: 'linear-gradient(90deg, #25D366, #b6ffd2)', transform: 'scaleX(0)', transformOrigin: 'left', boxShadow: '0 0 8px #25D366' }} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', width: 'clamp(300px,36vw,520px)', aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,211,102,0.28) 0%, rgba(37,211,102,0.06) 45%, transparent 70%)' }} />
          <div ref={cardRef} style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', top: '16%', left: '-28%', zIndex: 5, padding: '10px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(14px)', boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
            }}>
              <div style={{ ...label, letterSpacing: '0.12em', fontSize: 9, color: '#ff8a8a' }}>⚠ MESSAGES DELAYED</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(248,248,248,0.7)', marginTop: 4 }}>Waiting for network…</div>
            </div>
            <div style={{
              width: 'clamp(200px,20vw,280px)', aspectRatio: '9 / 18.5', borderRadius: 44, padding: 10,
              background: 'linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04) 40%, rgba(37,211,102,0.14))',
              border: '1px solid rgba(255,255,255,0.28)',
              boxShadow: '0 0 90px rgba(37,211,102,0.35), 0 40px 90px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.4)',
            }}>
              <div style={{
                height: '100%', borderRadius: 34, overflow: 'hidden', position: 'relative',
                background: 'linear-gradient(170deg, #0f5a2a 0%, #083a1a 50%, #04200e 100%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ position: 'absolute', top: 10, width: 70, height: 20, borderRadius: 12, background: '#000' }} />
                <div style={{
                  width: '52%', aspectRatio: '1', borderRadius: '50%', position: 'relative',
                  background: 'radial-gradient(circle at 32% 28%, #7dffae 0%, #25D366 40%, #128C4A 100%)',
                  boxShadow: '0 0 60px rgba(37,211,102,0.75), inset 0 -8px 20px rgba(0,0,0,0.25), inset 0 4px 10px rgba(255,255,255,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="58%" height="58%" viewBox="0 0 24 24" fill="#fff"><path d={WA_PATH} /></svg>
                  <div style={{ position: 'absolute', top: '8%', left: '16%', width: '40%', height: '26%', borderRadius: '50%', background: 'rgba(255,255,255,0.4)', filter: 'blur(4px)', transform: 'rotate(-20deg)' }} />
                </div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 16, color: '#fff', marginTop: 18 }}>WhatsApp</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>Connecting…</div>
                <div style={{ display: 'flex', gap: 5, marginTop: 12 }}>
                  {[0, 0.2, 0.4].map((d) => <span key={d} style={{ width: 5, height: 5, borderRadius: '50%', background: '#25D366', animation: `heroPulse 1.2s ease-in-out ${d}s infinite` }} />)}
                </div>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.16) 0%, transparent 35%)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroSection() {
  const sectionRef  = useRef()
  const waLayerRef  = useRef()
  const waLeftRef   = useRef()
  const waCardRef   = useRef()
  const meterRef    = useRef()
  const glassRef    = useRef()
  const shardsRef   = useRef()
  const crackSvgRef = useRef()
  const impactRef   = useRef()
  const flashRef    = useRef()
  const liInnerRef  = useRef()
  const compRef     = useRef()
  const counterRef  = useRef()

  const [stage, setStage] = useState('idle')
  const [geo, setGeo] = useState(null)
  const stageRef  = useRef('idle')
  const geoRef    = useRef(null)
  const proxy     = useRef({ p: 0 })
  const targetRef = useRef(0)
  const lastRef   = useRef({ x: 0, y: 0 })
  const crackEls  = useRef([])
  const idleTimer = useRef()
  const autoRef   = useRef(false)
  const tiltRef   = useRef(null)

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* Entrance + initial hidden states for the LinkedIn page */
  useGSAP(() => {
    gsap.from(waCardRef.current, { opacity: 0, x: 60, scale: 0.94, duration: 1.2, ease: 'expo.out', delay: 0.25 })
    gsap.from(waLeftRef.current.querySelectorAll('.wa-text-el'), { opacity: 0, y: 30, stagger: 0.09, duration: 1, ease: 'expo.out', delay: 0.4 })
    const li = liInnerRef.current
    gsap.set(li.querySelectorAll('.li-el'), { opacity: 0, y: 36 })
    gsap.set(li.querySelectorAll('.li-pop'), { opacity: 0, scale: 0.5 })
    gsap.set(li.querySelectorAll('.li-ring'), { opacity: 0, scale: 0.4 })
    gsap.set(compRef.current, { opacity: 0, scale: 0.7, rotationY: -35, rotationX: 14 })
  }, { scope: sectionRef })

  useEffect(() => () => clearTimeout(idleTimer.current), [])

  const drawCracks = () => {
    const p = proxy.current.p
    crackEls.current.forEach(({ el, len, start, span, ray }) => {
      let t = Math.min(1, Math.max(0, (p - start) / span))
      if (ray) t = t * t
      el.style.strokeDashoffset = len * (1 - t)
    })
    if (meterRef.current) meterRef.current.style.transform = `scaleX(${p})`
  }

  const shatter = () => {
    if (stageRef.current === 'done') return
    stageRef.current = 'done'
    setStage('done')
    clearTimeout(idleTimer.current)
    const g = geoRef.current
    const shards = shardsRef.current.querySelectorAll('.shard')
    const li = liInnerRef.current
    const tl = gsap.timeline()

    tl.set(shards, { visibility: 'visible' }, 0)
    tl.set(waLayerRef.current, { visibility: 'hidden' }, 0)
    tl.to(glassRef.current, { opacity: 0, duration: 0.2 }, 0)
    tl.to(crackSvgRef.current, { opacity: 0, duration: 0.25 }, 0.05)
    tl.fromTo(flashRef.current, { opacity: 0.8 }, { opacity: 0, duration: 0.8, ease: 'power2.out' }, 0)

    shards.forEach((el, i) => {
      const s = g.shards[i]
      const dx = s.cx - g.px
      const dy = s.cy - g.py
      const d = Math.hypot(dx, dy) || 1
      const nx = dx / d
      const ny = dy / d
      const delay = Math.min(d / 3000, 0.22)
      const force = rand(240, 560) * (s.ring === 0 ? 1.5 : 1)
      tl.to(el, { x: nx * 9, y: ny * 9, duration: 0.09, ease: 'power1.out' }, delay * 0.3)
      tl.to(el, {
        x: nx * force, y: ny * force + rand(160, 380), z: rand(140, 560),
        rotationX: rand(-150, 150), rotationY: rand(-150, 150), rotation: rand(-80, 80),
        duration: rand(1.3, 1.8), ease: 'power3.out',
      }, 0.09 + delay)
      tl.to(el, { opacity: 0, duration: 0.55, ease: 'power1.in' }, 0.65 + delay + rand(0, 0.35))
    })

    /* LinkedIn page focuses in behind the flying glass */
    tl.fromTo(li, { scale: 1.12, filter: 'blur(14px) brightness(0.3)' },
      { scale: 1, filter: 'blur(0px) brightness(1)', duration: 1.7, ease: 'expo.out', clearProps: 'filter' }, 0.05)
    tl.fromTo(li.querySelector('.li-beam'), { xPercent: -130 }, { xPercent: 130, duration: 1.6, ease: 'power2.inOut' }, 0.35)
    tl.to(compRef.current, { opacity: 1, scale: 1, rotationY: 0, rotationX: 0, duration: 1.6, ease: 'expo.out' }, 0.4)
    tl.to(li.querySelectorAll('.li-ring'), { opacity: 1, scale: 1, stagger: 0.12, duration: 1.2, ease: 'expo.out' }, 0.55)
    tl.to(li.querySelectorAll('.li-el'), { opacity: 1, y: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out' }, 0.6)
    tl.to(li.querySelectorAll('.li-pop'), { opacity: 1, scale: 1, stagger: 0.28, duration: 0.8, ease: 'back.out(2)' }, 1.3)
    const count = { n: 0 }
    tl.to(count, {
      n: 1284, duration: 2, ease: 'power2.out',
      onUpdate: () => { counterRef.current.textContent = Math.round(count.n).toLocaleString('en-US') },
    }, 1.2)
    tl.call(() => {
      tiltRef.current = {
        y: gsap.quickTo(compRef.current, 'rotationY', { duration: 0.9, ease: 'power3' }),
        x: gsap.quickTo(compRef.current, 'rotationX', { duration: 0.9, ease: 'power3' }),
      }
    }, null, 2)
  }

  const progressTo = (v, dur = 0.5) => {
    targetRef.current = Math.min(1, v)
    gsap.to(proxy.current, {
      p: targetRef.current, duration: dur, ease: 'power2.out', overwrite: true,
      onUpdate: drawCracks,
      onComplete: () => { if (targetRef.current >= 1) shatter() },
    })
  }

  const armIdle = () => {
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => progressTo(1, 0.9), 2600)
  }

  const revealInstant = () => {
    stageRef.current = 'done'
    setStage('done')
    gsap.set([waLayerRef.current, glassRef.current], { autoAlpha: 0 })
    const li = liInnerRef.current
    gsap.set(li.querySelectorAll('.li-el, .li-pop, .li-ring'), { opacity: 1, y: 0, scale: 1 })
    gsap.set(compRef.current, { opacity: 1, scale: 1, rotationY: 0, rotationX: 0 })
    counterRef.current.textContent = '1,284'
  }

  const impact = (x, y, rect, auto) => {
    stageRef.current = 'cracking'
    setStage('cracking')
    lastRef.current = { x, y }
    autoRef.current = auto
    const g = buildShatter(rect.width, rect.height, x, y)
    geoRef.current = g
    setGeo(g)
  }

  /* After the fracture geometry renders: measure cracks, play the impact */
  useLayoutEffect(() => {
    if (!geo) return
    crackEls.current = Array.from(crackSvgRef.current.querySelectorAll('path[data-c]')).map((el) => {
      const c = geo.cracks[+el.dataset.c]
      const len = el.getTotalLength()
      el.style.strokeDasharray = len
      el.style.strokeDashoffset = len
      return { el, len, ...c }
    })
    gsap.fromTo(impactRef.current, { scale: 0.2, opacity: 1 }, { scale: 1.6, opacity: 0, duration: 0.7, ease: 'expo.out' })
    gsap.fromTo(waLayerRef.current, { x: -7 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' })
    if (autoRef.current) progressTo(1, 1.1)
    else { progressTo(0.18, 0.35); armIdle() }
  }, [geo])

  const localPoint = (e) => {
    const r = sectionRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, r }
  }

  const onPointerMove = (e) => {
    const { x, y, r } = localPoint(e)
    sectionRef.current.style.setProperty('--mx', `${x}px`)
    sectionRef.current.style.setProperty('--my', `${y}px`)
    const st = stageRef.current
    if (st === 'done') {
      if (tiltRef.current) {
        tiltRef.current.y((x / r.width - 0.5) * 18)
        tiltRef.current.x(-(y / r.height - 0.5) * 12)
      }
      return
    }
    if (e.pointerType !== 'mouse') return
    if (st === 'idle') {
      if (y < r.height * 0.18 || y > r.height * 0.92) return
      if (reduced()) return revealInstant()
      return impact(x, y, r, false)
    }
    const d = Math.hypot(x - lastRef.current.x, y - lastRef.current.y)
    lastRef.current = { x, y }
    progressTo(targetRef.current + d / 1100)
    armIdle()
  }

  const onPointerDown = (e) => {
    const st = stageRef.current
    if (st === 'done') return
    if (reduced()) return revealInstant()
    const { x, y, r } = localPoint(e)
    if (st === 'idle') impact(x, y, r, true)
    else progressTo(1, 0.5)
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      style={{
        height: '100svh', minHeight: 640, position: 'relative', overflow: 'hidden',
        background: '#02070e', cursor: stage === 'done' ? 'default' : 'crosshair', touchAction: 'pan-y',
      }}
    >
      {/* ══ LAYER A — LinkedIn page (revealed behind the glass) ══ */}
      <div ref={liInnerRef} style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'radial-gradient(ellipse 80% 75% at 68% 50%, #073463 0%, #041a33 42%, #02070e 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
          <Suspense fallback={null}><Day01Scene /></Suspense>
        </div>
        <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.22 }} />
        <div style={{ position: 'absolute', width: '45vw', height: '45vw', left: '-10vw', top: '-15vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.16), transparent 65%)', animation: 'liDrift 14s ease-in-out infinite alternate' }} />
        <div style={{ position: 'absolute', width: '40vw', height: '40vw', right: '-8vw', bottom: '-14vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,102,194,0.3), transparent 65%)', animation: 'liDrift 18s ease-in-out infinite alternate-reverse' }} />
        <div className="li-beam" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, transparent 40%, rgba(122,231,255,0.12) 50%, transparent 60%)', pointerEvents: 'none' }} />

        <div className="li-grid" style={{
          position: 'relative', zIndex: 2, height: '100%', maxWidth: 1400, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1.05fr 1fr', alignItems: 'center',
          gap: 'clamp(24px,5vw,80px)', padding: '90px clamp(24px,5vw,72px) 48px',
        }}>
          {/* Copy */}
          <div>
            <div className="li-el" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: 999, border: '1px solid rgba(0,212,255,0.3)', background: 'rgba(0,212,255,0.07)', backdropFilter: 'blur(10px)', marginBottom: 22 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00D4FF', boxShadow: '0 0 10px #00D4FF', animation: 'heroPulse 2s ease-in-out infinite' }} />
              <span style={{ ...label, fontSize: 10, color: '#7AE7FF' }}>DEC 15 · DAY 01 IS LIVE ON LINKEDIN</span>
            </div>
            <h1 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 0.95 }}>
              <div className="li-el" style={{ fontSize: 'clamp(34px,5vw,74px)', color: '#f8f8f8' }}>I'M NOT OFFLINE.</div>
              <div className="li-el" style={{ fontSize: 'clamp(34px,5vw,74px)', background: 'linear-gradient(90deg, #7AE7FF 0%, #00D4FF 45%, #2d8cff 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', paddingBottom: 6 }}>I'M JUST CREATING.</div>
            </h1>
            <p className="li-el" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(14px,1.3vw,16px)', lineHeight: 1.75, color: 'rgba(248,248,248,0.55)', maxWidth: 440, margin: '22px 0 0' }}>
              WhatsApp slowed down, so I sped up. Today I'm launching Day 01 of 90 days, 90 websites and 90 ideas, built in public on LinkedIn.
            </p>
            <div className="li-el" style={{ display: 'flex', gap: 'clamp(20px,3vw,40px)', margin: '30px 0 34px' }}>
              {[['01', 'DAY LIVE'], ['90', 'WEBSITES'], ['90', 'IDEAS']].map(([n, l]) => (
                <div key={l} style={{ borderLeft: '1px solid rgba(0,212,255,0.3)', paddingLeft: 14 }}>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 28, color: '#f8f8f8', lineHeight: 1 }}>{n}</div>
                  <div style={{ ...label, fontSize: 9, color: 'rgba(248,248,248,0.4)', marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
            <a className="li-el li-cta" href="https://www.linkedin.com/in/raj-nandani-819898200/" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 12, ...label, letterSpacing: '0.14em', fontSize: 11, fontWeight: 700,
              color: '#fff', background: 'linear-gradient(135deg, #0a66c2, #0095e8)', padding: '15px 30px', borderRadius: 999,
              textDecoration: 'none', boxShadow: '0 10px 40px rgba(10,102,194,0.55), inset 0 1px 0 rgba(255,255,255,0.3)',
            }}>FOLLOW THE JOURNEY <span style={{ fontSize: 14 }}>→</span></a>
          </div>

          {/* 3D LinkedIn composition */}
          <div className="li-stage" style={{ position: 'relative', width: 'min(100%, 470px)', aspectRatio: '1', margin: '0 auto', perspective: 1200 }}>
            <div ref={compRef} style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d' }}>
              {[1, 2, 3].map((n) => (
                <div key={n} className="li-ring" style={{
                  position: 'absolute', left: '50%', top: '40%', width: `${50 + n * 17}%`, aspectRatio: '1',
                  marginLeft: `-${(50 + n * 17) / 2}%`, marginTop: `-${(50 + n * 17) / 2}%`,
                  borderRadius: '50%', border: `1px solid rgba(0,212,255,${0.3 - n * 0.07})`,
                  boxShadow: `0 0 ${12 + n * 8}px rgba(0,150,255,${0.15 - n * 0.03})`,
                }} />
              ))}

              {/* Logo tile with depth layers */}
              {[-36, -18].map((z) => (
                <div key={z} style={{ position: 'absolute', left: '27%', top: '17%', width: '46%', aspectRatio: '1', borderRadius: '22%', background: '#04305e', opacity: 0.7, transform: `translateZ(${z}px)` }} />
              ))}
              <div style={{
                position: 'absolute', left: '27%', top: '17%', width: '46%', aspectRatio: '1', borderRadius: '22%', overflow: 'hidden',
                background: 'linear-gradient(145deg, #2a96f5 0%, #0a66c2 48%, #064a8f 100%)',
                boxShadow: '0 0 90px rgba(10,102,194,0.7), 0 30px 70px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.4), inset 0 -12px 30px rgba(0,0,0,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="56%" height="56%" viewBox="0 0 24 24" fill="#fff" style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>
                  <path d="M5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28z" />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '48%', background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)', animation: 'liSheen 4s ease-in-out 2.5s infinite' }} />
              </div>

              {/* Glass post card */}
              <div className="li-extra" style={{ position: 'absolute', left: '-4%', bottom: '2%', width: '74%', transform: 'translateZ(70px)' }}>
                <div className="li-pop" style={{
                  padding: '16px 18px', borderRadius: 18, background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)', backdropFilter: 'blur(18px)',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #00D4FF, #0a66c2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 12, color: '#fff' }}>RN</div>
                    <div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#f8f8f8' }}>Raj Nandani</div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: 'rgba(248,248,248,0.45)' }}>Creator · Day 01 of 90 · just now</div>
                    </div>
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, lineHeight: 1.55, color: 'rgba(248,248,248,0.78)', margin: '12px 0' }}>
                    WhatsApp slowed down. My ideas didn't. Day 01 of <span style={{ color: '#7AE7FF' }}>#90DaysOfCreativity</span>: soft design, the new design era.
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10 }}>
                    <div style={{ display: 'flex' }}>
                      {['#378fe9', '#44b37f', '#e06b4c'].map((c, i) => (
                        <span key={c} style={{ width: 16, height: 16, borderRadius: '50%', background: c, border: '2px solid #0b2440', marginLeft: i ? -5 : 0 }} />
                      ))}
                    </div>
                    <span ref={counterRef} style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(248,248,248,0.6)' }}>0</span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(248,248,248,0.35)' }}>reactions · 96 comments</span>
                  </div>
                </div>
              </div>

              {/* Floating notification chips */}
              <div className="li-extra" style={{ position: 'absolute', right: '-2%', top: '6%', transform: 'translateZ(110px)' }}>
                <div className="li-pop" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(14px)', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#00D4FF', color: '#02070e', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#f8f8f8' }}>New connection</span>
                </div>
              </div>
              <div className="li-extra" style={{ position: 'absolute', right: '-6%', top: '56%', transform: 'translateZ(90px)' }}>
                <div className="li-pop" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderRadius: 999, background: 'rgba(10,102,194,0.35)', border: '1px solid rgba(122,231,255,0.35)', backdropFilter: 'blur(14px)', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
                  <span style={{ fontSize: 12, color: '#7AE7FF' }}>↗</span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#f8f8f8' }}>Your post is trending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ LAYER B — live WhatsApp screen ══ */}
      <div ref={waLayerRef} style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
        <WaScreen stage={stage} leftRef={waLeftRef} cardRef={waCardRef} meterRef={meterRef} />
      </div>

      {/* ══ Glass surface: cursor light + reflections ══ */}
      <div ref={glassRef} style={{
        position: 'absolute', inset: 0, zIndex: 12, pointerEvents: 'none',
        background: 'radial-gradient(280px circle at var(--mx, 70%) var(--my, 50%), rgba(255,255,255,0.09), transparent 70%), linear-gradient(115deg, rgba(255,255,255,0.05) 0%, transparent 28%, transparent 60%, rgba(255,255,255,0.04) 68%, transparent 76%)',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 0 120px rgba(0,0,0,0.35)',
      }} />

      {geo && (
        <>
          {/* ══ Shards: real pieces of the WhatsApp screen ══ */}
          <div ref={shardsRef} style={{ position: 'absolute', inset: 0, zIndex: 18, pointerEvents: 'none', perspective: 1600, perspectiveOrigin: `${geo.px}px ${geo.py}px` }}>
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <defs>
                <linearGradient id="shardSheen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.22" />
                  <stop offset="45%" stopColor="#fff" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="#b6ffd2" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
            {geo.shards.map((s, i) => (
              <div key={i} className="shard" style={{
                position: 'absolute', left: s.bx, top: s.by, width: s.bw, height: s.bh, overflow: 'hidden',
                clipPath: `polygon(${s.rel.map((q) => q.split(',').map((v) => `${v}px`).join(' ')).join(',')})`,
                transformOrigin: `${s.cx - s.bx}px ${s.cy - s.by}px`, visibility: 'hidden', willChange: 'transform, opacity',
              }}>
                <div style={{ position: 'absolute', left: -s.bx, top: -s.by, width: geo.W, height: geo.H }}>
                  <WaScreen stage={stage} frozen />
                </div>
                <svg width={s.bw} height={s.bh} style={{ position: 'absolute', inset: 0 }}>
                  <polygon points={s.rel.join(' ')} fill="url(#shardSheen)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
                </svg>
              </div>
            ))}
          </div>

          {/* ══ Crack web ══ */}
          <svg ref={crackSvgRef} width={geo.W} height={geo.H} style={{ position: 'absolute', inset: 0, zIndex: 22, pointerEvents: 'none' }}>
            {geo.cracks.map((c, i) => (
              <g key={i}>
                <path data-c={i} d={c.d} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <path data-c={i} d={c.d} fill="none" stroke="rgba(255,255,255,0.92)" strokeWidth={c.ray ? 1.2 : 0.9} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </svg>

          <div ref={impactRef} style={{
            position: 'absolute', zIndex: 23, left: geo.px - 150, top: geo.py - 150, width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(200,255,225,0.35) 30%, transparent 65%)', pointerEvents: 'none', opacity: 0,
          }} />
          <div ref={flashRef} style={{
            position: 'absolute', inset: 0, zIndex: 25, opacity: 0, pointerEvents: 'none',
            background: `radial-gradient(circle at ${geo.px}px ${geo.py}px, #fff 0%, rgba(210,255,225,0.6) 22%, transparent 60%)`,
          }} />
        </>
      )}

      <style>{`
        @keyframes heroPulse { 0%,100% { opacity:1 } 50% { opacity:0.25 } }
        @keyframes waFloat { from { transform:translateY(0) } to { transform:translateY(-10px) } }
        @keyframes liSheen { 0% { transform:translateX(-120%) } 55%,100% { transform:translateX(120%) } }
        @keyframes liDrift { from { transform:translate(0,0) } to { transform:translate(6vw,4vw) } }
        .wa-frozen * { animation: none !important; }
        .li-cta { transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s; }
        .li-cta:hover { transform: translateY(-2px); box-shadow: 0 16px 50px rgba(10,102,194,0.75), inset 0 1px 0 rgba(255,255,255,0.3) !important; }
        @media (max-width: 820px) {
          .wa-grid, .li-grid { grid-template-columns: 1fr !important; padding-top: 80px !important; align-content: center; }
          .li-stage { width: min(70%, 300px) !important; }
          .li-extra { display: none; }
        }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   SHARED — soft design helpers
───────────────────────────────────────────────── */
const wrap = { maxWidth: 1320, margin: '0 auto', padding: '0 clamp(24px,5vw,72px)', position: 'relative', zIndex: 1 }
const sectionPad = 'clamp(56px,7vw,96px) 0'

function Eyebrow({ n, children }) {
  return (
    <div className="sx-reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 22, padding: '7px 14px 7px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, fontWeight: 700, color: '#06101c' }}>{n}</span>
      <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, color: 'rgba(248,248,248,0.6)', letterSpacing: '0.2em' }}>{children}</span>
    </div>
  )
}

/* Slow-drifting blurred colour blobs — the "soft light" of every section */
function SoftGlow({ blobs }) {
  return blobs.map(([left, top, size, color, dur], i) => (
    <div key={i} style={{
      position: 'absolute', left, top, width: size, height: size, borderRadius: '50%',
      background: color, filter: 'blur(70px)', opacity: 0.5, pointerEvents: 'none',
      animation: `softDrift ${dur}s ease-in-out ${i * -3}s infinite alternate`,
    }} />
  ))
}

const gradText = { background: 'linear-gradient(90deg, #7AE7FF 0%, #00D4FF 40%, #a78bfa 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }

const withMotion = (fn) => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', fn)
}

const revealIn = (root) => gsap.from(root.querySelectorAll('.sx-reveal'), {
  y: 32, opacity: 0, filter: 'blur(8px)', stagger: 0.08, duration: 1.1, ease: 'expo.out', clearProps: 'filter',
  scrollTrigger: { trigger: root, start: 'top 75%' },
})

/* ─────────────────────────────────────────────────
   01 — WHAT I'M STARTING · talking through websites
───────────────────────────────────────────────── */
function StartSection() {
  const ref = useRef()

  useGSAP(() => {
    withMotion(() => {
      revealIn(ref.current)
      const strip = ref.current.querySelector('.md-strip')
      gsap.timeline({ scrollTrigger: { trigger: strip, start: 'top 80%' } })
        .from(strip.querySelectorAll('.md-chip'), { y: 16, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'expo.out' })
        .to(strip.querySelectorAll('.md-strike'), { scaleX: 1, stagger: 0.18, duration: 0.45, ease: 'power3.inOut' })
        .to(strip.querySelectorAll('.md-old'), { opacity: 0.38, filter: 'blur(1px)', stagger: 0.18, duration: 0.45 }, '<')
        .from(strip.querySelector('.md-arrow'), { x: -12, opacity: 0, duration: 0.4 }, '-=0.1')
        .from(strip.querySelector('.md-web'), { scale: 0.6, opacity: 0, duration: 0.8, ease: 'back.out(2.4)' }, '-=0.1')

      const grid = ref.current.querySelector('.st-grid')
      gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 82%' } })
        .from(grid.children, { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2.2)', clearProps: 'transform', stagger: { each: 0.007, grid: [6, 15], from: 0 } })
        .to(Array.from(grid.children).slice(1), {
          keyframes: [
            { backgroundColor: 'rgba(122,231,255,0.7)', boxShadow: '0 0 12px rgba(122,231,255,0.7)', duration: 0.18 },
            { backgroundColor: 'rgba(255,255,255,0.06)', boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.7 },
          ],
          stagger: { each: 0.01, grid: [6, 15], from: 0 },
        }, '-=0.2')
    })
  }, { scope: ref })

  return (
    <section ref={ref} style={{ padding: sectionPad, background: '#060708', position: 'relative', overflow: 'hidden' }}>
      <SoftGlow blobs={[['-8%', '10%', '34vw', '#0a66c2', 16], ['70%', '40%', '28vw', '#7c5cff', 20]]} />
      <div className="st-layout" style={{ ...wrap, display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 'clamp(32px,5vw,80px)', alignItems: 'center' }}>
        <div>
          <Eyebrow n="01">WHAT I'M STARTING</Eyebrow>
          <h2 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(32px,4.2vw,60px)', letterSpacing: '-0.035em', lineHeight: 1.02, color: '#f8f8f8' }}>
            <div className="sx-reveal">For 90 days, I'll talk to </div>
            <div className="sx-reveal" style={gradText}> you.</div>
          </h2>

          <div className="md-strip sx-reveal" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, margin: '28px 0 24px' }}>
            {['IMAGES', 'VIDEOS', 'DOCUMENTS'].map((m) => (
              <span key={m} className="md-chip md-old" style={{ position: 'relative', fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em', color: 'rgba(248,248,248,0.75)', padding: '9px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.03)' }}>
                {m}
                <span className="md-strike" style={{ position: 'absolute', left: 10, right: 10, top: '50%', height: 1.5, background: '#ff8a8a', transform: 'scaleX(0)', transformOrigin: 'left' }} />
              </span>
            ))}
            <span className="md-chip md-arrow" style={{ color: 'rgba(248,248,248,0.5)', fontSize: 18, padding: '0 4px' }}>→</span>
            <span className="md-chip md-web" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#06101c', padding: '10px 20px', borderRadius: 999, background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', boxShadow: '0 8px 30px rgba(122,231,255,0.45)' }}>
              LIVE WEBSITES
            </span>
          </div>

          <p className="sx-reveal" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.75, color: 'rgba(248,248,248,0.55)', maxWidth: 460, margin: 0 }}>
            No screenshots. No slides. Every idea becomes a page you can open, scroll and feel. One thought, one website, every day.
          </p>
        </div>

        {/* 90-day board */}
        <div className="sx-reveal st-board" style={{
          padding: 'clamp(20px,2.6vw,30px)', borderRadius: 28,
          background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(24px)', boxShadow: '0 30px 70px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, letterSpacing: '0.18em', color: 'rgba(248,248,248,0.55)' }}>THE 90-DAY BOARD</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 11px', borderRadius: 999, background: 'rgba(122,231,255,0.12)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.14em', color: '#7AE7FF' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#7AE7FF', boxShadow: '0 0 8px #7AE7FF', animation: 'softPulse 1.6s ease-in-out infinite' }} />
              DAY 01 LIVE
            </span>
          </div>
          <div className="st-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: 'clamp(5px,0.6vw,8px)' }}>
            {Array.from({ length: 90 }, (_, i) => (
              <div key={i} data-n={String(i + 1).padStart(2, '0')} className={`st-cell${i === 0 ? ' st-live' : ''}`} style={{
                aspectRatio: '1', borderRadius: '50%',
                background: i === 0 ? 'linear-gradient(135deg, #7AE7FF, #a78bfa)' : 'rgba(255,255,255,0.06)',
              }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'rgba(248,248,248,0.45)' }}>
            <span>Started Dec 15, 2026</span>
            <span><b style={{ color: '#f8f8f8' }}>89</b> websites to go</span>
          </div>
        </div>
      </div>

      <style>{`
        .st-cell { position: relative; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
        .st-cell:hover { transform: scale(1.5); background: rgba(122,231,255,0.5) !important; z-index: 2; }
        .st-cell:hover::after { content: attr(data-n); position: absolute; bottom: 150%; left: 50%; transform: translateX(-50%);
          font: 600 9px 'Space Grotesk', sans-serif; letter-spacing: .08em; color: #06101c; background: #7AE7FF; padding: 3px 7px; border-radius: 999px; }
        .st-live { animation: softLive 2.4s ease-in-out infinite; }
        @keyframes softLive { 0%,100% { box-shadow: 0 0 18px rgba(122,231,255,.85) } 50% { box-shadow: 0 0 6px rgba(167,139,250,.5) } }
        @media (max-width: 900px) { .st-layout { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   02 — TODAY'S CONCEPT · soft design, the new era
───────────────────────────────────────────────── */
function HardMock() {
  return (
    <div style={{ width: 230, padding: 18, background: '#f4f4f4', color: '#000', border: '3px solid #000', boxShadow: '8px 8px 0 #000', fontFamily: 'ui-monospace, Menlo, monospace' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ width: 32, height: 32, background: '#000' }} />
        <div><div style={{ fontWeight: 700, fontSize: 13 }}>DAY_01</div><div style={{ fontSize: 10 }}>post_final_v3.jpg</div></div>
      </div>
      <div style={{ height: 76, margin: '14px 0', border: '2px solid #000', background: 'repeating-linear-gradient(45deg, #000 0 2px, #f4f4f4 2px 9px)' }} />
      <div style={{ background: '#000', color: '#fff', textAlign: 'center', padding: 8, fontWeight: 700, fontSize: 12 }}>[ OPEN ]</div>
    </div>
  )
}

function SoftMock() {
  return (
    <div style={{ width: 230, padding: 18, borderRadius: 26, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.24)', backdropFilter: 'blur(20px)', boxShadow: '0 30px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35)', color: '#fff' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', boxShadow: '0 0 16px rgba(122,231,255,0.6)' }} />
        <div><div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14 }}>Day 01</div><div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, opacity: 0.6 }}>soft-design.live</div></div>
      </div>
      <div style={{ height: 76, margin: '14px 0', borderRadius: 18, background: 'radial-gradient(circle at 28% 32%, rgba(122,231,255,0.9), transparent 55%), radial-gradient(circle at 76% 70%, rgba(167,139,250,0.9), transparent 55%), #0e2340', filter: 'saturate(1.1)' }} />
      <div style={{ textAlign: 'center', padding: 9, borderRadius: 999, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 12, color: '#06101c', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', boxShadow: '0 8px 24px rgba(122,231,255,0.45)' }}>Open</div>
    </div>
  )
}

function DesignConceptSection() {
  const ref = useRef()
  const eraRef = useRef()

  useGSAP(() => {
    withMotion(() => {
      revealIn(ref.current)
      gsap.fromTo(eraRef.current, { '--split': '88%' }, {
        '--split': '50%', duration: 1.8, ease: 'expo.inOut',
        scrollTrigger: { trigger: eraRef.current, start: 'top 75%' },
      })
      gsap.from(ref.current.querySelectorAll('.sp-tile'), {
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', clearProps: 'transform',
        scrollTrigger: { trigger: ref.current.querySelector('.sp-grid'), start: 'top 80%' },
      })
    })
  }, { scope: ref })

  const moveSplit = (e) => {
    const r = eraRef.current.getBoundingClientRect()
    const pct = Math.min(92, Math.max(8, ((e.clientX - r.left) / r.width) * 100))
    gsap.to(eraRef.current, { '--split': `${pct}%`, duration: 0.6, ease: 'power3.out', overwrite: true })
  }

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const principles = [
    ['SOFT LIGHT', 'Glow instead of hard edges.', <div key="a" style={{ width: 40, height: 40, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #fff, #7AE7FF 45%, transparent 72%)', boxShadow: '0 0 30px rgba(122,231,255,0.7)' }} />],
    ['DEPTH', 'Glass layers you can feel.', (
      <div key="b" style={{ position: 'relative', width: 44, height: 40 }}>
        {[0, 1, 2].map((k) => <div key={k} style={{ position: 'absolute', left: k * 7, top: k * 6, width: 28, height: 24, borderRadius: 8, background: `rgba(${k === 2 ? '167,139,250' : '122,231,255'},${0.18 + k * 0.2})`, border: '1px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(4px)' }} />)}
      </div>
    )],
    ['CALM MOTION', 'Eased, never jumpy.', (
      <svg key="c" width="48" height="40" viewBox="0 0 48 40"><path className="sp-wave" d="M2 20 C10 6, 16 6, 24 20 S38 34, 46 20" fill="none" stroke="url(#spg)" strokeWidth="3" strokeLinecap="round" />
        <defs><linearGradient id="spg"><stop offset="0" stopColor="#7AE7FF" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs></svg>
    )],
    ['HUMAN TOUCH', 'It answers your cursor.', (
      <div key="d" style={{ position: 'relative', width: 40, height: 40 }}>
        {[0, 1].map((k) => <span key={k} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px solid #a78bfa', animation: `softRipple 2.4s ease-out ${k * 1.2}s infinite` }} />)}
        <span style={{ position: 'absolute', inset: 14, borderRadius: '50%', background: '#7AE7FF', boxShadow: '0 0 12px #7AE7FF' }} />
      </div>
    )],
  ]

  return (
    <section ref={ref} style={{ padding: sectionPad, background: 'linear-gradient(180deg, #060708 0%, #070b16 55%, #060708 100%)', position: 'relative', overflow: 'hidden' }}>
      <SoftGlow blobs={[['55%', '-10%', '30vw', '#a78bfa', 18], ['5%', '55%', '26vw', '#00D4FF', 15]]} />
      <div style={wrap}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 'clamp(28px,3.5vw,44px)' }}>
          <div>
            <Eyebrow n="02">TODAY'S CONCEPT</Eyebrow>
            <h2 className="sx-reveal" style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(32px,4.2vw,60px)', letterSpacing: '-0.035em', lineHeight: 1.02, color: '#f8f8f8' }}>
              The new design era<br /><span style={gradText}>is soft.</span>
            </h2>
          </div>
          <p className="sx-reveal" style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.7, color: 'rgba(248,248,248,0.55)', maxWidth: 360, margin: 0 }}>
            Less noise, more feeling. Interfaces that breathe, glow and respond like something human.
          </p>
        </div>

        <div className="sp-layout" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 16 }}>
          {/* Hard → Soft comparison */}
          <div ref={eraRef} className="sx-reveal era" onPointerMove={moveSplit} style={{ '--split': '50%', position: 'relative', minHeight: 360, borderRadius: 28, overflow: 'hidden', cursor: 'ew-resize', touchAction: 'pan-y', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ position: 'absolute', inset: 0, background: '#0c0c0c', backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '28px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HardMock />
            </div>
            <div style={{ position: 'absolute', inset: 0, clipPath: 'inset(0 0 0 var(--split))', background: 'radial-gradient(circle at 30% 25%, rgba(122,231,255,0.35), transparent 50%), radial-gradient(circle at 78% 80%, rgba(167,139,250,0.4), transparent 50%), #0a1528', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SoftMock />
            </div>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 'var(--split)', width: 2, marginLeft: -1, background: 'linear-gradient(180deg, transparent, #fff 20%, #fff 80%, transparent)', boxShadow: '0 0 16px rgba(255,255,255,0.7)', pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', top: '50%', left: '50%', width: 38, height: 38, marginLeft: -19, marginTop: -19, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13 }}>⟷</div>
            </div>
            <span style={{ position: 'absolute', top: 18, left: 18, fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#000', background: '#f4f4f4', padding: '5px 9px', border: '2px solid #000' }}>HARD ERA</span>
            <span style={{ position: 'absolute', top: 18, right: 18, fontFamily: 'Space Grotesk, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', color: '#06101c', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', padding: '6px 12px', borderRadius: 999 }}>SOFT ERA</span>
            <span style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', fontFamily: 'Space Grotesk, sans-serif', fontSize: 9, letterSpacing: '0.2em', color: 'rgba(248,248,248,0.5)', whiteSpace: 'nowrap' }}>MOVE ACROSS TO COMPARE</span>
          </div>

          {/* Principles */}
          <div className="sp-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {principles.map(([t, d, icon]) => (
              <div key={t} className="sp-tile" onPointerMove={spot}>
                <div style={{ height: 44, display: 'flex', alignItems: 'center' }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.08em', color: '#f8f8f8' }}>{t}</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, lineHeight: 1.5, color: 'rgba(248,248,248,0.5)', marginTop: 6 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .sp-tile { position: relative; overflow: hidden; border-radius: 24px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; min-height: 172px;
          background: rgba(255,255,255,0.045); border: 1px solid rgba(255,255,255,0.09); backdrop-filter: blur(20px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); transition: transform .5s cubic-bezier(.2,.8,.2,1), border-color .4s; }
        .sp-tile::before { content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity .4s; pointer-events: none;
          background: radial-gradient(300px circle at var(--x,50%) var(--y,50%), rgba(167,139,250,0.16), transparent 60%); }
        .sp-tile:hover { transform: translateY(-5px); border-color: rgba(122,231,255,0.3); }
        .sp-tile:hover::before { opacity: 1; }
        .sp-wave { stroke-dasharray: 60; animation: spWave 3s ease-in-out infinite; }
        @keyframes spWave { 0% { stroke-dashoffset: 60 } 50% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: -60 } }
        @keyframes softRipple { from { transform: scale(.4); opacity: 1 } to { transform: scale(1.1); opacity: 0 } }
        @media (max-width: 900px) { .sp-layout { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   03 — MY THOUGHT · scroll-lit manifesto + closing
───────────────────────────────────────────────── */
const THOUGHT = "Design is entering its *soft* era: less shouting, more *feeling*. So for the next 90 days I won't post a picture of an idea. I'll *build* it, one *website* you can open, scroll and *feel*."

function ThoughtSection() {
  const ref = useRef()

  useGSAP(() => {
    withMotion(() => {
      revealIn(ref.current)
      gsap.fromTo(ref.current.querySelectorAll('.th-word'), { opacity: 0.15, filter: 'blur(3px)' }, {
        opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: ref.current.querySelector('.th-text'), start: 'top 80%', end: 'bottom 55%', scrub: true },
      })
      gsap.fromTo(ref.current.querySelector('.th-track'), { xPercent: 0 }, {
        xPercent: -22, ease: 'none',
        scrollTrigger: { trigger: ref.current.querySelector('.th-track'), start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    })
  }, { scope: ref })

  return (
    <section ref={ref} style={{ padding: 'clamp(56px,7vw,96px) 0 clamp(28px,3vw,44px)', background: '#060708', position: 'relative', overflow: 'hidden' }}>
      <SoftGlow blobs={[['30%', '0%', '36vw', '#0a66c2', 18], ['62%', '30%', '24vw', '#a78bfa', 14]]} />
      <div style={wrap}>
        <div className="th-card" style={{
          padding: 'clamp(28px,4vw,56px)', borderRadius: 32,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
          backdropFilter: 'blur(28px)', boxShadow: '0 40px 90px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}>
          <Eyebrow n="03">MY THOUGHT</Eyebrow>
          <p className="th-text" style={{ margin: 0, maxWidth: 980, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: 'clamp(24px,3vw,44px)', lineHeight: 1.24, letterSpacing: '-0.025em', color: '#f8f8f8' }}>
            {THOUGHT.split(' ').map((w, i) => {
              const hot = w.startsWith('*')
              const clean = w.replace(/\*/g, '')
              return <span key={i} className="th-word" style={hot ? gradText : undefined}>{clean} </span>
            })}
          </p>

          <div className="sx-reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginTop: 'clamp(32px,4vw,48px)', paddingTop: 26, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 14, color: '#06101c', boxShadow: '0 0 24px rgba(122,231,255,0.4)' }}>RN</div>
              <div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: '#f8f8f8' }}>Raj Nandani</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'rgba(248,248,248,0.45)' }}>Day 01 of 90 · Soft design · Dec 15, 2026</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/" className="th-ghost" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, letterSpacing: '0.14em', color: '#f8f8f8', textDecoration: 'none', padding: '13px 24px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.03)' }}>VIEW ALL 90 DAYS</Link>
              <a href="https://www.linkedin.com/in/raj-nandani-819898200/" target="_blank" rel="noopener noreferrer" className="th-cta" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#06101c', textDecoration: 'none', padding: '13px 24px', borderRadius: 999, background: 'linear-gradient(135deg, #7AE7FF, #a78bfa)', boxShadow: '0 10px 32px rgba(122,231,255,0.35)' }}>CONNECT ON LINKEDIN →</a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'clamp(36px,4.5vw,64px)', overflow: 'hidden' }}>
        <div className="th-track" style={{ display: 'flex', whiteSpace: 'nowrap', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 'clamp(44px,7.5vw,120px)', letterSpacing: '-0.04em', lineHeight: 1 }}>
          {[0, 1].map((k) => (
            <span key={k} style={{ paddingRight: '0.4em' }}>
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(248,248,248,0.2)' }}>THIS IS ONLY </span>
              <span style={gradText}>DAY ONE</span>
              <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(248,248,248,0.2)' }}> · SOFT ERA · </span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .th-ghost, .th-cta { transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .3s, box-shadow .35s; }
        .th-ghost:hover { border-color: #7AE7FF !important; transform: translateY(-2px); }
        .th-cta:hover { transform: translateY(-2px); box-shadow: 0 16px 44px rgba(122,231,255,0.55) !important; }
        @keyframes softDrift { from { transform: translate(0,0) scale(1) } to { transform: translate(4vw,3vw) scale(1.15) } }
        @keyframes softPulse { 0%,100% { opacity:1 } 50% { opacity:.3 } }
      `}</style>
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
      <StartSection />
      <DesignConceptSection />
      <ThoughtSection />
      <DayNavigation />
    </div>
  )
}
