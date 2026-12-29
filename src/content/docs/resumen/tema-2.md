---
title: 'Tema 2. Formular un problema: estados y acciones'
description: Resumen del tema 2 de Inteligencia Artificial para repasar.
sidebar:
  label: '2. Formular un problema: estados y acciones'
  order: 2
---

## Las cinco piezas

Estado inicial, acciones, resultado de cada acción, meta y coste.

- **Estado**: lo justo para seguir desde ahí. No cuenta cómo se ha llegado.
- **Sucesores**: los estados a los que se llega con una acción.
- **Solución**: una secuencia de acciones hasta la meta. **Óptima**: la de menor coste, que no siempre es la de menos pasos.
- **Espacio de estados**: todos los alcanzables desde el inicial. Se ve como un grafo.
- **Abstraer**: quitar del estado lo que no cambia la solución. Si falta algo, sale mal; si sobra, se dispara el número de estados.

## Buscar

1. Saca un nodo de la **frontera**.
2. Si es la meta, termina.
3. Si no, lo expande y mete sus sucesores, menos los ya explorados.

- **Nodo**: una forma de llegar a un estado, con su padre, su coste y su profundidad. Un estado puede salir en varios nodos.
- Si la frontera se vacía, no hay solución.
- Sin guardar los **explorados**, el árbol puede ser infinito.

## Cuánto crece

Con $b$ hijos por nodo, en el nivel $d$ hay $b^d$ nodos, y hasta él, $\dfrac{b^{d+1} - 1}{b - 1}$. Casi todos están en el último nivel.
