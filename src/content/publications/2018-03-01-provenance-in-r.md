---
slug: "2018-03-01-provenance-in-r"
title: "Using Introspection to Collect Provenance in R"
authors:
  - "Barbara Lerner"
  - "Emery Boose"
  - "Luis Perez"
etAl: false
date: 2018-03-01
venue: "MDPI Informatics"
venueFull: "Informatics, Vol. 5, No. 1, Article 12 (MDPI)"
venueType: "journal"
featured: false
impactNote: "Peer-reviewed journal paper on RDataTracker's AST/introspection provenance capture for scientific reproducibility."
tags:
  - "Data Provenance"
  - "Programming Languages"
  - "Reproducibility"
excerpt: "Details how RDataTracker uses R introspection and statement parsing to capture fine-grained execution traces as Data Derivation Graphs for reproducible science."
paperUrl: "https://www.mdpi.com/2227-9709/5/1/12"
pdfUrl: "/files/provenance-in-r.pdf"
codeUrl: "https://github.com/End-to-end-provenance/RDataTracker"
dblpUrl: "https://dblp.org/rec/journals/informatics/LernerBP18"
doi: "10.3390/informatics5010012"
citation: "Lerner, B.; Boose, E.; Perez, L. Using Introspection to Collect Provenance in R. Informatics 2018, 5, 12. https://doi.org/10.3390/informatics5010012"
bibtexKey: "lerner2018provenance"
bibtex: |
  @article{lerner2018provenance,
    title={Using Introspection to Collect Provenance in R},
    author={Lerner, Barbara and Boose, Emery and Perez, Luis},
    journal={Informatics},
    volume={5},
    number={1},
    pages={12},
    year={2018},
    publisher={MDPI},
    doi={10.3390/informatics5010012}
  }
---

Data provenance is the history of an item of data from the point of its creation to its present state. It can support science by improving understanding of and confidence in data. [RDataTracker](https://github.com/End-to-end-provenance/RDataTracker) is an R package that collects data provenance from R scripts.

In addition to details on inputs, outputs, and the computing environment collected by most provenance tools, RDataTracker also records a detailed execution trace and intermediate data values. It does this using R’s powerful introspection functions and by parsing R statements prior to sending them to the interpreter so it knows what provenance to collect. The provenance is stored in a specialized graph structure called a Data Derivation Graph, which makes it possible to determine exactly how an output value is computed or how an input value is used. In this paper, we provide details about the provenance RDataTracker collects, the mechanisms used to collect it, and how this rich source of information supports program understanding and scientific reproducibility.
