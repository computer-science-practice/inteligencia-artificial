---
title: 'Tema 20. Perceptrón y máquinas de vectores de soporte'
description: Resumen del tema 20 de Inteligencia Artificial para repasar.
sidebar:
  label: '20. Perceptrón y máquinas de vectores de soporte'
  order: 20
---

**Perceptrón**: $z = \sum w_i x_i + b$; dice $1$ si $z > 0$ y $0$ si no. Su frontera es una recta (un hiperplano).

**Regla**: si falla, $w_i \leftarrow w_i + η (y - \hat{y}) x_i$ y $b \leftarrow b + η (y - \hat{y})$. Si los datos son **linealmente separables**, acaba; si no, no para.

**XOR** no es linealmente separable.

**Distancia a la frontera**: $\dfrac{|w · x + b|}{\sqrt{\sum w_i^2}}$.

**SVM**: la frontera de mayor **margen**. Solo depende de los **vectores de soporte**.

**Margen blando**: $C$ grande, pocos fallos y margen estrecho; $C$ pequeño, al revés.

**Núcleos**: lineal $x · y$; polinómico $(x · y + 1)^d$; gaussiano $e^{-γ d(x, y)^2}$.
