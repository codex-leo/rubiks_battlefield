import { describe, expect, it } from "vitest";
import { applyMove, createSolvedCube, cubeStatesEqual, isSolved, parseMove } from "../src/index.js";

describe("cube state", () => {
  it("creates a solved cube", () => {
    expect(isSolved(createSolvedCube())).toBe(true);
  });

  it("becomes unsolved after a basic move without changing the source state", () => {
    const solved = createSolvedCube();
    const turned = applyMove(solved, parseMove("R"));
    expect(isSolved(turned)).toBe(false);
    expect(isSolved(solved)).toBe(true);
    expect(cubeStatesEqual(solved, createSolvedCube())).toBe(true);
  });
});
