---
title: 'Topic 20. The perceptron and support vector machines'
description: Summary of Artificial Intelligence topic 20 for revision.
sidebar:
  label: '20. The perceptron and support vector machines'
  order: 20
---

**Perceptron**: $z = \sum w_i x_i + b$; it says $1$ if $z > 0$ and $0$ otherwise. Its boundary is a line (a hyperplane).

**Rule**: if it is wrong, $w_i \leftarrow w_i + η (y - \hat{y}) x_i$ and $b \leftarrow b + η (y - \hat{y})$. If the data is **linearly separable**, it finishes; if not, it does not stop.

**XOR** is not linearly separable.

**Distance to the boundary**: $\dfrac{|w · x + b|}{\sqrt{\sum w_i^2}}$.

**SVM**: the boundary with the largest **margin**. It depends only on the **support vectors**.

**Soft margin**: large $C$, few mistakes and a narrow margin; small $C$, the opposite.

**Kernels**: linear $x · y$; polynomial $(x · y + 1)^d$; Gaussian $e^{-γ d(x, y)^2}$.
