---
title: 'Tema 8. Poda alfa-beta y juegos con azar'
description: Resumen del tema 8 de Inteligencia Artificial para repasar.
sidebar:
  label: '8. Poda alfa-beta y juegos con azar'
  order: 8
---

**Poda alfa-beta**: minimax sin mirar ramas que no pueden cambiar la jugada. Da el mismo valor en la raíz.

| | Qué es | Empieza en | Cambia en |
|---|---|---|---|
| **α** | lo que MAX tiene asegurado | $-∞$ | nodos MAX: sube |
| **β** | lo que MIN tiene asegurado | $∞$ | nodos MIN: baja |

- Se corta en cuanto **α ≥ β**.
- El **orden** importa: del peor, $b^m$ hojas, al mejor, del orden de $b^{m/2}$: el doble de profundidad.

## Con azar

- **Nodo de azar**: la media de los hijos, $p_1 · v_1 + \cdots + p_n · v_n$.
- **Expectiminimax**: MAX, el mayor; MIN, el menor; azar, la media. Importa cuánto se diferencian los valores, no solo el orden.

## Montecarlo

Selección → expansión → simulación → actualización. Estima una posición jugando muchas partidas. Nota: $\dfrac{w}{n} + c · \sqrt{\dfrac{\ln N}{n}}$.
