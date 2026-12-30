---
title: 'Topic 21. Neural networks and deep learning'
description: Summary of Artificial Intelligence topic 21 for revision.
sidebar:
  label: '21. Neural networks and deep learning'
  order: 21
---

**Neural network**: input, hidden and output layers. Parameters between layers of $n$ and $m$: $(n + 1) · m$.

**Activation**: step; sigmoid $\dfrac{1}{1 + e^{-z}}$; hyperbolic tangent; ReLU $\max(0, z)$. Without it, many layers are worth the same as one.

**Softmax**: $p_i = e^{z_i} / \sum_j e^{z_j}$, for several classes.

**Loss**: $\tfrac{1}{2}(\hat{y} - y)^2$ or cross-entropy, $-\ln p$.

**Gradient descent**: $w \leftarrow w - η \, ∂E/∂w$.

**Backpropagation**: at the output, $δ = (\hat{y} - y) f'(z)$; in a hidden one, $δ_j = (\sum_k δ_k w_{jk}) f'(z_j)$; each weight changes by $-η δ · \text{input}$. Sigmoid: $f' = s(1 - s)$.

**Epoch**: one pass over the data, with $\lceil N / B \rceil$ corrections.

**Against overfitting**: more data, early stopping and dropout.

**Convolutional**: small filters that go over the image; side of the output, $\lfloor (n - k)/s \rfloor + 1$.
