import atlas from "../assets/traits.webp";
import { layers, photos, sprites, tileOrigin, tileSize, type Look } from "./traits";

// The preview and PNG use exactly the same grid for pixel-art layers.
// Keep full-resolution originals for the background and photo overlays.
export async function renderPng(look: Look): Promise<Blob> {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");

  const sheet = new Image();
  sheet.src = atlas.src;
  await sheet.decode();

  try {
    for (const key of layers) {
      const part = look[key];
      if (part.name === "None") continue;
      if (key !== "Background" && !photos.has(part.image)) {
        const { left, top } = tileOrigin(sprites.indexOf(part));
        context.drawImage(sheet, left, top, tileSize, tileSize, 0, 0, canvas.width, canvas.height);
        continue;
      }

      const image = new Image();
      image.src = part.image;
      await image.decode();
      if (key === "Background") {
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        context.imageSmoothingEnabled = false;
      }
      context.drawImage(image, 0, 0);
    }

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("PNG export failed")), "image/png");
    });
  } finally {
    canvas.width = canvas.height = 0;
  }
}

export async function savePng(blob: Blob) {
  const filename = "ohmie.png";
  if (window.matchMedia("(pointer: coarse)").matches && navigator.share && navigator.canShare) {
    const file = new File([blob], filename, { type: "image/png" });
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
    } catch (error) {
      // Cancelling the share sheet should not start an unexpected download.
      if (error instanceof Error && error.name === "AbortError") return;
    }
  }

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
