import { getStickerAtPosition, type CubeState, type Face } from "@rubiks-battlefield/cube-engine";
import { memo } from "react";
import type { CubiePosition } from "./cube-data.js";
import { FACE_NORMALS, STICKER_COLOURS, isOnFace } from "./cube-data.js";

const FACE_ROTATIONS: Readonly<Record<Face, readonly [number, number, number]>> = { F: [0, 0, 0], B: [0, Math.PI, 0], U: [-Math.PI / 2, 0, 0], D: [Math.PI / 2, 0, 0], R: [0, Math.PI / 2, 0], L: [0, -Math.PI / 2, 0] };
const VISIBLE_FACES: readonly Face[] = ["U", "D", "L", "R", "F", "B"];
interface CubieProps { readonly position: CubiePosition; readonly state: CubeState; }

export const Cubie = memo(function Cubie({ position, state }: CubieProps) {
  return <group position={[position.x, position.y, position.z]}>
    <mesh castShadow receiveShadow><boxGeometry args={[0.92, 0.92, 0.92]} /><meshStandardMaterial color="#111722" roughness={0.38} metalness={0.18} /></mesh>
    {VISIBLE_FACES.filter((face) => isOnFace(position, face)).map((face) => <mesh key={face} position={[FACE_NORMALS[face].x * 0.467, FACE_NORMALS[face].y * 0.467, FACE_NORMALS[face].z * 0.467]} rotation={FACE_ROTATIONS[face]}><planeGeometry args={[0.74, 0.74]} /><meshStandardMaterial color={STICKER_COLOURS[getStickerAtPosition(state, face, position)]} roughness={0.44} metalness={0.05} /></mesh>)}
  </group>;
});
