import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { lazy, Suspense, useRef, useState } from 'react'
import { CssCube, CssPack, Eyebrow, SplitChars } from './Bits.jsx'
import { body, BROWN, label, MILK, ORANGE, revealIn, scrollToId, useInView, usePointer, wrap } from './kit.js'

gsap.registerPlugin(ScrollTrigger)

const Day02PackScene = lazy(() => import('../../scenes/Day02PackScene.jsx'))

/* ─────────────────────────────────────────────────
   03 · FRESHNESS — the cubes from the process land here
   and fall into order.
───────────────────────────────────────────────── */
const FRESH = [
  { from: [-0.3, -0.3, -25], float: [-0.28, -0.12, -18], to: [-1, -0.5], speed: 16 },
  { from: [0.05, -0.42, 20], float: [-0.08, -0.24, 12], to: [0, -0.5], speed: 21 },
  { from: [0.34, -0.25, 30], float: [0.24, -0.16, 24], to: [1, -0.5], speed: 18 },
  { from: [-0.38, 0.3, 15], float: [-0.2, 0.1, -8], to: [-1, 0.5], speed: 23 },
  { from: [0.02, 0.4, -20], float: [0.04, 0.06, 30], to: [0, 0.5], speed: 17 },
  { from: [0.4, 0.28, -30], float: [0.3, 0.14, -14], to: [1, 0.5], speed: 20 },
]

