import { useEffect, useState } from 'react'

export type DeviceTier = 'phone' | 'tablet' | 'desktop'

export interface DevicePerfProfile {
  tier: DeviceTier
  isMobile: boolean
  isTablet: boolean
  dpr: number | [number, number]
  antialias: boolean
  particleCount: number
  spaceDustCount: number
  sphereSegments: number
  curveSegments: number
}

function computeProfile(): DevicePerfProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      isMobile: false,
      isTablet: false,
      dpr: [1, 1.5],
      antialias: true,
      particleCount: 200,
      spaceDustCount: 280,
      sphereSegments: 36,
      curveSegments: 36,
    }
  }

  const width = window.innerWidth
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4

  if (width < 768) {
    return {
      tier: 'phone',
      isMobile: true,
      isTablet: false,
      dpr: 1,
      antialias: false,
      particleCount: 64,
      spaceDustCount: 95,
      sphereSegments: 18,
      curveSegments: 18,
    }
  }

  if (width <= 1100 || coarsePointer || lowCores) {
    return {
      tier: 'tablet',
      isMobile: false,
      isTablet: true,
      dpr: [1, 1.25],
      antialias: false,
      particleCount: 110,
      spaceDustCount: 160,
      sphereSegments: 24,
      curveSegments: 24,
    }
  }

  return {
    tier: 'desktop',
    isMobile: false,
    isTablet: false,
    dpr: [1, 1.5],
    antialias: true,
    particleCount: 200,
    spaceDustCount: 280,
    sphereSegments: 36,
    curveSegments: 36,
  }
}

/**
 * Scales WebGL DPR, antialiasing, shader lights, and geometry across phone, tablet, and laptop.
 */
export function useDevicePerf(): DevicePerfProfile {
  const [profile, setProfile] = useState<DevicePerfProfile>(() => computeProfile())

  useEffect(() => {
    const onResize = () => setProfile(computeProfile())
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return profile
}
