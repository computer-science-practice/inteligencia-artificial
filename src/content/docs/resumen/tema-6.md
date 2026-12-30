---
title: 'Tema 6. Búsqueda local y algoritmos genéticos'
description: Resumen del tema 6 de Inteligencia Artificial para repasar.
sidebar:
  label: '6. Búsqueda local y algoritmos genéticos'
  order: 6
---

La **búsqueda local** sirve cuando importa la solución y no el camino. Guarda un estado y lo cambia por un **vecino**. Poca memoria, sin garantía de dar lo mejor.

| | Cómo elige el siguiente | Si empeora |
|---|---|---|
| **Ascenso de colinas** | el mejor vecino | se para |
| **Enfriamiento simulado** | un vecino al azar | lo acepta con probabilidad $e^{\Delta / T}$ |
| **Búsqueda tabú** | el mejor vecino que no esté en la lista tabú | lo acepta |

- **Máximo local**: mejor que sus vecinos, pero no el mejor de todos. **Meseta**: vecinos iguales.
- **Reinicio aleatorio**: repetir desde otros sitios; $\dfrac{1}{p}$ intentos de media.
- Temperatura alta: explora. Temperatura baja: solo mejora.

## Algoritmos genéticos

Población → **aptitud** → **selección** → **cruce** → **mutación** → nueva generación.

- Ruleta: $p_i = \dfrac{a_i}{a_1 + \cdots + a_n}$. Torneo: el mejor de unos cuantos al azar.
- Cruce por un punto: se corta por el mismo sitio y se intercambian los finales.
- **Elitismo**: el mejor pasa a la generación siguiente.
