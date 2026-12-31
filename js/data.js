/* ==========================================================================
   AETHER // OS — Portfolio Data Registry
   ========================================================================== */

export const PROFILE = {
  avatar: "./assets/images/profile.jpg",
  name: "Dhileepan Alagiri",
  handle: "Dhileep-an",
  headline:
    "B.E. Computer Science & Engineering Student (2024–2028) | Offline-First AI/RAG, 3D IoT & Full-Stack Telemetry",
  focus:
    "Offline-first AI/RAG systems, 3D IoT digital twins, full-stack telemetry, and Python/C++/web engineering.",
  education: {
    degree: "B.E. Computer Science & Engineering",
    period: "2024–2028",
    institution: "Sathyabama Institute of Science and Technology",
    section: "Section A3",
    regNo: "44110156"
  },
  location: "Chennai, Tamil Nadu, India",
  email: "dhileepan.alagiri@aether-os.dev",
  links: {
    github: "https://github.com/Dhileep-an",
    linkedin: "https://www.linkedin.com/in/dhileepan-a-ab3509302/",
    leetcode: "https://leetcode.com/u/Dhileepan3009/",
    leetcodeHandle: "Dhileepan3009",
    credly: "https://www.credly.com/"
  }
};

export const SKILL_CATEGORIES = [
  {
    id: "languages-core",
    title: "Languages & Core",
    code: "LANG // CORE",
    skills: [
      "Python (Pandas, NumPy, SciPy, Scikit-Learn)",
      "C",
      "C++",
      "Java",
      "HTML / CSS",
      "TypeScript",
      "JavaScript"
    ]
  },
  {
    id: "frontend-3d",
    title: "Frontend & 3D",
    code: "UI // SPATIAL",
    skills: [
      "React",
      "Tailwind CSS",
      "Three.js / React Three Fiber"
    ]
  },
  {
    id: "backend-ai-cloud",
    title: "Backend, AI & Cloud",
    code: "NEURAL // INFRA",
    skills: [
      "FastAPI",
      "Ollama (phi4-mini, nomic-embed-text, qwen2.5-coder:3b)",
      "SQLite",
      "MySQL",
      "AWS (S3, Lambda)",
      "Oracle Cloud Always Free",
      "Render",
      "GitHub Pages"
    ]
  }
];

