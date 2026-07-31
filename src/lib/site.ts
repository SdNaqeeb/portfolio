/**
 * Single source of truth for every piece of content on the site.
 * Edit here, not in components.
 */

export const site = {
  name: "Syed Naqeeb",
  initials: "SN",
  role: "Front-End Engineer",
  tagline: "Building AI-native web & mobile products",
  location: "Hyderabad, India",
  email: "sdnaqeeb3@gmail.com",
  phone: "+91 8778921930",
  url: "https://syednaqeeb.dev",
  resume: "/syed-naqeeb-resume.pdf",
  photo: "/syed-naqeeb.jpeg",
  available: true,
} as const;

export const socials = {
  github: "https://github.com/SdNaqeeb",
  linkedin: "https://www.linkedin.com/in/syed-naqeeb-b99b9018a",
  // TODO: replace with the real channel URL
  youtube: "https://youtube.com",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 2, suffix: "+", label: "Years shipping production" },
  { value: 5, suffix: "", label: "Developers led" },
  { value: 10, suffix: "+", label: "Products delivered" },
  { value: 8.01, suffix: "", label: "B.Tech CGPA", decimals: 2 },
] as const;

export const about = {
  headline:
    "I build interfaces for products that think — AI-powered platforms where the hard part is making complexity feel effortless.",
  paragraphs: [
    "I'm a front-end engineer at OrcaLex Technologies, where I ship production Next.js and React Native applications for an AI-powered EdTech platform. Day to day that means architecting real-time features over WebSockets, wiring frontends to LLM pipelines, and keeping the whole thing fast enough that nobody notices the machinery.",
    "I've taken apps the full distance — from first commit to a live listing on the Google Play Store, including DNS, hosting, and release compliance. Along the way I've led a team of five developers through agile sprints, focusing on clean architecture and code that the next person can actually read.",
    "Before this I was at DeepThought EduTech, building full-stack features and running web development training sessions for engineering students. I hold a B.Tech in Computer Science from JNTUA Kalikiri.",
  ],
} as const;

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  blurb: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  accent: string;
  links: { label: string; href: string; kind: "live" | "store" | "code" }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "ai-stock-analysis",
    title: "AI Stock Analysis",
    subtitle: "LLM-driven market intelligence",
    year: "2026",
    blurb:
      "A live web app that turns raw market data into readable analysis — technical indicators, trend context, and AI-written summaries in one view.",
    problem:
      "Retail investors drown in charts and tickers but rarely get the narrative: what actually changed, and why it matters. The data is public; the interpretation is not.",
    solution:
      "I built a Next.js application that pulls live market data, computes technical indicators, and passes the resulting context to an LLM that writes a plain-language analysis. The interface is designed to be read top-to-bottom in under a minute.",
    highlights: [
      "Live market data ingestion with real-time price and indicator computation",
      "LLM-generated analysis grounded in the fetched numbers, not hallucinated",
      "Responsive dashboard with charts, signals, and a readable summary panel",
      "Deployed on Vercel with edge-cached data fetching",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AI API", "Vercel"],
    accent: "#5EE7FF",
    links: [
      {
        label: "Live app",
        href: "https://ai-stock-analysis-seven.vercel.app/",
        kind: "live",
      },
    ],
    featured: true,
  },
  {
    id: "smartlearners-mobile",
    title: "SmartLearners Mobile",
    subtitle: "Published on Google Play",
    year: "2025",
    blurb:
      "A React Native learning app I built, shipped, and published to the Play Store solo — from first screen to production release.",
    problem:
      "Students on the SmartLearners platform needed the full learning experience on the devices they actually use, with offline-tolerant behaviour and native performance.",
    solution:
      "I owned the complete mobile lifecycle: React Native architecture, reusable component system, REST integration with the existing backend, then signing, Play Store compliance review, and staged production rollout.",
    highlights: [
      "End-to-end ownership — development through Play Store publication",
      "Shared design system with the web platform for visual consistency",
      "AI assessment, chatbot, and analytics features surfaced natively",
      "Handled Play Store policy compliance and release management",
    ],
    stack: ["React Native", "Expo", "JavaScript", "REST APIs", "Android"],
    accent: "#7C5CFF",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.smartlearners.mobile",
        kind: "store",
      },
    ],
    featured: true,
  },
  {
    id: "insightforge",
    title: "InsightForge",
    subtitle: "AI document intelligence (RAG)",
    year: "2025",
    blurb:
      "A retrieval-augmented generation platform that makes large document sets answerable in natural language.",
    problem:
      "Organisations sit on document archives that are searchable by keyword but not by meaning. Asking a question means knowing the exact words someone else used.",
    solution:
      "I built a full-stack RAG system: documents are chunked and embedded into PostgreSQL with pgvector, semantic search retrieves the relevant passages, and the Gemini API generates answers grounded in what was actually retrieved.",
    highlights: [
      "Semantic search over vector embeddings stored in pgvector",
      "End-to-end pipeline: ingestion → chunking → retrieval → generation",
      "Gemini API integration with retrieved-context grounding",
      "Django backend paired with a Next.js interface",
    ],
    stack: ["Django", "Next.js", "PostgreSQL", "pgvector", "Gemini API", "Python"],
    accent: "#4ADE80",
    links: [],
    featured: true,
  },
  {
    id: "smartlearners-web",
    title: "SmartLearners.ai",
    subtitle: "AI learning platform",
    year: "2025",
    blurb:
      "The web half of an AI-powered EdTech platform — assessments, chatbot, analytics, and automated exam correction.",
    problem:
      "Teaching at scale means grading at scale. Manual assessment and correction consume the hours that should go into actually teaching.",
    solution:
      "I built the React front end for an AI platform that automates assessment and exam correction, adds a conversational tutor, and gives instructors analytics on where their students are struggling.",
    highlights: [
      "AI assessment and automated exam correction workflows",
      "Conversational chatbot tutor with contextual awareness",
      "Instructor analytics dashboards",
      "Reusable component library shared across web and mobile",
    ],
    stack: ["React", "Next.js", "REST APIs", "WebSockets", "Tailwind CSS"],
    accent: "#FBBF24",
    links: [],
  },
  {
    id: "ai-news",
    title: "AI News Aggregator",
    subtitle: "Live categorised feed",
    year: "2024",
    blurb:
      "A pipeline that collects news from APIs and scrapers, then classifies it with NLP into a filterable live feed.",
    problem:
      "Following a topic across dozens of sources means dozens of tabs, and most aggregators just concatenate feeds without understanding what's in them.",
    solution:
      "I designed a modular pipeline — collection, processing, categorisation, display — where NLP classification runs over incoming articles so the feed can be filtered and searched by meaning rather than source.",
    highlights: [
      "Multi-source ingestion via APIs and web scraping",
      "NLP-based categorisation of incoming articles",
      "Real-time fetching with filtering and full-text search",
      "Modular pipeline architecture with structured data export",
    ],
    stack: ["Python", "NLP", "React", "REST APIs", "Web Scraping"],
    accent: "#F472B6",
    links: [],
  },
];

