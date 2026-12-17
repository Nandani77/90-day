import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { getCubeGeometry, getTexture, makePaneerMaterial, range, seeded, track } from './paneerKit.js'

/* ONE continuous manufacturing journey, driven by scroll progress P ∈ [0, 5]:
   0–1 MILK · 1–2 HEAT · 2–3 CURDLE · 3–4 PRESS · 4–5 CUT
   Ambient motion (flicker, bubbles, steam) uses time; the story only moves with scroll. */

const lerp = THREE.MathUtils.lerp
const POT_Y = -0.75
const RACK = -0.6 // top of the press rack / cutting board
const MILK_C = new THREE.Color('#fffaf0')
const WHEY_C = new THREE.Color('#ece0a0')

/* camera: [P, x, y, z, lookX, lookY, lookZ] */
const CAM = [
  [-0.3, 0, 1.6, 13, 0, 0.2, 0],
  [0.0, 0, 1.4, 10.5, 0, 0.2, 0],
  [0.6, 0, 2.6, 7.4, 0, 0.2, 0],
  [1.0, 0, 2.4, 7.6, 0, 0.1, 0],
  [1.7, 2.8, 1.8, 7.0, 0, -0.1, 0],
  [2.15, 1.4, 4.8, 7.0, 0, 0.2, 0],
  [2.7, -1.2, 6.2, 6.0, 0, 0.0, 0],
  [3.0, -1.1, 4.8, 7.2, -0.6, 0.3, 0],
  [3.5, 0, 1.8, 8.8, 0, 0.6, 0],
  [3.95, 0.8, 2.2, 8.0, 0, 0.3, 0],
  [4.2, 1.8, 4.6, 6.8, 0, -0.2, 0],
  [4.75, -1.4, 5.0, 6.2, 0, -0.2, 0],
  [4.9, 0, 3.0, 8.0, 0, 0.8, 0],
  [5.0, 0, 2.6, 7.4, 0, 0.8, 0],
]

/* how wide (world units) the thing on stage is, so it can be framed at a fixed pixel size */
const STAGE = [
  [-0.3, 3.0], [0.9, 3.0], [1.25, 3.7], [2.45, 3.7], [2.7, 3.4], [3.0, 3.8],
  [3.35, 4.8], [3.95, 4.8], [4.15, 4.5], [5.0, 4.5],
]

/* knife within the CUT step: [u, x, y, z, rotY] */
const UP = 0.75
const DOWN = -0.33
const KNIFE = [
  [0.1, 4.5, UP, 0, 0],
  [0.19, -0.3, UP, 0, 0],
  [0.26, -0.3, DOWN, 0, 0],
  [0.3, -0.3, UP, 0, 0],
  [0.33, 0.3, UP, 0, 0],
  [0.4, 0.3, DOWN, 0, 0],
  [0.44, 0.3, UP, 0, 0],
  [0.52, 0, UP, -0.3, Math.PI / 2],
  [0.59, 0, DOWN, -0.3, Math.PI / 2],
  [0.63, 0, UP, -0.3, Math.PI / 2],
  [0.66, 0, UP, 0.3, Math.PI / 2],
  [0.73, 0, DOWN, 0.3, Math.PI / 2],
  [0.77, 0, UP, 0.3, Math.PI / 2],
  [0.84, 0, 3.5, 4.5, Math.PI / 2],
]

/* shadow: [P, y, scale, opacity] */
const SHADOW = [
  [-0.3, POT_Y - 0.02, 3.4, 0],
  [0, POT_Y - 0.02, 3.4, 0.4],
  [1.0, POT_Y - 0.02, 3.4, 0.4],
  [1.25, -1.57, 4, 0.35],
  [2.45, -1.57, 4, 0.35],
  [2.7, POT_Y - 0.02, 3.4, 0.4],
  [3.05, POT_Y - 0.02, 3.4, 0.2],
  [3.3, -1.22, 4.2, 0.4],
  [3.95, -1.22, 4.2, 0.4],
  [4.12, -0.82, 4.6, 0.4],
  [4.85, -0.82, 4.6, 0.4],
  [4.95, -0.82, 4.6, 0],
]

