import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HOW_IT_WORKS_STEPS } from '../../data/medicineData'
import type { DevicePerfProfile } from '../../hooks/useDevicePerf'

interface ArchitectureStackProps {
  activeLayerId: string
  scrollProgressRef: React.MutableRefObject<number>
  perf: DevicePerfProfile
}

export function ArchitectureStack({
  activeLayerId,
  scrollProgressRef,
  perf,
}: ArchitectureStackProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = scrollProgressRef.current
    const isVisible = t >= 0.42 && t <= 0.92
    groupRef.current.visible = isVisible
    if (!isVisible) return

    groupRef.current.rotation.y = -0.38 + Math.sin(state.clock.elapsedTime * 0.45) * 0.08
  })

  const position: [number, number, number] = perf.isMobile
    ? [0, -42, -0.9]
    : perf.isTablet
      ? [0.6, -42, -0.4]
      : [1.35, -42, 0]

  const scale = perf.isMobile ? 0.72 : perf.isTablet ? 0.85 : 1

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {HOW_IT_WORKS_STEPS.map((layer) => {
        const isActive = layer.id === activeLayerId
        return (
          <group
            key={layer.id}
            position={[isActive ? -0.35 : 0, layer.yOffset * 1.15, isActive ? 0.45 : 0]}
          >
            <mesh>
              <boxGeometry args={[2.9, 0.14, 2.2]} />
              <meshStandardMaterial
                color={isActive ? '#12263f' : '#0a1324'}
                transparent
                opacity={isActive ? 0.88 : 0.58}
                roughness={0.22}
                metalness={0.45}
              />
            </mesh>
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[2.94, 0.025, 2.24]} />
              <meshStandardMaterial
                color={layer.accent}
                emissive={layer.accent}
                emissiveIntensity={isActive ? 2.1 : 0.45}
                transparent
                opacity={isActive ? 0.95 : 0.4}
              />
            </mesh>
            <mesh position={[-1.05, 0.14, 0.72]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial
                color={layer.accent}
                emissive={layer.accent}
                emissiveIntensity={isActive ? 2.4 : 0.8}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}
