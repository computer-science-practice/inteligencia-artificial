---
title: 'Topic 7. Games: minimax'
description: Summary of Artificial Intelligence topic 7 for revision.
sidebar:
  label: '7. Games: minimax'
  order: 7
---

**Two-player** games with turns, perfect information, no chance and **zero-sum**. **MAX** is us; **MIN**, the opponent.

- **Game tree**: root, the current position; children, the moves; alternating MAX and MIN levels.
- **Utility**: what an ending is worth **to MAX**.

## Minimax

| Node | Value |
|---|---|
| Leaf | its utility |
| MAX | the **highest** of its children |
| MIN | the **lowest** of its children |

- It is computed from the leaves upwards. You play towards the child that gives the root's value.
- It guarantees that value even if the opponent plays perfectly; if they slip up, you get the same or more.
- Time $O(b^m)$, memory $O(b\,m)$.

## If the end cannot be reached

- The search is cut at a depth and an **evaluation function** is used.
- **Horizon effect**: something decisive may be just beyond the cut.
