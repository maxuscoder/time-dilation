import type { CameraControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { Suspense } from 'react'
import type { RefObject } from 'react'
import { Atmosphere } from './Atmosphere'
import { Clouds } from './Clouds'
import { EarthCameraControls } from './EarthCameraControls'
import { Planet } from './Planet'
import { Sunlight } from './Sunlight'
import { useEarthTextures } from './useEarthTextures'

function Earth({ driftingClouds }: { driftingClouds: boolean }) {
  const { dayMap, nightMap, cloudMap } = useEarthTextures()

  return (
    <group rotation-y={-1.42}>
      <Planet dayMap={dayMap} nightMap={nightMap} />
      <Clouds cloudMap={cloudMap} drifting={driftingClouds} />
      <Atmosphere />
    </group>
  )
}

export function EarthScene({ controlsRef }: { controlsRef: RefObject<CameraControls | null> }) {
  const reduceMotion = useReducedMotion()

  return (
    <Canvas
      aria-label="3D Earth. Drag to orbit and scroll or pinch to zoom."
      className="touch-none cursor-grab active:cursor-grabbing"
      camera={{ position: [0, 0.65, 4.65], near: 0.1, far: 30 }}
      dpr={[1, 1.5]}
      flat
      frameloop={reduceMotion ? 'demand' : 'always'}
      gl={{ alpha: false, antialias: true }}
    >
      <color attach="background" args={['#000000']} />
      <Sunlight />
      <EarthCameraControls controlsRef={controlsRef} />
      <Suspense fallback={null}>
        <Earth driftingClouds={!reduceMotion} />
      </Suspense>
    </Canvas>
  )
}
