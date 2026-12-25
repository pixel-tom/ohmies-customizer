import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { gridSize, photos, sheetHeight, sheetWidth, sprites, tileOrigin, tileSize } from "../utils/traits";

// A few originals contain stray colors even at the center of a logical
// pixel. Pick the majority RGBA value across its entire block, without
// introducing intermediate shades or blurring the edges.
async function pixelTile(path: string) {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const side = info.width / gridSize;
  if (info.width !== info.height || !Number.isInteger(side)) {
    throw new Error(`${path} does not align to the ${gridSize}×${gridSize} grid`);
  }

  const pixels = new Uint32Array(data.buffer, data.byteOffset, data.byteLength / 4);
  const cells = new Uint32Array(gridSize * gridSize);

  function majority(start: number) {
    const counts = new Map<number, number>();
    for (let y = 0; y < side; y++) {
      const offset = start + y * info.width;
      for (let x = 0; x < side; x++) {
        const index = offset + x;
        const color = data[index * 4 + 3] === 0 ? 0 : pixels[index];
        const count = (counts.get(color) ?? 0) + 1;
        if (count > side * side / 2) return color;
        counts.set(color, count);
      }
    }
    throw new Error(`No majority color in ${path} at pixel ${start}. Check the grid or mark as photographic.`);
  }

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      cells[y * gridSize + x] = majority((y * info.width + x) * side);
    }
  }
  return sharp(Buffer.from(cells.buffer), {
    raw: { width: gridSize, height: gridSize, channels: 4 },
  }).resize(tileSize, tileSize, { kernel: "nearest" }).png().toBuffer();
}

export async function buildAtlas() {
  const tiles = [];
  for (let index = 0; index < sprites.length; index++) {
    const { image } = sprites[index];
    const path = "public" + image;
    const input = photos.has(image)
      ? await sharp(path).resize(tileSize, tileSize).png().toBuffer()
      : await pixelTile(path);
    tiles.push({ input, ...tileOrigin(index) });
  }
  return sharp({
    create: {
      width: sheetWidth, height: sheetHeight,
      channels: 4, background: "transparent",
    },
  }).composite(tiles).webp({ lossless: true, effort: 6 }).toBuffer();
}

if (require.main === module) {
  buildAtlas().then(async data => {
    await mkdir("assets", { recursive: true });
    await writeFile("assets/traits.webp", data);
    console.log(`Wrote ${sprites.length} layers in ${data.length} bytes`);
  });
}
