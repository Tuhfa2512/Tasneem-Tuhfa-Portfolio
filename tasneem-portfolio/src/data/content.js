// =============================================================================
// ALL SITE CONTENT LIVES IN THIS FILE.
// Edit the text below and save; the site updates by itself while
// `npm run dev` is running. You should not need to touch any component.
// =============================================================================

export const site = {
  name: "Tasneem Tuhfa",
  initials: "TT",
  roles: ["Machine Learning", "Applied AI", "Data Science"],
  location: "Dhaka, Bangladesh",
  availability: "Open to Junior AI/ML Engineer roles in Dhaka or remote.",
  resumeUrl: "/resume.pdf", // file: public/resume.pdf
  resumeDownloadName: "Tasneem_Tuhfa_Resume.pdf",
  profileImage: "/profile.jpg", // optional file: public/profile.jpg (initials show if missing)
};

// Sticky navigation. `id` must match the section id used on the page.
export const navItems = [
  { id: "about", label: "About" },
  { id: "highlights", label: "Highlights" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];

// ----------------------------------------------------------------------------
// 1. About
// ----------------------------------------------------------------------------
export const about = {
  paragraphs: [
    "CS graduate (2026) with research in machine learning, explainable AI and human-computer interaction.",
    "I build and evaluate models in Python and develop full-stack MERN applications, focused on reliable, user-centred technology.",
  ],
  facts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Degree", value: "BSc in CSE, BRAC University (2026)" },
    { label: "Focus", value: "Machine learning, explainable AI, HCI" },
    { label: "Languages", value: "Bangla and English" },
  ],
};

// ----------------------------------------------------------------------------
// 2. Highlights (three headline numbers, each with its context)
// ----------------------------------------------------------------------------
export const highlights = [
  {
    value: "2,381 → 100",
    unit: "features",
    label: "Malware detection with 95.8% fewer input features",
    context:
      "Static malware detection on the EMBER dataset. The 100-feature model reached an AUC of 0.9960, compared with 0.9977 for the full feature set.",
    source: "Ongoing research · journal manuscript in preparation",
  },
  {
    value: "93.3%",
    unit: "mean task completion",
    label: "Usability tests with 11 older adults",
    context:
      "Think-aloud tests of Aloy, a Bangla social media prototype designed for older adults.",
    source: "Undergraduate thesis · group research",
  },
  {
    value: "90.2",
    unit: "mean SUS score, out of 100",
    label: "System Usability Scale (n = 10)",
    context:
      "Ten respondents rated the Aloy prototype on the System Usability Scale after testing it.",
    source: "Undergraduate thesis · group research",
  },
];

// ----------------------------------------------------------------------------
// 3. Research
// `status` is shown as a badge. Keep it honest: nothing here is published.
// ----------------------------------------------------------------------------
export const researchNote =
  "Manuscripts listed as “in preparation” are unpublished work in progress.";

export const research = [
  {
    title: "Explainable Malware Detection",
    area: "Machine learning research",
    org: "BRAC University",
    status: "Ongoing · journal manuscript in preparation",
    points: [
      "Reduced the EMBER dataset’s feature set from 2,381 to 100 for static malware detection. The smaller model achieved an AUC of 0.9960, compared with 0.9977 for the full feature set.",
      "Used TreeSHAP to interpret model predictions and cross-validation to assess performance across data splits.",
      "Reviewed 31 papers and contributed to the research documentation and LaTeX manuscript.",
    ],
    tags: ["EMBER dataset", "Feature selection", "TreeSHAP", "Cross-validation", "LaTeX"],
  },
  {
    title: "Wearable Health Data",
    area: "Medical AI research",
    org: "",
    status: "Ongoing · conference paper in preparation",
    points: [
      "Analysed mcPHASES wearable data from 42 participants to study hormone imputation and anovulatory cycle detection.",
      "Explored data patterns and reviewed preliminary results with the research team to refine the study methods.",
    ],
    tags: ["mcPHASES dataset", "Exploratory data analysis", "Imputation"],
  },
  {
    title: "Older Adults and Social Media Usability",
    area: "Undergraduate thesis · human-computer interaction",
    org: "BRAC University",
    status: "Completed 2026 · group research",
    points: [
      "Conducted 22 interviews in Bangla with adults aged 55–70. Used reflexive thematic analysis in ATLAS.ti to organise 34 codes into seven themes describing usability barriers.",
      "Translated findings into eight design requirements and co-developed Aloy, a Bangla social media prototype for older adults, using the MERN stack.",
      "Evaluated Aloy with 11 older adults in think-aloud tests. Participants completed 93.3% of tasks on average, and 10 respondents gave a mean System Usability Scale score of 90.2/100.",
      "Checked the internal consistency of Technology Acceptance Model survey responses using Cronbach’s alpha.",
    ],
    tags: ["Interviews", "Thematic analysis", "ATLAS.ti", "Usability testing", "SUS", "MERN"],
  },
];

