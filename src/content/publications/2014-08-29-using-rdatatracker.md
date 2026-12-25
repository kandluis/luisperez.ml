---
slug: "2014-08-29-using-rdatatracker"
title: "Using RDataTracker"
authors:
  - "Emery R. Boose"
  - "Barbara S. Lerner"
  - "Luis A. Perez"
etAl: false
date: 2014-08-29
venue: "Pre-print"
venueFull: "Harvard Forest Technical Pre-print"
venueType: "preprint"
featured: false
impactNote: "Foundational documentation and design of the RDataTracker provenance library for R."
tags:
  - "Data Provenance"
  - "R"
  - "Reproducibility"
excerpt: "RDataTracker is a library of R functions that collects data provenance as a Data Derivation Graph (DDG) when executing R scripts or interactive console sessions."
paperUrl: "https://end-to-end-provenance.github.io/"
codeUrl: "https://github.com/End-to-end-provenance/RDataTracker"
citation: "E. R. Boose, B. S. Lerner, L. A. Perez. Using RDataTracker. Harvard Forest, 2014."
bibtexKey: "boose2014rdatatracker"
bibtex: |
  @techreport{boose2014rdatatracker,
    title={Using RDataTracker},
    author={Boose, Emery R. and Lerner, Barbara S. and Perez, Luis A.},
    institution={Harvard Forest},
    year={2014}
  }
---

RDataTracker is a library of R functions that collects data provenance in the form of a Data Derivation Graph (DDG) when executing an R script or working in the R console.

The DDG is saved as a structured text file (`ddg.txt`) in a dedicated DDG directory, where it can be viewed, stored, and queried using a companion tool, **DDG Explorer**.

*See also the accompanying 2014 Harvard Forest REU Symposium abstract, [Accessible and Efficient Data Provenance in the R Scripting Environment](https://harvardforest2.fas.harvard.edu/asp/hf/php/reu/reu_abstract_view.php?id=3059), and the [End-to-End Provenance project](https://end-to-end-provenance.github.io/).*