export const PROJECTS = [
  {
    id: "bawa-ai",
    title: "BAWA AI — Offline Personal Assistant & RAG",
    category: "AI & Local Systems",
    filterKey: "ai-rag",
    status: "ACTIVE // LOCAL-FIRST",
    year: "2026",
    description:
      "Local offline-first personal assistant and RAG system. Features a Tkinter desktop GUI, streaming Ollama inference with phi4-mini, SQLite memory (data/bawa.db), and local document RAG with nomic-embed-text (data/documents.db) for PDF, DOCX, TXT, and MD files.",
    stack: [
      "Python",
      "Tkinter",
      "Ollama (phi4-mini)",
      "nomic-embed-text",
      "SQLite",
      "RAG"
    ],
    architecture:
      "Multi-threaded Tkinter desktop application using a thread-safe UI queue for live token streaming from local Ollama (phi4-mini), persistent SQLite chat memory (data/bawa.db), and a separate vector/document store (data/documents.db) powered by nomic-embed-text.",
    highlights: [
      "Streams responses live from local Ollama (phi4-mini) via background threads with instant Stop interruption and server status checks.",
      "Persists chat history locally in SQLite (data/bawa.db) with bounded 20-message context windows for low-memory execution.",
      "Built-in Document Intelligence panel for .pdf, .docx, .txt, and .md files stored in data/documents.db with overlapping chunking, nomic-embed-text semantic search, and source citations."
    ],
    metrics: [
      { label: "Inference", value: "Ollama (phi4-mini)" },
      { label: "Memory DB", value: "data/bawa.db" },
      { label: "RAG Store", value: "data/documents.db" }
    ],
    hasArchitectureModal: true,
    repoUrl: "https://github.com/Dhileep-an/BAWA-AI"
  },
  {
    id: "iot-water-quality-3d",
    title: "3D IoT Water Quality Monitoring Digital Twin",
    category: "IoT & Digital Twin",
    filterKey: "iot",
    status: "LIVE // DEPLOYED",
    description:
      "Interactive 3D digital twin for real-time water quality telemetry featuring a hexagonal acrylic tank, pH/turbidity/temperature probes, amplifier PCB (no DO sensor or alerting), ESP32, and Blynk V0–V4 telemetry.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Three Fiber",
      "ESP32",
      "Blynk V0–V4"
    ],
    architecture:
      "React + TypeScript + Tailwind CSS frontend rendering a custom React Three Fiber scene (WaterTwinScene.tsx) synchronized with ESP32 microcontroller telemetry streamed over Blynk virtual pins V0–V4.",
    highlights: [
      "Custom React Three Fiber 3D scene (WaterTwinScene.tsx) modeling a hexagonal acrylic tank with pH, turbidity, and temperature probes.",
      "Includes the modeled analog amplifier PCB hardware stage with no DO sensor or alerting subsystem.",
      "Live telemetry integration mapped to ESP32 sensor readings via Blynk virtual pins V0–V4."
    ],
    metrics: [
      { label: "3D Scene", value: "WaterTwinScene.tsx" },
      { label: "Hardware", value: "ESP32 + Amp PCB" },
      { label: "Telemetry", value: "Blynk V0–V4" }
    ],
    repoUrl: "https://github.com/Dhileep-an/iot-water-quality-3d",
    liveUrl: "https://iot-water-quality-3d.onrender.com"
  },
  {
    id: "seismopulse",
    title: "SeismoPulse",
    category: "ML & Full-Stack Telemetry",
    filterKey: "ml-ds",
    status: "LIVE // DEPLOYED",
    description:
      "Full-stack seismic telemetry, P/S-wave early warning simulator, and earthquake damage prediction pipeline powered by FastAPI, React, TypeScript, SciPy, and live USGS feeds.",
    stack: ["FastAPI", "React", "TypeScript", "SciPy", "USGS API", "Python"],
    architecture:
      "End-to-end geophysical telemetry and statistical forecasting pipeline combining real-time USGS GeoJSON ingestion, P/S-wave propagation modeling, and SciPy-backed earthquake damage prediction.",
    highlights: [
      "Live USGS earthquake feed streaming with interactive P-wave and S-wave early warning lead-time simulation.",
      "FastAPI + SciPy backend engine for aftershock probability and earthquake damage prediction.",
      "Responsive React + TypeScript telemetry dashboard deployed live on Render."
    ],
    metrics: [
      { label: "Backend", value: "FastAPI + SciPy" },
      { label: "Frontend", value: "React + TypeScript" },
      { label: "Data Feed", value: "USGS Live" }
    ],
    repoUrl: "https://github.com/Dhileep-an/seismopulse",
    liveUrl: "https://seismopulse-1.onrender.com"
  },
  {
    id: "aero-drive",
    title: "Aero Drive (Cloud File Manager)",
    category: "Cloud & Web Systems",
    filterKey: "cloud",
    status: "LIVE // DEPLOYED",
    description:
      "Web-based cloud file manager supporting streamlined directory navigation, metadata inspection, and asset organization, deployed live on Render.",
    stack: ["HTML5 / CSS3", "JavaScript", "Cloud Storage UX", "Render"],
    architecture:
      "Modular browser-based workspace modeling hierarchical directory trees, file metadata panels, and clean asset organization workflows.",
    highlights: [
      "Hierarchical folder traversal with instant asset filtering and clean state updates.",
      "Dedicated metadata inspection panel for tracking file types, sizes, and organization tags.",
      "Deployed live on Render for rapid browser-based file triage."
    ],
    metrics: [
      { label: "Layer", value: "Cloud & Web UI" },
      { label: "Host", value: "Render" },
      { label: "Status", value: "Live Deployed" }
    ],
    repoUrl: "https://github.com/Dhileep-an/Cloud-file-manager-",
    liveUrl: "https://cloud-file-manager-1.onrender.com"
  },
  {
    id: "offline-lab-evaluator",
    title: "Offline-First Exam & Lab Code Evaluator",
    category: "AI & Local Systems",
    filterKey: "ai-rag",
    status: "LIVE // OFFLINE AI",
    description:
      "100% offline CSE study and lab evaluation platform powered by FastAPI, Ollama (phi3:mini + nomic-embed-text), and an isolated multi-language subprocess sandbox.",
    stack: [
      "FastAPI",
      "Ollama (phi3:mini)",
      "nomic-embed-text",
      "Python / Java / C",
      "Multi-Language Sandbox"
    ],
    architecture:
      "Local FastAPI server paired with lightweight vector retrieval over uploaded lecture PDFs, isolated multi-language subprocess code execution, and progressive AI hinting.",
    highlights: [
      "Extracts and embeds PDF lecture notes locally using nomic-embed-text for offline semantic retrieval.",
      "Generates exam and lab coding problems with automated Python, Java, and C test-case execution.",
      "Provides progressive hints, complexity grading, and downloadable Markdown revision sheets."
    ],
    metrics: [
      { label: "Runtime", value: "FastAPI + Ollama" },
      { label: "Models", value: "phi3:mini + nomic" },
      { label: "Sandbox", value: "Multi-Language" }
    ],
    repoUrl: "https://github.com/Dhileep-an/offline-lab-evaluator",
    liveUrl: "https://dhileep-an.github.io/offline-lab-evaluator/"
  },
  {
    id: "lost-whale",
    title: "LOST WHALE (Hybrid Android Music Player)",
    category: "Mobile / UI & Audio App",
    filterKey: "ui-audio",
    status: "REBRANDED // ANDROID",
    description:
      "Hybrid Android music player built with Google Antigravity for local and streaming audio playback.",
    stack: [
      "Android",
      "Google Antigravity",
      "Local Playback",
      "Streaming Audio",
      "Dark Neon UI"
    ],
    architecture:
      "Hybrid Android media playback application built with Google Antigravity, combining local device audio library indexing with streaming playback under a dark-neon HUD aesthetic.",
    highlights: [
      "Hybrid Android audio player identity with refreshed dark-neon visual styling.",
      "Supports both local device audio playback and streaming audio sources.",
      "Built with Google Antigravity featuring low-glare dark-neon playback controls."
    ],
    metrics: [
      { label: "Platform", value: "Hybrid Android" },
      { label: "Built With", value: "Google Antigravity" },
      { label: "Playback", value: "Local + Streaming" }
    ],
    repoUrl: "https://github.com/Dhileep-an"
  },
  {
    id: "aether-os-portfolio",
    title: "AETHER // OS Developer Portfolio",
    category: "Cloud & Web Systems",
    filterKey: "cloud",
    status: "LIVE // DEPLOYED",
    description:
      "Zero-dependency modular web portfolio designed as a browser-based cyberpunk dark-neon HUD OS featuring a neural particle canvas, interactive terminal, Ctrl+K command palette, and live resume generator.",
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas API", "GitHub Pages"],
    architecture:
      "Modular vanilla ES6 architecture with zero external runtime frameworks, pairing an HTML5 Canvas neural particle engine with a state-driven OS window manager, command palette, and terminal shell.",
    highlights: [
      "Zero-dependency ES6 module architecture requiring no Node.js build pipeline.",
      "Interactive Cyber Terminal, Command Palette (Ctrl+K), and Recruiter Fast-Track drawer.",
      "Deployed globally via GitHub Pages (https://dhileep-an.github.io) with Morse-code-inspired branding."
    ],
    metrics: [
      { label: "Architecture", value: "Zero-Dep ES6" },
      { label: "Live Host", value: "GitHub Pages" },
      { label: "Theme", value: "Dark-Neon HUD" }
    ],
    repoUrl: "https://github.com/Dhileep-an/Dhileep-an.github.io",
    liveUrl: "https://dhileep-an.github.io"
  },
  {
    id: "ar-solar-system",
    title: "AR Solar System",
    category: "Augmented Reality & 3D",
    filterKey: "ar-3d",
    status: "LIVE // DEPLOYED",
    year: "August 2026",
    repoUrl: "https://github.com/Dhileep-an/ar-solar-system",
    liveUrl: "https://ar-solar-system.onrender.com",
    description:
      "An interactive Augmented Reality (AR) solar system experience and academic presentation designed to visualize planetary orbits, scale, and celestial mechanics in real-world space. Developed collaboratively at Sathyabama Institute of Science and Technology.",
    stack: [
      "Vite",
      "TypeScript",
      "Three.js",
      "WebXR",
      "Augmented Reality (AR)"
    ],
    architecture:
      "Interactive 3D planetary visualization and AR presentation workflow enabling spatial exploration of orbital paths, relative scale, and celestial mechanics for classroom demonstrations.",
    highlights: [
      "Interactive 3D planetary models with orbital visualization",
      "WebXR hit-test AR placement with automatic OrbitControls 3D fallback",
      "Designed for immersive classroom and academic demonstrations",
      "Collaborative team project with Sathyabama CSE peers (Dani Christ, Aditiya, Elliot Josiah, and Chandrakumar)"
    ],
    metrics: [
      { label: "Timeline", value: "August 2026" },
      { label: "Domain", value: "AR + 3D Education" },
      { label: "Institution", value: "SIST Chennai" }
    ]
  },
  {
    id: "academic-secondary-suite",
    title: "Secondary & Academic Engineering Suite",
    category: "Academic & Core Systems",
    filterKey: "academic",
    status: "ARCHIVED // ACADEMIC",
    description:
      "Collection of academic and foundational projects including an AR Solar System presentation (with teammates Dani Christ, Aditiya, Elliot josiah, Chandrakumar), Kaggle Titanic baseline, base44.app task manager, and YuvaIntern C++ console suite (7 apps) + Data Quality Assurance.",
    stack: ["C++", "Python", "Kaggle", "AR Presentation", "base44.app"],
    architecture:
      "Diverse engineering deliverables spanning augmented reality team presentations, tabular ML baselines, no-code/low-code task management, and modular C++ console applications.",
    highlights: [
      "AR Solar System presentation built collaboratively with Dani Christ, Aditiya, Elliot josiah, and Chandrakumar.",
      "Kaggle Titanic survival prediction baseline and YuvaIntern Data Quality Assurance workflows.",
      "YuvaIntern C++ console suite (7 apps) and a base44.app task manager prototype."
    ],
    metrics: [
      { label: "C++ Suite", value: "7 Console Apps" },
      { label: "ML Baseline", value: "Kaggle Titanic" },
      { label: "Team AR", value: "Solar System" }
    ],
    repoUrl: "https://github.com/Dhileep-an"
  }
];

