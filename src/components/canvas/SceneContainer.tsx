import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { CapsuleModel } from './CapsuleModel'
import { CityDeliveryMap } from './CityDeliveryMap'
import { ArchitectureStack } from './ArchitectureStack'
import { useDevicePerf } from '../../hooks/useDevicePerf'
import type { DeliveryOrder } from '../../data/medicineData'

interface SceneContainerProps {
  scrollProgressRef: React.MutableRefObject<number>
  orders: DeliveryOrder[]
  activeOrderId: string
  activeLayerId: string
}

function AdaptiveQuality({ onDowngrade }: { onDowngrade: () => void }) {
  const { setDpr } = useThree()
  const frameCount = useRef(0)
  const accumTime = useRef(0)
  const downgraded = useRef(false)

  useFrame((_, delta) => {
    if (downgraded.current) return
    frameCount.current += 1
    accumTime.current += Math.min(delta, 0.2)

    if (accumTime.current >= 1.5) {
      const avgFps = frameCount.current / accumTime.current
      if (avgFps < 38) {
        downgraded.current = true
        setDpr(0.8)
        onDowngrade()
      }
      frameCount.current = 0
      accumTime.current = 0
    }
  })

  return null
}

function DeepSpaceDust({ count }: { count: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = Math.sin(i * 78.23) * 14
      arr[i * 3 + 1] = -((i / count) * 58) + 4
      arr[i * 3 + 2] = Math.cos(i * 19.47) * 12 - 4
    }
    return arr
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#6366F1" transparent opacity={0.45} sizeAttenuation />
    </points>
  )
}

export function SceneContainer({
  scrollProgressRef,
  orders,
  activeOrderId,
  activeLayerId,
}: SceneContainerProps) {
  const perf = useDevicePerf()
  const [lowFpsFallback, setLowFpsFallback] = useState(false)
  const useLightLights = perf.isMobile || perf.isTablet || lowFpsFallback

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={lowFpsFallback ? 0.8 : perf.dpr}
        camera={{ position: [0, 0.3, 6.2], fov: 46, near: 0.1, far: 90 }}
        gl={{
          antialias: perf.antialias,
          alpha: false,
          stencil: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
      >
        <color attach="background" args={['#05070B']} />
        <fog attach="fog" args={['#05070B', 10, 30]} />

        <AdaptiveQuality onDowngrade={() => setLowFpsFallback(true)} />

        <hemisphereLight args={['#a5f3fc', '#05070B', useLightLights ? 0.85 : 0.55]} />
        <directionalLight position={[6, 8, 5]} intensity={1.4} color="#e2f1ff" />
        {!useLightLights && (
          <>
            <pointLight position={[-4, 2, 4]} intensity={2.0} color="#00F0FF" distance={18} />
            <pointLight position={[4, -26, 4]} intensity={2.1} color="#10B981" distance={20} />
            <pointLight position={[-4, -40, 4]} intensity={2.0} color="#6366F1" distance={20} />
          </>
        )}

        <CameraRig
          scrollProgressRef={scrollProgressRef}
          enableParallax={perf.tier === 'desktop' && !lowFpsFallback}
        />
        <CapsuleModel scrollProgressRef={scrollProgressRef} perf={perf} />
        <CityDeliveryMap
          orders={orders}
          activeOrderId={activeOrderId}
          scrollProgressRef={scrollProgressRef}
          perf={perf}
        />
        <ArchitectureStack
          activeLayerId={activeLayerId}
          scrollProgressRef={scrollProgressRef}
          perf={perf}
        />
        <DeepSpaceDust count={perf.spaceDustCount} />
      </Canvas>
    </div>
  )
}
