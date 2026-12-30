---
title: 'Topic 24. Generative AI and language models'
description: Summary of Artificial Intelligence topic 24 for revision.
sidebar:
  label: '24. Generative AI and language models'
  order: 24
---

**Language model**: it gives the probability of each next token, chooses one, adds it and repeats. The probability of a sentence is the product of those of its steps.

**Vectors**: similar words, similar vectors. $\cos(a, b) = \dfrac{a · b}{\lvert a \rvert \, \lvert b \rvert}$.

**Attention**: query times key → softmax → average of the values. **Transformer**: blocks of attention and neural network; it looks at all the tokens at once.

**Training**: pre-training (self-supervised) → fine-tuning (supervised) → preferences (reinforcement).

**Temperature**: low, almost always the most likely one; high, more variety and more mistakes.

**Hallucination**: it sounds good and is false, because it looks for what is likely. A good prompt, allowing "I do not know", **RAG** (finding the documents and answering with them), tools and checking all help.

**Diffusion**: starting with noise and cleaning it step by step.
