import type { Face, Move } from "./types.js";

const FACES: readonly Face[] = ["U", "D", "L", "R", "F", "B"];
const AMOUNTS = [1, -1, 2] as const;
const DEFAULT_SCRAMBLE_LENGTH = 25;

function mulberry32(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateScramble(seed: number, length = DEFAULT_SCRAMBLE_LENGTH): Move[] {
  if (!Number.isInteger(seed) || !Number.isInteger(length) || length < 1) throw new Error("Seed and length must be integers; length must be positive");
  const random = mulberry32(seed);
  const moves: Move[] = [];
  while (moves.length < length) {
    const face = FACES[Math.floor(random() * FACES.length)]!;
    if (moves.at(-1)?.face === face) continue;
    const amount = AMOUNTS[Math.floor(random() * AMOUNTS.length)]!;
    moves.push({ face, amount });
  }
  return moves;
}

export { DEFAULT_SCRAMBLE_LENGTH };
