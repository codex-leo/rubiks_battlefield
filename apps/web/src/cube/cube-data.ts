import type { Face, Vector3 } from "@rubiks-battlefield/cube-engine";

export interface CubiePosition extends Vector3 {}
export const CUBIE_POSITIONS: readonly CubiePosition[] = [-1, 0, 1].flatMap((x) => [-1, 0, 1].flatMap((y) => [-1, 0, 1].filter((z) => !(x === 0 && y === 0 && z === 0)).map((z) => ({ x: x as -1 | 0 | 1, y: y as -1 | 0 | 1, z: z as -1 | 0 | 1 }))));
export const FACE_NORMALS: Readonly<Record<Face, Vector3>> = {
  U: { x: 0, y: 1, z: 0 }, D: { x: 0, y: -1, z: 0 }, L: { x: -1, y: 0, z: 0 }, R: { x: 1, y: 0, z: 0 }, F: { x: 0, y: 0, z: 1 }, B: { x: 0, y: 0, z: -1 },
};
export const STICKER_COLOURS: Readonly<Record<Face, string>> = { U: "#f5f7fb", D: "#f4d44d", L: "#f28535", R: "#e74343", F: "#35ad68", B: "#3778da" };
export function isOnFace(position: CubiePosition, face: Face): boolean {
  const normal = FACE_NORMALS[face];
  return position.x * normal.x + position.y * normal.y + position.z * normal.z === 1;
}
