---
title: 'Topic 4. Heuristics: greedy search and A*'
description: Summary of Artificial Intelligence topic 4 for revision.
sidebar:
  label: '4. Heuristics: greedy search and A*'
  order: 4
---

- **Heuristic** $h(n)$: a quick estimate of the cost left from $n$ to the goal. At the goal it is $0$.
- $g(n)$: cost already spent from the start. It is exact.
- **Best-first**: the node with the lowest score $f(n)$ comes out.

| | Score $f(n)$ | Optimal? |
|---|---|---|
| **Uniform cost** | $g(n)$ | yes, with non-negative costs |
| **Greedy** | $h(n)$ | no |
| **A\*** | $g(n) + h(n)$ | yes, if the heuristic is good (topic 5) |

$f(n) = g(n) + h(n)$ estimates the total cost of the path through $n$.

## Well-known heuristics

- On a map: the **straight line**.
- On a grid without diagonals: the **Manhattan distance**, $|x_1 - x_2| + |y_1 - y_2|$.
- In the eight-tile puzzle: the **misplaced** tiles or the sum of their Manhattan distances, not counting the gap.
