import type { Move } from "./types.js";

export class MoveHistory {
  #moves: Move[] = [];
  record(move: Move): void { this.#moves.push(move); }
  clear(): void { this.#moves = []; }
  toArray(): readonly Move[] { return [...this.#moves]; }
  get length(): number { return this.#moves.length; }
}
