/* ==========================================================================
   AETHER // OS Ã¢â‚¬â€ Portfolio Data Registry
   ========================================================================== */

export const PROFILE = {
  avatar: "./assets/images/profile.jpg",
  name: "Dhileepan Alagiri",
  handle: "Dhileep-an",
  headline: "Computer Science & Engineering Undergraduate | AI/ML, Python & IoT Developer",
  education: {
    degree: "B.E. in Computer Science and Engineering",
    period: "2024 Ã¢â‚¬â€œ 2028",
    institution: "Sathyabama Institute of Science and Technology, Deemed to be University",
    section: "Section A3",
    regNo: "44110156"
  },
  location: "Chennai, Tamil Nadu, India",
  // Update this contact email and Credly public profile URL when deploying personally
  email: "dhileepan.alagiri@aether-os.dev",
  links: {
    github: "https://github.com/Dhileep-an",
    linkedin: "https://www.linkedin.com/in/dhileepan-a-ab3509302/",
    credly: "https://www.credly.com/"
  }
};

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    title: "Languages",
    code: "LANG // CORE",
    skills: [
      "Python",
      "Java",
      "C",
      "SQL",
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)"
    ]
  },
  {
    id: "ai-ml",
    title: "AI, ML & Computer Vision",
    code: "NEURAL // AI",
    skills: [
      "Machine Learning",
      "Generative AI",
      "OpenCV",
      "Local LLM Inference (Ollama: phi3:mini)",
      "Local LLM Inference (Ollama: qwen2.5-coder:3b)",
      "Embeddings (nomic-embed-text)",
      "Data Quality & Preprocessing"
    ]
  },
  {
    id: "cloud-iot",
    title: "Cloud, IoT & Tools",
    code: "INFRA // OPS",
    skills: [
      "AWS (Educate Certified)",
      "Oracle Cloud Infrastructure (OCI)",
      "Blynk IoT Cloud",
      "Linux (Linux Mint Xfce)",
      "Git & GitHub",
      "Salesforce Trailhead",
      "Google Analytics (GA4)"
    ]
  }
];

