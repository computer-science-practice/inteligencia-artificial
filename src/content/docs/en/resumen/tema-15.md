---
title: 'Topic 15. Probability and Bayesian networks'
description: Summary of Artificial Intelligence topic 15 for revision.
sidebar:
  label: '15. Probability and Bayesian networks'
  order: 15
---

**Bayes**: $P(H \mid E) = \dfrac{P(H) · P(E \mid H)}{P(H) · P(E \mid H) + P(¬H) · P(E \mid ¬H)}$

**Naive Bayes**: prior times the probability of each clue; the largest wins. It assumes the clues do not depend on each other.

**Bayesian network**: directed graph with no cycles, with a table per node given its parents ($2^k$ numbers with $k$ parents).

**Complete combination**: the product of the probabilities of each node.

## Inferring

1. Fix what is known.
2. Multiply in each combination of what is not known.
3. Add what satisfies the question and divide by everything.

| | Not knowing the middle one | Knowing it |
|---|---|---|
| Chain and common cause | dependent | independent |
| Common effect | independent | **dependent** (competing causes) |
