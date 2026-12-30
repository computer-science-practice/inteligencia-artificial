---
title: 'Tema 15. Probabilidad y redes bayesianas'
description: Resumen del tema 15 de Inteligencia Artificial para repasar.
sidebar:
  label: '15. Probabilidad y redes bayesianas'
  order: 15
---

**Bayes**: $P(H \mid E) = \dfrac{P(H) · P(E \mid H)}{P(H) · P(E \mid H) + P(¬H) · P(E \mid ¬H)}$

**Bayes ingenuo**: a priori por la probabilidad de cada pista; gana la mayor. Supone que las pistas no dependen entre sí.

**Red bayesiana**: grafo dirigido sin ciclos, con una tabla por nodo según sus padres ($2^k$ números con $k$ padres).

**Combinación completa**: el producto de las probabilidades de cada nodo.

## Inferir

1. Fijar lo que se sabe.
2. Multiplicar en cada combinación de lo que no se sabe.
3. Sumar lo que cumple la pregunta y dividir entre todo.

| | Sin saber la del medio | Sabiéndola |
|---|---|---|
| Cadena y causa común | dependen | independientes |
| Efecto común | independientes | **dependen** (causas que compiten) |
