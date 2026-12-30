---
title: 'Topic 11. Logic, semantic networks and ontologies'
description: Summary of Artificial Intelligence topic 11 for revision.
sidebar:
  label: '11. Logic, semantic networks and ontologies'
  order: 11
---

**Knowledge representation** = notation + inference. **Knowledge base** (facts and general knowledge), kept separate from the **inference engine**.

| Notation | For | Against |
|---|---|---|
| **Logic** | precise, certain conclusions | slow, no exceptions |
| **Semantic network** | clear, inherits, admits exceptions | each arrow can be understood in several ways |
| **Ontology** | agreed meaning, can be shared | hard to agree on and to maintain |

- **Is a**: class → more general class. **Instance of**: individual → class.
- **Inheritance**: the closest value, going up from the node.
- **Triple**: (subject, relation, object). RDF writes them, OWL describes the vocabulary and SPARQL looks for them.
- Relations: **domain** and **range**, **inverse**, **transitive**; **disjoint** classes.
- What is not written: false in a **closed world**; unknown in an **open** one.
