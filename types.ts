// types.ts
export interface CharacterPart {
  id: number;
  name: string;
  image: string;
  color?: string;
}

export interface CharacterParts {
  Background: CharacterPart[];
  Type: CharacterPart[];
  Hats: CharacterPart[];
  Clothes: CharacterPart[];
  Eyes: CharacterPart[];
  Mouth: CharacterPart[];
  Special: CharacterPart[];
  Vr: CharacterPart[];
}

export type SelectedCharacterParts = Record<keyof CharacterParts, CharacterPart>;
