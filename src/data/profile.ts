export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  primary?: boolean;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface RichLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  parentOrg?: string;
  role: string;
  startDate: string;
  endDate: string | null;
  periodLabel: string;
  location?: string;
  summary: string;
  highlights: string[];
  links?: RichLink[];
  technologies?: string[];
}

export interface EducationItem {
  institution: string;
  url?: string;
  degree: string;
  field: string;
  graduationYear: string;
  gpa?: string;
  honors?: string[];
  advisors?: RichLink[];
  notes?: string[];
  links?: RichLink[];
}

export interface OpenSourceProjectItem {
  name: string;
  url: string;
  stars: number;
  summary: string;
}

export interface SkillGroup {
  category: string;
  subgroups: {
    label: string;
    items: string[];
  }[];
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface HighlightItem {
  category: 'Current Focus' | 'Open Source' | 'Research' | 'Teaching' | 'Press';
  title: string;
  summary: string;
  url: string;
  links?: RichLink[];
  year?: string;
}

export interface FocusThemeItem {
  tag: string;
  title: string;
  bullets: string[];
}

export interface PatentItem {
  title: string;
  status: string;
  filedYear: string;
  role: string;
  jurisdiction: string;
}

export const siteConfig = {
  url: 'https://luisperez.me',
  domain: 'luisperez.me',
  title: 'Luis Perez — Senior Staff / Principal Engineer',
  shortTitle: 'Luis Perez',
  description:
    'Senior Staff / Principal Engineer and formal Tech Lead at Waymo (previously Meta AI, DeepMind, and Google). Leading technical direction for a ~50-person org (over ~200 broader org) designing, scaling, and compressing generative world models, autoregressive transformers, and sensor simulation systems.',
  locale: 'en-US',
  analyticsId: 'G-V1RW9CN53Z',
  repository: 'https://github.com/kandluis/luisperez.ml',
  lastUpdated: '2026-12-25',
} as const;

const GEOMETRIC_DEEP_LEARNING_TALK_URL = 'https://www.youtube.com/watch?v=9cxhvQK9ALQ';

export const profile = {
  name: 'Luis Perez',
  fullName: 'Luis A. Perez',
  givenName: 'Luis',
  familyName: 'Perez',
  role: 'Senior Staff / Principal Engineer',
  headline:
    'Designing, scaling, and compressing large world models and autoregressive transformers for autonomous driving simulation.',
  shortBio:
    'Senior Staff / Principal Engineer and formal Tech Lead at Waymo, directly leading technical direction for a ~50-person ML org (within an immediate broader org of over ~200) working on generative world models, autoregressive transformers, model compression, and LiDAR simulation. Previously technical lead at Meta AI, DeepMind, and Google; Visiting Faculty at North Carolina A&T.',
  detailedBioParagraphs: [
    'I am a Senior Staff / Principal Engineer and formal Tech Lead at Waymo (Alphabet), where I directly lead technical direction for a ~50-person org (within an immediate broader org of over ~200) building large models that simulate road users and sensors to evaluate and train the driving system. Over four years at Waymo, I moved up the modeling stack: starting with road-user behavior models and large-scale distillation, helping start and lead the autoregressive transformer model family behind production behavior simulation, and deploying compressed generative world models alongside LiDAR simulation.',
    'Three threads run through my work at Waymo: efficient large models (knowledge distillation, efficient attention and mixture-of-experts studies, and deployed pruning), fast research iteration (training, build, and launch speedups alongside AI-assisted engineering tools), and technical direction across teams through working groups, launch criteria, written roadmaps, and shared ML hiring standards.',
    'Previously, I was a Staff Software Engineer and technical lead at Meta AI (formerly Facebook AI), scaling 100B+ foundation models (including OPT), re-engineering Meta AI’s multimodal deep learning platforms in PyTorch for vision, text, and audio interoperability, and driving 0→1 efforts for Horizon Worlds. Before Meta, I served as tech lead for Graph Neural Network research and productionization at DeepMind—advancing state-of-the-art traffic ETA prediction in Google Maps and content quality ranking on YouTube—and built high-throughput distributed SQL and analytics infrastructure for Procella at Google.',
    'I have also served as Visiting Faculty at North Carolina A&T State University, where I created and taught COMP285: Algorithm Foundations for AI and Cybersecurity. I hold an M.S. in Computer Science (Artificial Intelligence Specialization & CS Theory) from Stanford University—advised by Doug James and working with Jure Leskovec—and a B.A. in Computer Science and Mathematics from Harvard University.',
  ],
  location: {
    city: 'Palo Alto',
    region: 'CA',
    country: 'US',
    display: 'Palo Alto, CA · Bay Area',
  },
  currentEmployer: {
    name: 'Waymo',
    parent: 'Alphabet',
    url: 'https://waymo.com/',
    role: 'Senior Staff / Principal Engineer & Tech Lead',
    since: 'Aug 2022',
  },
  email: 'contact@luisperez.me',
  avatar: '/images/profile.jpeg',
  socials: [
    {
      id: 'scholar',
      label: 'Google Scholar',
      handle: '~6,000 citations',
      url: 'https://scholar.google.com/citations?user=WdafpDsAAAAJ&hl=en',
      primary: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@kandluis',
      url: 'https://github.com/kandluis',
      primary: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/nautilik',
      url: 'https://www.linkedin.com/in/nautilik',
      primary: true,
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      handle: '@nautilik',
      url: 'https://x.com/nautilik',
      primary: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@nautilik',
      url: 'https://www.youtube.com/@nautilik',
      primary: false,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'kandluis',
      url: 'https://www.facebook.com/kandluis',
      primary: false,
    },
  ] satisfies SocialLink[],

  proofMetrics: [
    {
      value: 'Waymo',
      label: 'Formal Tech Lead',
      detail: 'Directing technical strategy for a ~50-person org (within an immediate broader org of over ~200) on world models & simulation',
    },
    {
      value: '38%',
      label: 'Lower Simulation Cost',
      detail: 'Team result from production autoregressive transformer model family (Waymo)',
    },
    {
      value: '6.0k+',
      label: 'Citations',
      detail: 'Google Scholar (~6,000 citations, h-index 6 across 10 publications including The R Journal 2022, CIKM, VLDB, MDPI & arXiv) + pending US patent',
    },
    {
      value: 'Tens of billions/mo',
      label: 'Prior Systems & ML Scale',
      detail: 'YouTube Procella SQL engine (team result: tens of billions of queries/month) & Google Maps GNNs (DeepMind public figure: up to 50% better real-time ETA accuracy)',
    },
  ] satisfies ProofMetric[],

  focusThemes: [
    {
      tag: 'World Models & Simulation · 2023–2026',
      title: 'Generative World Models & Autoregressive Simulation',
      bullets: [
        'Co-led a five-team LiDAR simulation working group and built a 100+ scene evaluation showing the generative model accounts for 92% of precision loss in simulated LiDAR.',
        'Designed the autoregressive next-token formulation and served as tech lead for modeling and distillation on the production transformer model family (team result: 38% lower simulation cost and 9% less total triage time).',
        'Set technical direction and launch criteria for causal behavior models over about 10 production launches (team result: 2x more real issues found per flagged simulation event and 30 to 40% higher precision in simulation).',
      ],
    },
    {
      tag: 'Model Efficiency · 2022–2026',
      title: 'Compression, Pruning & Scaling Studies',
      bullets: [
        'Adapted pruning to compress a large generative world model to about 4 to 5x less memory and about 2x faster inference, with a downstream evaluation pipeline spanning five task types (deployed to production, 2026).',
        'Led the first large-scale knowledge distillation of behavior models in simulation: 43% smaller, 25% lower inference latency, quality neutral, with estimated savings on the order of $1M per year.',
        'Ran scaling studies on efficient attention and mixture-of-experts, and laid out scaling options for multi-billion-parameter models.',
      ],
    },
    {
      tag: 'Velocity & Org Scope · 2023–2026',
      title: 'Research Speed, AI Agents & Direction Across Teams',
      bullets: [
        'Cut local build times by up to 98% and experiment launch times by up to 18.8x for one model team, sped up builds 3 to 25x for a second, and fixed a profiling stall for an estimated 10 to 15% gain in training throughput.',
        'Built an AI code-review agent (400+ comments, 56% marked fixed by authors) and an always-on on-call support agent; led AI coding tool adoption for the simulation organization.',
        'Formal Tech Lead directly setting technical direction for a ~50-person org (over ~200 broader org); created three cross-team working groups, authored multi-quarter roadmaps, and led ML interview rubrics to adoption across three engineering groups.',
      ],
    },
  ] satisfies FocusThemeItem[],

  knowsAbout: [
    'World Models',
    'Generative Simulation',
    'Autoregressive Transformers',
    'Mixture-of-Experts',
    'Model Compression (Distillation & Pruning)',
    'Closed-Loop Training',
    'Large-Scale ML Training',
    'LiDAR & Sensor Simulation',
    'Autonomous Driving Simulation',
    'AI-Assisted Engineering & Agents',
    'Graph Neural Networks',
    'Distributed Systems & Query Engines',
    'JAX, PyTorch & TensorFlow',
    'Technical Leadership',
  ],

  experience: [
    {
      id: 'waymo',
      company: 'Waymo',
      companyUrl: 'https://waymo.com/',
      parentOrg: 'Alphabet',
      role: 'Senior Staff / Principal Engineer & Tech Lead (Machine Learning)',
      startDate: '2022-08',
      endDate: null,
      periodLabel: 'Aug 2022 — Present',
      location: 'Mountain View, CA',
      summary:
        'Formal Tech Lead directly leading technical direction for a ~50-person ML org (within an immediate broader org of over ~200) designing, scaling, and compressing large models that simulate road users and sensors to evaluate and train Waymo’s autonomous driving system. Progressed from road-user behavior models and distillation to helping start and lead the autoregressive transformer model family behind production behavior simulation, and deploying compressed generative world models alongside LiDAR simulation.',
      highlights: [
        'World model compression (2026, deployed): Adapted pruning to compress a large generative world model to about 4 to 5x less memory and about 2x faster inference, with a downstream evaluation pipeline across five task types (deployed to production).',
        'LiDAR simulation (2026): Co-led a five-team working group (6 people across 5 teams) with a 9-workstream year-end plan, and built a 100+ scene evaluation showing the generative model accounts for 92% of precision loss in simulated LiDAR.',
        'Autoregressive transformer model family (2024): Designed the autoregressive next-token formulation for full trajectories and served as tech lead for modeling and distillation on the first fully autoregressive distilled model in production. Team result: 38% lower simulation cost, 9% less total triage time, and 16% less evaluation-stage triage time.',
        'Causal behavior models (2023): Set technical direction and launch criteria across 10+ engineers in three groups over about 10 production launches. Team result: 2x more real issues found per flagged simulation event, 20 to 40% better simulated post-conflict realism metrics, 15 to 50% fewer unrealistic simulated collisions, and 30 to 40% higher precision in simulation.',
        'Foundation-model effort & JAX codebase (2023–2024): Helped start the foundation-model effort for behavior simulation—multi-quarter roadmap, working group, and codebase standards—and led development of the team’s first JAX-based model codebase behind later production models.',
        'Large-scale distillation (2022): Led the first large-scale knowledge distillation of behavior models in simulation: 43% smaller, 25% lower inference latency, quality neutral, with estimated savings on the order of $1M per year.',
        'Research velocity & ML infrastructure (2025–2026): Cut local build times by up to 98% and experiment launch times by up to 18.8x for one model team via pre-built cached binaries, sped up builds 3 to 25x for a second model family, made checkpoint writes 2x faster, and fixed a profiling setting stalling training for an estimated 10 to 15% throughput gain.',
        'AI-assisted engineering (2025–2026): Built an AI code-review agent (400+ comments on 40+ code changes; authors marked 56% as fixed and declined 2%) and an always-on on-call support agent; led AI coding tool adoption for the simulation organization.',
        'Organizational leadership & standards (2023–2026): Directly lead technical direction for a ~50-person org (within an immediate broader org of over ~200); created three cross-team working groups, led ML modeling and ML system design interview rubrics to adoption across three engineering groups, and guided peers across teams (three of four engineers guided in 2026 now own roadmap workstreams).',
      ],
      links: [
        { label: 'Waymo Research', url: 'https://waymo.com/research/' },
        {
          label: 'Waymo World Model Blog (2026)',
          url: 'https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/',
        },
      ],
      technologies: [
        'Generative World Models',
        'Autoregressive Transformers',
        'Mixture-of-Experts',
        'Distillation & Pruning',
        'Closed-Loop Training',
        'LiDAR Simulation',
        'JAX',
        'TensorFlow',
        'Python',
        'C++',
        'AI Coding Agents',
      ],
    },
    {
      id: 'meta-ai',
      company: 'Meta AI',
      companyUrl: 'https://ai.meta.com/',
      parentOrg: 'Meta (formerly Facebook AI)',
      role: 'Staff Software Engineer / Technical Lead',
      startDate: '2020-07',
      endDate: '2022-07',
      periodLabel: 'Jul 2020 — Jul 2022',
      location: 'Menlo Park, CA',
      summary:
        'Technical lead partnering with 5 teams and 30+ engineers across PyTorch distributed training, PyTorch ecosystem authoring libraries, Instagram Reels, News Feed, Marketplace, and 0→1 Horizon Worlds creator efforts.',
      highlights: [
        'Achieved SOTA results across video, text, and audio domains with large (100B+) foundation models (e.g., OPT), bringing distributed training techniques (DDP/FSDP) from fairseq into production training workflows.',
        'Re-engineered Meta AI’s multimodal content-understanding platform in PyTorch—consolidating vision, text, and audio stacks, conceiving first-class multimodality (torchmm), co-authoring Meta AI’s official interoperability engineering blog post, and leading the migration of 100+ production models from Caffe2 to PyTorch.',
        'Led development and open-source roadmapping of PyTorch Recipes (torchrecipes) alongside PyTorch ecosystem domain libraries (torchvision, torchtext, torchdata, torcheval), enabling new production models across News Feed, Instagram Reels (+2.3% time spent), and Marketplace (+1.3% CTR).',
        'Co-authored PyTorch Lightning architecture reviews covering FX Graph Mode quantization, sharded checkpointing, accelerator/plugin separation, and distributed metrics, contributing upstream PRs and establishing reproducible SOTA training foundations supporting >3,000 daily active developers and 800+ DAUs on SOTA models.',
        'Drove 0→1 AI/ML efforts for Horizon Worlds to empower creators building on Meta’s next computing platform.',
      ],
      links: [
        {
          label: 'Meta AI Interoperability Blog (Co-author)',
          url: 'https://ai.meta.com/blog/reengineering-facebook-ais-deep-learning-platforms-for-interoperability/',
        },
        {
          label: 'PyTorch Lightning PRs (kandluis)',
          url: 'https://github.com/Lightning-AI/pytorch-lightning/pulls?q=is%3Apr+author%3Akandluis',
        },
        {
          label: 'PyTorch Lightning Issues & Reviews',
          url: 'https://github.com/Lightning-AI/pytorch-lightning/issues?q=involves%3Akandluis',
        },
        {
          label: 'torchrecipes on GitHub',
          url: 'https://github.com/facebookresearch/recipes',
        },
        {
          label: 'torchrecipes Issues & Activity',
          url: 'https://github.com/facebookresearch/recipes/issues?q=involves%3Akandluis',
        },
        {
          label: 'MMF (PyTorch Lightning Sync)',
          url: 'https://github.com/facebookresearch/mmf',
        },
        {
          label: 'ReAgent (PyTorch Lightning Sync)',
          url: 'https://github.com/facebookresearch/ReAgent',
        },
        {
          label: 'D2Go (PyTorch Lightning Sync)',
          url: 'https://github.com/facebookresearch/d2go',
        },
        {
          label: 'OPT-175B Paper (arXiv)',
          url: 'https://arxiv.org/abs/2205.01068',
        },
        {
          label: 'OPT-175B Blog',
          url: 'https://ai.meta.com/blog/democratizing-access-to-large-scale-language-models-with-opt-175b/',
        },
        {
          label: 'metaseq',
          url: 'https://github.com/facebookresearch/metaseq',
        },
        {
          label: 'TorchMultimodal',
          url: 'https://github.com/facebookresearch/multimodal',
        },
        {
          label: 'Introducing TorchMultimodal',
          url: 'https://pytorch.org/blog/introducing-torchmultimodal/',
        },
        {
          label: 'Scaling TorchMultimodal',
          url: 'https://pytorch.org/blog/scaling-multimodal-foundation-models-in-torchmultimodal-with-pytorch-distributed/',
        },
        {
          label: 'TorchEval',
          url: 'https://github.com/meta-pytorch/torcheval',
        },
        {
          label: 'TorchEval Docs',
          url: 'https://meta-pytorch.org/torcheval/stable/index.html',
        },
        {
          label: 'Horizon Worlds',
          url: 'https://horizon.meta.com/',
        },
        {
          label: 'Horizon Worlds Creators',
          url: 'https://developers.meta.com/horizon/',
        },
      ],
      technologies: ['PyTorch', 'PyTorch Lightning', 'torchrecipes', 'OPT (100B+)', 'DDP / FSDP', 'Multimodal ML', 'ML Platforms'],
    },
    {
      id: 'ncat',
      company: 'North Carolina A&T State University',
      companyUrl: 'https://www.ncat.edu/',
      parentOrg: 'Meta Engineer-in-Residence Program',
      role: 'Visiting Faculty',
      startDate: '2022-01',
      endDate: '2022-05',
      periodLabel: 'Jan 2022 — May 2022',
      location: 'Greensboro, NC',
      summary:
        'Lead instructor establishing a novel algorithms curriculum tailored for AI and cybersecurity, serving 400+ undergraduate and 20+ graduate students at the largest HBCU in the United States.',
      highlights: [
        'Designed and open-sourced COMP285: Algorithm Foundations for AI and Cybersecurity, lecturing 62 enrolled students and publishing full video lectures on YouTube.',
        'Achieved 4.5/5 course satisfaction (+18.8%) and an NPS of 73 (up from -12), with COMP285 students placing at the NC A&T hackathon (including the top team) and >10% accepting full-time software engineering positions at Meta.',
        'Organized an HBCU Alumni at Meta career panel, helped shape Meta’s Experimental Engineer-in-Residence curriculum strategy, and led four educator sessions at Meta’s Summer 2022 EIR Offsite.',
      ],
      links: [
        { label: 'Course Website', url: 'https://algorithms.luisperez.me' },
        { label: 'YouTube Lecture Playlist', url: 'https://www.youtube.com/playlist?list=PL0KKKLEqGOyIgXP_kzDFcS9OB807s2Ar5' },
        { label: 'Course GitHub Repo', url: 'https://github.com/kandluis/algorithms-course' },
        { label: 'NC A&T CS Department', url: 'https://www.ncat.edu/coe/departments/cs/index.php' },
        { label: 'Meta AI Learning Alliance (AILA)', url: 'https://ai.meta.com/blog/ai-learning-alliance/' },
        {
          label: 'Meta EIR Program Coverage (TXST)',
          url: 'https://news.txst.edu/inside-txst/2022/texas-state-computer-science-program-partners-with-meta.html',
        },
      ],
      technologies: ['Algorithms', 'AI Foundations', 'Cybersecurity', 'Curriculum Design'],
    },
    {
      id: 'deepmind',
      company: 'DeepMind',
      companyUrl: 'https://deepmind.google/',
      parentOrg: 'Alphabet',
      role: 'Senior Research Engineer & Tech Lead',
      startDate: '2018-08',
      endDate: '2020-07',
      periodLabel: 'Aug 2018 — Jul 2020',
      location: 'Mountain View, CA',
      summary:
        'Founding member and tech lead for DeepMind’s applied Graph Neural Networks team (7+ research engineers), taking graph neural network research into production across Google Maps and YouTube.',
      highlights: [
        'Google Maps traffic GNN (CIKM 2021, co-author): Tech lead for the research engineering behind global traffic ETA prediction. Team results with the Maps team: 13.5% reduction in the partner’s key metric at first launch and 10%+ reduction at global rollout across about 100 regions; DeepMind public figure: up to 50% better real-time arrival-time accuracy in cities including Berlin, Jakarta, São Paulo, Sydney, Tokyo, and Washington D.C.',
        'ML evaluation rigor & training infrastructure: Cut model evaluation variance by over 1000x and error-metric variance by about 66%, cleared reproducibility gates for global launch, landed training infrastructure (70+ code changes, 20% faster training, >90% unit-test coverage), built the training data replication pipeline (over a hundred million files and hundreds of terabytes), and drove extended-graph research (+2.35% on partner key metrics).',
        'YouTube recommendations & content quality GNNs: Productionized a GNN-based video candidate-generation model reducing eXtreme Low Quality (XLQ) content by 20%+ across key demographics; led a YouTube page-quality graph model showing a 57% relative improvement in evaluation recall; and built the data pipeline for a YouTube co-watch graph model raising feature coverage from 40% to 94% (+1% relative offline recall gain).',
        'Research leadership & code quality: Wrote the 2020 traffic research plan, ran 50+ experiments, wrote the partner playbook, set joint milestones, and led the weekly partner meeting; co-authored the public DeepMind traffic prediction blog post (equal contribution, 29 Google Scholar citations), presented at an internal research conference, started a graph network reading group, earned Python readability (top 12%), reviewed 150+ changes, and coached 7+ C++ readability candidates.',
      ],
      links: [
        {
          label: 'DeepMind Traffic Prediction Blog (Equal Co-author)',
          url: 'https://deepmind.google/blog/traffic-prediction-with-advanced-graph-neural-networks/',
        },
        {
          label: 'CIKM 2021 Paper (ACM)',
          url: 'https://dl.acm.org/doi/abs/10.1145/3459637.3481916',
        },
        {
          label: 'CIKM 2021 Paper (DBLP)',
          url: 'https://dblp.org/rec/conf/cikm/Derrow-PinionSW21',
        },
        {
          label: 'arXiv Preprint (2108.11482)',
          url: 'https://arxiv.org/abs/2108.11482',
        },
        {
          label: 'Google Maps AI Blog',
          url: 'https://blog.google/products-and-platforms/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/',
        },
        {
          label: 'Paper Walkthrough (AI Epiphany)',
          url: 'https://www.youtube.com/watch?v=a6WCZn7kOhk',
        },
      ],
      technologies: ['Graph Neural Networks', 'TensorFlow', 'Distributed GPU Training', 'Ranking & Recommendations', 'Google Maps'],
    },
    {
      id: 'google',
      company: 'Google',
      companyUrl: 'https://research.google/pubs/procella-unifying-serving-and-analytical-data-at-youtube/',
      parentOrg: 'Alphabet',
      role: 'Software Engineer',
      startDate: '2016-08',
      endDate: '2018-08',
      periodLabel: 'Aug 2016 — Aug 2018',
      location: 'Mountain View, CA',
      summary:
        'Co-author of Procella (VLDB 2019), YouTube’s C++ SQL serving and analytics query engine (team result: tens of billions of queries per month to thousands of monthly users). Worked across the evaluation engine, compiler rewrites, type system, stateless indexing, privacy compliance, and performance; previously built the Dremel–Procella integration as a 2015 intern.',
      highlights: [
        'Stateless indexing & performance: Replaced a stateful index system with a stateless design—raising real-time data skipping from 5% to 85% for the most-queried tables, deleting about 90 TB of index data from Bigtable, and avoiding scanning billions of rows per hour per task. Owned profile-guided compilation (AutoFDO), cutting CPU use by 17 to 19%.',
        'Structured queries & type system: Implemented subqueries and subquery joins for nested data (including a join type unsupported by Dremel) with query rewrites delivering 8x gains when triggered; designed a central type manager and field-level descriptor pruning that made query plans about 96% smaller, alongside a profiling pass saving 25% CPU.',
        'Usability, adoption & dashboards: Designed client-defined temporary tables, owned integration with Google’s internal SQL workbench (doubling adoption and lifting small-user adoption by 64.7%), launched an internal dashboard product with 5x lower latency, and led the engine side of moving YouTube active-user dashboards to HyperLogLog (sub-second median year-over-year latency, 60% lower 90th-percentile latency across three dashboards).',
        'Privacy, cost & approximate algorithms: Built GDPR batch evaluation (millions of calls per batch), virtual/hidden columns, and validation across 40+ aggregate tables; owned 30+ data feeds and deleted about 300 TiB of low-use data (7% less CPU on one server); improved approximate quantile efficiency 2x and wrote the correctness proof for a teammate’s algorithm (team result: up to 10x faster).',
        'Code quality & mentoring: Earned C++ readability in under 7 months (top 6%), completed about 140 C++ readability reviews in six months (about 1% of all C++ readability reviews at Google, more than 3x the average reviewer), helped 13+ engineers earn readability, and mentored two interns (co-mentoring a third).',
        'Recognition: Received a Google Spot Bonus for YouTube GDPR privacy compliance contributions and three Google Peer Bonuses for automating ad hoc analytics table onboarding in Procella, advising on cross-team table storage-format integration, and co-mentoring an intern.',
      ],
      links: [
        {
          label: 'Google Research Publication',
          url: 'https://research.google/pubs/procella-unifying-serving-and-analytical-data-at-youtube/',
        },
        { label: 'VLDB 2019 Paper PDF', url: 'https://www.vldb.org/pvldb/vol12/p2022-chattopadhyay.pdf' },
        {
          label: 'VLDB 2019 Paper (DBLP)',
          url: 'https://dblp.org/rec/journals/pvldb/ChattopadhyayDL19',
        },
        { label: 'The Morning Paper Review', url: 'https://blog.acolyer.org/2019/09/11/procella/' },
        {
          label: 'AutoFDO Paper',
          url: 'https://research.google/pubs/autofdo-automatic-feedback-directed-optimization-for-warehouse-scale-applications/',
        },
        { label: 'AutoFDO GitHub', url: 'https://github.com/google/autofdo' },
      ],
      technologies: ['C++', 'Distributed Systems', 'SQL Query Engines', 'AutoFDO', 'Bigtable', 'Columnar Storage'],
    },
    {
      id: 'okta',
      company: 'Okta (formerly Azuqua)',
      companyUrl: 'https://www.okta.com/products/workflows/',
      role: 'Software Engineer',
      startDate: '2015-12',
      endDate: '2016-08',
      periodLabel: 'Dec 2015 — Aug 2016',
      location: 'Seattle, WA',
      summary:
        'Built enterprise cloud workflow integrations and developer tooling for Fortune 500 customers at Azuqua (acquired by Okta).',
      highlights: [
        'Developed and deployed cloud service integrations in Node.js for enterprise partners including Charles Schwab and GE, driving $10M+ in revenue.',
        'Designed a JavaScript-based domain-specific language and built a cloud code editor using React and Flux.',
      ],
      links: [
        {
          label: 'Okta Acquires Azuqua (TechCrunch)',
          url: 'https://techcrunch.com/2019/03/08/okta-to-acquire-workflow-automation-startup-azuqua-for-52-5m/',
        },
        {
          label: 'ZDNet Acquisition Report',
          url: 'https://www.zdnet.com/article/okta-to-acquire-integration-platform-azuqua/',
        },
        {
          label: 'GE Predix & Azuqua Press Release',
          url: 'https://www.ge.com/news/press-releases/ge-predix-software-platform-offers-20-potential-increase-performance-across-customer',
        },
        {
          label: 'Azuqua Series B / Charles Schwab (FinSMEs)',
          url: 'https://www.finsmes.com/2017/08/azuqua-closes-10-8m-series-b-funding.html',
        },
      ],
      technologies: ['Node.js', 'JavaScript', 'React', 'DSL Design', 'Enterprise Cloud Integrations'],
    },
    {
      id: 'harvard-wyss',
      company: 'Harvard University — Wyss Institute & Harvard Forest',
      companyUrl: 'https://wyss.harvard.edu/media-post/termes/',
      role: 'Researcher & Software Developer',
      startDate: '2013-06',
      endDate: '2015-05',
      periodLabel: 'Jun 2013 — May 2015',
      location: 'Cambridge, MA',
      summary:
        'Undergraduate researcher building scientific provenance systems at Harvard Forest and decentralized multi-robot construction simulations at the Wyss Institute.',
      highlights: [
        'Co-developed RDataTracker (Informatics 2018) and its CRAN successor rdtLite (The R Journal 2022), introspection-based program execution tracers for R, alongside automated testing and performance analytics frameworks.',
        'Implemented decentralized AI structural construction simulations (SAP2000 integration) supporting the Wyss Institute TERMES autonomous robot project.',
        'Served as Teaching Fellow at Harvard SEAS for CS 124 (Data Structures & Algorithms) and CS 181 (Machine Learning).',
      ],
      links: [
        { label: 'End-to-End Provenance Project', url: 'https://end-to-end-provenance.github.io/' },
        {
          label: 'Harvard Provenance Project',
          url: 'https://projects.iq.harvard.edu/provenance-at-harvard/publications/using-introspection-collect-provenance-r',
        },
        {
          label: 'Informatics 2018 Paper (DBLP)',
          url: 'https://dblp.org/rec/journals/informatics/LernerBP18',
        },
        {
          label: 'The R Journal 2022 Paper (DBLP)',
          url: 'https://dblp.org/rec/journals/rjour/LernerBBEFLNPPSSW23',
        },
        { label: 'rdtLite on CRAN', url: 'https://cran.r-project.org/web/packages/rdtLite/index.html' },
        { label: 'rdtLite GitHub', url: 'https://github.com/End-to-end-provenance/rdtLite' },
        { label: 'rdt GitHub', url: 'https://github.com/End-to-end-provenance/rdt' },
        {
          label: 'Harvard Forest 2014 REU Abstract',
          url: 'https://harvardforest2.fas.harvard.edu/asp/hf/php/reu/reu_abstract_view.php?id=3059',
        },
        {
          label: 'Gardner Memorial Fund',
          url: 'https://harvardforest.fas.harvard.edu/education-opportunities/undergraduate-students/summer-research-program/summer-program-funders-partners/gardner/',
        },
        { label: 'TERMES Project (Wyss Institute)', url: 'https://wyss.harvard.edu/media-post/termes/' },
        {
          label: 'TERMES Science Paper (2014)',
          url: 'https://www.science.org/doi/10.1126/science.1245842',
        },
        {
          label: 'TERMES PubMed Record',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24531967/',
        },
        {
          label: 'Harvard SEAS TERMES',
          url: 'https://seas.harvard.edu/news/robotic-construction-crew-needs-no-foreman',
        },
        {
          label: 'Harvard Gazette TERMES',
          url: 'https://news.harvard.edu/gazette/story/2014/02/robots-to-the-rescue-2/',
        },
        { label: 'SAP2000 Simulation Code', url: 'https://github.com/kandluis/sap2000' },
      ],
      technologies: ['R', 'Data Provenance', 'Decentralized AI', 'Robotics Simulation'],
    },
  ] satisfies ExperienceItem[],

  patents: [
    {
      title: 'Training methods for world models of agent behavior',
      status: 'Pending',
      filedYear: '2025',
      role: 'First-named inventor',
      jurisdiction: 'US patent application',
    },
  ] satisfies PatentItem[],

  education: [
    {
      institution: 'Stanford University',
      url: 'https://www.stanford.edu/',
      degree: 'M.S. in Computer Science',
      field: 'Artificial Intelligence Specialization & CS Theory',
      graduationYear: '2020',
      gpa: '3.8 / 4.0',
      honors: ['Community Impact Award', 'GRE 335/340 (6/6 Analytical Writing)'],
      advisors: [
        { label: 'Doug James (Advisor)', url: 'https://graphics.stanford.edu/~djames/' },
        { label: 'Jure Leskovec (Research Collaborator)', url: 'https://profiles.stanford.edu/jure-leskovec' },
      ],
      notes: [
        'Focused on convolutional neural networks, sequence models for vision and language, and graph neural networks for geometric deep learning.',
      ],
      links: [
        {
          label: 'Petar Veličković — Geometric Deep Learning (talk)',
          url: GEOMETRIC_DEEP_LEARNING_TALK_URL,
        },
      ],
    },
    {
      institution: 'Harvard University',
      url: 'https://www.harvard.edu/',
      degree: 'B.A. in Computer Science & Mathematics',
      field: 'Computer Science and Mathematics',
      graduationYear: '2016',
      gpa: '3.9 / 4.0',
      honors: ['Cum Laude with Honors', 'Phi Beta Kappa', 'Harvard Detur Book Prize', 'John Harvard Scholar', 'SAT 2390'],
      links: [
        {
          label: 'Phi Beta Kappa Senior 48 (The Harvard Crimson)',
          url: 'https://www.thecrimson.com/article/2015/12/7/pbk-senior-48-2016/',
        },
      ],
    },
    {
      institution: 'Nacogdoches High School',
      degree: 'High School Diploma',
      field: 'Valedictorian',
      graduationYear: '2012',
      gpa: '106.25 / 100',
      honors: ['Valedictorian'],
    },
  ] satisfies EducationItem[],

  skills: [
    {
      category: 'World Models & Deep Learning',
      subgroups: [
        {
          label: 'Architectures',
          items: [
            'Generative World Models',
            'Autoregressive Transformers',
            'Mixture-of-Experts',
            'Intent-Conditioned Behavior Models',
            'Learned Tokenizers',
            'Graph Neural Networks (GNNs / GATs)',
            'Convolutional & Seq2Seq Models',
          ],
        },
        {
          label: 'Model Efficiency',
          items: ['Knowledge Distillation', 'Pruning', 'Efficient Attention', 'Scaling Studies'],
        },
      ],
    },
    {
      category: 'ML Training, Evaluation & Agents',
      subgroups: [
        {
          label: 'Training at Scale',
          items: [
            'Closed-Loop Training',
            'Large-Scale Accelerator Training',
            'Job Scheduling & Checkpointing',
            'Training Profiling',
            'Optimization',
            'Distributional Shift & Noisy Labels',
          ],
        },
        {
          label: 'Evaluation & AI-Assisted Engineering',
          items: [
            'Simulation Realism & Precision Metrics',
            'Perception-Based Sensor Evaluation',
            'Golden Tests',
            'Code-Review Agents',
            'On-Call Support Agents',
            'Team-Agent Workflows',
          ],
        },
      ],
    },
    {
      category: 'Languages & ML Frameworks',
      subgroups: [
        { label: 'Core Languages', items: ['Python', 'C++', 'C'] },
        { label: 'Additional Languages', items: ['Java', 'SQL', 'JavaScript', 'R', 'Rust', 'Haskell', 'OCaml'] },
        {
          label: 'ML Frameworks & Libraries',
          items: ['JAX', 'PyTorch', 'TensorFlow', 'PyTorch Lightning', 'torchrecipes', 'torchvision', 'torchtext', 'torchdata', 'Kornia'],
        },
      ],
    },
    {
      category: 'Systems, Speed & Leadership',
      subgroups: [
        {
          label: 'Systems & Engineering Speed',
          items: [
            'Distributed Systems',
            'SQL Query Engines & Compilers',
            'Stateless Indexing & Columnar Storage',
            'Profile-Guided Compilation (AutoFDO)',
            'Build Caching & Continuous Builds',
            'Presubmit Checks & Experiment Launch Tooling',
          ],
        },
        {
          label: 'Technical Leadership',
          items: [
            'Technical Roadmaps',
            'Launch Criteria',
            'Cross-Team Working Groups',
            'ML Interview Rubrics',
            'Technical Guidance & Mentoring',
            'Reading Groups',
          ],
        },
      ],
    },
  ] satisfies SkillGroup[],

  mission:
    'I use qualitative, quantitative, and computational methods to holistically investigate and solve large-scale problems across products used by billions. I focus on building rigorous technical solutions that create measurable positive social impact—from safer autonomous mobility and carbon-reducing traffic routing in Google Maps to healthier video recommendations on YouTube and expanding computer science access for underrepresented students.',

  principles: [
    {
      title: 'Focus on Long-Term Individual Growth',
      description:
        'Maximize people, technical, and leadership growth to build a clear, durable foundation for high-leverage impact.',
    },
    {
      title: 'Create Positive External Impact',
      description:
        'Work must genuinely improve people’s lives and deliver net positive value—scale alone is never enough.',
    },
    {
      title: 'Build Great Systems',
      description:
        'Lead by creating rather than fast-following: push technical boundaries while investing equally in human support systems that help teammates thrive.',
    },
    {
      title: 'Be Kind',
      description:
        'Be direct, empathetic, and supportive. Foster collaborative team cultures that lift everyone rather than encouraging zero-sum competition.',
    },
    {
      title: 'Do The Right Thing',
      description:
        'Choose what is right even when it is harder or more costly, measuring progress honestly and course-correcting quickly.',
    },
  ] satisfies PrincipleItem[],

  highlights: [
    {
      category: 'Current Focus',
      title: 'Generative World Models, Compression & Sensor Simulation at Waymo',
      summary:
        'Designing, scaling, and compressing large generative world models and autoregressive transformers for road-user and LiDAR simulation.',
      url: 'https://waymo.com/',
      links: [
        { label: 'Waymo Research', url: 'https://waymo.com/research/' },
        {
          label: 'Waymo World Model Blog (2026)',
          url: 'https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/',
        },
      ],
      year: '2022–Present',
    },
    {
      category: 'Teaching',
      title: 'COMP285: Algorithm Foundations for AI & Cybersecurity',
      summary:
        'Open-source university curriculum and YouTube lecture series developed as Visiting Faculty at North Carolina A&T (4.5/5 satisfaction, 73 NPS).',
      url: 'https://algorithms.luisperez.me',
      links: [
        { label: 'Course Site', url: 'https://algorithms.luisperez.me' },
        { label: 'YouTube Playlist', url: 'https://www.youtube.com/playlist?list=PL0KKKLEqGOyIgXP_kzDFcS9OB807s2Ar5' },
        { label: 'Course GitHub Repo', url: 'https://github.com/kandluis/algorithms-course' },
        { label: 'Meta AI Learning Alliance (AILA)', url: 'https://ai.meta.com/blog/ai-learning-alliance/' },
      ],
      year: '2022',
    },
    {
      category: 'Open Source',
      title: 'Meta AI Interoperable Deep Learning Platforms, OPT & torchrecipes',
      summary:
        'Co-authored Meta AI’s engineering blog on re-engineering multimodal PyTorch platforms for interoperability, scaled 100B+ foundation models (including OPT), and open-sourced torchrecipes for reproducible vision, text, and audio training at scale.',
      url: 'https://ai.meta.com/blog/reengineering-facebook-ais-deep-learning-platforms-for-interoperability/',
      links: [
        {
          label: 'Meta AI Interoperability Blog (Co-author)',
          url: 'https://ai.meta.com/blog/reengineering-facebook-ais-deep-learning-platforms-for-interoperability/',
        },
        {
          label: 'PyTorch Lightning PRs (kandluis)',
          url: 'https://github.com/Lightning-AI/pytorch-lightning/pulls?q=is%3Apr+author%3Akandluis',
        },
        { label: 'torchrecipes Repo', url: 'https://github.com/facebookresearch/recipes' },
        { label: 'OPT-175B Paper', url: 'https://arxiv.org/abs/2205.01068' },
        {
          label: 'OPT-175B Blog',
          url: 'https://ai.meta.com/blog/democratizing-access-to-large-scale-language-models-with-opt-175b/',
        },
        { label: 'Horizon Worlds', url: 'https://horizon.meta.com/' },
      ],
      year: '2020–2022',
    },
    {
      category: 'Research',
      title: 'Google Maps Traffic ETA Prediction with Graph Neural Networks',
      summary:
        'CIKM 2021 co-authored paper & equal-contribution DeepMind blog post on the production launch with Google Maps (team result: 10%+ global reduction in the partner’s key metric across about 100 regions; DeepMind public figure: up to 50% better real-time ETA accuracy in major cities).',
      url: 'https://deepmind.google/blog/traffic-prediction-with-advanced-graph-neural-networks/',
      links: [
        {
          label: 'DeepMind Blog (Equal Co-author)',
          url: 'https://deepmind.google/blog/traffic-prediction-with-advanced-graph-neural-networks/',
        },
        {
          label: 'Google Blog',
          url: 'https://blog.google/products-and-platforms/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/',
        },
        { label: 'ACM Paper', url: 'https://dl.acm.org/doi/abs/10.1145/3459637.3481916' },
        { label: 'arXiv Preprint', url: 'https://arxiv.org/abs/2108.11482' },
      ],
      year: '2020–2021',
    },
    {
      category: 'Open Source',
      title: 'Selected Public GitHub Projects (@kandluis)',
      summary:
        'Open-source ML, systems, cryptography, and security repositories on GitHub, including crime-prediction (87★), cs251 (25★), code-gen (23★), and cs155-projects (14★).',
      url: 'https://github.com/kandluis',
      links: [
        { label: 'crime-prediction (87★)', url: 'https://github.com/kandluis/crime-prediction' },
        { label: 'cs251 (25★)', url: 'https://github.com/kandluis/cs251' },
        { label: 'code-gen (23★)', url: 'https://github.com/kandluis/code-gen' },
        { label: 'cs155-projects (14★)', url: 'https://github.com/kandluis/cs155-projects' },
      ],
      year: 'GitHub',
    },
  ] satisfies HighlightItem[],

  openSourceProjects: [
    {
      name: 'kandluis/crime-prediction',
      url: 'https://github.com/kandluis/crime-prediction',
      stars: 87,
      summary: 'ML model for predicting crime incidents (Harvard CS 281).',
    },
    {
      name: 'kandluis/cs251',
      url: 'https://github.com/kandluis/cs251',
      stars: 25,
      summary: 'Cryptocurrencies and blockchain technologies projects (Stanford CS 251).',
    },
    {
      name: 'kandluis/code-gen',
      url: 'https://github.com/kandluis/code-gen',
      stars: 23,
      summary: 'Automatic code generation using pre-trained language models.',
    },
    {
      name: 'kandluis/cs155-projects',
      url: 'https://github.com/kandluis/cs155-projects',
      stars: 14,
      summary: 'Network and web security projects (Stanford CS 155).',
    },
  ] satisfies OpenSourceProjectItem[],

  pressCoverage: [
    {
      outlet: 'CNBC',
      title: 'COVID-19 forced Google Maps to change how it predicts traffic',
      url: 'https://www.cnbc.com/2020/09/03/covid-19-forced-google-maps-to-change-how-it-predicts-traffic.html',
    },
    {
      outlet: 'The Verge',
      title: 'How Google Maps predicts traffic and ETAs with DeepMind AI',
      url: 'https://www.theverge.com/2020/9/3/21419632/how-google-maps-predicts-traffic-eta-ai-machine-learning-deepmind',
    },
    {
      outlet: 'VentureBeat',
      title: 'DeepMind claims its AI improved Google Maps travel time estimates by up to 50%',
      url: 'https://venturebeat.com/2020/09/03/deepmind-claims-its-ai-improved-google-maps-travel-time-estimates-by-up-to-50/',
    },
    {
      outlet: 'Engadget',
      title: 'Google Maps teams up with DeepMind to boost ETA accuracy',
      url: 'https://www.engadget.com/google-maps-deep-mind-ai-accuracy-140005698.html',
    },
    {
      outlet: 'CNET',
      title: "Here's how Google Maps uses AI to predict traffic and calculate routes",
      url: 'https://www.cnet.com/tech/mobile/heres-how-google-maps-uses-ai-to-predict-traffic-and-calculate-routes/',
    },
    {
      outlet: 'ZDNet',
      title: 'Google Maps and DeepMind enhance AI capabilities to improve route calculations',
      url: 'https://www.zdnet.com/article/google-maps-and-deepmind-enhance-ai-capabilities-to-improve-route-calculations/',
    },
  ],

  geometricDeepLearningTalkUrl: GEOMETRIC_DEEP_LEARNING_TALK_URL,
};
