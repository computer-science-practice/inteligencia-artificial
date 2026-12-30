---
title: 'Topic 6. Local search and genetic algorithms'
description: Summary of Artificial Intelligence topic 6 for revision.
sidebar:
  label: '6. Local search and genetic algorithms'
  order: 6
---

**Local search** is used when the solution matters and not the path. It keeps one state and replaces it with a **neighbour**. Little memory, with no guarantee of giving the best.

| | How it chooses the next one | If it is worse |
|---|---|---|
| **Hill climbing** | the best neighbour | it stops |
| **Simulated annealing** | a random neighbour | it accepts it with probability $e^{\Delta / T}$ |
| **Tabu search** | the best neighbour not in the tabu list | it accepts it |

- **Local maximum**: better than its neighbours, but not the best of all. **Plateau**: equal neighbours.
- **Random restart**: repeat from other places; $\dfrac{1}{p}$ attempts on average.
- High temperature: it explores. Low temperature: it only improves.

## Genetic algorithms

Population → **fitness** → **selection** → **crossover** → **mutation** → new generation.

- Roulette wheel: $p_i = \dfrac{a_i}{a_1 + \cdots + a_n}$. Tournament: the best of a few picked at random.
- One-point crossover: cut at the same place and swap the ends.
- **Elitism**: the best one goes on to the next generation.
