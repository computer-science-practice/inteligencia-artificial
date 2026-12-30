---
title: 'Tema 11. Lógica, redes semánticas y ontologías'
description: Resumen del tema 11 de Inteligencia Artificial para repasar.
sidebar:
  label: '11. Lógica, redes semánticas y ontologías'
  order: 11
---

**Representación del conocimiento** = notación + inferencia. **Base de conocimiento** (hechos y conocimiento general), separada del **motor de inferencia**.

| Notación | A favor | En contra |
|---|---|---|
| **Lógica** | precisa, conclusiones seguras | lenta, sin excepciones |
| **Red semántica** | clara, hereda, admite excepciones | cada flecha se puede entender de varias formas |
| **Ontología** | significado acordado, se comparte | cuesta ponerse de acuerdo y mantenerla |

- **Es un**: clase → clase más general. **Ejemplar de**: individuo → clase.
- **Herencia**: el valor más cercano, subiendo desde el nodo.
- **Tripleta**: (sujeto, relación, objeto). RDF las escribe, OWL describe el vocabulario y SPARQL las busca.
- Relaciones: **dominio** y **rango**, **inversa**, **transitiva**; clases **disjuntas**.
- Lo no escrito: falso en un **mundo cerrado**; desconocido en uno **abierto**.
