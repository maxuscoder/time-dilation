# Pastbeam

Pastbeam is the foundation for a browser-based 3D Earth experience about geological history, human history, and light-travel time.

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

## Cloudflare Pages

For GitHub-connected hosting, use the repository root, `npm run build` as the build command, and `dist` as the output directory. `.node-version` selects Node.js 24 for the build. [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Build image](https://developers.cloudflare.com/pages/configuration/build-image/)