export const PROJECTS = [

  {
    id: "last-wave",
    title: "Last Wave",
    category: "Mobile / UI & Audio App",
    filterKey: "ui-audio",
    status: "DEPLOYED CONCEPT",
    description:
      "A modern music streaming and audio player application featuring a dark neon aesthetic, custom waveform visuals, and Morse-code-inspired branding accents.",
    stack: ["Audio UI", "Waveform Visuals", "Dark Neon Design", "Morse Branding", "ES6+ / Mobile UI"],
    architecture:
      "Component-driven media playback interface engineered around high-contrast dark surfaces, synchronized waveform visualization states, and rhythmic Morse-code visual identity tokens.",
    highlights: [
      "Custom dark-neon media player layout with responsive playback controls and queue state.",
      "Dynamic waveform visualization aesthetics tuned for low-glare night listening.",
      "Distinctive Morse-code-inspired geometric branding accents across headers and badges."
    ],
    metrics: [
      { label: "Domain", value: "Audio & Media UI" },
      { label: "Theme", value: "Dark Neon / Morse" },
      { label: "Focus", value: "Interactive UX" }
    ],
    repoUrl: "https://github.com/Dhileep-an"
  },
  {
    id: "iot-water-quality",
    title: "IoT Water Quality Monitoring System",
    category: "IoT & Hardware",
    filterKey: "iot",
    status: "LIVE // DEPLOYED",
    description:
      "Real-time water quality telemetry system utilizing signal amplification and the Blynk mobile dashboard for live remote parameter monitoring and control.",
    stack: ["Blynk IoT Cloud", "Signal Amplification", "Embedded Sensors", "Real-Time Telemetry", "C / IoT"],
    architecture:
      "Sensor probe front-end paired with analog signal amplification stages feeding microcontroller telemetry streams directly into Blynk IoT Cloud virtual pins for real-time mobile monitoring.",
    highlights: [
      "Analog signal conditioning & amplification for reliable sensor voltage readings.",
      "Live remote parameter monitoring and threshold alerts via the Blynk mobile dashboard.",
      "Bidirectional hardware control hooks for remote calibration and actuator switching."
    ],
    metrics: [
      { label: "Cloud Bridge", value: "Blynk IoT Cloud" },
      { label: "Signal Path", value: "Amplified Analog" },
      { label: "Telemetry", value: "Real-Time Live" }
    ],
    repoUrl: "https://github.com/Dhileep-an/iot-water-quality-3d",
    liveUrl: "https://iot-water-quality-3d.onrender.com"
  },
  {
    id: "earthquake-damage-prediction",
    title: "Earthquake Damage Prediction",
    category: "Machine Learning & Data Science",
    filterKey: "ml-ds",
    status: "LIVE // DEPLOYED",
    description:
      "Full-stack seismic telemetry, P/S-wave early warning simulator, and Omori-Utsu aftershock & damage forecasting pipeline built on live USGS feeds.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "SciPy", "USGS API"],
    architecture:
      "End-to-end geophysical telemetry and statistical forecasting pipeline combining real-time USGS GeoJSON ingestion, P/S-wave propagation modeling, Aki's MLE b-value calibration, and Omori-Utsu Poisson aftershock probability estimation.",
    highlights: [
      "Real-time USGS earthquake feed streaming with interactive P-wave (6.0 km/s) and S-wave (3.5 km/s) early warning lead-time simulation.",
      "FastAPI + SciPy aftershock forecasting engine computing 24h, 7d, and 30d Poisson probabilities via regional Reasenberg-Jones calibration.",
      "Reproducible data preprocessing and multi-class seismic risk/damage modeling workflow for actionable disaster-response insights."
    ],
    metrics: [
      { label: "Task Type", value: "Forecasting & ML" },
      { label: "Input Data", value: "USGS Live & Structural" },
      { label: "Core Stack", value: "FastAPI / React / SciPy" }
    ],
    repoUrl: "https://github.com/Dhileep-an/seismopulse",
    liveUrl: "https://seismopulse-1.onrender.com"
  },
  {
    id: "cloud-file-manager",
    title: "Cloud File Manager",
    category: "Cloud & Web Systems",
    filterKey: "cloud",
    status: "WEB SYSTEM",
    description:
      "Web-based cloud storage and file organization interface supporting streamlined directory navigation, metadata inspection, and asset management.",
    stack: ["Cloud Storage UX", "HTML5 / CSS3", "JavaScript (ES6+)", "Metadata Inspector", "Asset Routing"],
    architecture:
      "Modular browser-based workspace modeling hierarchical directory trees, file metadata panels, and clean asset organization workflows suitable for cloud object backends.",
    highlights: [
      "Hierarchical folder traversal with instant asset filtering and clean state updates.",
      "Dedicated metadata inspection panel for tracking file types, sizes, and organization tags.",
      "Responsive split-pane cloud explorer UI built for clarity and rapid file triage."
    ],
    metrics: [
      { label: "Layer", value: "Cloud & Web UI" },
      { label: "Capabilities", value: "Nav + Metadata" },
      { label: "Design", value: "Modular ES6+" }
    ],
    repoUrl: "https://github.com/Dhileep-an/Cloud-file-manager-"
  },
   {
    id: "offline-lab-evaluator",
    title: "Offline-First Exam & Lab Code Evaluator",
    category: "Generative AI / Systems",
    filterKey: "genai",
    status: "LIVE // OFFLINE AI",
    description:
      "100% offline CSE study and lab evaluation platform powered by Ollama (phi3:mini and nomic-embed-text), FastAPI, and an isolated multi-language subprocess sandbox.",
    stack: ["FastAPI", "Ollama (phi3:mini)", "nomic-embed-text", "Python / Java / C", "NumPy RAG", "Tailwind CSS"],
    architecture:
      "Local FastAPI server paired with lightweight NumPy JSON vector retrieval over uploaded lecture PDFs, isolated 5-second subprocess code execution, and progressive AI hinting.",
    highlights: [
      "Extracts and embeds PDF lecture notes locally using pypdf, nomic-embed-text, and NumPy cosine similarity.",
      "Generates 2-mark, 16-mark, and lab coding problems with automated Python, Java, and C test-case execution.",
      "Provides 3-level progressive hints, code complexity grading, and downloadable Markdown revision sheets."
    ],
    metrics: [
      { label: "Runtime", value: "Ollama + FastAPI" },
      { label: "Models", value: "phi3:mini + nomic" },
      { label: "Sandbox", value: "Python / Java / C" }
    ],
    repoUrl: "https://github.com/Dhileep-an/offline-lab-evaluator",
    liveUrl: "https://dhileep-an.github.io/offline-lab-evaluator/"
  },
  {
    id: "aether-os-portfolio",
    title: "AETHER // OS Developer Portfolio",
    category: "Cloud & Web Systems",
    filterKey: "cloud",
    status: "LIVE // DEPLOYED",
    description:
      "Zero-dependency modular web portfolio designed as a browser-based operating system featuring a neural particle canvas, interactive bash terminal, Cmd/Ctrl+K command palette, and live resume generator.",
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas API", "GitHub Pages"],
    architecture:
      "Modular vanilla ES6 architecture with zero external runtime frameworks, pairing an HTML5 Canvas neural particle engine with a state-driven OS window manager, command palette, and terminal shell.",
    highlights: [
      "Engineered a zero-dependency ES6 module architecture requiring no Node.js build pipeline.",
      "Built an interactive Cyber Terminal, Command Palette (Ctrl+K), and Recruiter Fast-Track drawer.",
      "Deployed globally via GitHub Pages (https://dhileep-an.github.io/) with glassmorphism UI and reduced-motion support."
    ],
    metrics: [
      { label: "Architecture", value: "Zero-Dep ES6" },
      { label: "Live Host", value: "GitHub Pages" },
      { label: "Interactive", value: "OS Shell + Canvas" }
    ],
    repoUrl: "https://github.com/Dhileep-an/Dhileep-an.github.io"
  }
];

