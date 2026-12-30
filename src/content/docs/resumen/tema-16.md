---
title: 'Tema 16. Conjuntos difusos'
description: Resumen del tema 16 de Inteligencia Artificial para repasar.
sidebar:
  label: '16. Conjuntos difusos'
  order: 16
---

**Conjunto difuso**: grado $μ$ entre $0$ y $1$. No es una probabilidad: mide palabras sin borde, no lo que se ignora.

**Tramos**: sube $\dfrac{x - a}{b - a}$; baja $\dfrac{b - x}{b - a}$.

**Soporte**: $μ > 0$. **Núcleo**: $μ = 1$. **Corte** $α$: $μ ≥ α$.

**Variable lingüística**: valores que son palabras (etiquetas). **Partición difusa**: los grados suman $1$ en cualquier punto.

| | "y" | "o" |
|---|---|---|
| mínimo y máximo | $\min(a, b)$ | $\max(a, b)$ |
| producto | $a · b$ | $a + b - a · b$ |
| Łukasiewicz | $\max(0; a + b - 1)$ | $\min(1; a + b)$ |

**No**: $1 - a$. **Muy**: $μ^2$. **Más o menos**: $\sqrt{μ}$.
