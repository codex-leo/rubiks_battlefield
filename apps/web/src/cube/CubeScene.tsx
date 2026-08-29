import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { forwardRef } from "react";
import type { CubeState } from "@rubiks-battlefield/cube-engine";
import { RubiksCube, type RubiksCubeHandle } from "./RubiksCube.js";

interface CubeSceneProps { readonly state: CubeState; readonly onMoveCommitted: CubeScenePropsCallback; }
type CubeScenePropsCallback = (state: CubeState, move: import("@rubiks-battlefield/cube-engine").Move) => void;

export const CubeScene = forwardRef<RubiksCubeHandle, CubeSceneProps>(function CubeScene({ state, onMoveCommitted }, ref) {
  return <Canvas shadows camera={{ position: [5.8, 5.2, 6.4], fov: 36 }} dpr={[1, 2]}>
    <color attach="background" args={["#090d14"]} />
    <ambientLight intensity={1.7} />
    <directionalLight castShadow position={[5, 7, 4]} intensity={3.2} shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-4, 1, -3]} intensity={18} color="#3c70c9" distance={10} />
    <group rotation={[0.18, -0.42, 0]}><RubiksCube ref={ref} state={state} onMoveCommitted={onMoveCommitted} /></group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow><planeGeometry args={[20, 20]} /><shadowMaterial opacity={0.24} /></mesh>
    <OrbitControls enablePan={false} minDistance={5.5} maxDistance={10} target={[0, 0, 0]} dampingFactor={0.08} enableDamping />
  </Canvas>;
});
