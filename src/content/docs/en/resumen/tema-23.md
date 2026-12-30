---
title: 'Topic 23. Reinforcement learning'
description: Summary of Artificial Intelligence topic 23 for revision.
sidebar:
  label: '23. Reinforcement learning'
  order: 23
---

**Reinforcement learning**: the agent is in a state, takes an action, receives a reward and moves to another state. It looks for the **policy** with the most total reward.

**Discounted reward**: $G = r_1 + γ r_2 + γ^2 r_3 + …$

**Bellman**: $V(s) = \max_a (r + γ V(s'))$; with chance, the average according to $P(s' \mid s, a)$. A final state is worth $0$.

**$Q(s, a)$**: what is obtained by doing $a$ in $s$ and then the best. $V(s) = \max_a Q(s, a)$.

**Q-learning**: $Q(s, a) \leftarrow Q(s, a) + α (r + γ \max_{a'} Q(s', a') - Q(s, a))$. It does not need to know the world.

**ε-greedy**: with probability $ε$, at random; otherwise, the best.

**Reward**: the agent seeks what is rewarded, not what was meant.

**Deep Q-learning**: a network instead of the table.
