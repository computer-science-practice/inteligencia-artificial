---
title: 'Topic 2. Stating a problem: states and actions'
description: Summary of Artificial Intelligence topic 2 for revision.
sidebar:
  label: '2. Stating a problem: states and actions'
  order: 2
---

## The five parts

Initial state, actions, result of each action, goal and cost.

- **State**: just enough to carry on from there. How you got there does not count.
- **Successors**: the states reached with one action.
- **Solution**: a sequence of actions to the goal. **Optimal**: the one with the lowest cost, which is not always the one with fewest steps.
- **State space**: all those reachable from the initial one. It can be seen as a graph.
- **Abstracting**: removing from the state whatever does not change the solution. If something is missing, it goes wrong; if there is too much, the number of states explodes.

## Searching

1. Take a node out of the **frontier**.
2. If it is the goal, stop.
3. If not, expand it and add its successors, except those already explored.

- **Node**: a way of reaching a state, with its parent, its cost and its depth. A state can appear in several nodes.
- If the frontier becomes empty, there is no solution.
- Without storing the **explored** states, the tree can be infinite.

## How much it grows

With $b$ children per node, there are $b^d$ nodes at level $d$, and down to it, $\dfrac{b^{d+1} - 1}{b - 1}$. Almost all of them are at the last level.