const FINAL = [
  [-1.6, 0.9, 0.3], [-0.6, 1.5, -0.4], [0.5, 1.1, 0.5], [1.5, 1.6, -0.2], [-1.0, 0.2, 0.8],
  [0.1, 0.35, -0.6], [1.2, 0.4, 0.7], [-0.2, 2.1, 0.2], [0.9, 2.3, -0.7],
]
const FLY = [
  [-1.3, 0.5], [-0.5, 0.9], [0.4, 0.6], [1.2, 0.9], [-0.9, -0.4], [0.0, -0.1], [1.0, -0.3], [-0.2, 1.3], [0.7, -0.9],
]

function useData(lite) {
  return useMemo(() => {
    const rnd = seeded(23)
    const disc = (r) => {
      const a = rnd() * Math.PI * 2
      const d = Math.sqrt(rnd()) * r
      return [Math.cos(a) * d, Math.sin(a) * d]
    }
    const bubbles = Array.from({ length: lite ? 14 : 26 }, () => {
      const [x, z] = disc(1.0)
      return { x, z, period: 0.8 + rnd() * 0.9, phase: rnd(), s: 0.6 + rnd() * 0.8 }
    })
    const steam = Array.from({ length: lite ? 9 : 16 }, () => {
      const [x, z] = disc(0.8)
      return { x, z, period: 3 + rnd() * 2.5, phase: rnd(), drift: (rnd() - 0.5) * 0.8 }
    })
    const curds = Array.from({ length: lite ? 30 : 46 }, (_, i) => {
      const [x, z] = disc(1.0)
      const [tx, tz] = disc(0.55)
      return { x, z, s: 0.07 + rnd() * 0.08, ph: rnd() * 6.28, tx, ty: rnd() * 0.5, tz, i }
    })
    const drips = Array.from({ length: 10 }, () => {
      const [x, z] = disc(0.75)
      return { x, z, period: 0.45 + rnd() * 0.35, phase: rnd() }
    })
    const tumble = FINAL.map(() => new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3))
    const sparkN = lite ? 40 : 80
    const sparks = new Float32Array(sparkN * 3)
    for (let i = 0; i < sparkN; i++) {
      sparks[i * 3] = (rnd() - 0.5) * 11
      sparks[i * 3 + 1] = rnd() * 6 - 1.5
      sparks[i * 3 + 2] = (rnd() - 0.5) * 7
    }
    return { bubbles, steam, curds, drips, tumble, sparks }
  }, [lite])
}

function useAssets() {
  const a = useMemo(() => {
    /* cloth bundle: a sphere pinched at the top with soft folds */
    const bundleGeo = new THREE.SphereGeometry(1, 56, 36)
    const p = bundleGeo.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i)
      const ang = Math.atan2(v.z, v.x)
      const pinch = v.y > 0.45 ? 1 - (v.y - 0.45) * 1.15 : 1
      const fold = 1 + Math.sin(ang * 9) * 0.035 * (0.4 + Math.max(0, v.y))
      v.x *= pinch * fold
      v.z *= pinch * fold
      if (v.y < -0.6) v.y = -0.6 + (v.y + 0.6) * 0.35 // flatter base (bottom ≈ -0.74)
      p.setXYZ(i, v.x, v.y, v.z)
    }
    bundleGeo.computeVertexNormals()

    const potGeo = new THREE.LatheGeometry(
      [[0, 0], [1.18, 0], [1.24, 0.06], [1.26, 1.38], [1.33, 1.44], [1.32, 1.5], [1.22, 1.46], [1.19, 1.38], [1.17, 0.1], [0, 0.08]]
        .map(([x, y]) => new THREE.Vector2(x, y)),
      72,
    )
    const streamGeo = new THREE.CylinderGeometry(0.075, 0.085, 1, 16, 1, true)
    streamGeo.translate(0, -0.5, 0)
    const rodGeo = new THREE.CylinderGeometry(0.06, 0.06, 1, 12)
    rodGeo.translate(0, 0.5, 0)

    const steel = new THREE.MeshStandardMaterial({ color: '#e6e8ec', metalness: 0.88, roughness: 0.24, side: THREE.DoubleSide })
    const paneer = makePaneerMaterial()
    const block = makePaneerMaterial({ transparent: true, opacity: 0 })
    block.transparent = true
    return { bundleGeo, potGeo, streamGeo, rodGeo, steel, paneer, block }
  }, [])
  useEffect(() => () => {
    Object.values(a).forEach((o) => o.dispose?.())
  }, [a])
  return a
}