export const TIMELINE = [
  {
    type: "leadership",
    role: "Core Volunteer — Techno Summit",
    org: "Sathyabama Institute of Science and Technology",
    period: "Oct 2026 (also Sept 2025)",
    summary:
      "Served as Core Volunteer for Techno Summit at Sathyabama Institute of Science and Technology (Oct 2026), following active participation in Sept 2025."
  },
  {
    type: "education",
    role: "IEEE LaTeX Research Paper Compilation",
    org: "Academic Research",
    period: "Sept 2026",
    summary:
      "Compiled and formatted a technical research paper in IEEE LaTeX template standards."
  },
  {
    type: "leadership",
    role: "MyGov Campus Ambassador, Internshala Student Partner & SSoC Representative",
    org: "MyGov / Internshala / Social Summer of Code",
    period: "Aug–Sept 2026",
    summary:
      "MyGov Campus Ambassador (Aug–Sept 2026), Internshala Student Partner, and Social Summer of Code representative (Aug 2026), driving student outreach and open-source engagement."
  },
  {
    type: "internship",
    role: "Virtual Data Quality Assurance & C++ Intern",
    org: "YuvaIntern",
    period: "Virtual Internship",
    summary:
      "Completed Data Quality Assurance workflows (dataset validation, cleaning, and exploratory analysis) alongside a C++ console suite of 7 applications."
  },
  {
    type: "internship",
    role: "Remote Machine Learning Intern",
    org: "Cognifyz IT Solutions",
    period: "Virtual Internship",
    summary:
      "Built and submitted end-to-end machine learning models and predictive task deliverables covering feature preparation, training, and evaluation."
  },
  {
    type: "internship",
    role: "Remote Python Developer Intern",
    org: "Parsebridge Solutions",
    period: "Virtual Internship",
    summary:
      "Developed modular Python scripts and backend automation utilities focused on maintainability, clean data flows, and reliable execution."
  },
  {
    type: "internship",
    role: "Remote Python Developer Intern",
    org: "Axonmet Technologies",
    period: "Virtual Internship",
    summary:
      "Engineered Python application components and problem-solving modules tailored to structured software requirements."
  },
  {
    type: "education",
    role: "B.E. Computer Science & Engineering",
    org: "Sathyabama Institute of Science and Technology",
    period: "2024–2028",
    summary:
      "Undergraduate studies in Computer Science & Engineering (Section A3, Reg: 44110156), Chennai, Tamil Nadu, India. Focus on offline-first AI/RAG, 3D IoT digital twins, full-stack telemetry, and Python/C++/web engineering."
  }
];

