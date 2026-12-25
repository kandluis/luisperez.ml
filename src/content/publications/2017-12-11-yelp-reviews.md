---
slug: "2017-12-11-yelp-reviews"
title: "Predicting Yelp Star Reviews Based on Network Structure with Deep Learning"
authors:
  - "Luis Perez"
etAl: false
date: 2017-12-11
venue: "arXiv"
venueFull: "arXiv preprint arXiv:1712.04350"
venueType: "preprint"
featured: false
impactNote: "Combines user-business graph structure with multimodal business/user features for temporal review prediction."
tags:
  - "Graph Neural Networks"
  - "Deep Learning"
  - "Recommendation Systems"
excerpt: "Combines deep learning over node-level user and business features with global review-network structure to predict Yelp star ratings under temporal splits."
paperUrl: "https://arxiv.org/abs/1712.04350"
pdfUrl: "https://arxiv.org/pdf/1712.04350"
codeUrl: "https://github.com/kandluis/yelp-star-reviews"
arxivId: "1712.04350"
citation: "L. Perez. Predicting Yelp Star Reviews Based on Network Structure with Deep Learning. arXiv preprint arXiv:1712.04350, 2017."
bibtexKey: "perez2017yelp"
bibtex: |
  @article{perez2017yelp,
    title={Predicting Yelp Star Reviews Based on Network Structure with Deep Learning},
    author={Perez, Luis},
    journal={arXiv preprint arXiv:1712.04350},
    year={2017}
  }
---

In this paper, we tackle the real-world problem of predicting Yelp star-review ratings based on business features (such as images and descriptions), user features (average previous ratings), and—of particular interest—network properties (which businesses a user has rated before).

We compare multiple models on different sets of features, from simple linear regression on network features only to deep learning models on both network and item features. We demonstrate that taking a mixed approach combining both node-level features and network information can effectively predict Yelp-review star ratings. We evaluate on the Yelp dataset by splitting data along the time dimension (as would naturally occur in the real world) and comparing our model against baselines that do not leverage both network structure and deep learning.
