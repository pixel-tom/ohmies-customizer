import atlas from "../assets/traits.webp";
import type { CharacterPart } from "../types";
import { sheetHeight, sheetWidth, sprites, tileOrigin, tileSize } from "../utils/traits";

// One shared image, positioned without loading or decoding on selection.
const styles = new Map(sprites.map((part, index) => {
  const { left, top } = tileOrigin(index);
  const x = left / (sheetWidth - tileSize);
  const y = top / (sheetHeight - tileSize);
  return [part, {
    backgroundImage: `url(${atlas.src})`,
    backgroundSize: `${sheetWidth * 100 / tileSize}% ${sheetHeight * 100 / tileSize}%`,
    backgroundPosition: `${x * 100}% ${y * 100}%`,
  }];
}));

export default function Layer({ part }: { part: CharacterPart }) {
  const style = styles.get(part);
  return style ? <span aria-hidden="true" className="layer" style={style} /> : null;
}