export const TIMELINE = [
  {
    type: "internship",
    role: "Remote Machine Learning Intern",
    org: "Cognifyz IT Solutions",
    period: "Internship",
    summary:
      "Built and submitted end-to-end machine learning models and predictive task deliverables, covering feature preparation, model training, and evaluation."
  },
  {
    type: "internship",
    role: "Remote Python Developer Intern",
    org: "Parsebridge Solutions",
    period: "Internship",
    summary:
      "Developed modular Python scripts and backend automation utilities focused on maintainability, clean data flows, and reliable execution."
  },
  {
    type: "internship",
    role: "Remote Python Developer Intern",
    org: "Axonmet Technologies",
    period: "Internship",
    summary:
      "Engineered Python application components and problem-solving modules tailored to structured software requirements."
  },
  {
    type: "internship",
    role: "Virtual Data Quality Assurance Intern",
    org: "YuvaIntern",
    period: "Internship",
    summary:
      "Performed dataset validation, cleaning, anomaly detection, and exploratory analysis using Python for Data Science."
  },
  {
    type: "leadership",
    role: "Campus Ambassador",
    org: "MyGov Campus Ambassador Platform",
    period: "Aug Ã¢â‚¬â€œ Sep 2026",
    summary:
      "Led student outreach and digital civic engagement initiatives across campus communities, driving participation in national digital programs."
  },
  {
    type: "leadership",
    role: "Event & Community Engagement",
    org: "Techno Summit 2025 & SDC Tamil Club Ã¢â‚¬â€ Sathyabama Institute of Science and Technology",
    period: "2025 Ã¢â‚¬â€œ Present",
    summary:
      "Active contributor to technical symposium coordination at Techno Summit 2025 and student cultural/technical community engagement with SDC Tamil Club."
  },
  {
    type: "education",
    role: "B.E. in Computer Science and Engineering",
    org: "Sathyabama Institute of Science and Technology, Deemed to be University",
    period: "2024 Ã¢â‚¬â€œ 2028",
    summary:
      "Undergraduate studies in Computer Science & Engineering (Section A3, Reg. No: 44110156), Chennai, Tamil Nadu, India. Core focus on AI/ML, algorithms, Python systems, and IoT."
  }
];