function Journey({ progressRef, mouseRef, lite }) {
  const { camera, size } = useThree()
  const data = useData(lite)
  const A = useAssets()
  const soft = getTexture('soft')
  const wood = getTexture('wood')
  const muslin = getTexture('muslin')
  const cubeGeo = getCubeGeometry()

  const st = useRef({
    p: 0, mx: 0, my: 0, cam: [], knife: [], shadow: [], sz: [],
    look: new THREE.Vector3(), v: new THREE.Vector3(), w: new THREE.Vector3(), o: new THREE.Object3D(),
    q: new THREE.Quaternion(), qi: new THREE.Quaternion(),
  })
  const potG = useRef()
  const milk = useRef()
  const stream = useRef()
  const splash = useRef()
  const stoveG = useRef()
  const flames = useRef([])
  const glow = useRef()
  const glowLight = useRef()
  const bubbles = useRef()
  const steam = useRef([])
  const lemonG = useRef()
  const drops = useRef()
  const curds = useRef()
  const pressG = useRef()
  const plate = useRef()
  const rod = useRef()
  const bundle = useRef()
  const knot = useRef()
  const drips = useRef()
  const rackG = useRef()
  const pool = useRef()
  const block = useRef()
  const boardG = useRef()
  const knifeG = useRef()
  const pieces = useRef([])
  const shadow = useRef()
  const podium = useRef()
  const podiumMat = useRef()
  const sparkles = useRef()

  useFrame((state, dt) => {
    const s = st.current
    const t = state.clock.elapsedTime
    s.p += ((progressRef.current ?? 0) - s.p) * Math.min(1, dt * 3.2)
    const P = s.p
    const o = s.o
    o.rotation.set(0, 0, 0)

    /* ── camera ── */
    const m = mouseRef.current || { x: 0, y: 0 }
    s.mx += (m.x - s.mx) * Math.min(1, dt * 2.5)
    s.my += (m.y - s.my) * Math.min(1, dt * 2.5)
    track(CAM, P, s.cam)
    const portrait = size.width < size.height * 0.95
    const ox = 0
    const oy = -0.05
    const [cx, cy, cz, lx, ly, lz] = s.cam
    /* frame the stage in pixels: the pan reads ~550px, smaller only when the screen can't fit it */
    track(STAGE, P, s.sz)
    const targetPx = Math.min(550, size.height * 0.8, size.width * 0.66)
    const dist = (s.sz[0] * size.height) / (2 * Math.tan(THREE.MathUtils.degToRad(19)) * targetPx)
    s.v.set(cx - lx, cy - ly, cz - lz).normalize().multiplyScalar(dist)
    const drift = Math.sin(t * 0.22) * 0.35
    camera.position.set(lx + s.v.x + ox + s.mx * 0.35 + drift, ly + s.v.y + oy + s.my * 0.22 + Math.sin(t * 0.17) * 0.12, lz + s.v.z)
    s.look.set(lx + ox, ly + oy, lz)
    camera.lookAt(s.look)
    camera.updateMatrixWorld()

    /* ── stage amounts ── */
    const potIn = range(P, -0.3, -0.02)
    const level = lerp(0.12, 0.78, range(P, 0.15, 0.85))
    const head = range(P, 0.03, 0.15)
    const tail = range(P, 0.78, 0.9)
    const stoveIn = range(P, 1.0, 1.25) * (1 - range(P, 2.45, 2.7))
    const heat = range(P, 1.05, 1.35) * (1 - range(P, 2.25, 2.5))
    const boil = range(P, 1.3, 1.85) * (1 - range(P, 2.1, 2.3))
    const steamAmt = range(P, 1.2, 1.7) * (1 - range(P, 2.3, 2.6))
    const lemonIn = range(P, 2.02, 2.18) * (1 - range(P, 2.6, 2.75))
    const squeeze = range(P, 2.12, 2.2) * (1 - range(P, 2.48, 2.56))
    const curd = range(P, 2.18, 2.7)
    const whey = range(P, 2.2, 2.65)
    const lift = range(P, 3.0, 3.18)
    const leave = range(P, 3.22, 3.42)
    const clothIn = range(P, 3.05, 3.25)
    const gatherUp = range(P, 3.18, 3.36)
    const pressIn = range(P, 3.22, 3.38) * (1 - range(P, 4.0, 4.15))
    const plateDown = range(P, 3.38, 3.48)
    const squash = range(P, 3.48, 3.8)
    const drip = range(P, 3.45, 3.52) * (1 - range(P, 3.82, 3.92))
    const toBlock = range(P, 3.8, 3.92)
    const swap = range(P, 3.95, 4.12)
    const u = P - 4

    /* ── pot ── */
    const pot = potG.current
    pot.visible = P < 3.45
    pot.position.set(lerp(0, -2.4, lift) - 6 * leave, lerp(-6, POT_Y, potIn) + 1.9 * lift, 0)
    pot.rotation.set(0, 0, -1.05 * lift)
    pot.updateMatrixWorld()
    const surf = 0.1 + level * 1.25
    const surfW = POT_Y + surf
    milk.current.position.y = surf
    milk.current.material.color.lerpColors(MILK_C, WHEY_C, whey * 0.85)

    /* pour: a continuous stream from above */
    const top = 7
    const yHead = lerp(top, surfW, head)
    const yTail = lerp(top, surfW, tail)
    const len = yTail - yHead
    stream.current.visible = len > 0.02 && P < 1.2
    stream.current.position.set(0.45, yTail, 0)
    stream.current.scale.set(1 + Math.sin(t * 31) * 0.08, Math.max(0.001, len), 1 + Math.cos(t * 27) * 0.08)

    const ring = Math.max(head * (1 - tail), squeeze)
    const fr = (t * 1.7) % 1
    splash.current.position.set(0.45, surf + 0.012, 0.0)
    splash.current.scale.setScalar(0.4 + fr * 2.2)
    splash.current.material.opacity = ring * (1 - fr) * 0.8
    splash.current.visible = ring > 0.01

    /* bubbles (pot-local) */
    const bub = bubbles.current
    data.bubbles.forEach((b, i) => {
      const f = (t / b.period + b.phase) % 1
      o.position.set(b.x, surf + 0.02, b.z)
      o.scale.setScalar(Math.max(0.0001, boil * b.s * 0.06 * Math.sin(Math.PI * f)))
      o.updateMatrix()
      bub.setMatrixAt(i, o.matrix)
    })
    bub.instanceMatrix.needsUpdate = true
    bub.visible = boil > 0.01

    /* ── stove + flame ── */
    stoveG.current.position.y = lerp(-5, 0, stoveIn)
    stoveG.current.visible = stoveIn > 0.001
    flames.current.forEach((f, i) => {
      if (!f) return
      const fl = heat * (0.72 + 0.28 * Math.sin(t * 18 + i * 2.1) * Math.sin(t * 7 + i))
      f.scale.set(Math.max(0.001, heat), Math.max(0.001, fl), Math.max(0.001, heat))
    })
    glow.current.material.opacity = heat * 0.75
    glow.current.scale.setScalar(2 + heat * 2.4 + Math.sin(t * 9) * 0.08)
    glowLight.current.intensity = heat * 7

    /* ── steam ── */
    steam.current.forEach((sp, i) => {
      if (!sp) return
      const d = data.steam[i]
      const life = (t / d.period + d.phase) % 1
      sp.position.set(d.x + d.drift * life, surfW + 0.1 + life * 2.8, d.z)
      sp.scale.setScalar(0.5 + life * 1.9)
      sp.material.opacity = steamAmt * Math.sin(Math.PI * life) * 0.55
      sp.visible = steamAmt > 0.01
    })

    /* ── lemon + drops ── */
    const lem = lemonG.current
    lem.visible = lemonIn > 0.001
    lem.position.set(0.45, lerp(5, 1.75, lemonIn), 0.1)
    const sq = squeeze * (0.5 + 0.5 * Math.sin(t * 5))
    lem.scale.set(1 + sq * 0.08, 1 - sq * 0.12, 1 + sq * 0.08)
    const dr = drops.current
    for (let i = 0; i < 6; i++) {
      const f = (t * 1.3 + i / 6) % 1
      o.position.set(0.45 + Math.sin(i * 2) * 0.04, lerp(1.55, surfW, f * f), 0.1 + Math.cos(i * 3) * 0.04)
      o.scale.setScalar(Math.max(0.0001, squeeze * 0.045 * (f < 0.96 ? 1 : 0)))
      o.updateMatrix()
      dr.setMatrixAt(i, o.matrix)
    }
    dr.instanceMatrix.needsUpdate = true
    dr.visible = squeeze > 0.01

    /* ── curds: grow in the pot, then fly into the cloth ── */
    const cu = curds.current
    const bundleY = RACK + 0.78
    data.curds.forEach((c) => {
      const g = range(P, 3.04 + c.i * 0.0035, 3.2 + c.i * 0.0035)
      s.v.set(c.x + Math.sin(t * 0.35 + c.ph) * 0.05, surf + 0.03, c.z + Math.cos(t * 0.3 + c.ph) * 0.05)
      s.v.applyMatrix4(pot.matrixWorld)
      s.w.set(c.tx, bundleY + c.ty, c.tz)
      o.position.lerpVectors(s.v, s.w, g)
      o.position.y += Math.sin(Math.PI * g) * 1.1
      o.rotation.set(c.ph, c.ph * 0.7, 0)
      o.scale.setScalar(Math.max(0.0001, curd * c.s * (1 - range(P, 3.28, 3.4))))
      o.updateMatrix()
      cu.setMatrixAt(c.i, o.matrix)
    })
    cu.instanceMatrix.needsUpdate = true
    cu.visible = curd > 0.01 && P < 3.42

    /* ── press: rack, cloth bundle, plate, drips ── */
    const rack = rackG.current
    rack.visible = clothIn > 0.001 && swap < 1
    rack.position.x = -8 * swap
    rack.scale.setScalar(Math.max(0.001, clothIn))
    pool.current.scale.setScalar(Math.max(0.001, 0.2 + range(P, 3.48, 3.9) * 1.2))
    pool.current.visible = P > 3.45

    const sy = lerp(1, 0.5, squash)
    const gs = lerp(0.3, 1, gatherUp)
    const b = bundle.current
    b.visible = clothIn > 0.001 && toBlock < 1
    const scY = Math.max(0.001, 0.78 * sy * gs * clothIn)
    const scX = 0.95 * (1 + 0.26 * squash) * clothIn
    b.scale.set(scX, scY, scX)
    b.position.set(-8 * swap, RACK + 0.74 * scY, 0)
    b.material.opacity = 1 - toBlock
    knot.current.visible = b.visible
    knot.current.position.set(0, RACK + 1.62 * scY + 0.1, 0)
    knot.current.scale.setScalar(Math.max(0.001, gatherUp * (1 - plateDown) * clothIn))

    const pr = pressG.current
    pr.visible = pressIn > 0.001
    pr.position.y = lerp(7, 0, pressIn)
    const plateY = lerp(2.0, RACK + 1.357 * sy, plateDown)
    plate.current.position.y = plateY + 0.07
    rod.current.position.y = plateY + 0.14
    rod.current.scale.y = Math.max(0.01, 2.7 - plateY - 0.14)

    const dp = drips.current
    data.drips.forEach((d, i) => {
      const f = (t / d.period + d.phase) % 1
      o.position.set(d.x, lerp(RACK - 0.05, -1.08, f * f), d.z)
      o.scale.set(0.035 * drip, 0.06 * drip, 0.035 * drip)
      o.updateMatrix()
      dp.setMatrixAt(i, o.matrix)
    })
    dp.instanceMatrix.needsUpdate = true
    dp.visible = drip > 0.01

    /* ── the block ── */
    const bl = block.current
    bl.visible = toBlock > 0.001 && u < 0.21
    bl.material.opacity = toBlock
    bl.material.depthWrite = toBlock > 0.5

    /* ── cut: board, knife, cubes ── */
    const board = boardG.current
    board.visible = swap > 0.001
    board.position.set(lerp(8, 0, swap), -4 * range(P, 4.9, 5), 0)

    const kn = knifeG.current
    kn.visible = u > 0.09 && u < 0.85
    track(KNIFE, u, s.knife)
    kn.position.set(s.knife[0], s.knife[1], s.knife[2])
    kn.rotation.y = s.knife[3]

    const cut = [range(u, 0.26, 0.3), range(u, 0.4, 0.44), range(u, 0.59, 0.63), range(u, 0.73, 0.77)]
    const spread = range(u, 0.78, 0.86)
    const rise = range(u, 0.84, 0.93)
    const fly = range(u, 0.93, 1.0)
    pieces.current.forEach((pc, i) => {
      if (!pc) return
      pc.visible = u >= 0.21
      const c = (i % 3) - 1
      const r = Math.floor(i / 3) - 1
      let x = c * 0.6 + (c === -1 ? -0.04 * cut[0] : 0) + (c === 1 ? 0.04 * cut[1] : 0) + c * 0.24 * spread
      let z = r * 0.6 + (r === -1 ? -0.04 * cut[2] : 0) + (r === 1 ? 0.04 * cut[3] : 0) + r * 0.24 * spread
      let y = RACK + 0.3
      const f = FINAL[i]
      x = lerp(x, f[0], rise)
      y = lerp(y, f[1], rise) + Math.sin(t * 1.1 + i) * 0.07 * rise
      z = lerp(z, f[2], rise)
      if (fly > 0) {
        s.v.set(x, y, z)
        camera.localToWorld(s.w.set(FLY[i][0] * (portrait ? 0.7 : 1.2), FLY[i][1] * 0.8, -2.4))
        s.v.lerp(s.w, fly * fly)
        x = s.v.x; y = s.v.y; z = s.v.z
      }
      pc.position.set(x, y, z)
      s.q.setFromEuler(data.tumble[i])
      s.qi.identity().slerp(s.q, rise * 0.6)
      pc.quaternion.copy(s.qi)
      pc.rotateY(t * 0.25 * rise)
      pc.scale.setScalar(0.6 * (1 + fly * 1.4))
    })

    /* ── shadow ── */
    track(SHADOW, P, s.shadow)
    shadow.current.position.y = s.shadow[0]
    shadow.current.scale.setScalar(s.shadow[1])
    shadow.current.material.opacity = s.shadow[2]

    /* studio podium follows whatever is on stage */
    const pd = podium.current
    const r = s.shadow[1] * 0.6
    pd.position.y = s.shadow[0] - 0.075
    pd.scale.set(r, 1, r)
    podiumMat.current.opacity = Math.min(1, s.shadow[2] / 0.35)
    pd.visible = s.shadow[2] > 0.01
    pd.rotation.y = t * 0.05

    const sp = sparkles.current
    sp.position.y = ((t * 0.08) % 1) * 0.6
    sp.rotation.y = t * 0.02
  })

  return (
    <group>
      {/* podium */}
      <group ref={podium}>
        <mesh>
          <cylinderGeometry args={[1, 1.04, 0.13, 72]} />
          <meshPhysicalMaterial ref={podiumMat} color="#fff6ea" roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.25} transparent />
        </mesh>
        <mesh position-y={0.066} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.965, 1, 96]} />
          <meshBasicMaterial color="#FF641A" transparent opacity={0.9} />
        </mesh>
      </group>

      {/* floating sparkles */}
      <points ref={sparkles}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.sparks, 3]} />
        </bufferGeometry>
        <pointsMaterial map={soft} size={0.09} color="#ffd9b0" transparent opacity={0.85} depthWrite={false} sizeAttenuation />
      </points>

      {/* shadow */}
      <mesh ref={shadow} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={soft} color="#5a2a0c" transparent opacity={0.4} depthWrite={false} />
      </mesh>

      {/* POT */}
      <group ref={potG}>
        <mesh geometry={A.potGeo} material={A.steel} />
        {[1, -1].map((sx) => (
          <mesh key={sx} position={[sx * 1.3, 1.22, 0]} rotation={[0, 0, sx === 1 ? -Math.PI / 2 : Math.PI / 2]} material={A.steel}>
            <torusGeometry args={[0.2, 0.045, 12, 24, Math.PI]} />
          </mesh>
        ))}
        <mesh ref={milk} rotation-x={-Math.PI / 2} position-y={0.2}>
          <circleGeometry args={[1.18, 64]} />
          <meshPhysicalMaterial color="#fffaf0" roughness={0.22} clearcoat={0.8} clearcoatRoughness={0.2} sheen={0.6} />
        </mesh>
        <mesh ref={splash} rotation-x={-Math.PI / 2}>
          <torusGeometry args={[0.16, 0.012, 6, 40]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0} depthWrite={false} />
        </mesh>
        <instancedMesh ref={bubbles} args={[undefined, undefined, data.bubbles.length]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.1} clearcoat={1} transmission={0} />
        </instancedMesh>
      </group>

      {/* milk stream */}
      <mesh ref={stream} geometry={A.streamGeo}>
        <meshPhysicalMaterial color="#fffdf6" roughness={0.2} clearcoat={0.6} sheen={0.5} />
      </mesh>

      {/* STOVE */}
      <group ref={stoveG}>
        <mesh position-y={-1.32}>
          <cylinderGeometry args={[1.5, 1.55, 0.5, 64]} />
          <meshStandardMaterial color="#2a211c" metalness={0.55} roughness={0.42} />
        </mesh>
        <mesh position-y={-0.8} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.95, 0.04, 8, 48]} />
          <meshStandardMaterial color="#17110d" metalness={0.6} roughness={0.5} />
        </mesh>
        <mesh position-y={-1.06}>
          <cylinderGeometry args={[0.78, 0.78, 0.04, 40]} />
          <meshStandardMaterial color="#3b2f28" metalness={0.7} roughness={0.35} />
        </mesh>
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2
          return (
            <mesh key={i} ref={(el) => { flames.current[i] = el }} position={[Math.cos(a) * 0.68, -0.94, Math.sin(a) * 0.68]}>
              <coneGeometry args={[0.07, 0.26, 8]} />
              <meshBasicMaterial color={i % 2 ? '#ff8a24' : '#ffb347'} transparent opacity={0.92} />
            </mesh>
          )
        })}
        <sprite ref={glow} position={[0, -0.86, 0]}>
          <spriteMaterial map={soft} color="#ff6a1a" transparent opacity={0} depthWrite={false} />
        </sprite>
        <pointLight ref={glowLight} position={[0, -0.6, 1.2]} color="#ff6a1a" intensity={0} distance={5} />
      </group>

      {/* STEAM */}
      {data.steam.map((_, i) => (
        <sprite key={i} ref={(el) => { steam.current[i] = el }}>
          <spriteMaterial map={soft} color="#ffffff" transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}

      {/* LEMON */}
      <group ref={lemonG}>
        <group rotation={[0, 0, Math.PI * 0.85]}>
          <mesh scale={[1, 1.2, 1]}>
            <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#f5c518" roughness={0.55} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation-x={Math.PI / 2}>
            <circleGeometry args={[0.35, 32]} />
            <meshStandardMaterial color="#f9ec9b" roughness={0.4} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>
      <instancedMesh ref={drops} args={[undefined, undefined, 6]}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshPhysicalMaterial color="#fbf3b0" roughness={0.1} clearcoat={1} />
      </instancedMesh>

      {/* CURDS */}
      <instancedMesh ref={curds} args={[undefined, undefined, data.curds.length]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.92} bumpMap={getTexture('paneer')} bumpScale={0.8} />
      </instancedMesh>

      {/* PRESS FRAME */}
      <group ref={pressG}>
        {[-1.75, 1.75].map((x) => (
          <mesh key={x} position={[x, 0.75, -0.2]} material={A.steel}>
            <cylinderGeometry args={[0.07, 0.07, 3.9, 16]} />
          </mesh>
        ))}
        <mesh position={[0, 2.75, -0.2]}>
          <boxGeometry args={[3.9, 0.22, 0.4]} />
          <meshStandardMaterial map={wood} color="#c8915c" roughness={0.6} />
        </mesh>
        <mesh ref={rod} geometry={A.rodGeo} position={[0, 0.5, 0]} material={A.steel} />
        <mesh ref={plate}>
          <boxGeometry args={[2.3, 0.14, 2.0]} />
          <meshStandardMaterial map={wood} color="#d29d68" roughness={0.6} />
        </mesh>
      </group>

      {/* RACK + CATCH PAN + CLOTH */}
      <group ref={rackG}>
        <mesh position-y={RACK - 0.03} material={A.steel}>
          <boxGeometry args={[2.6, 0.06, 2.2]} />
        </mesh>
        <mesh position-y={-1.15} material={A.steel}>
          <boxGeometry args={[3.0, 0.12, 2.5]} />
        </mesh>
        <mesh ref={pool} position-y={-1.085} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1, 40]} />
          <meshPhysicalMaterial color="#e9dc95" roughness={0.15} clearcoat={1} transparent opacity={0.85} />
        </mesh>
      </group>
      <mesh ref={bundle} geometry={A.bundleGeo}>
        <meshPhysicalMaterial map={muslin} color="#ffffff" roughness={1} sheen={1} sheenColor="#ffffff" transparent />
      </mesh>
      <mesh ref={knot}>
        <coneGeometry args={[0.16, 0.36, 12]} />
        <meshPhysicalMaterial map={muslin} color="#ffffff" roughness={1} />
      </mesh>
      <instancedMesh ref={drips} args={[undefined, undefined, data.drips.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshPhysicalMaterial color="#efe3a2" roughness={0.1} clearcoat={1} />
      </instancedMesh>

      {/* BLOCK */}
      <mesh ref={block} geometry={cubeGeo} material={A.block} position={[0, RACK + 0.3, 0]} scale={[1.8, 0.6, 1.8]} />

      {/* BOARD */}
      <group ref={boardG}>
        <mesh position-y={RACK - 0.11}>
          <boxGeometry args={[3.6, 0.22, 2.7]} />
          <meshStandardMaterial map={wood} roughness={0.55} />
        </mesh>
      </group>

      {/* KNIFE */}
      <group ref={knifeG}>
        <mesh material={A.steel}>
          <boxGeometry args={[0.025, 0.55, 2.6]} />
        </mesh>
        <mesh position={[0, 0.12, 1.75]}>
          <boxGeometry args={[0.1, 0.17, 0.95]} />
          <meshStandardMaterial color="#2b1a10" roughness={0.5} />
        </mesh>
      </group>

      {/* CUBES */}
      {FINAL.map((_, i) => (
        <mesh key={i} ref={(el) => { pieces.current[i] = el }} geometry={cubeGeo} material={A.paneer} visible={false} />
      ))}
    </group>
  )
}

export default function Day02ProcessScene({ progressRef, mouseRef, lite = false, active = true }) {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 12], fov: 38 }}
      frameloop={active ? 'always' : 'never'}
      dpr={lite ? [1, 1.25] : [1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <hemisphereLight args={['#fff6ea', '#e9a36b', 0.7]} />
      <ambientLight intensity={0.3} color="#fff1dc" />
      <directionalLight position={[4, 7, 5]} intensity={2.2} color="#fff1de" />
      <directionalLight position={[-5, 2, -3]} intensity={0.9} color="#ff8a3d" />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#8f7764']} />
        <Lightformer intensity={1.1} position={[0, 1, 9]} scale={[14, 6, 1]} color="#fff6ec" />
        <Lightformer intensity={2.2} position={[0, 5, -6]} scale={[12, 5, 1]} color="#fff3e4" />
        <Lightformer intensity={1.6} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer intensity={1.4} position={[6, 1, 0]} rotation-y={-Math.PI / 2} scale={[10, 3, 1]} color="#ff8a3d" />
        <Lightformer intensity={0.8} position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#ffd2a8" />
      </Environment>
      <Journey progressRef={progressRef} mouseRef={mouseRef} lite={lite} />
    </Canvas>
  )
}
