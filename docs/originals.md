# Pixuvo Originals puzzle solutions

Each game has twelve boards. Select a level to start fresh. The table gives one shortest route from the **initial** position. If you have already made a move, press Hint inside the game to calculate a new route from your current position.

## Glow Orchard

[![A partly lit orchard after two taps on level seven](../public/originals/glow-orchard.webp)](https://pixuvo.com/originals/glow-orchard/)

[Play Glow Orchard](https://pixuvo.com/originals/glow-orchard/). Read columns from A on the left and rows from 1 at the top. Each tap flips one fruit and its immediate horizontal and vertical neighbors. A position tapped twice cancels out. For each possible subset of taps on the first row, the solver works down the board, tapping directly below each remaining dark fruit. It keeps the shortest tap list that lights the last row.

## Tide Courier

[![A sailboat, envelopes and lighthouse after two moves on level seven](../public/originals/tide-courier.webp)](https://pixuvo.com/originals/tide-courier/)

[Play Tide Courier](https://pixuvo.com/originals/tide-courier/). Each arrow is one continuous crossing to the nearest island or map boundary. All letters crossed are collected. Finish stopped at the lighthouse with every letter on board. The solver explores routes by increasing length and remembers both the position and the letters collected.

<details>
<summary>Show shortest routes for all 24 boards</summary>

| Level | Glow Orchard taps | Par | Tide Courier moves | Par |
|---|---|---:|---|---:|
| 1 | C2 B3 | 2 | ← → ↑ ← | 4 |
| 2 | B1 C1 B2 | 3 | → ↓ ↑ ← ↑ | 5 |
| 3 | A2 C2 B3 C3 | 4 | ↓ ← → ↓ ← ↑ ↓ | 7 |
| 4 | A1 B1 A2 D2 B3 | 5 | ↓ ↑ → ↓ → ↓ | 6 |
| 5 | B1 B2 A3 B3 B4 C4 | 6 | ← → ↑ ← ↓ ← ↓ → ↑ | 9 |
| 6 | A2 B2 C2 D2 B3 A4 | 6 | ← ↑ ← ↓ → ↑ → ↑ | 8 |
| 7 | A2 C2 A3 C3 D3 D4 | 6 | → ↑ → ↓ → ↓ ← ↑ ← | 9 |
| 8 | A1 D1 A2 C2 E3 B4 A5 B5 C5 | 9 | ↓ ← ↑ ← ↓ ← → ↓ ← → ↑ | 11 |
| 9 | C2 E2 A3 B3 C3 D3 E3 C4 D4 C5 | 10 | ↑ ← ↑ → ↓ ← ↓ → ↑ ← ↓ | 11 |
| 10 | C1 E1 B2 D2 A3 B3 C3 D3 B4 C4 A5 | 11 | ↓ ← ↑ ← ↑ → ↑ ← → ↓ ← ↑ | 12 |
| 11 | A1 A2 B2 C2 E2 D3 E3 D4 E4 B5 E5 | 11 | ↑ ↓ ← ↑ → ← ↓ → ↑ → ↓ ← ↓ | 13 |
| 12 | A1 C1 B2 C2 D2 E2 B4 D4 B5 C5 E5 | 11 | → ↑ → ↓ → ↑ ↓ ← ↓ → ↑ ← ↑ ↓ → ↑ | 16 |

</details>

## Verify the puzzles locally

Run `pnpm exec vitest run tests/unit/originals.test.ts`. The tests follow recommendations from the live solver one move at a time until every fruit is lit or the boat has docked with all letters. The browser and the tests use the same [puzzle generator and solvers](../public/originals/logic.js).

Find more [puzzle games](https://pixuvo.com/puzzle-games/) or browse [game guides by genre](https://pixuvo.com/guides/).
