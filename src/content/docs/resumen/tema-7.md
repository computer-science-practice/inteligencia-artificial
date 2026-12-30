---
title: 'Tema 7. Juegos: minimax'
description: Resumen del tema 7 de Inteligencia Artificial para repasar.
sidebar:
  label: '7. Juegos: minimax'
  order: 7
---

Juegos de **dos jugadores** por turnos, con información perfecta, sin azar y de **suma cero**. **MAX** somos nosotros; **MIN**, el contrario.

- **Árbol de juego**: raíz, la posición actual; hijos, las jugadas; niveles alternos MAX y MIN.
- **Utilidad**: lo que vale un final **para MAX**.

## Minimax

| Nodo | Valor |
|---|---|
| Hoja | su utilidad |
| MAX | el **mayor** de los hijos |
| MIN | el **menor** de los hijos |

- Se calcula desde las hojas hacia arriba. Se juega hacia el hijo que da el valor de la raíz.
- Asegura ese valor aunque el contrario juegue perfecto; si se equivoca, se consigue lo mismo o más.
- Tiempo $O(b^m)$, memoria $O(b\,m)$.

## Si no se llega al final

- Se corta a una profundidad y se usa una **función de evaluación**.
- **Efecto horizonte**: lo decisivo puede estar justo detrás del corte.
