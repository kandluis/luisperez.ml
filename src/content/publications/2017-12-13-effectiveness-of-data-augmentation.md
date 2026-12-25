---
slug: "2017-12-13-effectiveness-of-data-augmentation"
title: "The Effectiveness of Data Augmentation in Image Classification using Deep Learning"
authors:
  - "Luis Perez"
  - "Jason Wang"
etAl: false
date: 2017-12-13
venue: "arXiv cs.CV"
venueFull: "arXiv preprint arXiv:1712.04621 (cs.CV)"
venueType: "preprint"
featured: true
impactNote: "Widely cited benchmark comparing traditional augmentations, GAN style transfer, and learned neural augmentation."
tags:
  - "Computer Vision"
  - "Deep Learning"
  - "Data Augmentation"
excerpt: "Compares traditional image transformations, GAN-based style transfer, and a proposed learned neural augmentation method for image classification on constrained ImageNet subsets."
paperUrl: "https://arxiv.org/abs/1712.04621"
pdfUrl: "/files/1712.04621.pdf"
codeUrl: "https://github.com/kandluis/nn-data-augmentation"
arxivId: "1712.04621"
citation: "L. Perez, J. Wang. The Effectiveness of Data Augmentation in Image Classification using Deep Learning. arXiv preprint arXiv:1712.04621, 2017."
bibtexKey: "perez2017effectiveness"
bibtex: |
  @article{perez2017effectiveness,
    title={The Effectiveness of Data Augmentation in Image Classification using Deep Learning},
    author={Perez, Luis and Wang, Jason},
    journal={arXiv preprint arXiv:1712.04621},
    year={2017}
  }
---

In this paper, we explore and compare multiple solutions to the problem of data augmentation in image classification. Previous work has demonstrated the effectiveness of data augmentation through simple techniques, such as cropping, rotating, and flipping input images.

We artificially constrain our access to data to a small subset of the ImageNet dataset and compare each data augmentation technique in turn. One of the more successful data augmentation strategies is the traditional transformations mentioned above. We also experiment with GANs to generate images of different styles. Finally, we propose a method to allow a neural net to learn augmentations that best improve the classifier, which we call **neural augmentation**. We discuss the successes and shortcomings of this method on various datasets.

*Originally completed as a Stanford CS231n (Spring 2017) project ([CS231n project report](https://cs231n.stanford.edu/reports/2017/pdfs/300.pdf)); accompanying code is available on [GitHub](https://github.com/kandluis/nn-data-augmentation).*
