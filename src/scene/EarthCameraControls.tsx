import { CameraControls, CameraControlsImpl } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { MathUtils, PerspectiveCamera } from 'three'

const actions = CameraControlsImpl.ACTION

export function EarthCameraControls({ controlsRef }: { controlsRef: RefObject<CameraControls | null> }) {
  const camera = useThree((state) => state.camera)
  const { width, height } = useThree((state) => state.size)

  useLayoutEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return

    // Keep the globe framed by the shorter viewport edge in portrait and landscape.
    const aspect = width / height
    const halfFov = MathUtils.degToRad(18)
    camera.fov = MathUtils.radToDeg(2 * Math.atan(Math.tan(halfFov) / Math.min(aspect, 1)))
    camera.updateProjectionMatrix()
  }, [camera, width, height])

  return (
    <CameraControls
      ref={controlsRef}
      minDistance={1.6}
      maxDistance={11}
      smoothTime={0.24}
      draggingSmoothTime={0.13}
      azimuthRotateSpeed={0.65}
      polarRotateSpeed={0.65}
      dollySpeed={0.9}
      mouseButtons={{
        left: actions.ROTATE,
        middle: actions.DOLLY,
        right: actions.NONE,
        wheel: actions.DOLLY,
      }}
      touches={{
        one: actions.TOUCH_ROTATE,
        two: actions.TOUCH_DOLLY,
        three: actions.NONE,
      }}
    />
  )
}
