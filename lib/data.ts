export const profile = {
  name: "Syed Azmul Hasan",
  shortName: "S. A. Hasan",
  headline: "Mathematics Graduate · AI/ML & Computer Vision Research · Data Analyst",
  tagline:
    "Mathematics graduate working on deep learning, computer vision, and deepfake and media forensics, with a focus on robust, efficient and trustworthy AI.",
  intro:
    "I am a Mathematics graduate (BSc Honours, JUST) whose research moves from a mathematical foundation to deep learning, computer vision, and deepfake and media forensics, with applications in healthcare and scientific machine learning. I am seeking a research-intensive Master's programme to extend this work on robust, efficient and trustworthy AI. Alongside research, I am building a data analyst career around Excel, Power BI and SQL: I clean and preprocess data, run statistical analysis, evaluate models and explain findings clearly to non-technical audiences.",
  email: "s.a.h.sabbir2001@gmail.com",
  linkedin: "https://www.linkedin.com/in/syed-azmul-hasan",
  github: "https://github.com/sabbir-just",
  orcid: "https://orcid.org/0009-0001-2309-3954",
  kaggle: "https://www.kaggle.com/models/syedazmulhasansabbir",
  portfolioLegacy: "https://syed-azmul-hasan-portfolio.vercel.app/",
  location: "Dhaka, Bangladesh",
  whatsapp: "+8801871610850",
  phonePrimary: "+8801871610850",
  phoneSecondary: "+8801518921449",
  facebook: "https://www.facebook.com/share/1BgZ8oVvY9/",
};

