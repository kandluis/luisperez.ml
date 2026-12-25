---
slug: "2021-02-21-code-generation"
title: "Automatic Code Generation using Pre-Trained Language Models"
authors:
  - "Luis Perez"
  - "Lizi Ottens"
  - "Sudharshan Viswanathan"
etAl: false
date: 2021-02-21
venue: "arXiv"
venueFull: "arXiv preprint arXiv:2102.10535"
venueType: "preprint"
featured: true
impactNote: "Early fine-tuned pre-trained LM study for Python code synthesis (+46% BLEU over seq2seq baseline)."
tags:
  - "Large Language Models"
  - "Code Generation"
  - "NLP"
excerpt: "Proposes an end-to-end Python code generation model built on top of pre-trained language models, achieving a 46% BLEU improvement over a sequence-to-sequence baseline."
paperUrl: "https://arxiv.org/abs/2102.10535"
pdfUrl: "/files/2102.10535.pdf"
codeUrl: "https://github.com/kandluis/code-gen"
arxivId: "2102.10535"
citation: "Luis Perez, Lizi Ottens, Sudharshan Viswanathan. Automatic Code Generation using Pre-Trained Language Models. arXiv preprint arXiv:2102.10535, 2021."
bibtexKey: "perez2021codegeneration"
bibtex: |
  @article{perez2021codegeneration,
    title={Automatic Code Generation using Pre-Trained Language Models},
    author={Perez, Luis and Ottens, Lizi and Viswanathan, Sudharshan},
    journal={arXiv preprint arXiv:2102.10535},
    year={2021}
  }
---

Recent advancements in natural language processing have led to near-human performance in multiple natural language tasks. In this paper, we seek to understand whether similar techniques can be applied to a highly structured environment with strict syntax rules.

Specifically, we propose an end-to-end machine learning model for code generation in the Python language built on top of pre-trained language models. We demonstrate that a fine-tuned model can perform well in code generation tasks, achieving a BLEU score of 0.22—an improvement of 46% over a reasonable sequence-to-sequence baseline. All results and related code used for training and data processing are available on GitHub.

*Originally developed as a Stanford CS230 (Spring 2020) project ([CS230 project report](https://cs230.stanford.edu/projects_spring_2020/reports/38907662.pdf)); source code and experiments are available on [GitHub](https://github.com/kandluis/code-gen).*
