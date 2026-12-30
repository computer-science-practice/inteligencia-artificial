---
title: 'Tema 23. Aprendizaje por refuerzo'
description: Resumen del tema 23 de Inteligencia Artificial para repasar.
sidebar:
  label: '23. Aprendizaje por refuerzo'
  order: 23
---

**Aprendizaje por refuerzo**: el agente está en un estado, hace una acción, recibe una recompensa y pasa a otro estado. Busca la **política** con más recompensa total.

**Recompensa descontada**: $G = r_1 + γ r_2 + γ^2 r_3 + …$

**Bellman**: $V(s) = \max_a (r + γ V(s'))$; con azar, la media según $P(s' \mid s, a)$. Un estado final vale $0$.

**$Q(s, a)$**: lo que se consigue haciendo $a$ en $s$ y después lo mejor. $V(s) = \max_a Q(s, a)$.

**Q-learning**: $Q(s, a) \leftarrow Q(s, a) + α (r + γ \max_{a'} Q(s', a') - Q(s, a))$. No necesita conocer el mundo.

**ε-voraz**: con probabilidad $ε$, al azar; si no, la mejor.

**Recompensa**: el agente busca lo que se premia, no lo que se quería.

**Q-learning profundo**: una red en lugar de la tabla.
