---
title: 'Tema 9. Problemas con restricciones'
description: Resumen del tema 9 de Inteligencia Artificial para repasar.
sidebar:
  label: '9. Problemas con restricciones'
  order: 9
---

**CSP**: variables, un dominio para cada una y restricciones. **Solución**: asignación completa que no rompe ninguna.

**Grafo de restricciones**: un vértice por variable y una arista por cada pareja con restricción.

## Construir

| Técnica | Qué hace |
|---|---|
| **Vuelta atrás** | una variable cada vez; si no queda valor, se vuelve a la anterior |
| **Hacia delante** | al dar un valor, quita los que chocan en las vecinas; si una queda vacía, se descarta |
| **AC-3** | quita de `X` los valores sin pareja en `Y`; si `X` cambia, vuelve a mirar sus otras vecinas |

- **Variable**: la de menos valores; si empatan, la de más vecinas sin valor.
- **Valor**: el que menos quita a las vecinas.
- Tras AC-3: algún dominio vacío → sin solución; todos con uno → resuelto; si no, hay que buscar.

## Arreglar

**Mínimos conflictos**: de una asignación completa, se cambia una variable en conflicto al valor que menos rompe. No demuestra que no haya solución.
