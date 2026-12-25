---
slug: "2021-10-26-eta-prediction"
title: "ETA Prediction with Graph Neural Networks in Google Maps"
authors:
  - "Austin Derrow-Pinion"
  - "Jennifer She"
  - "David Wong"
  - "Oliver Lange"
  - "Todd Hester"
  - "Luis Perez"
  - "Marc Nunkesser"
  - "Seongjae Lee"
  - "Xueying Guo"
  - "Brett Wiltshire"
  - "Peter W. Battaglia"
  - "Vishal Gupta"
  - "Ang Li"
  - "Zhongwen Xu"
  - "Alvaro Sanchez-Gonzalez"
  - "Yujia Li"
  - "Petar Veličković"
etAl: false
date: 2021-10-26
venue: "CIKM 2021"
venueFull: "Proceedings of the 30th ACM International Conference on Information & Knowledge Management (CIKM)"
venueType: "conference"
featured: true
impactNote: "Deployed globally in Google Maps with the Maps team (team result: 13.5% reduction in the partner's key metric at first launch and 10%+ reduction at global rollout across about 100 regions; DeepMind public figure: up to 50% better real-time arrival-time accuracy in major cities)."
tags:
  - "Graph Neural Networks"
  - "Production ML"
  - "Spatiotemporal Modeling"
excerpt: "Co-authored CIKM 2021 paper presenting a graph neural network estimator over road-network supersegments—trained with MetaGradients schedules—to model spatiotemporal traffic dynamics for travel-time prediction in Google Maps."
paperUrl: "https://dl.acm.org/doi/abs/10.1145/3459637.3481916"
pdfUrl: "/files/eta-prediction.pdf"
dblpUrl: "https://dblp.org/rec/conf/cikm/Derrow-PinionSW21"
doi: "10.1145/3459637.3481916"
arxivId: "2108.11482"
citation: "Austin Derrow-Pinion, Jennifer She, David Wong, Oliver Lange, Todd Hester, Luis Perez, Marc Nunkesser, Seongjae Lee, Xueying Guo, Brett Wiltshire, Peter W. Battaglia, Vishal Gupta, Ang Li, Zhongwen Xu, Alvaro Sanchez-Gonzalez, Yujia Li, Petar Veličković. ETA Prediction with Graph Neural Networks in Google Maps. CIKM, 2021. https://doi.org/10.1145/3459637.3481916"
bibtexKey: "derrow2021eta"
bibtex: |
  @inproceedings{derrow2021eta,
    title={ETA Prediction with Graph Neural Networks in Google Maps},
    author={Derrow-Pinion, Austin and She, Jennifer and Wong, David and Lange, Oliver and Hester, Todd and Perez, Luis and Nunkesser, Marc and Lee, Seongjae and Guo, Xueying and Wiltshire, Brett and Battaglia, Peter W. and Gupta, Vishal and Li, Ang and Xu, Zhongwen and Sanchez-Gonzalez, Alvaro and Li, Yujia and Veličković, Petar},
    booktitle={Proceedings of the 30th ACM International Conference on Information \& Knowledge Management (CIKM)},
    pages={3767--3776},
    year={2021},
    doi={10.1145/3459637.3481916}
  }
---

Travel-time prediction constitutes a task of high importance in transportation networks, with web mapping services like Google Maps regularly serving vast quantities of travel time queries from users and enterprises alike. Further, such a task requires accounting for complex spatiotemporal interactions (modelling both the topological properties of the road network and anticipating events—such as rush hours—that may occur in the future). Hence, it is an ideal target for graph representation learning at scale.

Here we present a graph neural network estimator for estimated time of arrival (ETA) which we have deployed in production at Google Maps. While our main architecture consists of standard GNN building blocks, we further detail the usage of training schedule methods such as MetaGradients in order to make our model robust and production-ready.

We also provide prescriptive studies: ablating on various architectural decisions and training regimes, and qualitative analyses on real-world situations where our model provides a competitive edge. Our GNN proved powerful when deployed, significantly reducing negative ETA outcomes in several regions compared to the previous production baseline (40+% in cities like Sydney).
