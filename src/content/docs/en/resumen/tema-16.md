---
title: 'Topic 16. Fuzzy sets'
description: Summary of Artificial Intelligence topic 16 for revision.
sidebar:
  label: '16. Fuzzy sets'
  order: 16
---

**Fuzzy set**: degree $μ$ between $0$ and $1$. It is not a probability: it measures words without an edge, not what is unknown.

**Stretches**: going up $\dfrac{x - a}{b - a}$; going down $\dfrac{b - x}{b - a}$.

**Support**: $μ > 0$. **Core**: $μ = 1$. **Cut** $α$: $μ ≥ α$.

**Linguistic variable**: values that are words (labels). **Fuzzy partition**: the degrees add up to $1$ at any point.

| | "and" | "or" |
|---|---|---|
| minimum and maximum | $\min(a, b)$ | $\max(a, b)$ |
| product | $a · b$ | $a + b - a · b$ |
| Łukasiewicz | $\max(0; a + b - 1)$ | $\min(1; a + b)$ |

**Not**: $1 - a$. **Very**: $μ^2$. **More or less**: $\sqrt{μ}$.
