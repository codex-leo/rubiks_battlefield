import { FACE_ORIENTATIONS, type Vector3 } from "./convention.js";
import type { CubeState, Face, Sticker } from "./types.js";

function dot(left: Vector3, right: Vector3): number {
  return left.x * right.x + left.y * right.y + left.z * right.z;
}

/** Maps a cubie's world position to the canonical sticker index on `face`. */
export function getStickerIndexAtPosition(face: Face, position: Vector3): number {
  const orientation = FACE_ORIENTATIONS[face];
  if (dot(position, orientation.normal) !== 1) throw new Error(`Position is not on the ${face} face`);
  const column = dot(position, orientation.right) + 1;
  const row = dot(position, orientation.down) + 1;
  if (!Number.isInteger(row) || !Number.isInteger(column) || row < 0 || row > 2 || column < 0 || column > 2) throw new Error(`Position is not a valid ${face} sticker coordinate`);
  return row * 3 + column;
}

export function getStickerAtPosition(state: CubeState, face: Face, position: Vector3): Sticker {
  return state[face][getStickerIndexAtPosition(face, position)]!;
}
