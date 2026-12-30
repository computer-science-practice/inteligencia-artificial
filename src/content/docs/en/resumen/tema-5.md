---
title: 'Topic 5. When a heuristic is good'
description: Summary of Artificial Intelligence topic 5 for revision.
sidebar:
  label: '5. When a heuristic is good'
  order: 5
---

$h^*(n)$: real cost left from $n$.

| | Condition | Guarantees |
|---|---|---|
| **Admissible** | $h(n) ≤ h^*(n)$ in every state | optimal A*, if it can reopen explored states |
| **Consistent** | $h(n) ≤ c + h(n')$ at each step, and $0$ at the goal | optimal A* without reopening anything |

Consistent implies admissible; the other way round, no.

- **Relaxed problem**: remove restrictions. Its optimal cost is an admissible and consistent heuristic.
- **Dominate**: $h_2 ≥ h_1$ in every state, both admissible. $h_2$ is better.
- The **maximum** of two admissible ones is admissible. The **sum** may overshoot.
- **Effective branching factor**: $N + 1 = 1 + b^* + \cdots + (b^*)^d$. The closer to $1$, the better.

## Variants of A*

- **IDA\***: depth-first, with a limit on $f$ that rises to the lowest $f$ that went over. Little memory.
- **Weighted**: $f = g + w · h$. Faster; the path costs at most $w$ times the optimal one.
