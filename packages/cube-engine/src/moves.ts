import { FACE_NAMES, type Face, type Move, type MoveAmount } from "./types.js";

const MOVE_PATTERN = /^([UDLRFB])([2']?)$/;

export function parseMove(notation: string): Move {
  const match = MOVE_PATTERN.exec(notation);
  if (!match) throw new Error(`Invalid move notation: ${notation}`);
  const face = match[1] as Face;
  const suffix = match[2];
  const amount: MoveAmount = suffix === "2" ? 2 : suffix === "'" ? -1 : 1;
  return { face, amount };
}

export function formatMove(move: Move): string {
  if (!FACE_NAMES.includes(move.face) || ![1, 2, -1].includes(move.amount)) {
    throw new Error("Invalid move");
  }
  return `${move.face}${move.amount === 2 ? "2" : move.amount === -1 ? "'" : ""}`;
}

export function invertMove(move: Move): Move {
  return { face: move.face, amount: move.amount === 2 ? 2 : (move.amount * -1) as MoveAmount };
}

export function invertMoves(moves: readonly Move[]): Move[] {
  return [...moves].reverse().map(invertMove);
}
