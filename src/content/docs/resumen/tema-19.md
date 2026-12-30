---
title: 'Tema 19. Vecinos más cercanos y árboles de decisión'
description: Resumen del tema 19 de Inteligencia Artificial para repasar.
sidebar:
  label: '19. Vecinos más cercanos y árboles de decisión'
  order: 19
---

**$k$ vecinos más cercanos**: medir la distancia a todos, elegir los $k$ más cercanos y votar. $k$ pequeño, sobreajuste; grande, subajuste. Se elige con validación.

**Distancias**: euclídea $\sqrt{\sum (x_i - y_i)^2}$; Manhattan $\sum |x_i - y_i|$; Hamming, en cuántos atributos difieren.

**Normalizar**: $x' = \dfrac{x - \text{mínimo}}{\text{máximo} - \text{mínimo}}$.

**Árbol de decisión**: nodos que preguntan, ramas con respuestas, hojas con clases.

**Entropía**: $H = -\sum p_i \log_2 p_i$. Un grupo puro, $0$; mitad y mitad, $1$.

**Ganancia**: $H$ del grupo menos la media de $H$ en las partes, según su tamaño.

**ID3**: hoja si hay una sola clase; si no, el atributo con más ganancia, y se repite en cada parte.

**Contra el sobreajuste**: altura máxima, mínimo de ejemplos por hoja o podar.
