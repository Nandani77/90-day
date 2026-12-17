import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useEffect, useState } from 'react'
import { lenisRef } from '../../lib/lenis.js'

gsap.registerPlugin(ScrollTrigger)

/* Day 02 palette: orange + cream */
export const ORANGE = '#FF641A'
export const ORANGE_2 = '#FF7B35'
export const DEEP = '#EF4F0A'
export const CREAM = '#FFF3E4'
export const MILK = '#FFF8EF'
export const BROWN = '#241207'
export const DARK = '#170B04'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/raj-nandani-819898200/'
export const GITHUB_URL = 'https://github.com/nandani77'

export const display = { fontFamily: 'Space Grotesk, sans-serif' }
export const body = { fontFamily: 'Inter, sans-serif' }
export const label = { ...display, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em' }
export const wrap = { maxWidth: 1320, margin: '0 auto', padding: '0 clamp(22px,5vw,72px)', position: 'relative' }

export const PACKS = [
  { w: '200G', price: 95, size: 0.82, note: 'For two' },
  { w: '500G', price: 225, size: 1, note: 'Family' },
  { w: '1KG', price: 430, size: 1.2, note: 'Weekend feast' },
]

export const SECTIONS = [
  ['d2-hero', 'Soft. Fresh. Cubed.'],
  ['d2-product', 'The product'],
  ['d2-process', 'How it’s made'],
  ['d2-fresh', 'Freshness'],
  ['d2-pack', 'The pack'],
  ['d2-quality', 'The good stuff'],
]

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function usePrefersReduced() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/* Mount / run heavy 3D only near the viewport */
export function useInView(ref, rootMargin = '300px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return inView
}

/* Shared pointer (-1 … 1) for every scene on the page */
export function usePointer(ref) {
  useEffect(() => {
    const onMove = (e) => {
      ref.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: -((e.clientY / window.innerHeight) * 2 - 1) }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [ref])
}

/* Fade-up for every .d2-reveal inside a root */
export const revealIn = (root) => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray(root.querySelectorAll('.d2-reveal')).forEach((el) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })
    })
  })
  return mm
}
