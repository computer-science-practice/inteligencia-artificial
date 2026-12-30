---
title: 'Topic 9. Constraint satisfaction problems'
description: Summary of Artificial Intelligence topic 9 for revision.
sidebar:
  label: '9. Constraint satisfaction problems'
  order: 9
---

**CSP**: variables, a domain for each one and constraints. **Solution**: a complete assignment that breaks none.

**Constraint graph**: one vertex per variable and one edge per pair with a constraint.

## Building

| Technique | What it does |
|---|---|
| **Backtracking** | one variable at a time; if no value is left, back to the previous one |
| **Forward checking** | on giving a value, removes the ones that clash from the neighbours; if one is left empty, it is discarded |
| **AC-3** | removes from `X` the values without a partner in `Y`; if `X` changes, looks again at its other neighbours |

- **Variable**: the one with fewest values; if they tie, the one with most neighbours without a value.
- **Value**: the one that removes least from the neighbours.
- After AC-3: an empty domain → no solution; all with one → solved; otherwise, you have to search.

## Repairing

**Min-conflicts**: from a complete assignment, a variable in conflict is changed to the value that breaks least. It does not prove that there is no solution.