// ----------------------------------------------------------------------------
// 4. Projects
// To add a project, copy one block, paste it into the list and edit it.
//   image:      path to a screenshot in the public folder, for example
//               "/projects/skinbloom.png". Leave as "" to show a placeholder.
//   limitation: optional. Leave as "" to hide the box.
// ----------------------------------------------------------------------------
export const projects = [
  {
    title: "SkinBloom",
    subtitle: "AI-enhanced skincare platform",
    image: "",
    imageHint: "public/projects/skinbloom.png",
    points: [
      "Built a MERN application with an AI chatbot, skincare routine tracking, product comparisons, price tracking and dermatologist consultations.",
      "Implemented wishlists and shopping carts and deployed the application using Vercel and Render.",
    ],
    limitation: "",
    tags: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Vercel", "Render"],
    github: "https://github.com/Tuhfa2512/SkinBloom",
  },
  {
    title: "Student Stress Factors",
    subtitle: "Statistical analysis in Python",
    image: "",
    imageHint: "public/projects/stress-factors.png",
    points: [
      "Analysed 21 variables from 1,100 survey respondents using Spearman correlations, bootstrap confidence intervals, Mann-Whitney U tests and chi-square tests.",
      "Sleep quality and social support correlated with lower stress (Spearman ρ = −0.76 and −0.64, respectively).",
    ],
    limitation:
      "Correlation is not causation. The survey is cross-sectional and the public dataset may be simulated, so no causal claims are made.",
    tags: ["Python", "pandas", "SciPy", "Hypothesis testing", "Correlation analysis"],
    github: "https://github.com/Tuhfa2512/Survey-data-analysis-project",
  },
  {
    title: "Student Mental Health and Burnout Prediction",
    subtitle: "Machine learning classification",
    image: "",
    imageHint: "public/projects/burnout-prediction.png",
    points: [
      "Compared 11 classifiers, including XGBoost, Random Forest and support vector machines, using feature scaling and class resampling.",
      "XGBoost was the most accurate model at 66.02%.",
    ],
    limitation:
      "ROC-AUC scores stayed near chance and the classes are imbalanced, so the accuracy figure should not be read as strong predictive performance.",
    tags: ["Python", "scikit-learn", "XGBoost", "Classification", "Model evaluation"],
    github:
      "https://github.com/Tuhfa2512/Student-Burnout-Prediction-Using-Machine-Learning",
  },
  {
    title: "Tree Sterility Prediction",
    subtitle: "Machine learning analysis",
    image: "",
    imageHint: "public/projects/tree-sterility.png",
    points: [
      "Prepared 2,783 records across 24 variables using imputation, categorical encoding, robust scaling and a stratified 80/20 train-test split.",
      "Compared five classifiers using accuracy, precision, recall and ROC-AUC, and explored clusters with PCA and K-Means.",
    ],
    limitation:
      "Potential data leakage in the pipeline is documented in the project README.",
    tags: ["Python", "scikit-learn", "PCA", "K-Means", "Classification"],
    github: "https://github.com/Tuhfa2512/CSE-422-Project",
  },
  {
    title: "VLSM Routing",
    subtitle: "Network design in Cisco Packet Tracer",
    image: "",
    imageHint: "public/projects/vlsm-routing.png",
    points: [
      "Designed a six-network topology in Cisco Packet Tracer with VLSM, DHCP, DNS, static routing and RIPv2.",
      "Verified connectivity with Cisco IOS commands.",
    ],
    limitation: "",
    tags: ["Cisco Packet Tracer", "VLSM", "DHCP", "DNS", "Static routing", "RIPv2"],
    github: "https://github.com/Tuhfa2512/Packet-Tracer-VLSM-Routing-Project",
  },
];

