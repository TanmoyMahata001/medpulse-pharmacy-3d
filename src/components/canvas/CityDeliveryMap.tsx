import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import type { DeliveryOrder } from '../../data/medicineData'
import type { DevicePerfProfile } from '../../hooks/useDevicePerf'

interface CityDeliveryMapProps {
  orders: DeliveryOrder[]
  activeOrderId: string
  scrollProgressRef: React.MutableRefObject<number>
  perf: DevicePerfProfile
}

interface RouteConfig {
  start: THREE.Vector3
  mid: THREE.Vector3
  end: THREE.Vector3
  color: string
}

const ROUTES: RouteConfig[] = [
  {
    start: new THREE.Vector3(-2.6, 0.2, -1.8),
    mid: new THREE.Vector3(-0.2, 2.5, -0.2),
    end: new THREE.Vector3(2.5, 0.2, 1.9),
    color: '#00F0FF',
  },
  {
    start: new THREE.Vector3(-2.1, 0.2, 2.2),
    mid: new THREE.Vector3(0.1, 2.2, 0.6),
    end: new THREE.Vector3(2.4, 0.2, -1.5),
    color: '#10B981',
  },
  {
    start: new THREE.Vector3(0.2, 0.2, -2.5),
    mid: new THREE.Vector3(1.1, 1.9, 0.0),
    end: new THREE.Vector3(-1.8, 0.2, 1.6),
    color: '#6366F1',
  },
]

interface BuildingTransform {
  pos: [number, number, number]
  scale: [number, number, number]
}

function applyInstanceTransforms(
  mesh: THREE.InstancedMesh | null,
  items: BuildingTransform[]
) {
  if (!mesh) return
  const dummy = new THREE.Object3D()
  items.forEach((b, idx) => {
    dummy.position.set(b.pos[0], b.pos[1], b.pos[2])
    dummy.scale.set(b.scale[0], b.scale[1], b.scale[2])
    dummy.updateMatrix()
    mesh.setMatrixAt(idx, dummy.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
}

export function CityDeliveryMap({
  orders,
  activeOrderId,
  scrollProgressRef,
  perf,
}: CityDeliveryMapProps) {
  const rootRef = useRef<THREE.Group>(null)
  const droneRef = useRef<THREE.Group>(null)
  const pulseRef = useRef<THREE.Mesh>(null)
  const darkBuildingsRef = useRef<THREE.InstancedMesh>(null)
  const glowBuildingsRef = useRef<THREE.InstancedMesh>(null)

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeOrderId) ?? orders[0],
    [orders, activeOrderId]
  )

  const { darkBuildings, glowBuildings } = useMemo(() => {
    const dark: BuildingTransform[] = []
    const glow: BuildingTransform[] = []
    for (let x = -4; x <= 4; x++) {
      for (let z = -3; z <= 3; z++) {
        if ((Math.abs(x) === 2 && Math.abs(z) === 2) || (x === 0 && z === 0)) continue
        const hash = Math.abs(Math.sin(x * 12.9898 + z * 78.233))
        const height = 0.35 + hash * 1.45
        const item: BuildingTransform = {
          pos: [x * 0.85, height / 2, z * 0.85],
          scale: [0.52, height, 0.52],
        }
        if (hash > 0.78) {
          glow.push(item)
        } else {
          dark.push(item)
        }
      }
    }
    return { darkBuildings: dark, glowBuildings: glow }
  }, [])

  useLayoutEffect(() => {
    applyInstanceTransforms(darkBuildingsRef.current, darkBuildings)
    applyInstanceTransforms(glowBuildingsRef.current, glowBuildings)
  }, [darkBuildings, glowBuildings])

  const routeGeometries = useMemo(() => {
    return ROUTES.map((route) => {
      const curve = new THREE.QuadraticBezierCurve3(route.start, route.mid, route.end)
      const points = curve
        .getPoints(perf.curveSegments)
        .map((p) => [p.x, p.y, p.z] as [number, number, number])
      return { curve, points, color: route.color, start: route.start, end: route.end }
    })
  }, [perf.curveSegments])

  const activeRouteIndex = (activeOrder?.routeIndex ?? 0) % routeGeometries.length

  useFrame((state) => {
    if (!rootRef.current) return
    const t = scrollProgressRef.current
    const isVisible = t >= 0.28 && t <= 0.76
    rootRef.current.visible = isVisible
    if (!isVisible) return

    const elapsed = state.clock.elapsedTime
    const activeRoute = routeGeometries[activeRouteIndex] ?? routeGeometries[0]
    const loopT = (elapsed * 0.22 + (activeOrder?.progress ?? 0.5)) % 1

    if (droneRef.current) {
      const pos = activeRoute.curve.getPoint(loopT)
      droneRef.current.position.copy(pos)
      droneRef.current.position.y += Math.sin(elapsed * 5) * 0.04
      droneRef.current.rotation.y = elapsed * 1.2
    }

    if (pulseRef.current) {
      const s = 1 + Math.sin(elapsed * 4) * 0.25
      pulseRef.current.scale.set(s, s, 1)
    }
  })

  const currentRoute = routeGeometries[activeRouteIndex] ?? routeGeometries[0]

  return (
    <group ref={rootRef} position={[0, -28.4, 0]}>
      <gridHelper args={[14, perf.isMobile ? 16 : 24, '#00F0FF', '#132038']} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#060b14" roughness={0.9} metalness={0.2} />
      </mesh>

      <instancedMesh ref={darkBuildingsRef} args={[undefined, undefined, darkBuildings.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0b1322" roughness={0.55} metalness={0.55} />
      </instancedMesh>

      <instancedMesh ref={glowBuildingsRef} args={[undefined, undefined, glowBuildings.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#0f223d"
          emissive="#00F0FF"
          emissiveIntensity={0.25}
          roughness={0.5}
          metalness={0.6}
        />
      </instancedMesh>

      {routeGeometries.map((r, idx) => {
        const isActive = idx === activeRouteIndex
        return (
          <group key={idx}>
            <Line
              points={r.points}
              color={r.color}
              lineWidth={isActive ? 3 : 1.2}
              transparent
              opacity={isActive ? 0.95 : 0.28}
            />
            <mesh position={[r.start.x, 0.16, r.start.z]}>
              <cylinderGeometry args={[0.16, 0.2, 0.3, 12]} />
              <meshStandardMaterial
                color={r.color}
                emissive={r.color}
                emissiveIntensity={isActive ? 2 : 0.6}
              />
            </mesh>
            <mesh position={[r.end.x, 0.12, r.end.z]}>
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial
                color={r.color}
                emissive={r.color}
                emissiveIntensity={isActive ? 2 : 0.6}
              />
            </mesh>
          </group>
        )
      })}

      <mesh
        ref={pulseRef}
        position={[currentRoute.end.x, 0.05, currentRoute.end.z]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.25, 0.34, 24]} />
        <meshBasicMaterial color={currentRoute.color} transparent opacity={0.7} />
      </mesh>

      <group ref={droneRef}>
        <mesh>
          <boxGeometry args={[0.28, 0.14, 0.28]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.8}
            roughness={0.2}
            emissive={currentRoute.color}
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[0.18, 0.12, 0.18]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.6} />
        </mesh>
        {[
          [-0.22, 0.08, -0.22],
          [0.22, 0.08, -0.22],
          [-0.22, 0.08, 0.22],
          [0.22, 0.08, 0.22],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.06, 0.11, 12]} />
            <meshBasicMaterial color="#00F0FF" side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
