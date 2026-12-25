# Ohmies Customizer

Choose a category, then click a tile or use the arrows to change the current trait. Scroll inside longer lists to see the remaining options. With a tile focused, use the arrow keys, Home, or End. Undo and redo support Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z. The last 50 edits are kept in memory.

Surprise shuffles the background, type, hat, clothes, eyes and mouth. It clears Special and VR. Download saves the look selected at click time as `ohmie.png`. Touch devices can use the system share sheet when file sharing is available.

## Local development

Use Node.js 22 or newer. The included source archive omits dependencies. For an isolated installation from the npm lockfile, run the following in the project directory.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The pnpm lockfile also supports `pnpm install --frozen-lockfile` with pnpm 9.

## Editing the artwork

The originals under `public/` are the source artwork. Each pixel-art layer uses a 24 × 24 grid. The build picks the majority color in each cell to remove specks, then the preview and 2160 × 2160 PNG export both use that cleaned grid. The background and photographic overlays use the full original PNGs on export. The order of the categories in `data.ts` defines the stacking order. Keep Background first and put the default option first in each category. The name `None` marks an empty layer.

The preview and picker share a single static WebP sprite sheet. Backgrounds use the color values in `data.ts`. Page decorations stay outside the exported art. List any new photographic overlays in `photos` in `utils/traits.ts` so they keep their fine details. After editing, adding, removing, or reordering traits, run the checks below and commit the refreshed `assets/traits.webp` with your changes.

```sh
npm run build:atlas
npm test
npm run lint
npm run build
```

The atlas test regenerates the sheet in memory and checks it against the committed pixels. The remaining tests cover layer order, the background swatches, Surprise, reset, and history. Run `npm start` to try the production build after building it.
