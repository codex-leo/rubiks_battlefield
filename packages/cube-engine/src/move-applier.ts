import { FACE_ORIENTATIONS, type Vector3 } from "./convention.js";
import { FACE_NAMES, type CubeState, type Face, type FaceStickers, type Move } from "./types.js";

interface StickerLocation { readonly face: Face; readonly index: number; readonly position: Vector3; readonly normal: Vector3; }
export interface StickerReference { readonly face: Face; readonly index: number; }
type Permutation = Readonly<Record<Face, readonly StickerReference[]>>;

function add(a: Vector3, b: Vector3): Vector3 {
  return { x: (a.x + b.x) as -1 | 0 | 1, y: (a.y + b.y) as -1 | 0 | 1, z: (a.z + b.z) as -1 | 0 | 1 };
}
function multiply(vector: Vector3, scalar: -1 | 0 | 1): Vector3 {
  return { x: (vector.x * scalar) as -1 | 0 | 1, y: (vector.y * scalar) as -1 | 0 | 1, z: (vector.z * scalar) as -1 | 0 | 1 };
}
function vectorKey(vector: Vector3): string { return `${vector.x},${vector.y},${vector.z}`; }
function locationKey(position: Vector3, normal: Vector3): string { return `${vectorKey(position)}|${vectorKey(normal)}`; }
function createVector(x: number, y: number, z: number): Vector3 {
  return { x: x as -1 | 0 | 1, y: y as -1 | 0 | 1, z: z as -1 | 0 | 1 };
}

function rotateClockwise(vector: Vector3, normal: Vector3): Vector3 {
  // -90° around the outward normal: clockwise while viewed from outside.
  const { x, y, z } = normal;
  if (x !== 0) return x === 1 ? createVector(vector.x, vector.z, -vector.y) : createVector(vector.x, -vector.z, vector.y);
  if (y !== 0) return y === 1 ? createVector(-vector.z, vector.y, vector.x) : createVector(vector.z, vector.y, -vector.x);
  return z === 1 ? createVector(vector.y, -vector.x, vector.z) : createVector(-vector.y, vector.x, vector.z);
}

function stickerLocation(face: Face, index: number): StickerLocation {
  const orientation = FACE_ORIENTATIONS[face];
  const row = Math.floor(index / 3) - 1;
  const column = (index % 3) - 1;
  return {
    face, index, normal: orientation.normal,
    position: add(add(orientation.normal, multiply(orientation.right, column as -1 | 0 | 1)), multiply(orientation.down, row as -1 | 0 | 1)),
  };
}

const ALL_STICKERS = FACE_NAMES.flatMap((face) => Array.from({ length: 9 }, (_, index) => stickerLocation(face, index)));
const LOCATION_LOOKUP = new Map(ALL_STICKERS.map((location) => [locationKey(location.position, location.normal), location]));

function createClockwisePermutation(face: Face): Permutation {
  const normal = FACE_ORIENTATIONS[face].normal;
  const permutation = Object.fromEntries(FACE_NAMES.map((name) => [name, Array.from({ length: 9 }, (_, index) => ({ face: name, index }))])) as Record<Face, StickerReference[]>;
  for (const source of ALL_STICKERS) {
    const sourceLayer = source.position.x * normal.x + source.position.y * normal.y + source.position.z * normal.z;
    if (sourceLayer !== 1) continue;
    const target = LOCATION_LOOKUP.get(locationKey(rotateClockwise(source.position, normal), rotateClockwise(source.normal, normal)));
    if (!target) throw new Error("Cube convention produced an invalid sticker location");
    permutation[target.face][target.index] = { face: source.face, index: source.index };
  }
  return permutation;
}

const CLOCKWISE_PERMUTATIONS: Readonly<Record<Face, Permutation>> = Object.fromEntries(
  FACE_NAMES.map((face) => [face, createClockwisePermutation(face)]),
) as Record<Face, Permutation>;

function applyClockwise(state: CubeState, face: Face): CubeState {
  const permutation = CLOCKWISE_PERMUTATIONS[face];
  const result = {} as Record<Face, FaceStickers>;
  for (const targetFace of FACE_NAMES) {
    result[targetFace] = permutation[targetFace].map((source) => state[source.face][source.index]) as unknown as FaceStickers;
  }
  return result;
}

export function applyMove(state: CubeState, move: Move): CubeState {
  const turns = move.amount === -1 ? 3 : move.amount;
  let result = state;
  for (let turn = 0; turn < turns; turn += 1) result = applyClockwise(result, move.face);
  return result;
}

export function applyMoves(state: CubeState, moves: readonly Move[]): CubeState {
  return moves.reduce(applyMove, state);
}

/**
 * Returns target-to-source mappings for one clockwise face move. This is
 * exported for renderer/gesture integration and explicit convention tests.
 */
export function getClockwiseStickerPermutation(face: Face): Permutation {
  return CLOCKWISE_PERMUTATIONS[face];
}
