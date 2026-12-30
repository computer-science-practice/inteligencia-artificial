# Inteligencia Artificial

Asignatura de Inteligencia Artificial de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Explica cómo busca, razona y aprende un programa,
de los métodos clásicos a los modelos de lenguaje. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/inteligencia-artificial/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con algoritmos paso a paso y código en Python. |
| Conceptos | Una ficha por idea o método. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Entre 60 y 100 por tema, de tres niveles, con pistas y corrección al momento, y un examen por tema. Se siguen algoritmos en una tabla, se rellenan árboles de juego y se hacen cálculos. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Proyectos | Cuatro programas de Python a medias para descargar, con sus pruebas y una solución. |
| Python si ya sabes programar | Lo justo para leer los ejemplos. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veinticinco temas en seis bloques:

**Qué es la IA**

1. [Historia, enfoques y agentes](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-1/)

**Buscar soluciones**

2. [Formular un problema: estados y acciones](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-2/)
3. [Búsqueda en anchura, en profundidad y de coste uniforme](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-3/)
4. [Heurísticas: búsqueda voraz y A*](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-4/)
5. [Cuándo es buena una heurística](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-5/)
6. [Búsqueda local y algoritmos genéticos](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-6/)
7. [Juegos: minimax](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-7/)
8. [Poda alfa-beta y juegos con azar](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-8/)
9. [Problemas con restricciones](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-9/)
10. [Planificación](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-10/)

**Representar lo que se sabe**

11. [Lógica, redes semánticas y ontologías](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-11/)
12. [Sistemas de reglas](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-12/)
13. [Marcos](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-13/)
14. [Razonar con casos y con modelos](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-14/)

**Razonar con dudas**

15. [Probabilidad y redes bayesianas](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-15/)
16. [Conjuntos difusos](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-16/)
17. [Sistemas difusos](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-17/)

**Aprender de los datos**

18. [Tipos de aprendizaje y cómo se evalúan](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-18/)
19. [Vecinos más cercanos y árboles de decisión](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-19/)
20. [Perceptrón y máquinas de vectores de soporte](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-20/)
21. [Redes neuronales y aprendizaje profundo](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-21/)
22. [Agrupamiento](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-22/)
23. [Aprendizaje por refuerzo](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-23/)

**La IA hoy**

24. [IA generativa y modelos de lenguaje](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-24/)
25. [Sesgos, ética y leyes](https://computer-science-practice.github.io/inteligencia-artificial/temario/tema-25/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
src/content/diagramas/   ← figuras del temario
astro.config.mjs         ← configuración de la asignatura
```

Los árboles, los tableros, las redes y los algoritmos por pasos se dibujan al compilar, a partir de
los archivos de `src/content/diagramas/` y de los ejercicios. Los proyectos están en
`public/proyectos/`. La configuración común, el encabezado, el pie y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
