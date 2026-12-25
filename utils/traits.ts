import { characterParts } from "../data";
import type { CharacterParts, SelectedCharacterParts } from "../types";

export type Category = keyof CharacterParts;
export type Look = SelectedCharacterParts;

// Back to front, shared by the live preview and the full-size export.
export const layers = Object.keys(characterParts) as Category[];
export const initialLook = Object.fromEntries(
  layers.map(key => [key, characterParts[key][0]])
) as Look;

// Each cell holds one layer at its original alignment. Transparent placeholders
// never need to be decoded or drawn.
export const sprites = layers.filter(key => key !== "Background").flatMap(key => characterParts[key])
  .filter(part => part.name !== "None");
export const photos = new Set(["/special/gun.png", "/special/guns.png", "/special/fu.png"]);
export const gridSize = 24;
// Leave one transparent logical pixel around each tile. With fractional
// screen coordinates WebKit can otherwise expose the edge of its neighbor.
const scale = 5;
export const tileSize = gridSize * scale;
const stride = tileSize + 2 * scale;
const columns = Math.ceil(Math.sqrt(sprites.length));
export const sheetWidth = columns * stride;
export const sheetHeight = Math.ceil(sprites.length / columns) * stride;

export function tileOrigin(index: number) {
  return {
    left: (index % columns) * stride + scale,
    top: Math.floor(index / columns) * stride + scale,
  };
}

export function randomLook(): Look {
  const next = { ...initialLook };
  for (const key of layers) {
    if (key === "Special" || key === "Vr") continue;
    const options = characterParts[key];
    next[key] = options[Math.floor(Math.random() * options.length)];
  }
  return next;
}

export interface History {
  past: Look[];
  present: Look;
  future: Look[];
}

export const initialHistory: History = { past: [], present: initialLook, future: [] };

export function updateHistory(state: History, action: Look | "undo" | "redo"): History {
  const { past, present, future } = state;
  if (action === "undo") {
    if (!past.length) return state;
    return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] };
  }
  if (action === "redo") {
    if (!future.length) return state;
    return { past: [...past, present], present: future[0], future: future.slice(1) };
  }
  if (layers.every(key => present[key] === action[key])) return state;
  return { past: [...past.slice(-49), present], present: action, future: [] };
}
