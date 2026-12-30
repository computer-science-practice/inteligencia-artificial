---
title: 'Topic 10. Planning'
description: Summary of Artificial Intelligence topic 10 for revision.
sidebar:
  label: '10. Planning'
  order: 10
---

**State**: the facts that are true; what is not written is false. **Goal**: facts that must hold. **Plan**: list of actions that leads to it.

**Action** (STRIPS): preconditions, what it adds and what it removes. The rest stays the same.

$$
\text{new state} = (\text{state} - \text{removes}) ∪ \text{adds}
$$

## Searching

| | Leaves from | Actions it tries | Ends |
|---|---|---|---|
| **Forwards** | the start | those that can be done | the state contains the goal |
| **Backwards** | the goal | those that achieve something and remove nothing needed | what is needed holds at the start |

$$
\text{needed} = (\text{goal} - \text{adds}) ∪ \text{preconditions}
$$

- **Delete relaxation**: actions that remove nothing. It is admissible.
- If two goals **get in each other's way**, their actions have to be mixed.
- **Partial order**: only what goes before what is fixed.

## Times

- **Earliest**: when the last of those before ends. **Latest**: from the end.
- **Slack** = latest − earliest. **Critical path**: the longest one; slack $0$.
