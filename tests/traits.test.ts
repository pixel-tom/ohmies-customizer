import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";
import { characterParts } from "../data";
import { buildAtlas } from "../scripts/build-atlas";
import { gridSize, photos, sprites, tileOrigin, tileSize, initialHistory, initialLook, layers, randomLook, updateHistory } from "../utils/traits";

test("catalog has unique IDs per category and keeps the original stacking order", () => {
  assert.deepEqual(layers, ["Background", "Type", "Hats", "Clothes", "Eyes", "Mouth", "Special", "Vr"]);
  for (const key of layers) {
    const parts = characterParts[key];
    assert.equal(new Set(parts.map(part => part.id)).size, parts.length);
    assert.equal(initialLook[key], parts[0]);
  }
});

test("the checked-in atlas matches the current catalog and original PNGs", async () => {
  const expected = await buildAtlas();
  const current = await readFile("assets/traits.webp");
  // Compare decoded pixels so encoder metadata does not affect the test.
  const pixels = (image: Buffer) => sharp(image).raw().toBuffer();
  assert.ok((await pixels(current)).equals(await pixels(expected)), "Run pnpm build:atlas");
});

test("all pixel-art layers have solid cells, including the Solana cheek and chest", async () => {
  const { data, info } = await sharp("assets/traits.webp").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const scale = tileSize / gridSize;
  for (const part of sprites) {
    if (photos.has(part.image)) continue;
    const index = sprites.indexOf(part);
    const { left, top } = tileOrigin(index);
    const pixel = (x: number, y: number) => data.readUInt32BE(((top + y) * info.width + left + x) * 4);
    for (let i = 0; i < tileSize; i++) {
      assert.equal(pixel(-1, i) & 255, 0);
      assert.equal(pixel(tileSize, i) & 255, 0);
      assert.equal(pixel(i, -1) & 255, 0);
      assert.equal(pixel(i, tileSize) & 255, 0);
    }
    for (let y = 0; y < tileSize; y++) {
      for (let x = 0; x < tileSize; x++) {
        assert.equal(pixel(x, y), pixel(x - x % scale, y - y % scale), part.image);
      }
    }
    if (part.image === "/type/solana.png") {
      assert.equal(pixel(6 * scale, 13 * scale), 0x7375abff);
      assert.equal(pixel(8 * scale, 20 * scale), 0x9958a2ff);
      assert.equal(pixel(6 * scale, 22 * scale), 0x3d9697ff);
    }
  }
});

test("the background swatches match the export backgrounds", async () => {
  for (const part of characterParts.Background) {
    const rgb = await sharp("public" + part.image).removeAlpha().resize(1).raw().toBuffer();
    assert.equal("#" + rgb.toString("hex"), part.color);
  }
});

test("surprise only randomizes the six original categories", () => {
  for (let i = 0; i < 50; i++) {
    const look = randomLook();
    for (const key of layers) assert.ok(characterParts[key].includes(look[key]));
    assert.equal(look.Special, initialLook.Special);
    assert.equal(look.Vr, initialLook.Vr);
  }
});

test("undo and redo preserve entire looks, including a reset", () => {
  const look = { ...initialLook, Hats: characterParts.Hats[4] };
  const changed = updateHistory(initialHistory, look);
  const reset = updateHistory(changed, initialLook);
  const restored = updateHistory(reset, "undo");
  assert.equal(restored.present, look);
  assert.equal(updateHistory(restored, "redo").present, initialLook);
  assert.equal(updateHistory(restored, { ...look }), restored);
  assert.equal(updateHistory(restored, { ...look, Type: characterParts.Type[3] }).future.length, 0);
  assert.equal(updateHistory(initialHistory, "undo"), initialHistory);
  assert.equal(updateHistory(initialHistory, "redo"), initialHistory);
});

test("long sessions keep at most 50 undo entries", () => {
  let history = initialHistory;
  for (let i = 0; i < 100; i++) {
    history = updateHistory(history, { ...initialLook, Type: characterParts.Type[i % 2] });
  }
  assert.equal(history.past.length, 50);
});
