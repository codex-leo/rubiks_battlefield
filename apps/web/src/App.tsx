import { createSolvedCube, formatMove, parseMove, type CubeState, type Move } from "@rubiks-battlefield/cube-engine";
import { useRef, useState } from "react";
import { CubeScene } from "./cube/CubeScene.js";
import type { RubiksCubeHandle } from "./cube/RubiksCube.js";

const PREVIEW_MOVES = ["U", "D", "L", "R", "F", "B", "U'", "R'", "F2"] as const;

export default function App() {
  const [state, setState] = useState<CubeState>(() => createSolvedCube());
  const [lastMove, setLastMove] = useState("Ready");
  const cubeRef = useRef<RubiksCubeHandle>(null);
  const requestMove = (notation: string) => { cubeRef.current?.turn(parseMove(notation)); };
  const commitMove = (nextState: CubeState, move: Move) => { setState(nextState); setLastMove(formatMove(move)); };
  return <main className="cube-lab">
    <header><p className="eyebrow">RUBIK'S BATTLEFIELD</p><h1>Cube Lab</h1><p className="lede">Phase 2 renderer preview. Drag to orbit, scroll or pinch to zoom.</p></header>
    <section className="cube-stage" aria-label="Interactive 3D Rubik's Cube"><CubeScene ref={cubeRef} state={state} onMoveCommitted={commitMove} /></section>
    <section className="controls" aria-label="Renderer test controls"><p>Last move <strong>{lastMove}</strong></p><div className="move-grid">{PREVIEW_MOVES.map((notation) => <button key={notation} type="button" onClick={() => requestMove(notation)}>{notation}</button>)}<button className="reset" type="button" onClick={() => { setState(createSolvedCube()); setLastMove("Reset"); }}>Reset</button></div><small>These controls are temporary renderer verification tools; gesture input is Phase 3.</small></section>
  </main>;
}
