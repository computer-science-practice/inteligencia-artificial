---
title: 'Topic 18. Types of learning and how to evaluate them'
description: Summary of Artificial Intelligence topic 18 for revision.
sidebar:
  label: '18. Types of learning and how to evaluate them'
  order: 18
---

**Supervised**: there are labels (class: classification; number: regression). **Unsupervised**: no labels, you look for structure. **Reinforcement**: act and receive rewards.

**Split**: training (fit), validation (choose), test (measure only once).

**Overfitting**: good in training, worse with new data. **Underfitting**: bad in both.

**Cross-validation**: $k$ groups, $k$ trainings, and the average.

| | said yes | said no |
|---|---|---|
| **was yes** | TP | FN |
| **was no** | FP | TN |

| Measure | Formula |
|---|---|
| accuracy | $\dfrac{TP + TN}{\text{total}}$ |
| precision | $\dfrac{TP}{TP + FP}$ |
| recall | $\dfrac{TP}{TP + FN}$ |
| F1 | $\dfrac{2 · \text{precision} · \text{recall}}{\text{precision} + \text{recall}}$ |

**Regression**: mean absolute error and mean squared error.
