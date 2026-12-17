import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { getCubeGeometry, getTexture, makePaneerMaterial, range } from './paneerKit.js'

/* Product reveal: the pack drops in, turns, cubes orbit, camera moves in for a detail shot.
   progressRef 0 → 1 comes from a scrubbed, pinned ScrollTrigger. */

const lerp = THREE.MathUtils.lerp
const ORBIT = [0, 1, 2, 3, 4, 5].map((i) => ({ a: (i / 6) * Math.PI * 2, y: Math.sin(i * 2.1) * 0.7, s: 0.34 + (i % 3) * 0.07 }))

function Pack({ progressRef, mouseRef }) {
  const { camera, size } = useThree()
  const pack = useRef()
  const cubes = useRef([])
  const st = useRef({ p: 0, mx: 0, my: 0 })
  const label = getTexture('label')
  const geo = getCubeGeometry()
  const mat = useMemo(() => makePaneerMaterial(), [])
  useEffect(() => () => mat.dispose(), [mat])

  useFrame((state, dt) => {
    const s = st.current
    const t = state.clock.elapsedTime
    s.p += ((progressRef.current ?? 0) - s.p) * Math.min(1, dt * 5)
    const p = s.p
    const m = mouseRef.current || { x: 0, y: 0 }
    s.mx += (m.x - s.mx) * Math.min(1, dt * 2)
    s.my += (m.y - s.my) * Math.min(1, dt * 2)

    const drop = range(p, 0.04, 0.34)
    const settle = range(p, 0.55, 0.8)
    const zoom = range(p, 0.7, 1)
    const portrait = size.width < size.height

    const g = pack.current
    g.position.y = lerp(6, 0, drop) + Math.sin(t * 0.9) * 0.06 * (1 - zoom)
    g.rotation.y = lerp(-2.4, 0.32, range(p, 0.04, 0.6)) + Math.sin(t * 0.4) * 0.12 * (1 - settle) + s.mx * 0.25 - 0.32 * zoom
    g.rotation.x = lerp(0.5, 0.06, drop) + s.my * -0.12
    g.rotation.z = lerp(-0.3, 0, drop)

    const orbitIn = range(p, 0.22, 0.42)
    cubes.current.forEach((c, i) => {
      if (!c) return
      const o = ORBIT[i]
      const r = lerp(3.4, 2.35, settle) * (portrait ? 0.7 : 1)
      const a = o.a + t * 0.35 + p * 2.4
      c.position.set(Math.cos(a) * r, o.y * lerp(1, 0.6, settle) + Math.sin(t + i) * 0.08, Math.sin(a) * r * 0.65)
      c.rotation.set(t * 0.3 + i, t * 0.4 + i * 0.6, 0)
      c.scale.setScalar(Math.max(0.001, o.s * orbitIn * (1 - zoom * 0.35)))
    })

    const k = portrait ? 1.6 : 1
    camera.position.set(s.mx * 0.4 + lerp(0, portrait ? 0 : -1.15, zoom), lerp(0.6, 0.15, zoom) + s.my * 0.2, lerp(9.5, portrait ? 6.6 : 4.6, zoom) * k)
    camera.lookAt(lerp(0, portrait ? 0 : -1.05, zoom), lerp(0, portrait ? -0.5 : 0.1, zoom), 0)
  })

  return (
    <>
      <group ref={pack}>
        <RoundedBox args={[2.6, 1.72, 0.7]} radius={0.08} smoothness={4}>
          <meshPhysicalMaterial color="#fbf9f4" roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.352]}>
          <planeGeometry args={[2.46, 1.63]} />
          <meshPhysicalMaterial map={label} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.352]} rotation-y={Math.PI}>
          <planeGeometry args={[2.46, 1.63]} />
          <meshPhysicalMaterial map={label} roughness={0.35} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, 0.87, 0]}>
          <boxGeometry args={[2.5, 0.03, 0.62]} />
          <meshStandardMaterial color="#FF641A" roughness={0.5} />
        </mesh>
      </group>
      {ORBIT.map((_, i) => (
        <mesh key={i} ref={(el) => { cubes.current[i] = el }} geometry={geo} material={mat} />
      ))}
      <mesh position={[0, -1.55, -0.4]} rotation-x={-Math.PI / 2} scale={[5, 2.6, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={getTexture('soft')} color="#7a2a00" transparent opacity={0.35} depthWrite={false} />
      </mesh>
    </>
  )
}

export default function Day02PackScene({ progressRef, mouseRef, active = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 9.5], fov: 34 }}
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.5} color="#fff1dc" />
      <directionalLight position={[3, 5, 6]} intensity={2.3} color="#fff4e6" />
      <directionalLight position={[-5, 1, -3]} intensity={1.2} color="#ffb27a" />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2} position={[0, 4, 6]} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer intensity={1.2} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} color="#ffd9b8" />
        <Lightformer intensity={1.2} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} color="#ff8a3d" />
      </Environment>
      <Pack progressRef={progressRef} mouseRef={mouseRef} />
    </Canvas>
  )
}
