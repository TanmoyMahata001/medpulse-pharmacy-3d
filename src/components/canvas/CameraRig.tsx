import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>
  enableParallax: boolean
}

interface Keyframe {
  t: number
  pos: THREE.Vector3
  target: THREE.Vector3
}

const KEYFRAMES: Keyframe[] = [
  { t: 0.0, pos: new THREE.Vector3(0, 0.3, 6.2), target: new THREE.Vector3(0, 0, 0) },
  { t: 0.25, pos: new THREE.Vector3(-1.5, -13.5, 7.6), target: new THREE.Vector3(0, -14, 0) },
  { t: 0.52, pos: new THREE.Vector3(4.4, -24.4, 8.2), target: new THREE.Vector3(0, -28, 0) },
  { t: 0.78, pos: new THREE.Vector3(-3.6, -40.8, 7.6), target: new THREE.Vector3(0.4, -42, 0) },
  { t: 1.0, pos: new THREE.Vector3(0, -50.2, 8.6), target: new THREE.Vector3(0, -52.5, 0) },
]

export function CameraRig({ scrollProgressRef, enableParallax }: CameraRigProps) {
  const { camera, pointer } = useThree()
  const desiredPos = useRef(new THREE.Vector3(0, 0.3, 6.2))
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0))
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((_, delta) => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1)

    let start = KEYFRAMES[0]
    let end = KEYFRAMES[KEYFRAMES.length - 1]
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (t >= KEYFRAMES[i].t && t <= KEYFRAMES[i + 1].t) {
        start = KEYFRAMES[i]
        end = KEYFRAMES[i + 1]
        break
      }
    }

    const span = Math.max(end.t - start.t, 0.0001)
    const localT = THREE.MathUtils.smoothstep((t - start.t) / span, 0, 1)

    desiredPos.current.lerpVectors(start.pos, end.pos, localT)
    desiredTarget.current.lerpVectors(start.target, end.target, localT)

    if (enableParallax) {
      desiredPos.current.x += pointer.x * 0.4
      desiredPos.current.y += pointer.y * 0.22
    }

    const damp = 1 - Math.exp(-6 * Math.min(delta, 0.05))
    camera.position.lerp(desiredPos.current, damp)
    currentTarget.current.lerp(desiredTarget.current, damp)
    camera.lookAt(currentTarget.current)
  })

  return null
}
