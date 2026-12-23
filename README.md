# Pastbeam

Pastbeam is a browser-based 3D Earth project about geological history, human history, and light-travel time. Drag the globe to orbit and scroll or pinch to zoom.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

`npm run typecheck` checks the TypeScript source. `npm run build` checks types and builds the site into `dist/`. `npm run preview` serves that build locally.

## Project layout

```text
src/
  main.tsx    React entry point
  app/        Application shell and Tailwind theme
  scene/      3D scene, effects, and shaders
  data/       Historical JSON and geographic GeoJSON
  state/      Shared Zustand state
```

Vite supports JSON imports directly. Use `?raw` to import GLSL or `.geojson` files as text, with `@types/geojson` available for parsed geographic data. [Vite asset imports](https://vite.dev/guide/assets#importing-asset-as-string)

## Earth imagery

Pastbeam loads smaller WebP maps for the first view and requests the detail maps when you zoom in. Texture size depends on WebGL support. Devices that report 4 GB of memory or less use the 4096-pixel surface map.

- **Surface** · NASA Earth Observatory and Reto Stöckli, NASA Goddard Space Flight Center. July 2004 Blue Marble base map at 4096 × 2048 and 8192 × 4096. [Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/)
- **Night lights** · NASA Earth Observatory and Miguel Román, NASA Goddard Space Flight Center. 2016 Black Marble grayscale map at 2048 × 1024 and 4096 × 2048. [Black Marble: Flat Maps](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- **Clouds** · Reto Stöckli and Robert Simmon, NASA Goddard Space Flight Center. Blue Marble cloud composite at 2048 × 1024 and 4096 × 2048. [Blue Marble imagery and credits](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) · [High-resolution source archive](https://github.com/voltura/voltura-worlds/blob/main/assets/orbit/ATTRIBUTION.md#cloud-coverage)

## Cloudflare Pages

For GitHub-connected hosting, use the repository root, `npm run build` as the build command, and `dist` as the output directory. `.node-version` selects Node.js 24 for the build. [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Build image](https://developers.cloudflare.com/pages/configuration/build-image/)
