---
title: 'Tema 17. Sistemas difusos'
description: Resumen del tema 17 de Inteligencia Artificial para repasar.
sidebar:
  label: '17. Sistemas difusos'
  order: 17
---

**Pasos**: medir los grados, activar las reglas, recortar las conclusiones, juntarlas y elegir un número.

**Activación** $α$ (Mamdani): "y", $\min$; "o", $\max$; "no", $1 - a$.

**Recortar**: $\min(α, μ(x))$. **Escalar**: $α · μ(x)$. **Juntar**: el máximo.

**Centro de gravedad**: $\dfrac{\sum x · μ(x)}{\sum μ(x)}$. **Media de los máximos**: el centro de la zona más alta.

**Sugeno**: conclusiones con números $z_i$; salida $\dfrac{\sum α_i · z_i}{\sum α_i}$.

| | disyuntivas | conjuntivas |
|---|---|---|
| cada regla | $\min(α, μ)$ | $\max(1 - α, μ)$ |
| se juntan con | máximo | mínimo |
| si $α = 0$ | $0$: no aporta | $1$: no prohíbe |

**Número de reglas** para cubrir todo: el producto de las etiquetas de cada entrada.
