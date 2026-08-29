export const FACE_NAMES = ["U", "D", "L", "R", "F", "B"] as const;

export type Face = (typeof FACE_NAMES)[number];
export type Sticker = Face;
export type FaceStickers = readonly [
  Sticker,
  Sticker,
  Sticker,
  Sticker,
  Sticker,
  Sticker,
  Sticker,
  Sticker,
  Sticker,
];

export type CubeState = Readonly<Record<Face, FaceStickers>>;

export type MoveAmount = 1 | 2 | -1;

export interface Move {
  readonly face: Face;
  readonly amount: MoveAmount;
}

export type SerializedCubeState = Readonly<Record<Face, string>>;
