import type { Face } from "./types.js";

export interface Vector3 {
  readonly x: -1 | 0 | 1;
  readonly y: -1 | 0 | 1;
  readonly z: -1 | 0 | 1;
}

export interface FaceOrientation {
  readonly normal: Vector3;
  readonly right: Vector3;
  readonly down: Vector3;
}

/** See ../CANONICAL_CONVENTION.md before changing this table. */
export const FACE_ORIENTATIONS: Readonly<Record<Face, FaceOrientation>> = {
  U: { normal: { x: 0, y: 1, z: 0 }, right: { x: 1, y: 0, z: 0 }, down: { x: 0, y: 0, z: 1 } },
  D: { normal: { x: 0, y: -1, z: 0 }, right: { x: 1, y: 0, z: 0 }, down: { x: 0, y: 0, z: -1 } },
  L: { normal: { x: -1, y: 0, z: 0 }, right: { x: 0, y: 0, z: 1 }, down: { x: 0, y: -1, z: 0 } },
  R: { normal: { x: 1, y: 0, z: 0 }, right: { x: 0, y: 0, z: -1 }, down: { x: 0, y: -1, z: 0 } },
  F: { normal: { x: 0, y: 0, z: 1 }, right: { x: 1, y: 0, z: 0 }, down: { x: 0, y: -1, z: 0 } },
  B: { normal: { x: 0, y: 0, z: -1 }, right: { x: -1, y: 0, z: 0 }, down: { x: 0, y: -1, z: 0 } },
};
