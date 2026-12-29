---
title: 'Topic 3. Breadth-first, depth-first and uniform-cost search'
description: Summary of Artificial Intelligence topic 3 for revision.
sidebar:
  label: '3. Breadth-first, depth-first and uniform-cost search'
  order: 3
---

**Uninformed** searches have no hint of where the goal is. They differ in which node they take out of the frontier.

| | Takes out | Frontier | Finds |
|---|---|---|---|
| **Breadth-first** | the one that has been there longest | queue | the one with fewest **steps** |
| **Depth-first** | the last one discovered | stack | the first one that turns up |
| **Uniform-cost** | the one with lowest cost $g$ | priority queue | the one with lowest **cost** |

- **Limited**: depth-first that does not go below level $L$.
- **Iterative**: limited with $L = 0, 1, 2…$ Little memory and fewest steps.
- In uniform cost, if a cheaper path to a state in the frontier turns up, its cost is changed. It ends when the goal **comes out**, not when it is seen.

## Comparing

- **Complete**: if there is a solution, it finds one. **Optimal**: it finds the one with the lowest cost.

| | Complete | Optimal | Time | Memory |
|---|---|---|---|---|
| Breadth-first | yes | with equal costs | $O(b^d)$ | $O(b^d)$ |
| Depth-first | not always | no | $O(b^m)$ | $O(b\,m)$ |
| Iterative | yes | with equal costs | $O(b^d)$ | $O(b\,d)$ |
| Uniform-cost | yes, with positive costs | yes | depends on the costs | depends on the costs |
