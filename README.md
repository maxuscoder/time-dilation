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

- **Surface** · NASA Earth Observatory and Reto Stöckli, NASA Goddard Space Flight Center. July 2004 Blue Marble base map, resized to 4096 × 2048. [Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/)
- **Night lights** · NASA Earth Observatory and Miguel Román, NASA Goddard Space Flight Center. 2016 Black Marble grayscale map, resized to 2048 × 1024. [Black Marble: Flat Maps](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
- **Clouds** · Reto Stöckli and Robert Simmon, NASA Goddard Space Flight Center. 2048 × 1024 Blue Marble cloud composite. [Blue Marble imagery and credits](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) · [Source texture](https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/images/cloud_combined_2048.tif)

## Cloudflare Pages

For GitHub-connected hosting, use the repository root, `npm run build` as the build command, and `dist` as the output directory. `.node-version` selects Node.js 24 for the build. [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Build image](https://developers.cloudflare.com/pages/configuration/build-image/)
