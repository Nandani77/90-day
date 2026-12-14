import { Float } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function Crystal() {
  const solidRef = useRef()
  const wireRef = useRef()
  const particle1 = useRef()
  const particle2 = useRef()
  const particle3 = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    solidRef.current.rotation.y = t * 0.18
    solidRef.current.rotation.x = Math.sin(t * 0.4) * 0.2
    wireRef.current.rotation.y = -t * 0.1
    wireRef.current.rotation.z = t * 0.08

    const r = 2.8
    particle1.current.position.x = Math.cos(t * 0.6) * r
    particle1.current.position.y = Math.sin(t * 0.6) * r * 0.6
    particle1.current.position.z = Math.sin(t * 0.6) * r
    particle2.current.position.x = Math.cos(t * 0.6 + (Math.PI * 2) / 3) * r
    particle2.current.position.y = Math.sin(t * 0.4 + 1) * r * 0.5
    particle2.current.position.z = Math.sin(t * 0.6 + (Math.PI * 2) / 3) * r
    particle3.current.position.x = Math.cos(t * 0.6 + (Math.PI * 4) / 3) * r
    particle3.current.position.y = Math.sin(t * 0.5 + 2) * r * 0.4
    particle3.current.position.z = Math.sin(t * 0.6 + (Math.PI * 4) / 3) * r

    solidRef.current.rotation.z = THREE.MathUtils.lerp(
      solidRef.current.rotation.z,
      state.mouse.x * 0.3,
      0.03,
    )
  })

  return (
    <>
      <ambientLight intensity={0.04} />
      <pointLight position={[5, 5, 5]} intensity={9} color="#00D4FF" />
      <pointLight position={[-5, -4, -3]} intensity={4} color="#00AACC" />
      <pointLight position={[0, 6, 0]} intensity={2} color="#7AE7FF" />

      <Float speed={1.4} floatIntensity={0.5} rotationIntensity={0.1}>
        <group ref={solidRef}>
          <mesh>
            <icosahedronGeometry args={[2, 1]} />
            <meshPhysicalMaterial
              roughness={0.08}
              metalness={0.05}
              transmission={0.88}
              thickness={1.2}
              ior={1.6}
              color="#001e2a"
              envMapIntensity={1.5}
            />
          </mesh>
        </group>
      </Float>

      <group ref={wireRef}>
        <mesh>
          <icosahedronGeometry args={[2.08, 1]} />
          <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.22} />
        </mesh>
      </group>

      {[particle1, particle2, particle3].map((ref, i) => (
        <mesh key={i} ref={ref}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshBasicMaterial color="#7AE7FF" />
        </mesh>
      ))}
    </>
  )
}

export default function Day01Scene({ style }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      style={{ position: 'absolute', inset: 0, ...style }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <Crystal />
      </Suspense>
    </Canvas>
  )
}
