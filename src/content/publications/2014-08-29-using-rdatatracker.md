---
slug: "2014-08-29-using-rdatatracker"
title: "Using RDataTracker"
authors:
  - "Emery R. Boose"
  - "Harvard Forest"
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
codeUrl: "https://github.com/End-to-end-provenance/RDataTracker"
citation: "E. R. Boose, H. Forest, B. S. Lerner, L. A. Perez. Using RDataTracker. 2014."
bibtexKey: "boose2014rdatatracker"
bibtex: |
  @techreport{boose2014rdatatracker,
    title={Using RDataTracker},
    author={Boose, Emery R. and Forest, Harvard and Lerner, Barbara S. and Perez, Luis A.},
    year={2014}
  }
---

RDataTracker is a library of R functions that collects data provenance in the form of a Data Derivation Graph (DDG) when executing an R script or working in the R console.

The DDG is saved as a structured text file (`ddg.txt`) in a dedicated DDG directory, where it can be viewed, stored, and queried using a companion tool, **DDG Explorer**.