// ----------------------------------------------------------------------------
// 5. Skills (grouped; no ratings)
// ----------------------------------------------------------------------------
export const skills = [
  {
    category: "Programming",
    items: ["Python", "SQL", "JavaScript", "C", "C++", "Java"],
  },
  {
    category: "Machine learning",
    items: [
      "Classification",
      "Clustering",
      "Feature selection",
      "Cross-validation",
      "Model evaluation",
      "Explainable AI (XAI)",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "PyTorch",
      "SHAP",
    ],
  },
  {
    category: "Data analysis",
    items: [
      "Data cleaning",
      "Exploratory data analysis (EDA)",
      "Hypothesis testing",
      "Correlation analysis",
      "pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "Excel",
    ],
  },
  {
    category: "Web and databases",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Tailwind CSS",
      "Vite",
      "Vercel",
      "Render",
    ],
  },
  {
    category: "Tools and research",
    items: [
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "Google Colab",
      "LaTeX",
      "ATLAS.ti",
      "Usability testing",
      "Mixed-methods research",
      "Technical writing",
    ],
  },
];

// ----------------------------------------------------------------------------
// 6. Education and Training
// ----------------------------------------------------------------------------
export const education = [
  {
    title: "BSc in Computer Science and Engineering",
    org: "BRAC University, Dhaka, Bangladesh",
    period: "2026",
    detail: "CGPA 3.34",
  },
  {
    title: "HSC, Science",
    org: "Viqarunnisa Noon School and College",
    period: "2021",
    detail: "GPA 5.00",
  },
];

export const training = [
  {
    title: "GCI World: Data Science Training Program",
    org: "Matsuo-Iwasawa Laboratory, The University of Tokyo",
    period: "Sep–Dec 2026 (expected)",
    courses: [],
  },
  {
    title: "DataCamp courses",
    org: "DataCamp",
    period: "",
    courses: [
      "Understanding Machine Learning",
      "Hypothesis Testing in Python",
      "Intermediate SQL",
      "Cleaning Data in Python",
      "Data Manipulation with pandas",
      "Joining Data with pandas",
      "Reshaping Data with pandas",
      "Introduction to NumPy",
      "Introduction to Python",
    ],
  },
  {
    title: "Grameenphone Academy courses",
    org: "Grameenphone Academy",
    period: "",
    courses: [
      "AI-Powered Analytics",
      "Data Analytics in the AI Era",
      "Data Foundations with AI",
      "From Insights to Influence",
    ],
  },
];

// ----------------------------------------------------------------------------
// 7. Leadership and Volunteering
// ----------------------------------------------------------------------------
export const leadership = [
  {
    role: "Community Volunteer",
    org: "Agesense Initiative",
    period: "2019–2022",
    points: [
      "Co-organised winter relief drives with peers to distribute food and warm clothing to older adults.",
    ],
  },
  {
    role: "Executive Member",
    org: "Viqarunnisa Noon Earth Club",
    period: "2017–2021",
    points: [
      "Organised tree-planting and plastic-reduction campaigns and coordinated logistics for workshops and inter-school competitions, including the National Earth Fest.",
    ],
  },
];

// ----------------------------------------------------------------------------
// 8. Contact (no phone number or street address, by design)
// ----------------------------------------------------------------------------
export const contact = {
  intro:
    "The quickest way to reach me is by email. I am happy to talk about Junior AI/ML Engineer roles in Dhaka or remote.",
  email: "tasneemtuhfa2@gmail.com",
  links: [
    {
      label: "LinkedIn",
      text: "linkedin.com/in/tasneem-tuhfa-53522730b",
      url: "https://www.linkedin.com/in/tasneem-tuhfa-53522730b",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      text: "github.com/Tuhfa2512",
      url: "https://github.com/Tuhfa2512",
      icon: "github",
    },
  ],
};
