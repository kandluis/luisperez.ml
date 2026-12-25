---
slug: "2022-12-01-making-provenance-work-for-you"
title: "Making Provenance Work for You"
authors:
  - "Barbara Lerner"
  - "Emery Boose"
  - "Orenna Brand"
  - "Aaron M. Ellison"
  - "Elizabeth Fong"
  - "Matthew Lau"
  - "Khanh Ngo"
  - "Thomas Pasquier"
  - "Luis A. Perez"
  - "Margo Seltzer"
  - "Rose Sheehan"
  - "Joseph Wonsil"
etAl: false
date: 2022-12-31
venue: "The R Journal"
venueFull: "The R Journal, Vol. 14, No. 4, pp. 141–159 (December 2022)"
venueType: "journal"
featured: false
impactNote: "Peer-reviewed R Journal paper presenting the End-to-End Provenance tools (E2ETools / rdtLite) for reproducible R data analyses."
tags:
  - "Data Provenance"
  - "R"
  - "Reproducibility"
excerpt: "Co-authored peer-reviewed R Journal paper introducing the End-to-End Provenance tools (E2ETools), which collect and analyze data provenance from R scripts to support reproducibility, debugging, and comparison across repeated executions."
paperUrl: "https://journal.r-project.org/articles/RJ-2023-003/"
pdfUrl: "https://journal.r-project.org/articles/RJ-2023-003/RJ-2023-003.pdf"
codeUrl: "https://github.com/End-to-end-provenance/rdtLite"
dblpUrl: "https://dblp.org/rec/journals/rjour/LernerBBEFLNPPSSW23"
doi: "10.32614/RJ-2023-003"
citation: "Barbara Lerner, Emery Boose, Orenna Brand, Aaron M. Ellison, Elizabeth Fong, Matthew Lau, Khanh Ngo, Thomas Pasquier, Luis A. Perez, Margo Seltzer, Rose Sheehan, Joseph Wonsil. Making Provenance Work for You. The R Journal, 14(4):141–159, 2022. https://doi.org/10.32614/RJ-2023-003"
bibtexKey: "RJ-2023-003"
bibtex: |
  @article{RJ-2023-003,
    author = {Lerner, Barbara and Boose, Emery and Brand, Orenna and Ellison, Aaron M. and Fong, Elizabeth and Lau, Matthew and Ngo, Khanh and Pasquier, Thomas and Perez, Luis A. and Seltzer, Margo and Sheehan, Rose and Wonsil, Joseph},
    title = {Making Provenance Work for You},
    journal = {The R Journal},
    year = {2022},
    note = {https://doi.org/10.32614/RJ-2023-003},
    doi = {10.32614/RJ-2023-003},
    volume = {14},
    number = {4},
    issn = {2073-4859},
    pages = {141--159}
  }
---

To be useful, scientific results must be reproducible and trustworthy. Data provenance—the history of data and how it was computed—underlies reproducibility of, and trust in, data analyses. Our work focuses on collecting data provenance from R scripts and providing tools that use the provenance to increase the reproducibility of and trust in analyses done in R.

Specifically, our "End-to-end provenance tools" ("E2ETools") use data provenance to: document the computing environment and inputs and outputs of a script's execution; support script debugging and exploration; and explain differences in behavior across repeated executions of the same script. Use of these tools can help both the original author and later users of a script reproduce and trust its results.

*The open-source provenance collector [`rdtLite`](https://cran.r-project.org/web/packages/rdtLite/index.html) is published on CRAN and maintained as part of the [End-to-End Provenance project](https://end-to-end-provenance.github.io/).*
