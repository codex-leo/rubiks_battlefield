# Canonical 3x3 Cube Convention

This document is the source of truth for the logical cube, future Three.js
placement, and gesture-to-move mapping.

## World axes and face names

The cube is centered at the origin. Sticker and cubie coordinates use `-1`,
`0`, and `1`.

| Face | Outward normal | Centre colour |
| --- | --- | --- |
| `U` | `+Y` | U |
| `D` | `-Y` | D |
| `L` | `-X` | L |
| `R` | `+X` | R |
| `F` | `+Z` | F |
| `B` | `-Z` | B |

The sticker colour values deliberately equal their solved-face names. Rendering
may map those names to physical colours later without changing engine state.

## Indexing every face

Every face is viewed directly from outside that face. Its indices are always:

```text
0 1 2
3 4 5
6 7 8
```

`0` is top-left and `8` is bottom-right in that direct outside view. The
following table defines the world direction as the column grows right (`u`) and
as the row grows down (`v`). A sticker at row `r`, column `c` is located at
`normal + (c - 1) * u + (r - 1) * v`.

| Face | `u`: right | `v`: down |
| --- | --- | --- |
| `U` | `+X` | `+Z` |
| `D` | `+X` | `-Z` |
| `L` | `+Z` | `-Y` |
| `R` | `-Z` | `-Y` |
| `F` | `+X` | `-Y` |
| `B` | `-X` | `-Y` |

For example, `F[0]` is at `(-1, +1, +1)` and `B[0]` is at
`(+1, +1, -1)`.

## Turns and clockwise

`R`, `U`, etc. mean a **clockwise quarter turn while looking directly at that
face from outside the cube**. In the world axes above, this is a `-90 degree`
right-hand rotation around that face's outward normal. Prime moves use `+90
degrees`; `2` moves use `180 degrees`.

The turned face uses the same clockwise index permutation for every face:

```text
0 -> 2 -> 8 -> 6 -> 0
1 -> 5 -> 7 -> 3 -> 1
4 stays fixed
```

## Adjacent sticker cycles

Each arrow below means “the three source stickers move to the named target
positions” during the clockwise move. A bracketed list is in that face's local
index order; a reversed list explicitly indicates reversal.

| Move | Adjacent cycle |
| --- | --- |
| `U` | `F[0,1,2] -> L[0,1,2] -> B[0,1,2] -> R[0,1,2] -> F[0,1,2]` |
| `D` | `F[6,7,8] -> R[6,7,8] -> B[6,7,8] -> L[6,7,8] -> F[6,7,8]` |
| `R` | `F[2,5,8] -> U[2,5,8] -> B[6,3,0] -> D[2,5,8] -> F[2,5,8]` |
| `L` | `F[0,3,6] -> D[0,3,6] -> B[8,5,2] -> U[0,3,6] -> F[0,3,6]` |
| `F` | `U[6,7,8] -> R[0,3,6] -> D[2,1,0] -> L[8,5,2] -> U[6,7,8]` |
| `B` | `U[0,1,2] -> L[6,3,0] -> D[8,7,6] -> R[2,5,8] -> U[0,1,2]` |

The engine derives these permutations from the geometry and checks them against
explicit tests. Do not change this convention without updating the renderer,
gesture resolver, serialized-state compatibility policy, and these tests.
