---
title: 'Topic 17. Fuzzy systems'
description: Summary of Artificial Intelligence topic 17 for revision.
sidebar:
  label: '17. Fuzzy systems'
  order: 17
---

**Steps**: measure the degrees, fire the rules, clip the conclusions, join them and choose a number.

**Firing strength** $α$ (Mamdani): "and", $\min$; "or", $\max$; "not", $1 - a$.

**Clip**: $\min(α, μ(x))$. **Scale**: $α · μ(x)$. **Join**: the maximum.

**Centre of gravity**: $\dfrac{\sum x · μ(x)}{\sum μ(x)}$. **Mean of the maxima**: the centre of the highest zone.

**Sugeno**: conclusions with numbers $z_i$; output $\dfrac{\sum α_i · z_i}{\sum α_i}$.

| | disjunctive | conjunctive |
|---|---|---|
| each rule | $\min(α, μ)$ | $\max(1 - α, μ)$ |
| joined with | maximum | minimum |
| if $α = 0$ | $0$: contributes nothing | $1$: forbids nothing |

**Number of rules** to cover everything: the product of the labels of each input.
