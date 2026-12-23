import { useMemo } from 'react'
import { UniformsLib, UniformsUtils } from 'three'
import sphereVertex from './shaders/sphere.vert.glsl?raw'
import atmosphereFragment from './shaders/atmosphere.frag.glsl?raw'
import sunlight from './shaders/sunlight.glsl?raw'

const atmosphereRadius = 1.037

export function Atmosphere() {
  const uniforms = useMemo(() => ({
    ...UniformsUtils.clone(UniformsLib.lights),
    atmosphereRadius: { value: atmosphereRadius },
  }), [])

  return (
    <mesh renderOrder={2}>
      <sphereGeometry args={[atmosphereRadius, 96, 64]} />
      <shaderMaterial
        lights
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={sphereVertex}
        fragmentShader={sunlight + atmosphereFragment}
      />
    </mesh>
  )
}
