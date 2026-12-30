---
title: 'Tema 12. Sistemas de reglas'
description: Resumen del tema 12 de Inteligencia Artificial para repasar.
sidebar:
  label: '12. Sistemas de reglas'
  order: 12
---

**Regla**: si condiciones, entonces conclusión. **Sistema**: base de reglas + memoria de trabajo (hechos) + motor de inferencia.

| | Sale de | Cada paso | Termina |
|---|---|---|---|
| **Hacia delante** | los hechos | usa una regla cuyas condiciones se cumplen y añade su conclusión | nada nuevo que añadir |
| **Hacia atrás** | la meta | busca una regla que la concluya y toma sus condiciones como metas | todo está en la memoria, o no queda regla |

**Conjunto conflicto**: las reglas que se pueden usar. Se elige por orden, prioridad, especificidad (más condiciones) o actualidad (hecho más nuevo).

**Explicación**: *cómo* (reglas usadas) y *por qué* se pregunta (regla que se intenta).

## Factores de certeza

- "Y": la menor.
- Regla: certeza de las condiciones · certeza de la regla.
- Dos reglas con la misma conclusión: $a + b · (1 - a)$.

**Sistema experto**: el saber de especialistas en reglas. Difícil: sacarlo y mantenerlo. Verificar: bien hecho. Validar: acierta.
