---
title: 'Topic 19. Nearest neighbours and decision trees'
description: Summary of Artificial Intelligence topic 19 for revision.
sidebar:
  label: '19. Nearest neighbours and decision trees'
  order: 19
---

**$k$ nearest neighbours**: measure the distance to all of them, choose the $k$ nearest and vote. Small $k$, overfitting; large, underfitting. It is chosen with validation.

**Distances**: Euclidean $\sqrt{\sum (x_i - y_i)^2}$; Manhattan $\sum |x_i - y_i|$; Hamming, in how many attributes they differ.

**Normalise**: $x' = \dfrac{x - \text{minimum}}{\text{maximum} - \text{minimum}}$.

**Decision tree**: nodes that ask, branches with answers, leaves with classes.

**Entropy**: $H = -\sum p_i \log_2 p_i$. A pure group, $0$; half and half, $1$.

**Gain**: $H$ of the group minus the average of $H$ in the parts, according to their size.

**ID3**: a leaf if there is a single class; otherwise, the attribute with the highest gain, and repeat in each part.

**Against overfitting**: maximum height, minimum number of examples per leaf or pruning.
