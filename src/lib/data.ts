// ─── Site Data ────────────────────────────────────────────────────────────────
// Edit this file to update all content across the portfolio.

export const siteConfig = {
  name: "Joel Udoji",
  role:  "Full-Stack Developer · AI Engineer · Blockchain Developer · Data & Video Annotator",
  tagline:
  "I build scalable web applications, intelligent AI systems, and decentralised blockchain solutions while contributing to high-quality data, image, and video annotation for AI training and computer vision projects.",
  email: "udojijoel52@gmail.com",
  github: "https://github.com/Udojijoel",
  linkedin: "https://www.linkedin.com/in/joel-udoji-94357a414/",
  twitter: "https://x.com/joel_udoji",
  location: "Nigeria 🇳🇬",
  available: true,
  resumeUrl: "/RESUME.pdf",
};

export const stats = [
  { value: "3+", label: "Years" },
  { value: "15+", label: "Projects" },
  { value: "4", label: "Domains" },
];

export const about = {
  heading: "Engineer with a founder's mindset",
  paragraphs: [
    "I'm <strong>Joel Udoji</strong> — a full-stack software engineer who cares deeply about the intersection of clean code, great product thinking, and real-world impact.",
    "My work spans <strong>full-stack web engineering</strong> (React, Next.js, Node.js), <strong>AI system development</strong> (TensorFlow, NLP, FastAPI), <strong>blockchain architecture</strong> (Solidity, Ethereum, IPFS), and <strong>data annotation</strong> for machine learning projects, including image, video, and dataset labeling for AI model training and computer vision applications.",
  ],
  details: [
    { key: "Location", value: "Nigeria 🇳🇬" },
    { key: "Experience", value: "3+ years" },
    { key: "Domains", value: "Full-stack Developer · AI · Blockchain · Data Annotation" },
    { key: "Education", value: "A Bachelor of Science (B.Sc.) in Computer Science" },
    { key: "Availability", value: "open" },
    { key: "Languages", value: "English · Hausa" },
  ],
};

export const skills = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "HTML", "CSS", "JavaScript"],
    highlight: ["React", "Next.js"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Python", "Express", "FastAPI", "REST APIs"],
    highlight: ["Node.js", "Python"],
  },
  {
    label: "Database",
    items: ["MongoDB", "PostgreSQL", "Firebase"],
    highlight: [],
  },
  {
    label: "AI / ML",
    items: ["TensorFlow", "NLP", "Computer Vision", "OpenAI API"],
    highlight: ["TensorFlow", "NLP"],
  },
  {
    label: "Blockchain",
    items: ["Solidity", "Ethereum", "Web3.js", "IPFS", "Smart Contracts", "NFT"],
    highlight: ["Solidity", "Smart Contracts", "NFT"],
  },
  {
    label: "DevOps",
    items: ["Docker", "Git", "Linux", "Vercel", "Railway"],
    highlight: ["Docker", "Vercel", "Git"],
  },
  {
  label: "Data Annotation",
  items: [
    "Image Annotation",
    "Video Annotation",
    "Bounding Boxes",
    "Object Detection",
    "Data Labeling",
    "Segmentation",
    "Computer Vision Datasets",
    "Quality Assurance"
  ],
  highlight: ["Image Annotation", "Video Annotation", "Object Detection"],
},
];

export const projects = [
   {
    num: "01",
    title: "Decentralised Certificate Verification",
    description:
      "NFT-based academic credentials on Ethereum — tamper-proof, instantly verifiable certificates stored on IPFS via Solidity smart contracts. Eliminating credential fraud at the root.",
    tags: ["Solidity", "Ethereum", "IPFS", "Web3.js", "React", "NFT"],
    github: "https://github.com/Udojijoel/academic-certificate-verification-system.git",
    demo: "https://academic-certificate-verification-s.vercel.app/",
  },

  {
    num: "02",
    title: "Liberty Protocol",
    description:
      "A Public Webiste for Liberty Marak only HTML Hackathon, and this was my entry which won the 1st place in the competition. A modern, A responsive website built with HTML, CSS and Javascript, showcasing Liberty Marak's work and impact. Featuring a clean design, interactive elements, and seamless navigation to highlight Liberty Marak's mission and projects effectively.",
    tags: ["HTML", "CSS", "Javascript"],
    github: "https://github.com/Udojijoel/liberty-marak.com.git",
    demo: "https://liberty-marak-com-pi.vercel.app/",
  },

  {
    num: "03",
    title: "MOUAM CGPA Tracker",
    description:
      "A comprehensive CGPA tracking application for university students with admin dashboard capabilities. GPA/CGPA Calculation - Track your academic progress across semesters Visual Charts - View GPA trends and performance analytics, User Profiles - Manage your academic information, Authentication - Secure login/signup with email verification, Admin Dashboard - View all student statistics and data",
    tags: ["React", "TypeScript", "PostgreSQL", "Supabase", "Supabase Auth"],
    github: "https://github.com/Udojijoel/moaum-cgpa.git",
    demo: "https://moaum-cgpa.netlify.app",
  },
   
  {
    num: "04",
    title: "Matt-Rife Fan ",
    description:
      "Conversational AI with advanced NLP pipelines, multi-API integrations, and context-aware response handling. Deployable across web, mobile, and messaging platforms.",
    tags: ["TypeScript", "React", "Tailwind CSS", "React", "Supabase"],
    github: "https://github.com/Udojijoel/matt-rife.git",
    demo: "https://matt-rife.vercel.app/",
  },
];


export const journey = [
  {
  period: "2025 – Present",
  title: "Data, Image & Video Annotator",
  org: "Turing / Atlas Capture",
  description:
    "Annotated and labeled datasets for machine learning and computer vision projects, including image classification, object detection, video segmentation, activity recognition, and quality assurance for AI training pipelines.",
 },
  {
    period: "2024 – Present",
    title: "Full-Stack Developer & AI Engineer",
    org: "Independent / Freelance",
    description:
      "Building production-grade AI systems, Web3 platforms, and full-stack applications. Specialising in complex backend architecture, ML model deployment, and modern React frontends.",
  },
  {
    period: "2023 – 2024",
    title: "Industrial Training — Software Engineering",
    org: "IT Attachment Program",
    description:
      "Hands-on industry experience building real-world applications, collaborating in team environments, and shipping features to production systems for the first time.",
  },
  {
    period: "2023",
    title: "Blockchain & Web3 Development",
    org: "Self-directed",
    description:
      "Deep-dived into Solidity, the Ethereum ecosystem, IPFS, and dApp architecture. Built the decentralised certificate verification system as the capstone project.",
  },
  {
    period: "2022 – 2023",
    title: "AI & Machine Learning",
    org: "Research & Development",
    description:
      "Explored TensorFlow, computer vision, and NLP. Built the AI violence detection project and conversational chatbot, learning to deploy ML models via FastAPI.",
  },
  {
    period: "2021- 2025",
    title: "A Bachelor of Science (B.Sc) in  Computer Science",
    org: "Benue State University Makurdi, Benue State, Nigeria",
    description:
      "Began formal CS education while self-teaching web development. Built first full-stack applications with Node.js, React, and MongoDB.",
  },
];