export const experience = [
  {
    company: "OrcaLex Technologies",
    role: "Front-End Developer (React & React Native)",
    period: "Jan 2025 — Present",
    location: "Hyderabad, Telangana",
    current: true,
    points: [
      "Built and deployed production-grade web applications using Next.js and React, optimised for performance, SEO, and scalability.",
      "Developed and maintained AI-powered EdTech platform features, working closely with backend and AI teams.",
      "Architected real-time features using WebSockets, enabling live chat and dynamic updates.",
      "Independently developed, deployed, and published mobile applications to the Google Play Store, handling the complete lifecycle including compliance review.",
      "Led a team of 5 developers, ensuring clean architecture, code quality, and timely delivery across agile sprints.",
      "Managed end-to-end deployment including domain hosting, DNS configuration, and production releases.",
    ],
  },
  {
    company: "DeepThought EduTech Ventures",
    role: "Software Developer Intern",
    period: "Mar 2024 — Sep 2024",
    location: "Hyderabad, Telangana · Onsite",
    current: false,
    points: [
      "Built full-stack features using PHP, Node.js, MongoDB, jQuery, and server-rendered templates.",
      "Integrated frontend with backend systems using REST APIs and dynamic UI updates.",
      "Led a team of 5 developers, managing task delegation and agile workflows.",
      "Conducted training sessions on web development and application design for engineering students.",
    ],
  },
] as const;

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Vue.js",
      "Tailwind CSS",
      "Material UI",
      "Redux / RTK",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend & Integration",
    items: ["Node.js", "Express.js", "Django", "PHP", "REST APIs", "WebSockets"],
  },
  {
    label: "Mobile",
    items: [
      "React Native",
      "Expo",
      "Android Development",
      "Play Store Deployment",
    ],
  },
  {
    label: "Database",
    items: ["MongoDB", "PostgreSQL", "MySQL", "GraphQL", "pgvector"],
  },
  {
    label: "AI & Design",
    items: [
      "Gemini API",
      "AI API Integration",
      "RAG Pipelines",
      "Figma",
      "Design Systems",
      "Wireframing",
    ],
  },
  {
    label: "Tools & Cloud",
    items: [
      "Git / GitHub",
      "CI/CD",
      "Vercel",
      "Docker",
      "AWS Fundamentals",
      "Linux",
      "Postman",
    ],
  },
] as const;

export const education = {
  school: "JNTUA College of Engineering, Kalikiri",
  degree: "Bachelor of Technology, Computer Science",
  period: "2020 — 2024",
  location: "Kalikiri, Andhra Pradesh",
  grade: "8.01 CGPA",
} as const;

export const certifications = [
  "Meta Advanced React — Coursera",
  "Next.js Bootcamp — Udemy",
  "Microsoft AZ-900",
  "Microsoft SC-900",
  "Google Cybersecurity Specialization",
  "NPTEL Cloud Computing",
] as const;

export const awards = [
  "Qualified for GATE 2023",
  "2nd place — College Hackathon",
] as const;
