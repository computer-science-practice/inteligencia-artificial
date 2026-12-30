---
title: 'Topic 12. Rule-based systems'
description: Summary of Artificial Intelligence topic 12 for revision.
sidebar:
  label: '12. Rule-based systems'
  order: 12
---

**Rule**: if conditions, then conclusion. **System**: rule base + working memory (facts) + inference engine.

| | Leaves from | Each step | Ends |
|---|---|---|---|
| **Forwards** | the facts | uses a rule whose conditions hold and adds its conclusion | nothing new to add |
| **Backwards** | the goal | finds a rule that concludes it and takes its conditions as goals | everything is in memory, or no rule is left |

**Conflict set**: the rules that can be used. One is chosen by order, priority, specificity (most conditions) or recency (newest fact).

**Explanation**: *how* (rules used) and *why* something is asked (rule being tried).

## Certainty factors

- "And": the lowest.
- Rule: certainty of the conditions · certainty of the rule.
- Two rules with the same conclusion: $a + b · (1 - a)$.

**Expert system**: specialists' knowledge in rules. Hard: getting it out and maintaining it. Verify: well made. Validate: it is right.
