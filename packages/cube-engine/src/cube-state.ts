import { FACE_NAMES, type CubeState, type Face, type FaceStickers, type Sticker } from "./types.js";

function faceStickers(sticker: Sticker): FaceStickers {
  return [sticker, sticker, sticker, sticker, sticker, sticker, sticker, sticker, sticker];
}

export function createSolvedCube(): CubeState {
  return {
    U: faceStickers("U"), D: faceStickers("D"), L: faceStickers("L"),
    R: faceStickers("R"), F: faceStickers("F"), B: faceStickers("B"),
  };
}

export function cloneCubeState(state: CubeState): CubeState {
  const result = {} as Record<Face, FaceStickers>;
  for (const face of FACE_NAMES) result[face] = [...state[face]] as FaceStickers;
  return result;
}

export function cubeStatesEqual(left: CubeState, right: CubeState): boolean {
  return FACE_NAMES.every((face) => left[face].every((sticker, index) => sticker === right[face][index]));
}
