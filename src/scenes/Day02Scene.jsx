import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { getCubeGeometry, getTexture, makePaneerMaterial, seeded } from './paneerKit.js'

/* Scattered "hero" offsets: a loose floating cluster */
const SCATTER = [
  [-1.4, 1.3, 0.2],
  [0.9, 1.7, -1.0],
  [1.9, 0.3, 0.5],
  [-0.2, 0.05, 1.1],
  [0.7, -1.45, -0.3],
  [-1.7, -0.9, -0.8],
  [1.7, -1.75, 0.9],
  [-0.7, 2.3, -1.7],
]
const SCALES = [0.78, 1.02, 0.86, 1.1, 0.92, 0.8, 0.7, 0.66]

/* Stacked "pack" offsets: a perfect 2×2×2 block */
const G = 0.53
const STACK = [
  [-G, G, G], [G, G, G], [-G, -G, G], [G, -G, G],
  [-G, G, -G], [G, G, -G], [-G, -G, -G], [G, -G, -G],
]

const IDENTITY = new THREE.Quaternion()

const ease = (x) => x * x * (3 - 2 * x)
const expoOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))

/* where each cube flies in from on load */
const ENTRY = [
  [-9, 4, -2], [6, 8, -4], [10, 1, 2], [-2, -8, 4], [8, -7, -2], [-10, -3, -3], [4, -9, 3], [-5, 9, -5],
]

function Crumbs({ count = 70 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const rnd = seeded(42)
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rnd() - 0.5) * 16
      p[i * 3 + 1] = (rnd() - 0.5) * 9
      p[i * 3 + 2] = (rnd() - 0.5) * 6 - 1
    }
    return p
  }, [count])

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FFE7C2" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function PaneerCubes({ progressRef, mouseRef, sizeRef, reduced }) {
  const group = useRef()
  const cubes = useRef([])
  const shadow = useRef()
  const state = useRef({ p: 0, s: 1, kick: 0, lastSize: 1, intro: 0, tumble: new THREE.Quaternion(), e: new THREE.Euler() })
  const geo = getCubeGeometry()
  const mat = useMemo(() => makePaneerMaterial(), [])
  useEffect(() => () => mat.dispose(), [mat])
  const { viewport } = useThree()

  const phases = useMemo(
    () => SCATTER.map((_, i) => ({ a: 0.18 + (i % 3) * 0.07, b: 0.12 + (i % 4) * 0.05, ph: i * 1.7 })),
    [],
  )

  useFrame((s3, dt) => {
    const st = state.current
    const t = reduced ? 0 : s3.clock.getElapsedTime()
    const k = Math.min(1, dt * 4)
    st.intro = reduced ? 1 : Math.min(1, st.intro + dt / 2.2)

    st.p += ((progressRef.current ?? 0) - st.p) * (reduced ? 1 : k)
    const p = ease(Math.min(1, Math.max(0, st.p)))

    const narrow = viewport.width < 7
    const heroX = narrow ? 0 : Math.min(2.8, viewport.width * 0.22)
    const heroY = narrow ? 1.5 : 0.1
    const packX = narrow ? 0 : -Math.min(2.9, viewport.width * 0.23)
    const packY = narrow ? 1.6 : -0.1
    const baseScale = narrow ? 0.55 : 1

    const m = mouseRef.current || { x: 0, y: 0 }
    const g = group.current
    if (!g) return

    /* scroll: drift to the centre first, then settle on the left as one block */
    const a = ease(Math.min(1, p * 2))
    const b = ease(Math.max(0, p * 2 - 1))
    const midX = narrow ? 0 : heroX * 0.25
    g.position.x = THREE.MathUtils.lerp(THREE.MathUtils.lerp(heroX, midX, a), packX, b) + m.x * 0.25 * (1 - p)
    g.position.y = THREE.MathUtils.lerp(heroY, packY, p) + m.y * 0.2 * (1 - p)
    g.position.z = -1.4 * Math.sin(Math.PI * p) // camera feels like it pulls back mid-way

    /* pack size change → a little spin kick */
    const size = sizeRef.current ?? 1
    if (size !== st.lastSize) { st.kick += Math.PI * 0.5 * Math.sign(size - st.lastSize); st.lastSize = size }
    const kickStep = st.kick * Math.min(1, dt * 3)
    st.kick -= kickStep
    g.userData.extra = (g.userData.extra || 0) + kickStep

    const targetS = baseScale * THREE.MathUtils.lerp(1, size, p)
    st.s += (targetS - st.s) * k
    g.scale.setScalar(st.s)

    const spin = t * 0.25
    g.rotation.x = THREE.MathUtils.lerp(m.y * -0.25, 0.42 + m.y * -0.15, p)
    g.rotation.y = THREE.MathUtils.lerp(m.x * 0.45, -0.62 + spin + m.x * 0.35, p) + (g.userData.extra || 0)

    cubes.current.forEach((c, i) => {
      if (!c) return
      const sc = SCATTER[i]
      const tg = STACK[i]
      const ph = phases[i]
      const bob = Math.sin(t * 0.9 + ph.ph) * 0.18 * (1 - p)
      const inn = expoOut(Math.max(0, Math.min(1, (st.intro - i * 0.05) / 0.75)))
      const en = ENTRY[i]
      c.position.set(
        THREE.MathUtils.lerp(sc[0], tg[0], p) + en[0] * (1 - inn),
        THREE.MathUtils.lerp(sc[1], tg[1], p) + bob + en[1] * (1 - inn),
        THREE.MathUtils.lerp(sc[2], tg[2], p) + en[2] * (1 - inn),
      )
      c.scale.setScalar(THREE.MathUtils.lerp(SCALES[i], 1, p) * (0.4 + 0.6 * inn))
      st.e.set(t * ph.a + ph.ph, t * ph.b + ph.ph * 0.6, Math.sin(t * 0.3 + ph.ph) * 0.4)
      st.tumble.setFromEuler(st.e)
      c.quaternion.copy(st.tumble).slerp(IDENTITY, p)
    })

    /* soft studio shadow under the cluster */
    const sh = shadow.current
    if (sh) {
      sh.position.set(g.position.x, g.position.y - 2.6 * st.s + p * 1.2 * st.s, -1)
      sh.scale.set(5.2 * st.s, 1.3 * st.s, 1)
      sh.material.opacity = 0.32 * st.intro
    }
  })

  return (
    <>
      <mesh ref={shadow}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={getTexture('soft')} color="#6b2a05" transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={group}>
        {SCATTER.map((_, i) => (
          <mesh key={i} ref={(el) => { cubes.current[i] = el }} geometry={geo} material={mat} />
        ))}
      </group>
    </>
  )
}

export default function Day02Scene({ progressRef, mouseRef, sizeRef, reduced = false, active = true, style = {} }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 40 }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.6]}
      frameloop={active ? 'always' : 'never'}
    >
      <Suspense fallback={null}>
        <hemisphereLight args={['#fff6ea', '#ff7a1a', 0.9]} />
        <ambientLight intensity={0.35} color="#fff1dc" />
        <directionalLight position={[4, 6, 6]} intensity={2.4} color="#fff4e2" />
        <directionalLight position={[-6, -2, -4]} intensity={1.6} color="#ff8a3d" />
        <directionalLight position={[0, -6, 3]} intensity={0.4} color="#ffd2a8" />
        <PaneerCubes progressRef={progressRef} mouseRef={mouseRef} sizeRef={sizeRef} reduced={reduced} />
        {!reduced && <Crumbs />}
      </Suspense>
    </Canvas>
  )
}
