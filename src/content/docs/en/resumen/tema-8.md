---
title: 'Topic 8. Alpha-beta pruning and games of chance'
description: Summary of Artificial Intelligence topic 8 for revision.
sidebar:
  label: '8. Alpha-beta pruning and games of chance'
  order: 8
---

**Alpha-beta pruning**: minimax without looking at branches that cannot change the move. It gives the same value at the root.

| | What it is | Starts at | Changes at |
|---|---|---|---|
| **α** | what MAX has guaranteed | $-∞$ | MAX nodes: rises |
| **β** | what MIN has guaranteed | $∞$ | MIN nodes: drops |

- The search is cut as soon as **α ≥ β**.
- **Order** matters: from the worst, $b^m$ leaves, to the best, on the order of $b^{m/2}$: twice the depth.

## With chance

- **Chance node**: the average of the children, $p_1 · v_1 + \cdots + p_n · v_n$.
- **Expectiminimax**: MAX, the highest; MIN, the lowest; chance, the average. How much the values differ matters, not just their order.

## Monte Carlo

Selection → expansion → simulation → update. It estimates a position by playing many games. Score: $\dfrac{w}{n} + c · \sqrt{\dfrac{\ln N}{n}}$.
