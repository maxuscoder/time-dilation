import type { CameraControls } from '@react-three/drei'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'

export function GlobeControls({ controlsRef }: { controlsRef: RefObject<CameraControls | null> }) {
  const reduceMotion = useReducedMotion()

  function moveGlobe(distance?: number) {
    const controls = controlsRef.current
    if (!controls) return

    if (distance === undefined) {
      void controls.reset(!reduceMotion)
    } else {
      void controls.dolly(distance, !reduceMotion)
    }

    // Immediate moves need an update to wake the demand-rendered scene.
    if (reduceMotion) controls.update(1 / 60)
  }

  return (
    <div className="globe-controls" role="group" aria-label="Globe controls">
      <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => moveGlobe(0.7)}>
        <Plus aria-hidden="true" size={19} />
      </button>
      <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => moveGlobe(-0.7)}>
        <Minus aria-hidden="true" size={19} />
      </button>
      <button
        type="button"
        aria-label="Reset globe view"
        title="Reset globe view"
        onClick={() => moveGlobe()}
      >
        <RotateCcw aria-hidden="true" size={16} />
      </button>
    </div>
  )
}
