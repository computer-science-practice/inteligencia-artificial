# Artificial Intelligence

The Artificial Intelligence course of **Computer Science Practice**, a project with study material
for the Computer Engineering degree. It explains how a program searches, reasons and learns, from
the classic methods to language models. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/inteligencia-artificial/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with step-by-step algorithms and Python code. |
| Concepts | One card per idea or method. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Between 60 and 100 per topic, at three levels, with hints and instant marking, and an exam per topic. You follow algorithms in a table, fill in game trees and do calculations. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Projects | Four half-written Python programs to download, with their tests and a solution. |
| Python if you can already program | Just enough to read the examples. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-five topics in six blocks:

**What AI is**

1. [History, approaches and agents](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-1/)

**Searching for solutions**

2. [Stating a problem: states and actions](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-2/)
3. [Breadth-first, depth-first and uniform-cost search](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-3/)
4. [Heuristics: greedy search and A*](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-4/)
5. [When a heuristic is good](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-5/)
6. [Local search and genetic algorithms](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-6/)
7. [Games: minimax](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-7/)
8. [Alpha-beta pruning and games of chance](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-8/)
9. [Constraint satisfaction problems](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-9/)
10. [Planning](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-10/)

**Representing knowledge**

11. [Logic, semantic networks and ontologies](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-11/)
12. [Rule-based systems](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-12/)
13. [Frames](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-13/)
14. [Reasoning with cases and with models](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-14/)

**Reasoning under uncertainty**

15. [Probability and Bayesian networks](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-15/)
16. [Fuzzy sets](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-16/)
17. [Fuzzy systems](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-17/)

**Learning from data**

18. [Types of learning and how to evaluate them](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-18/)
19. [Nearest neighbours and decision trees](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-19/)
20. [The perceptron and support vector machines](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-20/)
21. [Neural networks and deep learning](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-21/)
22. [Clustering](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-22/)
23. [Reinforcement learning](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-23/)

**AI today**

24. [Generative AI and language models](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-24/)
25. [Bias, ethics and law](https://computer-science-practice.github.io/inteligencia-artificial/en/temario/tema-25/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
src/content/diagramas/   ← figures of the lessons
astro.config.mjs         ← course configuration
```

Trees, boards, networks and step-by-step algorithms are drawn at build time, from the files in
`src/content/diagramas/` and from the exercises. The projects are in `public/en/proyectos/`. The
shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
