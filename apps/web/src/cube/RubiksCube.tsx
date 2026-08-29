import { applyMove, type CubeState, type Face, type Move } from "@rubiks-battlefield/cube-engine";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Cubie } from "./Cubie.js";
import { CUBIE_POSITIONS, FACE_NORMALS, isOnFace } from "./cube-data.js";

const TURN_DURATION_MS = 190;

export interface RubiksCubeHandle { turn(move: Move): boolean; }
interface RubiksCubeProps { readonly state: CubeState; readonly onMoveCommitted: (nextState: CubeState, move: Move) => void; }
interface ActiveTurn { readonly move: Move; readonly startedAt: number; }

function easeOutCubic(value: number): number { return 1 - (1 - value) ** 3; }

export const RubiksCube = forwardRef<RubiksCubeHandle, RubiksCubeProps>(function RubiksCube({ state, onMoveCommitted }, ref) {
  const pivotRef = useRef<Group>(null);
  const stateRef = useRef(state);
  const activeTurnRef = useRef<ActiveTurn | null>(null);
  const [, forceRender] = useStateTick();
  useEffect(() => { stateRef.current = state; }, [state]);

  useImperativeHandle(ref, () => ({
    turn(move) {
      if (activeTurnRef.current) return false;
      activeTurnRef.current = { move, startedAt: performance.now() };
      forceRender();
      return true;
    },
  }), [forceRender]);

  useFrame(() => {
    const activeTurn = activeTurnRef.current;
    if (!activeTurn || !pivotRef.current) return;
    const elapsed = performance.now() - activeTurn.startedAt;
    const progress = Math.min(1, elapsed / TURN_DURATION_MS);
    const normal = FACE_NORMALS[activeTurn.move.face];
    const amount = activeTurn.move.amount === -1 ? -1 : activeTurn.move.amount;
    const radians = -amount * Math.PI / 2 * easeOutCubic(progress);
    pivotRef.current.rotation.set(normal.x * radians, normal.y * radians, normal.z * radians);
    if (progress === 1) {
      const nextState = applyMove(stateRef.current, activeTurn.move);
      activeTurnRef.current = null;
      pivotRef.current.rotation.set(0, 0, 0);
      onMoveCommitted(nextState, activeTurn.move);
      forceRender();
    }
  });

  const activeFace = activeTurnRef.current?.move.face;
  const movingCubies = useMemo(() => activeFace ? CUBIE_POSITIONS.filter((position) => isOnFace(position, activeFace)) : [], [activeFace]);
  const staticCubies = useMemo(() => activeFace ? CUBIE_POSITIONS.filter((position) => !isOnFace(position, activeFace)) : CUBIE_POSITIONS, [activeFace]);
  return <group>
    <group ref={pivotRef}>{movingCubies.map((position) => <Cubie key={`${position.x}${position.y}${position.z}`} position={position} state={state} />)}</group>
    <group>{staticCubies.map((position) => <Cubie key={`${position.x}${position.y}${position.z}`} position={position} state={state} />)}</group>
  </group>;
});

function useStateTick(): readonly [number, () => void] {
  const [value, setValue] = useState(0);
  return [value, () => setValue((current) => current + 1)];
}
