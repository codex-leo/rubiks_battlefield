import { describe, expect, it } from "vitest";
import { FACE_NAMES, FACE_ORIENTATIONS, getStickerIndexAtPosition, type Face } from "../src/index.js";

function positionFor(face: Face, index: number) {
  const { normal, right, down } = FACE_ORIENTATIONS[face];
  const row = Math.floor(index / 3) - 1;
  const column = (index % 3) - 1;
  return {
    x: (normal.x + right.x * column + down.x * row) as -1 | 0 | 1,
    y: (normal.y + right.y * column + down.y * row) as -1 | 0 | 1,
    z: (normal.z + right.z * column + down.z * row) as -1 | 0 | 1,
  };
}

describe("canonical sticker coordinate lookup", () => {
  it("maps all 54 canonical coordinates back to their documented index", () => {
    for (const face of FACE_NAMES) for (let index = 0; index < 9; index += 1) expect(getStickerIndexAtPosition(face, positionFor(face, index))).toBe(index);
  });

  it("rejects a coordinate that is not on the selected face", () => {
    expect(() => getStickerIndexAtPosition("F", { x: 0, y: 0, z: -1 })).toThrow();
  });
});
