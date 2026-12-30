---
title: 'Tema 24. IA generativa y modelos de lenguaje'
description: Resumen del tema 24 de Inteligencia Artificial para repasar.
sidebar:
  label: '24. IA generativa y modelos de lenguaje'
  order: 24
---

**Modelo de lenguaje**: da la probabilidad de cada token siguiente, elige uno, lo añade y repite. La probabilidad de una frase es el producto de las de sus pasos.

**Vectores**: palabras parecidas, vectores parecidos. $\cos(a, b) = \dfrac{a · b}{\lvert a \rvert \, \lvert b \rvert}$.

**Atención**: pregunta por clave → softmax → media de los valores. **Transformador**: bloques de atención y red neuronal; mira todos los tokens a la vez.

**Entrenamiento**: preentrenar (autosupervisado) → ajustar (supervisado) → preferencias (refuerzo).

**Temperatura**: baja, casi siempre el más probable; alta, más variedad y más errores.

**Alucinación**: suena bien y es falso, porque busca lo probable. Ayudan una buena instrucción, permitir "no lo sé", **RAG** (buscar los documentos y responder con ellos), las herramientas y comprobar.

**Difusión**: empezar con ruido y limpiarlo paso a paso.