export const CREDENTIALS = [
  {
    id: "nsdc-imarticus",
    issuer: "Imarticus Learning Ã‚Â· NSDC",
    title: "NSDC Certified Ã¢â‚¬â€ Machine Learning & AI (PRIDE Training)",
    description:
      "Industry-aligned training and certification in Machine Learning and Artificial Intelligence under the National Skill Development Corporation (NSDC) PRIDE initiative.",
    badges: ["Machine Learning", "Artificial Intelligence", "NSDC Certified"],
    layout: "wide",
    linkUrl: null
  },
  {
    id: "aws-educate",
    issuer: "Amazon Web Services Ã‚Â· Credly",
    title: "AWS Educate Digital Badges",
    description:
      "Verified digital credentials covering Generative AI, Cloud Security, and Machine Learning Foundations hosted and verifiable on Credly.",
    badges: ["Generative AI", "Cloud Security", "ML Foundations", "Verified on Credly"],
    layout: "narrow",
    linkUrl: "https://www.credly.com/"
  },
  {
    id: "google-ga4",
    issuer: "Google Skillshop",
    title: "Google Analytics (GA4) Certification",
    description:
      "Validated proficiency in Google Analytics 4 event tracking, telemetry measurement, audience insights, and digital reporting.",
    badges: ["GA4", "Event Telemetry", "Analytics"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "swayam-nptel",
    issuer: "SWAYAM Ã‚Â· NPTEL",
    title: "SWAYAM-NPTEL Coursework",
    description:
      "Completed structured academic coursework in Python for Data Science and Data Structures, strengthening algorithmic foundations and analytical coding.",
    badges: ["Python for Data Science", "Data Structures", "NPTEL"],
    layout: "wide",
    linkUrl: null
  }
];

/**
 * Generates a clean plaintext resume string for one-click .TXT download.
 * @returns {string}
 */
export function buildResumeText() {
  const skillsLines = SKILL_CATEGORIES.map(
    (cat) => `  - ${cat.title}: ${cat.skills.join(", ")}`
  ).join("\n");

  const projectLines = PROJECTS.map(
    (p, idx) => `  ${idx + 1}. ${p.title} (${p.category})\n     ${p.description}`
  ).join("\n\n");

  const expLines = TIMELINE.filter((t) => t.type !== "education")
    .map((t) => `  - ${t.role} | ${t.org} (${t.period})\n    ${t.summary}`)
    .join("\n\n");

  const certLines = CREDENTIALS.map(
    (c) => `  - ${c.title} Ã¢â‚¬â€ ${c.issuer}`
  ).join("\n");

  return [
    "========================================================================",
    `${PROFILE.name.toUpperCase()} Ã¢â‚¬â€ DEVELOPER RESUME`,
    `${PROFILE.headline}`,
    "========================================================================",
    `Location : ${PROFILE.location}`,
    `GitHub   : ${PROFILE.links.github}`,
    `LinkedIn : ${PROFILE.links.linkedin}`,
    `Credly   : ${PROFILE.links.credly}`,
    `Email    : ${PROFILE.email}`,
    "",
    "EDUCATION",
    "---------",
    `  ${PROFILE.education.degree} (${PROFILE.education.period})`,
    `  ${PROFILE.education.institution}`,
    `  ${PROFILE.education.section} | Reg. No: ${PROFILE.education.regNo}`,
    "",
    "TECHNICAL SKILLS",
    "----------------",
    skillsLines,
    "",
    "FEATURED PROJECTS",
    "-----------------",
    projectLines,
    "",
    "EXPERIENCE, INTERNSHIPS & LEADERSHIP",
    "------------------------------------",
    expLines,
    "",
    "CERTIFICATIONS & CREDENTIALS",
    "----------------------------",
    certLines,
    ""
  ].join("\n");
}
