import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { DevicePerfProfile } from '../../hooks/useDevicePerf'

interface CapsuleModelProps {
  scrollProgressRef: React.MutableRefObject<number>
  perf: DevicePerfProfile
}

export function CapsuleModel({ scrollProgressRef, perf }: CapsuleModelProps) {
  const rootRef = useRef<THREE.Group>(null)
  const capsuleRef = useRef<THREE.Group>(null)
  const outerRingRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)

  const particlePositions = useMemo(() => {
    const count = perf.particleCount
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 2.4 + (i % 9) * 0.32
      const theta = (i * 2.39996) % (Math.PI * 2)
      const y = ((i % 25) - 12) * 0.22
      positions[i * 3] = Math.cos(theta) * radius
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = Math.sin(theta) * radius
    }
    return positions
  }, [perf.particleCount])

  const innerSpheres = useMemo(
    () => [
      [0.14, -0.35, 0.08],
      [-0.16, -0.52, -0.06],
      [0.05, -0.68, 0.14],
      [-0.08, -0.22, -0.14],
      [0.18, -0.48, -0.1],
    ] as [number, number, number][],
    []
  )

  useFrame((state, delta) => {
    if (!rootRef.current) return
    const isVisible = scrollProgressRef.current <= 0.24
    rootRef.current.visible = isVisible
    if (!isVisible) return

    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    if (capsuleRef.current) {
      capsuleRef.current.rotation.y += dt * 0.32
      capsuleRef.current.rotation.z = Math.sin(elapsed * 0.8) * 0.08 - 0.35
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.4
      outerRingRef.current.rotation.x = Math.PI / 2.6 + Math.sin(elapsed * 0.6) * 0.1
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.55
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.06
    }
  })

  const segs = perf.sphereSegments
  const ringSegs = perf.isMobile ? 40 : 72

  return (
    <group
      ref={rootRef}
      position={perf.isMobile ? [0, 0.45, -0.6] : [1.45, 0.1, 0]}
      scale={perf.isMobile ? 0.78 : 1}
    >
      <Float speed={perf.isMobile ? 1.4 : 2.1} rotationIntensity={0.2} floatIntensity={0.55}>
        <group ref={capsuleRef}>
          {/* Upper metallic obsidian cap */}
          <mesh position={[0, 0.58, 0]}>
            <sphereGeometry args={[0.72, segs, Math.floor(segs * 0.75), 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#0d172a"
              metalness={0.8}
              roughness={0.22}
              emissive="#091529"
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <cylinderGeometry args={[0.72, 0.72, 0.58, segs]} />
            <meshStandardMaterial
              color="#0d172a"
              metalness={0.8}
              roughness={0.22}
              emissive="#0c1f3d"
              emissiveIntensity={0.45}
            />
          </mesh>

          {/* Equatorial glowing telemetry collar */}
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.735, 0.032, 12, ringSegs]} />
            <meshStandardMaterial
              color="#00F0FF"
              emissive="#00F0FF"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>

          {/* Lower cryo-glass translucent chamber (lightweight StandardMaterial for mobile 60 FPS) */}
          <mesh position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.71, 0.71, 0.64, segs]} />
            <meshStandardMaterial
              color="#0b2c3d"
              transparent
              opacity={0.48}
              roughness={0.14}
              metalness={0.25}
            />
          </mesh>
          <mesh position={[0, -0.64, 0]}>
            <sphereGeometry args={[0.71, segs, Math.floor(segs * 0.75), 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial
              color="#0b2c3d"
              transparent
              opacity={0.48}
              roughness={0.14}
              metalness={0.25}
            />
          </mesh>

          {/* Inner glowing bio-core & cold-chain nanoparticles */}
          <mesh position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.7, 16]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={1.8}
              transparent
              opacity={0.75}
            />
          </mesh>

          {innerSpheres.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.085, 10, 10]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#00F0FF' : '#10B981'}
                emissive={idx % 2 === 0 ? '#00F0FF' : '#10B981'}
                emissiveIntensity={2.0}
              />
            </mesh>
          ))}
        </group>

        {/* Orbital telemetry rings */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.012, 8, ringSegs]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.45} />
        </mesh>

        <mesh ref={innerRingRef} rotation={[-Math.PI / 3.2, -0.3, 0]}>
          <torusGeometry args={[1.32, 0.01, 8, ringSegs]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.4} />
        </mesh>
      </Float>

      {/* Ambient bio-particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={perf.isMobile ? 0.05 : 0.038}
          color="#00F0FF"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  )
}
