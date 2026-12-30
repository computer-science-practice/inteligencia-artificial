---
title: 'Tema 5. Cuándo es buena una heurística'
description: Resumen del tema 5 de Inteligencia Artificial para repasar.
sidebar:
  label: '5. Cuándo es buena una heurística'
  order: 5
---

$h^*(n)$: coste real que falta desde $n$.

| | Condición | Asegura |
|---|---|---|
| **Admisible** | $h(n) ≤ h^*(n)$ en todos los estados | A* óptima, si puede volver a abrir explorados |
| **Consistente** | $h(n) ≤ c + h(n')$ en cada paso, y $0$ en la meta | A* óptima sin volver a abrir nada |

Consistente implica admisible; al revés, no.

- **Problema relajado**: quitar restricciones. Su coste óptimo es una heurística admisible y consistente.
- **Dominar**: $h_2 ≥ h_1$ en todos los estados, las dos admisibles. $h_2$ es mejor.
- El **máximo** de dos admisibles es admisible. La **suma** puede pasarse.
- **Factor de ramificación efectivo**: $N + 1 = 1 + b^* + \cdots + (b^*)^d$. Mejor cuanto más cerca de $1$.

## Variantes de A*

- **IDA\***: en profundidad, con un límite para $f$ que sube a la menor $f$ que se pasó. Poca memoria.
- **Con peso**: $f = g + w · h$. Más rápida; el camino cuesta como mucho $w$ veces el óptimo.
