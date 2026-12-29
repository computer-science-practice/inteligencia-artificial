---
title: 'Tema 4. Heurísticas: búsqueda voraz y A*'
description: Resumen del tema 4 de Inteligencia Artificial para repasar.
sidebar:
  label: '4. Heurísticas: búsqueda voraz y A*'
  order: 4
---

- **Heurística** $h(n)$: estimación rápida del coste que falta desde $n$ hasta la meta. En la meta vale $0$.
- $g(n)$: coste ya gastado desde el inicio. Es exacto.
- **Primero el mejor**: sale el nodo con la menor nota $f(n)$.

| | Nota $f(n)$ | ¿Óptima? |
|---|---|---|
| **Coste uniforme** | $g(n)$ | sí, con costes no negativos |
| **Voraz** | $h(n)$ | no |
| **A\*** | $g(n) + h(n)$ | sí, si la heurística es buena (tema 5) |

$f(n) = g(n) + h(n)$ estima el coste total del camino que pasa por $n$.

## Heurísticas conocidas

- En un mapa: la **línea recta**.
- En una cuadrícula sin diagonales: la **distancia de Manhattan**, $|x_1 - x_2| + |y_1 - y_2|$.
- En el puzle de ocho: las piezas **descolocadas** o la suma de sus distancias de Manhattan, sin contar el hueco.
