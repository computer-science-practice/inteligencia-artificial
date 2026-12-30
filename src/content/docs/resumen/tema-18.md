---
title: 'Tema 18. Tipos de aprendizaje y cómo se evalúan'
description: Resumen del tema 18 de Inteligencia Artificial para repasar.
sidebar:
  label: '18. Tipos de aprendizaje y cómo se evalúan'
  order: 18
---

**Supervisado**: hay etiquetas (clase: clasificación; número: regresión). **No supervisado**: sin etiquetas, se busca estructura. **Refuerzo**: actuar y recibir premios.

**Reparto**: entrenamiento (ajustar), validación (elegir), prueba (medir una sola vez).

**Sobreajuste**: bien en entrenamiento, peor con datos nuevos. **Subajuste**: mal en los dos.

**Validación cruzada**: $k$ grupos, $k$ entrenamientos, y la media.

| | dijo sí | dijo no |
|---|---|---|
| **era sí** | VP | FN |
| **era no** | FP | VN |

| Medida | Fórmula |
|---|---|
| exactitud | $\dfrac{VP + VN}{\text{total}}$ |
| precisión | $\dfrac{VP}{VP + FP}$ |
| sensibilidad | $\dfrac{VP}{VP + FN}$ |
| F1 | $\dfrac{2 · \text{precisión} · \text{sensibilidad}}{\text{precisión} + \text{sensibilidad}}$ |

**Regresión**: error absoluto medio y error cuadrático medio.
