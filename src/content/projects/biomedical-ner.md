---
title: Biomedical entity recognition
summary: My thesis on training models to tag entities in gut-brain papers.
cover: ./biomedical-ner.svg
order: 2
color: '#a6afa4'
ending: '[F]ound in text'
menu: Biomedical entities
stack: [Python, PyTorch, GLiNER, Qwen3, DeepSeek]
results:
  caption: F1 score by entity type, where 1 is perfect
  before: Baseline
  after: With synonyms
  rows:
    - { label: Gene, before: 0.29, after: 0.43 }
    - { label: Bacteria, before: 0.73, after: 0.77 }
    - { label: Biomedical technique, before: 0.60, after: 0.65 }
    - { label: Food, before: 0.51, after: 0.45 }
    - { label: Dietary supplement, before: 0.70, after: 0.63 }
links:
  - label: Thesis code
    href: https://github.com/miguel-estudante/masters-thesis
  - label: Shared task code
    href: https://github.com/miguel-estudante/GutBrainIE-2026
---

Research on the link between the gut and the brain is spread over a large number of papers. Before a computer can connect their findings, it has to recognise what each one mentions: bacteria, genes, foods, drugs, diseases. My Master's thesis at NOVA FCT was on training models to do that.

I worked on GutBrainIE 2026, a shared task where teams tag 13 types of entity in PubMed titles and abstracts. I took part with the NOVALINCS team.

## The problem

I fine-tuned NuNerZero, a GLiNER model, starting from the code the organisers provide. It did well on common types such as humans and microbiomes, and poorly on rare ones. Genes and foods appear far less often in the annotated data, so the model has few examples to learn from.

## Making more training data

I tried two ways of adding examples:

- **Changing existing abstracts.** Some words are replaced with synonyms from WordNet, or with words that have similar embeddings.
- **Writing new ones.** A language model gets a few annotated abstracts as examples and writes a new one with the entities already tagged. I generated 1,200 with Qwen3-14B running locally and another 1,200 with DeepSeek, and filtered out the Qwen abstracts with broken tags.

## Results

Adding the synonym version of the data helped some types and hurt others.
