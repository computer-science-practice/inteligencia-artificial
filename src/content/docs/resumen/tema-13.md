---
title: 'Tema 13. Marcos'
description: Resumen del tema 13 de Inteligencia Artificial para repasar.
sidebar:
  label: '13. Marcos'
  order: 13
---

**Marco**: ficha de una clase o de un individuo, con ranuras. **Facetas**: valor, defecto, tipo, valores permitidos, cuántos.

**Procedimientos asociados**: *si se necesita* (calcula al pedir), *si se añade* (comprueba o avisa al escribir), *si se quita*.

## Orden de precedencia

1. El propio marco.
2. Cada vez, uno con **todos** los de debajo ya escritos; si hay varios, el que esté justo encima del último escrito (el primero de su lista).

El valor es el del primer marco de la lista que lo tenga.

**Conflicto**: valores distintos en dos marcos y ninguno está por debajo del otro. Arreglo: escribir el valor en el marco que los junta.

**Guion**: marco de una situación, con escenas en orden. Permite suponer lo que no se cuenta.
