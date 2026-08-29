import { describe, expect, it } from "vitest";
import { formatMove, generateScramble } from "../src/index.js";

describe("scramble generation", () => {
  it("is deterministic for a fixed seed", () => {
    expect(generateScramble(123456).map(formatMove)).toEqual(generateScramble(123456).map(formatMove));
  });

  it("does not place the same face in adjacent moves", () => {
    const scramble = generateScramble(42, 100);
    scramble.slice(1).forEach((move, index) => expect(move.face).not.toBe(scramble[index]!.face));
  });

  it("validates its inputs", () => {
    expect(() => generateScramble(1.1)).toThrow();
    expect(() => generateScramble(1, 0)).toThrow();
  });
});
