---
title: 'Tema 14. Razonar con casos y con modelos'
description: Resumen del tema 14 de Inteligencia Artificial para repasar.
sidebar:
  label: '14. Razonar con casos y con modelos'
  order: 14
---

**Casos**: recuperar → reutilizar (adaptar) → revisar → retener.

**Semejanza** (de 0 a 1): media con pesos. Palabra: $1$ si es igual, $0$ si no. Número: $1 - \dfrac{\text{diferencia}}{\text{rango}}$.

**Adaptar**: copiar, sustituir una parte, recalcular, repetir los pasos.

## Modelos

1. Predecir lo que debería salir.
2. Cada medida mala da un **grupo sospechoso**: las piezas de las que depende.
3. **Diagnóstico mínimo**: al menos una pieza de cada grupo, sin ninguna de sobra.
4. Medir donde se reparte a los sospechosos en dos mitades.

**Cualitativo**: $+$ y $+$ da $+$; $-$ y $-$ da $-$; $+$ y $-$ da **?**.

| Reglas | Casos | Modelos |
|---|---|---|
| alguien sabe explicarlo | ya se han resuelto muchos | se sabe cómo funciona |
