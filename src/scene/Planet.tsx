import { useMemo } from 'react'
import { UniformsLib, UniformsUtils, type Texture } from 'three'
import sphereVertex from './shaders/sphere.vert.glsl?raw'
import planetFragment from './shaders/planet.frag.glsl?raw'
import sunlight from './shaders/sunlight.glsl?raw'

type PlanetProps = { dayMap: Texture; nightMap: Texture }

export function Planet({ dayMap, nightMap }: PlanetProps) {
  // Keep the renderer's light uniforms intact when swapping texture samplers.
  const uniforms = useMemo(() => ({
    ...UniformsUtils.clone(UniformsLib.lights),
    dayMap: { value: null },
    nightMap: { value: null },
  }), [])

  return (
    <mesh>
      <sphereGeometry args={[1, 96, 64]} />
      <shaderMaterial
        lights
        uniforms={uniforms}
        uniforms-dayMap-value={dayMap}
        uniforms-nightMap-value={nightMap}
        vertexShader={sphereVertex}
        fragmentShader={sunlight + planetFragment}
      />
    </mesh>
  )
}
