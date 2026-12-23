import { useTexture } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { NoColorSpace, RepeatWrapping, SRGBColorSpace, TextureLoader, type Texture } from 'three'
import dayUrl from './textures/blue-marble.webp'
import dayDetailUrl from './textures/blue-marble-detail.webp'
import nightUrl from './textures/black-marble.webp'
import nightDetailUrl from './textures/black-marble-detail.webp'
import cloudUrl from './textures/blue-marble-clouds.webp'
import cloudDetailUrl from './textures/blue-marble-clouds-detail.webp'

const baseUrls = [dayUrl, nightUrl, cloudUrl]
const detailSources = [
  { url: dayDetailUrl, width: 8192, colorSpace: SRGBColorSpace },
  { url: nightDetailUrl, width: 4096, colorSpace: NoColorSpace },
  { url: cloudDetailUrl, width: 4096, colorSpace: NoColorSpace },
]
const detailDistance = 3.2

function prepareTexture(texture: Texture, colorSpace: string) {
  texture.colorSpace = colorSpace
  texture.wrapS = RepeatWrapping
  texture.anisotropy = 4
  texture.needsUpdate = true
}

function prepareBaseTextures(textures: Texture[]) {
  textures.forEach((texture, index) => prepareTexture(texture, detailSources[index].colorSpace))
}

export function useEarthTextures() {
  const maxTextureSize = useThree((state) => state.gl.capabilities.maxTextureSize)
  const baseMaps = useTexture(baseUrls, prepareBaseTextures)
  const [detailMaps, setDetailMaps] = useState<(Texture | undefined)[]>([])
  const [loadDetails, setLoadDetails] = useState(false)

  useFrame(({ camera }) => {
    if (!loadDetails && camera.position.lengthSq() < detailDistance ** 2) {
      setLoadDetails(true)
    }
  })

  useEffect(() => {
    if (!loadDetails) return

    const { deviceMemory } = navigator as Navigator & { deviceMemory?: number }
    const detailLimit = deviceMemory !== undefined && deviceMemory <= 4 ? 4096 : maxTextureSize
    const supportedWidth = Math.min(maxTextureSize, detailLimit)
    const loader = new TextureLoader()
    let active = true

    // Load each upgrade independently so a failed request leaves its base map visible.
    const requests = detailSources.flatMap(({ url, width, colorSpace }, index) => {
      if (width > supportedWidth) return []

      return loader.load(url, (texture) => {
        if (!active) {
          texture.dispose()
          return
        }

        prepareTexture(texture, colorSpace)
        setDetailMaps((previous) => {
          const next = [...previous]
          next[index] = texture
          return next
        })
      })
    })

    return () => {
      active = false
      requests.forEach((texture) => texture.dispose())
    }
  }, [loadDetails, maxTextureSize])

  useEffect(() => {
    // Release GPU storage for base maps after their replacements are committed.
    detailMaps.forEach((texture, index) => {
      if (texture) baseMaps[index].dispose()
    })
  }, [baseMaps, detailMaps])

  return {
    dayMap: detailMaps[0] ?? baseMaps[0],
    nightMap: detailMaps[1] ?? baseMaps[1],
    cloudMap: detailMaps[2] ?? baseMaps[2],
  }
}
