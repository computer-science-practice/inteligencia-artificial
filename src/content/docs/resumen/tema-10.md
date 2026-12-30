---
title: 'Tema 10. Planificación'
description: Resumen del tema 10 de Inteligencia Artificial para repasar.
sidebar:
  label: '10. Planificación'
  order: 10
---

**Estado**: los hechos que son verdad; lo no escrito es falso. **Meta**: hechos que tienen que cumplirse. **Plan**: lista de acciones que lleva hasta ella.

**Acción** (STRIPS): requisitos, lo que añade y lo que quita. Lo demás sigue igual.

$$
\text{estado nuevo} = (\text{estado} - \text{quita}) ∪ \text{añade}
$$

## Buscar

| | Sale de | Acciones que prueba | Termina |
|---|---|---|---|
| **Hacia delante** | el inicio | las que se pueden hacer | el estado contiene la meta |
| **Hacia atrás** | la meta | las que consiguen algo y no quitan nada de lo que falta | lo que falta se cumple al principio |

$$
\text{falta} = (\text{meta} - \text{añade}) ∪ \text{requisitos}
$$

- **Heurística sin borrar**: acciones que no quitan nada. Es admisible.
- Si dos metas se **estorban**, hay que mezclar sus acciones.
- **Orden parcial**: solo se fija qué va antes de qué.

## Tiempos

- **Más pronto**: cuando acaba la última de las de antes. **Más tarde**: desde el final.
- **Margen** = más tarde − más pronto. **Camino crítico**: el más largo; margen $0$.