export const seoKeywords = [
  "AI Researcher",
  "Machine Learning",
  "Deepfake Detection",
  "Media Forensics",
  "Knowledge Distillation",
  "Computer Vision",
  "Deep Learning",
  "Data Analyst",
  "Mathematics Graduate",
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const highlights = [
  { value: "11", label: "Papers & manuscripts" },
  { value: "7", label: "As first author" },
  { value: "1", label: "Best Paper Award" },
  { value: "99.02%", label: "Thesis AUC (ViT-B/16)" },
];

export const education = [
  {
    degree: "BSc (Honours) in Mathematics",
    years: "2022–2026",
    institution: "Jashore University of Science and Technology (JUST)",
    detail:
      "Thesis: Benchmarking Deep Learning Models for Robust Deepfake Video Detection. Supervisor: Dr. Md. Farhad Bulbul.",
  },
  {
    degree: "Higher Secondary Certificate (Science)",
    years: "2020",
    institution: "Sabujbagh Government College, Dhaka",
    detail: "GPA 5.00 / 5.00",
  },
];

export const researchInterests = {
  primary: [
    "Computer Vision",
    "Deep Learning",
    "Deepfake & Media Forensics",
    "Efficient & Trustworthy AI",
  ],
  secondary: [
    "Knowledge Distillation",
    "Explainable AI",
    "ML for Healthcare",
    "Physics-Informed Neural Networks",
  ],
};

export const skills = {
  "Data Analysis & BI": [
    "Microsoft Excel",
    "Power BI",
    "SQL",
    "Data Cleaning",
    "Statistical Analysis",
    "Predictive Modelling",
    "Data Visualisation",
  ],
  "ML & Research": [
    "Deep Learning",
    "Computer Vision",
    "Knowledge Distillation",
    "Explainable AI",
    "Model Evaluation",
    "Experimental Design",
    "Benchmarking",
  ],
  Programming: ["Python", "SQL", "R", "MATLAB", "C/C++", "Java"],
  "Frameworks & Tools": [
    "PyTorch",
    "TensorFlow",
    "Scikit-Learn",
    "OpenCV",
    "LaTeX",
    "GitHub",
    "MS Office",
  ],
  Professional: [
    "Project Management",
    "Business Analysis",
    "Technical Communication",
    "Scientific Writing",
    "Research Methodology",
  ],
  Languages: [
    "Bangla (native)",
    "English (professional)",
    "Hindi (conversational)",
  ],
};

export const research = {
  title: "Benchmarking Deep Learning Models for Robust Deepfake Video Detection",
  description:
    "Undergraduate thesis at JUST, supervised by Dr. Md. Farhad Bulbul. A reproducible framework to distinguish authentic from manipulated video, benchmarking ResNet-18, EfficientNet-B0 and ViT-B/16 on FaceForensics++ and Celeb-DF v2, covering preprocessing, training, hyperparameter optimisation and evaluation.",
  metrics: [
    { label: "AUC", value: "99.02%" },
    { label: "Best Model", value: "ViT-B/16" },
    { label: "Benchmarks", value: "FF++ · CDF v2" },
  ],
};

export const projects = [
  {
    id: "01",
    title: "Robust Deepfake Video Detection",
    summary:
      "Benchmarked ResNet-18, EfficientNet-B0 and ViT-B/16 on FaceForensics++ and Celeb-DF v2, reaching 99.02% AUC with ViT-B/16, and studied video-level stability beyond frame-level accuracy.",
    tags: ["Computer Vision", "PyTorch", "ViT", "CNN"],
  },
  {
    id: "02",
    title: "Knowledge Distillation for Deepfake Detection",
    summary:
      "Dual- and four-teacher distillation pipelines (Progressive Dual-Teacher KD, QuadKD) that train compact detectors, with a controlled study of how distillation affects cross-domain generalization.",
    tags: ["Knowledge Distillation", "Model Compression", "Domain Generalization"],
  },
  {
    id: "03",
    title: "VerifAI — Infinity AI BuildFest 2026",
    summary:
      "Deepfake-detection product concept built as Team Lead of Team JUSTNova, taken from the Preliminary Round to the Final Round of a national AI competition.",
    tags: ["Product", "Deepfake Detection", "Team Lead"],
  },
  {
    id: "04",
    title: "Fractional PINNs for Drug Delivery",
    summary:
      "Regime-dependent analysis of fractional physics-informed neural networks for reaction–diffusion drug delivery systems. Session Best Paper Award, IEEE WIECON-ECE 2026.",
    tags: ["PINNs", "Applied Mathematics", "Scientific ML"],
  },
];

export type Publication = {
  id: string;
  title: string;
  venue: string;
  role: "First author" | "Co-author";
  status: string;
  doi?: string;
  note?: string;
};

export const publicationSummary =
  "3 journal articles (2 published, 1 accepted) · 4 journal manuscripts under review · 4 accepted conference papers";

export const publications: Publication[] = [
  {
    id: "J1",
    title:
      "Beyond Frame-Level Accuracy: Analyzing Video-Level Stability in Transformer-Based Deepfake Forensics",
    venue: "International Journal of Intelligent Systems (Wiley), JIF 4.8",
    role: "First author",
    status: "Published",
    doi: "https://doi.org/10.1155/int/6801006",
  },
  {
    id: "J2",
    title:
      "Knowledge Distillation Does Not Uniformly Preserve Cross-Domain Generalization in Deepfake Detection: A Controlled Teacher–Student Study",
    venue: "Acadlore Transactions on AI and Machine Learning, 5(4): 289–304, 2026",
    role: "First author",
    status: "Published",
    doi: "https://doi.org/10.56578/ataiml050402",
  },
  {
    id: "J3",
    title:
      "DegradeGuard: Degradation-Aware Training of EfficientNet-B0 for Robust Frame-Level Deepfake Detection",
    venue: "Journal on Artificial Intelligence (Tech Science Press)",
    role: "First author",
    status: "Accepted",
  },
  {
    id: "M1",
    title:
      "Progressive Dual-Teacher Knowledge Distillation with Domain-Aware Training for Efficient and Generalizable DeepFake Detection",
    venue: "IEEE Transactions on Information Forensics and Security, JIF 8.7",
    role: "First author",
    status: "Under Review",
  },
  {
    id: "M2",
    title:
      "QuadKD: Domain-Specialized Four-Teacher Distillation for Cross-Domain DeepFake Detection",
    venue: "IEEE Transactions on Artificial Intelligence, JIF 6.1",
    role: "First author",
    status: "Under Review",
  },
  {
    id: "M3",
    title:
      "Pixel-Space vs. Frequency-Domain Pseudo-Fakes: A Controlled Multi-Seed Study of Cross-Dataset Transfer in a Multi-Stream GenConViT Video Detector",
    venue: "Computer Vision and Image Understanding (Elsevier), JIF 3.6",
    role: "First author",
    status: "Under Review",
  },
  {
    id: "M4",
    title:
      "A Dual-Branch Topological-Visual Network for Solar Panel Fault Classification",
    venue: "Signal, Image and Video Processing (Springer Nature), JIF 2.7",
    role: "Co-author",
    status: "Under Review",
  },
  {
    id: "C1",
    title: "Cross-Dataset Generalization of Knowledge-Distilled Deepfake Detectors",
    venue: "12th IEEE WIECON-ECE 2026",
    role: "First author",
    status: "Accepted",
  },
  {
    id: "C2",
    title:
      "Compact and Calibrated: Multi-Component Knowledge Distillation for Lightweight LLM Jailbreak Prompt Detection",
    venue: "5th IEEE RAAICON 2026",
    role: "Co-author",
    status: "Accepted",
  },
  {
    id: "C3",
    title:
      "Predicting Occupational Stress Among Nurses Using Wearable Physiological Sensors: A Machine Learning and Explainable AI Approach",
    venue: "2026 IEEE BECITHCON",
    role: "Co-author",
    status: "Accepted",
  },
  {
    id: "C4",
    title:
      "Regime-Dependent Performance Analysis of Fractional Physics-Informed Neural Networks for Reaction–Diffusion Drug Delivery Systems",
    venue: "12th IEEE WIECON-ECE 2026",
    role: "Co-author",
    status: "Accepted",
    note: "Session Best Paper Award (TS-15: Bioinformatics and Computational Biology). Poster version presented at UKAI 2026, Nottingham, UK.",
  },
];

export const posters = [
  {
    year: "Sep 2026",
    title:
      "Regime-Dependent Performance Analysis of Fractional PINNs for Reaction–Diffusion Drug Delivery Systems",
    venue: "UKAI 2026, Nottingham, UK · Poster (co-author)",
  },
  {
    year: "Sep 2026",
    title:
      "Integrating Artificial Intelligence in Microbial Diagnostics: A Vision Transformer Framework with Built-in Interpretability",
    venue: "NEXTGEN MICROBIOLOGY II, 2nd National Conference & Workshop, JUST · Oral presentation",
  },
  {
    year: "Jan 2026",
    title:
      "Global-Context Vision Transformers for Attention-Based Deepfake Detection from Video Frames",
    venue: "University Day 2026, Research Cell, JUST · Poster",
  },
  {
    year: "Jul 2025",
    title:
      "Bridging Cheminformatics and Computer Vision: Toxicity Prediction of 2D Molecular Structures Using Vision Transformers",
    venue: "National Pharma Conference, Dept. of Pharmacy, JUST · Poster",
  },
  {
    year: "Jun 2025",
    title:
      "Image-Based Toxicity Classification Using Vision Transformers on 2D Molecular Structure Diagrams",
    venue: "Mathematics in Modern World, Dept. of Mathematics, JUST · Poster",
  },
];

export const experience = [
  {
    role: "Undergraduate Researcher — Robust Deepfake Video Detection",
    duration: "1 Year · JUST",
    points: [
      "Designed and developed a framework to distinguish authentic from manipulated video, supervised by Dr. Md. Farhad Bulbul.",
      "Benchmarked ResNet-18, EfficientNet-B0 and ViT-B/16 on FaceForensics++ and Celeb-DF v2.",
      "Led data preprocessing, training, hyperparameter optimisation and evaluation, with a focus on reproducibility.",
      "Achieved 99.02% AUC with ViT-B/16 in this benchmark.",
    ],
  },
  {
    role: "Private Tutor — Mathematics & Science",
    duration: "About 4 Years",
    points: [
      "Adapted lesson plans to each student's needs and learning pace.",
      "Explained abstract mathematical and scientific concepts clearly to secondary and higher-secondary students.",
    ],
  },
];

export const leadership = [
  {
    role: "Team Lead",
    org: "Team JUSTNova · Infinity AI BuildFest 2026",
    points: [
      "Led the team from the Preliminary Round to the Final Round of a national AI competition hosted by CloudCamp Bangladesh and BRAC University.",
      "Built VerifAI, a deepfake-detection product concept, and explained the technical work to non-specialist audiences.",
    ],
  },
  {
    role: "Treasurer",
    org: "Dhaka Association, JUST",
    points: [
      "Managed budgeting, financial records and event resource planning.",
      "Coordinated between students and university administration.",
    ],
  },
];

export const certifications = [
  "Data Analysis (Excel, Power BI, SQL) — in progress",
  "Data Analysis with Python — EDGE Project, Bangladesh Computer Council, ICT Division (2025)",
  "CS403: Introduction to Modern Database Systems — Saylor Academy (2025)",
  "Introduction to MS Excel — Simplilearn SkillUp (2025)",
  "Introduction to Basic Finance — Simplilearn SkillUp (2025)",
  "Project Management 101 — Simplilearn SkillUp (2025)",
  "Generative AI for Beginners — Simplilearn SkillUp (2025)",
];
