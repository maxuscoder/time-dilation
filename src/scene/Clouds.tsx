import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { UniformsLib, UniformsUtils, type Mesh, type Texture } from 'three'
import sphereVertex from './shaders/sphere.vert.glsl?raw'
import cloudFragment from './shaders/clouds.frag.glsl?raw'
import sunlight from './shaders/sunlight.glsl?raw'

type CloudsProps = { cloudMap: Texture; drifting: boolean }

export function Clouds({ cloudMap, drifting }: CloudsProps) {
  const shell = useRef<Mesh>(null)
  const uniforms = useMemo(() => ({
    ...UniformsUtils.clone(UniformsLib.lights),
    cloudMap: { value: null },
  }), [])

  useFrame((_, delta) => {
    if (drifting && shell.current) {
      shell.current.rotation.y += Math.min(delta, 0.05) * 0.005
    }
  })

  return (
    <mesh ref={shell} renderOrder={1}>
      <sphereGeometry args={[1.007, 96, 64]} />
      <shaderMaterial
        lights
        transparent
        depthWrite={false}
        uniforms={uniforms}
        uniforms-cloudMap-value={cloudMap}
        vertexShader={sphereVertex}
        fragmentShader={sunlight + cloudFragment}
      />
    </mesh>
  )
}
