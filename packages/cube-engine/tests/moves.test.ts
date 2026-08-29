import { describe, expect, it } from "vitest";
import {
  FACE_NAMES,
  applyMove,
  applyMoves,
  createSolvedCube,
  cubeStatesEqual,
  getClockwiseStickerPermutation,
  invertMove,
  invertMoves,
  parseMove,
  type Face,
  type StickerReference,
} from "../src/index.js";

const BASIC_FACES: readonly Face[] = ["U", "D", "L", "R", "F", "B"];

function identityPermutation(): Record<Face, StickerReference[]> {
  return Object.fromEntries(FACE_NAMES.map((face) => [face, Array.from({ length: 9 }, (_, index) => ({ face, index }))])) as Record<Face, StickerReference[]>;
}

function expectedBasicPermutation(face: Face, adjacentCycle: readonly (readonly [Face, readonly number[]])[]) {
  const expected = identityPermutation();
  const faceCycle = [0, 2, 8, 6] as const;
  const faceEdges = [1, 5, 7, 3] as const;
  for (let index = 0; index < faceCycle.length; index += 1) {
    const target = faceCycle[(index + 1) % faceCycle.length]!;
    expected[face][target] = { face, index: faceCycle[index]! };
  }
  for (let index = 0; index < faceEdges.length; index += 1) {
    const target = faceEdges[(index + 1) % faceEdges.length]!;
    expected[face][target] = { face, index: faceEdges[index]! };
  }
  for (let group = 0; group < adjacentCycle.length; group += 1) {
    const [sourceFace, sourceIndices] = adjacentCycle[group]!;
    const [targetFace, targetIndices] = adjacentCycle[(group + 1) % adjacentCycle.length]!;
    sourceIndices.forEach((sourceIndex, index) => { expected[targetFace][targetIndices[index]!] = { face: sourceFace, index: sourceIndex }; });
  }
  return expected;
}

describe("basic sticker permutations", () => {
  it.each([
    ["U", [["F", [0, 1, 2]], ["L", [0, 1, 2]], ["B", [0, 1, 2]], ["R", [0, 1, 2]]]],
    ["D", [["F", [6, 7, 8]], ["R", [6, 7, 8]], ["B", [6, 7, 8]], ["L", [6, 7, 8]]]],
    ["R", [["F", [2, 5, 8]], ["U", [2, 5, 8]], ["B", [6, 3, 0]], ["D", [2, 5, 8]]]],
    ["L", [["F", [0, 3, 6]], ["D", [0, 3, 6]], ["B", [8, 5, 2]], ["U", [0, 3, 6]]]],
    ["F", [["U", [6, 7, 8]], ["R", [0, 3, 6]], ["D", [2, 1, 0]], ["L", [8, 5, 2]]]],
    ["B", [["U", [0, 1, 2]], ["L", [6, 3, 0]], ["D", [8, 7, 6]], ["R", [2, 5, 8]]]],
  ] as const)("uses the documented %s clockwise sticker permutation", (face, cycle) => {
    expect(getClockwiseStickerPermutation(face)).toEqual(expectedBasicPermutation(face, cycle));
  });
});

describe("move application", () => {
  it("restores the previous state for every move followed by its inverse", () => {
    for (const notation of ["U", "D", "L", "R", "F", "B", "U2", "R2", "F2"]) {
      const move = parseMove(notation);
      const afterRoundTrip = applyMove(applyMove(createSolvedCube(), move), invertMove(move));
      expect(cubeStatesEqual(afterRoundTrip, createSolvedCube())).toBe(true);
    }
  });

  it("restores the previous state after four clockwise turns", () => {
    for (const face of BASIC_FACES) {
      expect(cubeStatesEqual(applyMoves(createSolvedCube(), Array.from({ length: 4 }, () => ({ face, amount: 1 as const }))), createSolvedCube())).toBe(true);
    }
  });

  it("restores an arbitrary sequence with its inverse sequence", () => {
    const sequence = ["R", "U", "F2", "L'", "D", "B'"].map(parseMove);
    expect(cubeStatesEqual(applyMoves(applyMoves(createSolvedCube(), sequence), invertMoves(sequence)), createSolvedCube())).toBe(true);
  });

  it("rejects invalid notation", () => {
    expect(() => parseMove("X")).toThrow();
    expect(() => parseMove("R3")).toThrow();
    expect(() => parseMove("RR")).toThrow();
  });
});
