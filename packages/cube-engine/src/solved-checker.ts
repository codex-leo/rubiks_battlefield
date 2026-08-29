import { FACE_NAMES, type CubeState } from "./types.js";

export function isSolved(state: CubeState): boolean {
  return FACE_NAMES.every((face) => state[face].every((sticker) => sticker === face));
}
