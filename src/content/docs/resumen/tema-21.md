---
title: 'Tema 21. Redes neuronales y aprendizaje profundo'
description: Resumen del tema 21 de Inteligencia Artificial para repasar.
sidebar:
  label: '21. Redes neuronales y aprendizaje profundo'
  order: 21
---

**Red neuronal**: capas de entrada, ocultas y salida. Parámetros entre capas de $n$ y $m$: $(n + 1) · m$.

**Activación**: escalón; sigmoide $\dfrac{1}{1 + e^{-z}}$; tangente hiperbólica; ReLU $\max(0, z)$. Sin ella, muchas capas valen lo mismo que una.

**Softmax**: $p_i = e^{z_i} / \sum_j e^{z_j}$, para varias clases.

**Pérdida**: $\tfrac{1}{2}(\hat{y} - y)^2$ o entropía cruzada, $-\ln p$.

**Descenso de gradiente**: $w \leftarrow w - η \, ∂E/∂w$.

**Retropropagación**: en la salida, $δ = (\hat{y} - y) f'(z)$; en una oculta, $δ_j = (\sum_k δ_k w_{jk}) f'(z_j)$; cada peso cambia en $-η δ · \text{entrada}$. Sigmoide: $f' = s(1 - s)$.

**Época**: una vuelta a los datos, con $\lceil N / B \rceil$ correcciones.

**Contra el sobreajuste**: más datos, parada temprana y abandono.

**Convolucional**: filtros pequeños que recorren la imagen; lado de la salida, $\lfloor (n - k)/s \rfloor + 1$.
