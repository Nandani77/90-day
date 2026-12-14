import { Float } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function TorusKnot() {
  const meshRef = useRef()
  const rimRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.y = t * 0.12
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.15
    rimRef.current.rotation.y = -t * 0.07
    rimRef.current.rotation.z = t * 0.05

    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      state.mouse.x * 0.25,
      0.04,
    )
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.mouse.y * 0.15,
      0.04,
    )
  })

  return (
    <>
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
        <group ref={meshRef}>
          <mesh>
            <torusKnotGeometry args={[1.4, 0.38, 128, 20]} />
            <meshPhysicalMaterial
              roughness={0.05}
              metalness={0.85}
              color="#001a1f"
              emissive="#003a4a"
              emissiveIntensity={0.4}
              envMapIntensity={2}
            />
          </mesh>
        </group>
      </Float>

      <group ref={rimRef}>
        <mesh>
          <torusKnotGeometry args={[1.42, 0.4, 64, 10]} />
          <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.07} />
        </mesh>
      </group>

      <ambientLight intensity={0.04} />
      <pointLight position={[4, 6, 4]} intensity={7} color="#00D4FF" />
      <pointLight position={[-4, -4, 3]} intensity={3.5} color="#00AACC" />
      <pointLight position={[0, 0, 6]} intensity={1.5} color="#7AE7FF" />
      <pointLight position={[0, 8, -4]} intensity={1.5} color="#ffffff" />
    </>
  )
}

export default function HomeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <TorusKnot />
      </Suspense>
    </Canvas>
  )
}
