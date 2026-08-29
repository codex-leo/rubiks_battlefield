import { FACE_NAMES, type CubeState, type Face, type FaceStickers, type SerializedCubeState, type Sticker } from "./types.js";

export function serializeCubeState(state: CubeState): SerializedCubeState {
  return Object.fromEntries(FACE_NAMES.map((face) => [face, state[face].join("")])) as SerializedCubeState;
}

export function deserializeCubeState(serialized: SerializedCubeState): CubeState {
  const result = {} as Record<Face, FaceStickers>;
  for (const face of FACE_NAMES) {
    const stickers = serialized[face];
    if (typeof stickers !== "string" || stickers.length !== 9 || [...stickers].some((sticker) => !FACE_NAMES.includes(sticker as Sticker))) {
      throw new Error(`Invalid serialized stickers for ${face}`);
    }
    result[face] = [...stickers] as unknown as FaceStickers;
  }
  return result;
}
