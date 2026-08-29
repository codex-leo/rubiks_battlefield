import { describe, expect, it } from "vitest";
import { applyMoves, createSolvedCube, cubeStatesEqual, deserializeCubeState, parseMove, serializeCubeState } from "../src/index.js";

describe("serialization", () => {
  it("round-trips a scrambled state exactly", () => {
    const state = applyMoves(createSolvedCube(), ["R", "U'", "F2", "L"].map(parseMove));
    expect(cubeStatesEqual(deserializeCubeState(serializeCubeState(state)), state)).toBe(true);
  });

  it("rejects malformed sticker data", () => {
    expect(() => deserializeCubeState({ U: "UUUUUUUUU", D: "DDDDDDDDD", L: "LLLLLLLLL", R: "RRRRRRRRR", F: "FFFFFFFFF", B: "bad" })).toThrow();
  });
});
