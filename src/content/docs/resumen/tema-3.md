---
title: 'Tema 3. Búsqueda en anchura, en profundidad y de coste uniforme'
description: Resumen del tema 3 de Inteligencia Artificial para repasar.
sidebar:
  label: '3. Búsqueda en anchura, en profundidad y de coste uniforme'
  order: 3
---

Las búsquedas **no informadas** no tienen pistas de dónde está la meta. Se distinguen en qué nodo sacan de la frontera.

| | Saca | Frontera | Encuentra |
|---|---|---|---|
| **Anchura** | el que lleva más tiempo | cola | la de menos **pasos** |
| **Profundidad** | el último descubierto | pila | la primera que aparece |
| **Coste uniforme** | el de menor coste $g$ | cola con prioridad | la de menor **coste** |

- **Limitada**: profundidad que no baja del nivel $L$.
- **Iterativa**: limitada con $L = 0, 1, 2…$ Poca memoria y menos pasos.
- En coste uniforme, si aparece un camino más barato a un estado de la frontera, se cambia su coste. Se termina cuando la meta **sale**, no cuando se ve.

## Comparar

- **Completa**: si hay solución, la encuentra. **Óptima**: encuentra la de menor coste.

| | Completa | Óptima | Tiempo | Memoria |
|---|---|---|---|---|
| Anchura | sí | con costes iguales | $O(b^d)$ | $O(b^d)$ |
| Profundidad | no siempre | no | $O(b^m)$ | $O(b\,m)$ |
| Iterativa | sí | con costes iguales | $O(b^d)$ | $O(b\,d)$ |
| Coste uniforme | sí, con costes positivos | sí | según los costes | según los costes |