export function FreshSection() {
  const secRef = useRef(null)
  const [cube] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 760 ? 78 : 124))

  useGSAP(() => {
    const root = secRef.current
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cubes = q('.fx-cube')
      const W = () => window.innerWidth
      const H = () => window.innerHeight
      const gap = () => Math.min(cube * 1.55, W() * 0.27)
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${H() * 1.3}`, pin: true, scrub: 1, invalidateOnRefresh: true },
      })
      cubes.forEach((c, i) => {
        const f = FRESH[i]
        tl.fromTo(c,
          { x: () => f.from[0] * W() * 1.6, y: () => f.from[1] * H() * 1.6, scale: 2.6, rotate: f.from[2] },
          { x: () => f.float[0] * W(), y: () => f.float[1] * H(), scale: 1, rotate: f.float[2], duration: 0.45, ease: 'power3.out' }, 0)
          .to(c, { x: () => f.to[0] * gap(), y: () => f.to[1] * gap() - H() * 0.04, rotate: 0, duration: 0.45 }, 0.55 + i * 0.02)
      })
      tl.from(q('.fx-line'), { yPercent: 110, duration: 0.3, stagger: 0.08, ease: 'power3.out' }, 0.25)
        .from(q('.fx-sub'), { opacity: 0, y: 20, duration: 0.25 }, 0.45)
        .fromTo(q('.fx-word'), { scale: 0.86 }, { scale: 1.06, duration: 1.05, ease: 'none' }, 0)
        .fromTo(q('.fx-light'), { opacity: 0.4 }, { opacity: 1, duration: 0.6 }, 0.3)
    })
  }, { scope: secRef })

  return (
    <section ref={secRef} id="d2-fresh" className="fx d2-card">
      <div className="fx-light" aria-hidden="true" />
      <div className="fx-word" aria-hidden="true">FRESH</div>
      <div className="fx-stage" aria-hidden="true">
        {FRESH.map((f, i) => (
          <div key={i} className="fx-cube">
            <CssCube size={cube} speed={f.speed} delay={i * 3} stamp={i === 1 ? 'MALAI' : undefined} />
            <i className="fx-shadow" />
          </div>
        ))}
      </div>
      <div className="fx-copy" style={{ ...wrap, position: 'absolute' }}>
        <div>
          <div style={{ ...label, color: MILK, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <span style={{ width: 26, height: 1.5, background: MILK }} /> 03 — FROM MILK TO SOMETHING BEAUTIFUL
          </div>
          <h2 className="fx-h">
            <span className="d2-mask"><span className="fx-line">An everyday product.</span></span>
            <span className="d2-mask"><span className="fx-line" style={{ color: BROWN }}>A premium story.</span></span>
          </h2>
        </div>
        <p className="fx-sub">Paneer doesn’t need to change. The way you experience it does.</p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   04 · THE PACK — light rays, the pack drops in, cubes orbit, close-up.
───────────────────────────────────────────────── */
export function PackSection({ reduced }) {
  const secRef = useRef(null)
  const progressRef = useRef(reduced ? 0.62 : 0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const inView = useInView(secRef, '400px')
  usePointer(mouseRef)

  useGSAP(() => {
    if (reduced) return
    const root = secRef.current
    const q = gsap.utils.selector(root)
    const proxy = { p: 0 }
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${window.innerHeight * 1.7}`, pin: true, scrub: 1, invalidateOnRefresh: true },
    })
    tl.to(proxy, { p: 1, duration: 1, ease: 'none', onUpdate: () => { progressRef.current = proxy.p } }, 0)
      .fromTo(q('.pk-rays'), { opacity: 0, scale: 0.6, rotate: -20 }, { opacity: 1, scale: 1.15, rotate: 40, duration: 1, ease: 'none' }, 0)
      .from(q('.pk-line'), { yPercent: 110, duration: 0.18, stagger: 0.05 }, 0.42)
      .from(q('.pk-callout'), { opacity: 0, x: 30, duration: 0.15, stagger: 0.05 }, 0.76)
      .to(q('.pk-head'), { opacity: 0.25, duration: 0.15 }, 0.8)
    // a short pre-roll so the rays start glowing as the section arrives
    ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'top top', onUpdate: (s) => { if (s.progress < 1) progressRef.current = 0 } })
  }, { scope: secRef, dependencies: [reduced] })

  return (
    <section ref={secRef} id="d2-pack" className="pk d2-card">
      <div className="pk-rays" aria-hidden="true" />
      <div className="pk-canvas" aria-hidden="true">
        {inView && (
          <Suspense fallback={null}>
            <Day02PackScene progressRef={progressRef} mouseRef={mouseRef} active={inView} />
          </Suspense>
        )}
      </div>
      <div className="pk-ui" style={{ ...wrap, position: 'absolute' }}>
        <div style={{ ...label, color: MILK, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 26, height: 1.5, background: MILK }} /> 04 — THE PACK
        </div>
        <h2 className="pk-head">
          <span className="d2-mask"><span className="pk-line">Everything you saw,</span></span>
          <span className="d2-mask"><span className="pk-line" style={{ color: BROWN }}>sealed fresh.</span></span>
        </h2>
        <div className="pk-callouts">
          {[['Malai paneer', 'Soft, fresh, cubed'], ['200 g', 'Also 500 g and 1 kg'], ['Keep cold', 'Best within days']].map(([a, b]) => (
            <div key={a} className="pk-callout"><b>{a}</b><span>{b}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   05 · QUALITY — editorial, visual, verified-only
───────────────────────────────────────────────── */
export function QualitySection() {
  const secRef = useRef(null)

  useGSAP(() => {
    const root = secRef.current
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray(root.querySelectorAll('.q-card')).forEach((card, i) => {
        gsap.fromTo(card, { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.inOut', delay: i * 0.12,
          scrollTrigger: { trigger: card, start: 'top 85%' },
        })
        gsap.fromTo(card.querySelector('.q-in'), { yPercent: -8, scale: 1.12 }, {
          yPercent: 8, scale: 1.02, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
      gsap.from(root.querySelectorAll('.q-fact'), {
        y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.querySelector('.q-facts'), start: 'top 85%' },
      })
    })
    revealIn(root)
  }, { scope: secRef })

  return (
    <section ref={secRef} id="d2-quality" className="q d2-card">
      <div style={wrap}>
        <div className="q-head">
          <div>
            <Eyebrow n="05">QUALITY</Eyebrow>
            <h2 className="d2-reveal q-h">Nothing unnecessary.<br /><span style={{ color: ORANGE }}>Just the good stuff.</span></h2>
          </div>
          <p className="d2-reveal q-p">Milk, a squeeze of lemon, a muslin cloth and patience. That’s the whole recipe you just scrolled through.</p>
        </div>

        <div className="q-grid">
          <figure className="q-card q-milk">
            <div className="q-in">
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="q-svg">
                <defs>
                  <linearGradient id="qm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f6ead6" /></linearGradient>
                </defs>
                <rect width="400" height="500" fill="#ffe9d6" />
                <path className="q-wave" d="M0 250 C 60 220, 120 280, 200 250 S 340 220, 400 250 L 400 500 L 0 500 Z" fill="url(#qm)" />
                <path className="q-wave q-wave-2" d="M0 270 C 70 300, 130 240, 200 270 S 330 300, 400 270 L 400 500 L 0 500 Z" fill="#fffdf8" opacity=".8" />
                <path d="M196 0 C 196 120, 204 160, 200 250" stroke="#fffdf8" strokeWidth="16" strokeLinecap="round" fill="none" className="q-pour" />
                {[[150, 214, 7], [246, 206, 5], [176, 190, 4], [228, 182, 6]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#fffdf8" className="q-drop" />)}
              </svg>
            </div>
            <figcaption><b>Fresh milk</b><span>The only place it starts.</span></figcaption>
          </figure>

          <figure className="q-card q-tex">
            <div className="q-in q-tex-in" />
            <span className="q-lens" aria-hidden="true" />
            <figcaption><b>Natural texture</b><span>Soft, porous, springs back.</span></figcaption>
          </figure>

          <figure className="q-card q-cubes">
            <div className="q-in q-cubes-in">
              <CssCube size={110} speed={20} />
              <CssCube size={90} speed={26} delay={5} />
              <CssCube size={74} speed={17} delay={9} />
            </div>
            <figcaption><b>Equal cubes</b><span>2.5 cm. Ready for the pan.</span></figcaption>
          </figure>
        </div>

        <div className="q-facts">
          {[['18g', 'protein in every 100 g'], ['0', 'preservatives added'], ['6h', 'from dairy to your door'], ['2', 'ingredients: milk + lemon']].map(([n, l]) => (
            <div key={l} className="q-fact"><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
        <p className="d2-reveal" style={{ ...body, fontSize: 11, color: 'rgba(36,18,7,0.4)', margin: '22px 0 0' }}>
          MALAI is a concept brand made for Day 02. These are the same figures used across this page.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────
   06 · FINAL STATEMENT — orange into deep brown
───────────────────────────────────────────────── */
export function FinalSection() {
  const secRef = useRef(null)

  useGSAP(() => {
    const root = secRef.current
    const mm = gsap.matchMedia()
    gsap.fromTo(root, { backgroundColor: ORANGE }, {
      backgroundColor: BROWN, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top 60%', end: 'center center', scrub: true },
    })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelectorAll('.fn-ch'), {
        yPercent: 115, rotate: 6, duration: 1.2, ease: 'expo.out', stagger: 0.025,
        scrollTrigger: { trigger: root, start: 'top 55%' },
      })
      gsap.fromTo(root.querySelector('.fn-pack'), { y: 120, rotate: -10, opacity: 0 }, {
        y: 0, rotate: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 70%', end: 'center center', scrub: 1 },
      })
      gsap.to(root.querySelector('.fn-inner'), {
        yPercent: -12, ease: 'none',
        scrollTrigger: { trigger: root, start: 'center center', end: 'bottom top', scrub: true },
      })
    })
    revealIn(root)
  }, { scope: secRef })

  return (
    <section ref={secRef} className="fn d2-card">
      <div className="fn-floats" aria-hidden="true">
        {[[8, 18, 70, 26], [70, 12, 54, 34], [22, 72, 46, 30], [84, 64, 80, 40], [48, 86, 40, 22]].map(([x, y, s, d], i) => (
          <div key={i} className="fn-float" style={{ left: `${x}%`, top: `${y}%`, animationDuration: `${d}s`, animationDelay: `${-i * 4}s` }}>
            <CssCube size={s} speed={14 + i * 3} delay={i * 2} />
          </div>
        ))}
      </div>
      <div className="fn-inner" style={wrap}>
        <h2 className="fn-h">
          <span className="d2-mask"><SplitChars text="FRESHNESS." className="fn-ch" /></span>
          <span className="d2-mask" style={{ color: ORANGE }}><SplitChars text="MADE SIMPLE." className="fn-ch" /></span>
        </h2>
        <div className="fn-row">
          <CssPack className="fn-pack" />
          <div className="d2-reveal">
            <p style={{ ...body, fontSize: 'clamp(15px, 1.3vw, 18px)', lineHeight: 1.6, color: 'rgba(255,248,239,0.72)', maxWidth: 380, margin: '0 0 26px' }}>
              Pressed at dawn. Cubed by noon. On your table tonight.
            </p>
            <button type="button" className="d2-btn d2-btn-orange" onClick={() => scrollToId('d2-product')}>
              DISCOVER THE PRODUCT <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
