import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

/* Shared helpers + cached textures/geometries for every Day 02 scene.
   Created once per page, reused by the hero, process and pack scenes. */

export function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp01 = (x) => Math.min(1, Math.max(0, x))
export const smooth = (x) => {
  const v = clamp01(x)
  return v * v * (3 - 2 * v)
}
/* 0 → 1 while p travels from a to b */
export const range = (p, a, b) => smooth((p - a) / (b - a))

/* Keyframe track: rows of [t, ...values] → interpolated values at t */
export function track(rows, t, out) {
  if (t <= rows[0][0]) {
    for (let j = 1; j < rows[0].length; j++) out[j - 1] = rows[0][j]
    return out
  }
  for (let k = 0; k < rows.length - 1; k++) {
    const a = rows[k]
    const b = rows[k + 1]
    if (t <= b[0]) {
      const f = smooth((t - a[0]) / (b[0] - a[0]))
      for (let j = 1; j < a.length; j++) out[j - 1] = a[j] + (b[j] - a[j]) * f
      return out
    }
  }
  const last = rows[rows.length - 1]
  for (let j = 1; j < last.length; j++) out[j - 1] = last[j]
  return out
}

const cache = {}
const canvas = (w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

/* Porous paneer surface (bump + roughness) */
function paneer() {
  const rnd = seeded(7)
  const [c, g] = canvas(256, 256)
  g.fillStyle = '#bdbdbd'
  g.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 2600; i++) {
    const v = 150 + rnd() * 105
    g.fillStyle = `rgb(${v},${v},${v})`
    g.beginPath()
    g.arc(rnd() * 256, rnd() * 256, rnd() * 1.8 + 0.3, 0, Math.PI * 2)
    g.fill()
  }
  for (let i = 0; i < 260; i++) {
    g.fillStyle = 'rgba(60,60,60,0.55)'
    g.beginPath()
    g.arc(rnd() * 256, rnd() * 256, rnd() * 1.4 + 0.4, 0, Math.PI * 2)
    g.fill()
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/* Soft round puff: steam, glow, blob shadows */
function soft() {
  const [c, g] = canvas(128, 128)
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  gr.addColorStop(0, 'rgba(255,255,255,1)')
  gr.addColorStop(0.45, 'rgba(255,255,255,0.45)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

function wood() {
  const rnd = seeded(11)
  const [c, g] = canvas(512, 256)
  g.fillStyle = '#b98352'
  g.fillRect(0, 0, 512, 256)
  for (let i = 0; i < 90; i++) {
    const y = rnd() * 256
    g.strokeStyle = `rgba(${90 + rnd() * 40},${50 + rnd() * 20},20,${0.12 + rnd() * 0.2})`
    g.lineWidth = 0.6 + rnd() * 2.2
    g.beginPath()
    g.moveTo(0, y)
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.01 + i) * 4 + (rnd() - 0.5) * 2)
    g.stroke()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function muslin() {
  const [c, g] = canvas(128, 128)
  g.fillStyle = '#f7f1e6'
  g.fillRect(0, 0, 128, 128)
  g.strokeStyle = 'rgba(150,120,80,0.22)'
  g.lineWidth = 1
  for (let i = 0; i < 128; i += 4) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.stroke()
    g.beginPath(); g.moveTo(0, i); g.lineTo(128, i); g.stroke()
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(6, 6)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const FONT = '"Space Grotesk", "Helvetica Neue", Arial, sans-serif'

/* Concept pack label, drawn in code (no supplied brand assets) */
function drawLabel(g, w, h) {
  g.clearRect(0, 0, w, h)
  g.fillStyle = '#fffdf8'
  g.fillRect(0, 0, w, h)
  g.fillStyle = '#FF641A'
  g.fillRect(0, 0, w, h * 0.27)
  g.fillStyle = '#fff8ef'
  g.font = `700 ${h * 0.15}px ${FONT}`
  g.textBaseline = 'middle'
  g.fillText('MALAI', w * 0.06, h * 0.14)
  g.font = `600 ${h * 0.04}px ${FONT}`
  g.textAlign = 'right'
  g.fillText('FRESH DAIRY · CONCEPT', w * 0.94, h * 0.14)
  g.textAlign = 'left'

  g.fillStyle = '#241207'
  g.font = `700 ${h * 0.12}px ${FONT}`
  g.fillText('Fresh', w * 0.06, h * 0.42)
  g.fillStyle = '#FF641A'
  g.fillText('Paneer.', w * 0.06, h * 0.55)
  g.fillStyle = 'rgba(36,18,7,0.6)'
  g.font = `500 ${h * 0.042}px ${FONT}`
  g.fillText('Pressed this morning. Soft, fresh, cubed.', w * 0.06, h * 0.67)

  // three little cubes
  const cube = (x, y, s) => {
    g.fillStyle = '#fff1d8'
    g.fillRect(x, y, s, s)
    g.fillStyle = '#f6dcb4'
    g.beginPath(); g.moveTo(x + s, y); g.lineTo(x + s * 1.3, y - s * 0.25); g.lineTo(x + s * 1.3, y + s * 0.75); g.lineTo(x + s, y + s); g.fill()
    g.fillStyle = '#fffaf0'
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 0.3, y - s * 0.25); g.lineTo(x + s * 1.3, y - s * 0.25); g.lineTo(x + s, y); g.fill()
    g.strokeStyle = 'rgba(36,18,7,0.12)'
    g.strokeRect(x, y, s, s)
  }
  cube(w * 0.66, h * 0.44, h * 0.15)
  cube(w * 0.8, h * 0.47, h * 0.12)
  cube(w * 0.73, h * 0.6, h * 0.11)

  g.fillStyle = 'rgba(36,18,7,0.1)'
  g.fillRect(w * 0.06, h * 0.76, w * 0.88, 2)
  g.fillStyle = '#241207'
  g.font = `700 ${h * 0.085}px ${FONT}`
  g.fillText('200 g', w * 0.06, h * 0.87)
  g.font = `600 ${h * 0.034}px ${FONT}`
  g.fillStyle = 'rgba(36,18,7,0.65)'
  g.fillText('18 g PROTEIN / 100 g', w * 0.36, h * 0.85)
  g.fillText('0 PRESERVATIVES', w * 0.36, h * 0.9)
  g.textAlign = 'right'
  g.fillStyle = '#FF641A'
  g.fillText('KEEP COLD', w * 0.94, h * 0.87)
  g.textAlign = 'left'
}

function label() {
  const [c, g] = canvas(1024, 680)
  drawLabel(g, 1024, 680)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  // redraw once the web font is ready
  document.fonts?.ready.then(() => {
    drawLabel(g, 1024, 680)
    t.needsUpdate = true
  })
  return t
}

const MAKERS = { paneer, soft, wood, muslin, label }

export function getTexture(name) {
  if (!cache[name]) cache[name] = MAKERS[name]()
  return cache[name]
}

/* One rounded cube geometry for every paneer piece on the page */
export function getCubeGeometry() {
  if (!cache.cubeGeo) cache.cubeGeo = new RoundedBoxGeometry(1, 1, 1, 4, 0.12)
  return cache.cubeGeo
}

export function makePaneerMaterial(extra = {}) {
  const tex = getTexture('paneer')
  return new THREE.MeshPhysicalMaterial({
    color: '#FFF3DE',
    roughness: 0.72,
    roughnessMap: tex,
    bumpMap: tex,
    bumpScale: 0.6,
    sheen: 1,
    sheenColor: new THREE.Color('#ffffff'),
    sheenRoughness: 0.6,
    clearcoat: 0.06,
    ...extra,
  })
}
