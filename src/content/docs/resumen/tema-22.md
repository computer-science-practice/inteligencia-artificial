---
title: 'Tema 22. Agrupamiento'
description: Resumen del tema 22 de Inteligencia Artificial para repasar.
sidebar:
  label: '22. Agrupamiento'
  order: 22
---

**Agrupamiento**: repartir ejemplos sin etiqueta en grupos parecidos. Es aprendizaje no supervisado.

**k-medias**: repartir cada ejemplo al centro más cercano y mover cada centro a la media de su grupo, hasta que nadie cambie.

**Inercia**: suma de los cuadrados de las distancias al centro. Nunca sube, pero puede quedarse en un mínimo local: se prueba con varios comienzos.

**Elegir $k$**: método del codo o silueta media más alta, $s = \dfrac{b - a}{\max(a, b)}$.

**c-medias difuso**: pertenencias que suman $1$; con $m = 2$, $u_i = \dfrac{1/d_i^2}{\sum_j 1/d_j^2}$.

**Jerárquico**: unir siempre los dos grupos más cercanos (enlace simple, completo o medio). El dendrograma se corta donde interese.

**Por densidad**: grupos de cualquier forma, con ejemplos que se quedan fuera como ruido.
