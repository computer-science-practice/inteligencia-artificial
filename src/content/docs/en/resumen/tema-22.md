---
title: 'Topic 22. Clustering'
description: Summary of Artificial Intelligence topic 22 for revision.
sidebar:
  label: '22. Clustering'
  order: 22
---

**Clustering**: sharing unlabelled examples out into similar groups. It is unsupervised learning.

**k-means**: send each example to the nearest centre and move each centre to the mean of its group, until nobody changes.

**Inertia**: sum of the squares of the distances to the centre. It never goes up, but it can stay in a local minimum: several starts are tried.

**Choosing $k$**: elbow method or highest average silhouette, $s = \dfrac{b - a}{\max(a, b)}$.

**Fuzzy c-means**: memberships that add up to $1$; with $m = 2$, $u_i = \dfrac{1/d_i^2}{\sum_j 1/d_j^2}$.

**Hierarchical**: always merge the two nearest groups (single, complete or average linkage). The dendrogram is cut wherever is of interest.

**Density-based**: groups of any shape, with examples left out as noise.