export const CREDENTIALS = [
  {
    id: "nptel-python-ds",
    issuer: "NPTEL",
    title: "Python for Data Science",
    description:
      "Structured academic coursework and certification in Python for Data Science covering data analysis and scientific computing.",
    badges: ["Python", "Data Science", "2025"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "scaler-java",
    issuer: "Scaler Academy",
    title: "Java Programming: Beginner to Advanced",
    description:
      "Comprehensive Java programming track covering core syntax, OOP, and advanced language fundamentals.",
    badges: ["Java", "OOP", "2025"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "great-learning-c",
    issuer: "Great Learning",
    title: "Programming in C",
    description:
      "Foundational C programming certification strengthening low-level logic, pointers, and memory fundamentals.",
    badges: ["C", "Core Systems", "2025"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "reliance-python-ds",
    issuer: "Reliance Skills Academy Foundation",
    title: "Python for Data Science",
    description:
      "Applied certification in Python for Data Science focusing on data manipulation and analytical workflows.",
    badges: ["Python", "Data Science", "2025"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "ibm-cloud",
    issuer: "IBM SkillsBuild",
    title: "Cloud Computing Fundamentals",
    description:
      "Core cloud architecture, deployment models, and service fundamentals certified through IBM SkillsBuild.",
    badges: ["Cloud", "IBM SkillsBuild", "2026"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "imarticus-nsdc",
    issuer: "Imarticus Learning · NSDC",
    title: "Machine Learning & AI PRIDE Training",
    description:
      "Industry-aligned, NSDC-certified training program in Machine Learning and Artificial Intelligence.",
    badges: ["Machine Learning", "AI", "NSDC-certified"],
    layout: "wide",
    linkUrl: null
  },
  {
    id: "google-ga4",
    issuer: "Google Skillshop",
    title: "Google Analytics GA4",
    description:
      "Validated proficiency in Google Analytics 4 event tracking, telemetry measurement, and reporting.",
    badges: ["GA4", "Analytics", "Google Skillshop"],
    layout: "narrow",
    linkUrl: null
  },
  {
    id: "aws-educate",
    issuer: "AWS Educate · Credly",
    title: "AWS Educate Digital Badges",
    description:
      "Verified digital badges via Credly covering Generative AI, Security, and Machine Learning.",
    badges: ["Generative AI", "Security", "Machine Learning", "Credly"],
    layout: "wide",
    linkUrl: "https://www.credly.com/"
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
    (p, idx) =>
      `  ${idx + 1}. ${p.title} (${p.category} | ${p.status})\n     ${p.description}`
  ).join("\n\n");

  const expLines = TIMELINE.filter((t) => t.type !== "education")
    .map((t) => `  - ${t.role} | ${t.org} (${t.period})\n    ${t.summary}`)
    .join("\n\n");

  const certLines = CREDENTIALS.map(
    (c) => `  - ${c.title} — ${c.issuer}`
  ).join("\n");

  return [
    "========================================================================",
    `${PROFILE.name.toUpperCase()} (@${PROFILE.handle}) — DEVELOPER RESUME`,
    `${PROFILE.headline}`,
    "========================================================================",
    `Location : ${PROFILE.location}`,
    `GitHub   : ${PROFILE.links.github}`,
    `LinkedIn : ${PROFILE.links.linkedin}`,
    `LeetCode : ${PROFILE.links.leetcode} (${PROFILE.links.leetcodeHandle})`,
    `Credly   : ${PROFILE.links.credly}`,
    `Email    : ${PROFILE.email}`,
    "",
    "FOCUS",
    "-----",
    `  ${PROFILE.focus}`,
    "",
    "EDUCATION",
    "---------",
    `  ${PROFILE.education.degree} (${PROFILE.education.period})`,
    `  ${PROFILE.education.institution}`,
    `  ${PROFILE.education.section} | Reg: ${PROFILE.education.regNo}`,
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

export const BAWA_ARCHITECTURE = {
  id: "bawa-ai",
  title: "BAWA AI — System Architecture & RAG Pipeline",
  subtitle: "OFFLINE-FIRST LOCAL LLM // THREAD-SAFE TKINTER + OLLAMA + DUAL SQLITE",
  path: "~/projects/bawa-ai/architecture-rag.hud",
  layers: [
    {
      code: "LAYER 01 // GUI",
      title: "Desktop GUI Layer",
      name: "Tkinter Desktop Interface",
      accent: "cyan",
      details: [
        "Streaming token output via thread-safe UI queue",
        "Chat controls & instant Stop interruption",
        "Document ingestion trigger & status checks"
      ]
    },
    {
      code: "LAYER 02 // INFERENCE",
      title: "Inference Engine",
      name: "Local Ollama Runtime",
      accent: "sky",
      badge: "phi4-mini",
      details: [
        "Local phi4-mini streaming responses",
        "100% offline-first execution",
        "Zero cloud API calls or external telemetry"
      ]
    }
  ],
  storage: [
    {
      code: "SQLITE // MEMORY",
      title: "Conversational Memory",
      dbPath: "data/bawa.db",
      description: "Session history & bounded 20-message context recall for low-memory execution."
    },
    {
      code: "SQLITE // VECTORS",
      title: "Document Vector Store",
      dbPath: "data/documents.db",
      description: "Chunked embeddings generated locally via nomic-embed-text with source citations."
    }
  ],
  ragPipeline: [
    {
      step: "01",
      title: "Local Files",
      detail: "PDF · DOCX · TXT · MD"
    },
    {
      step: "02",
      title: "Text Extraction & Chunking",
      detail: "Overlapping text segments"
    },
    {
      step: "03",
      title: "Embedding",
      detail: "nomic-embed-text → documents.db"
    },
    {
      step: "04",
      title: "Similarity Retrieval",
      detail: "Semantic top-k matching"
    },
    {
      step: "05",
      title: "Prompt Augmentation",
      detail: "Inject context + citations"
    },
    {
      step: "06",
      title: "Streaming Response",
      detail: "phi4-mini → Tkinter GUI"
    }
  ]
};
