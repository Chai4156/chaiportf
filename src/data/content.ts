export interface Profile {
  name: string;
  shortName: string;
  heroRole: string;
  tagline: string;
  openToRoles: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  githubUsername: string;
  resumePath: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  featured?: boolean;
  metrics?: MetricItem[];
  oneLiner: string;
  problem: string;
  built: string;
  outcome: string;
  tech: string[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer?: string;
  year: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const PROFILE: Profile = {
  name: "Gutti Chaitanya Krishna",
  shortName: "Chaitanya Krishna",
  heroRole: "Aspiring ML Engineer | AI Backend | Data Science",
  tagline:
    "Building grounded NLP/search systems, hybrid ML models, and production FastAPI backends deployed on Docker and Google Cloud Run.",
  openToRoles:
    "Seeking Data Science / ML Engineering & AI Backend roles (flexible with other roles)",
  location: "Hyderabad, India",
  email: "guttichaitanya2005@gmail.com",
  linkedin: "https://www.linkedin.com/in/chaitanya-krishna-gutti",
  github: "https://github.com/Chai4156",
  githubUsername: "Chai4156",
  resumePath: "/resume.pdf",
  summary:
    "Computer Science fresher with hands-on experience in ML, hybrid search/NLP systems, and full-stack prototyping, backed by strong CS fundamentals (DSA, DBMS, OS, Networks). Built and deployed production AI backends on FastAPI, Docker, and Google Cloud Run, and completed internships across computer vision, ML benchmarking, and web engineering.",
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "BE, Computer Science & Engineering",
    institution: "Matrusri Engineering College, Hyderabad (Osmania University)",
    period: "2022–2026",
  },
  {
    degree: "MPC",
    institution: "Sai International School, Bhubaneswar, Odisha",
    period: "2020–2022",
  },
];

export const HERO_HIGHLIGHTS: MetricItem[] = [
  { value: "180k+", label: "Series indexed in Koma" },
  { value: "97.1%", label: "F1 score on WELFake" },
  { value: "~60 ms", label: "FTS5 DB rerank time" },
  { value: "3", label: "Engineering internships" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "koma-recommender",
    title: "Koma — Hybrid Natural-Language Recommender",
    year: "2026",
    featured: true,
    metrics: [
      { value: "180,302", label: "Indexed series" },
      { value: "1,698", label: "Taxonomy tags" },
      { value: "~60 ms", label: "DB rerank time" },
      { value: "0", label: "Title hallucinations" },
    ],
    oneLiner:
      "LLM-guided structured search & recommendation platform over 180,302 indexed series with zero title hallucinations.",
    problem:
      "Recommending manga/manhwa/manhua from free-text prompts, without LLM title hallucinations.",
    built:
      "End-to-end LLM-guided structured search & recommendation platform over 180,302 indexed series (1,698 taxonomy tags) from MangaBaka's open dump. React + TypeScript frontend on Netlify; Dockerized FastAPI backend on Google Cloud Run with Cloud Firestore.",
    outcome:
      "Eliminated hallucinations by constraining Gemini Flash/Lite to structured taxonomy and exclusion parsing with a deterministic keyword fallback. SQLite FTS5 BM25 + custom reranking gives instant tag-preserving re-filtering (~60 ms DB time) with zero extra AI calls. Automated 3-week catalog rebuilds via GitHub Actions (keyless OIDC). Added a rate-limited, no-login community chat with random flairs and GIF support.",
    tech: [
      "Python",
      "FastAPI",
      "SQLite FTS5",
      "Gemini API",
      "React",
      "TypeScript",
      "Docker",
      "Google Cloud Run",
      "Firestore",
      "GitHub Actions",
    ],
    tags: ["NLP", "Full-Stack", "Cloud"],
    githubUrl: "https://github.com/Chai4156/Koma_recommender",
    liveUrl: "https://komarec.netlify.app/",
  },
  {
    id: "hybrid-fake-news",
    title: "Hybrid Fake News Detection System",
    year: "2026",
    metrics: [
      { value: "97.1%", label: "F1 score" },
      { value: "72,134", label: "WELFake articles" },
    ],
    oneLiner:
      "Ensemble Naive Bayes + TF-IDF and fine-tuned RoBERTa classifier achieving 97.1% F1 on WELFake.",
    problem:
      "Detecting fake news robustly, beyond a single model's in-dataset accuracy.",
    built:
      "Ensemble classifier combining Multinomial Naive Bayes + TF-IDF baseline with a fine-tuned RoBERTa transformer; Flask REST backend and React frontend exposing real-time verdicts with per-prediction confidence.",
    outcome:
      "97.1% F1 on the 72,134-article WELFake dataset. Diagnosed RoBERTa's near-perfect in-distribution accuracy as stylistic overfitting rather than true generalization, which justified the hybrid design for out-of-distribution robustness.",
    tech: ["Python", "RoBERTa", "Naive Bayes", "TF-IDF", "Flask", "React"],
    tags: ["ML", "NLP"],
    githubUrl: "https://github.com/Chai4156/hybridfakenews",
  },
  {
    id: "hybrid-recommender",
    title: "Hybrid Recommendation System",
    year: "2025",
    oneLiner:
      "Multi-source manga/anime recommender with genre-first cold-start onboarding and a dislike-feedback loop.",
    problem:
      "Cold-start and unreliable data sources in a manga/anime recommender.",
    built:
      "Aggregation across MangaDex, MangaBaka, and AniList with a genre-first cold-start onboarding flow and a dislike-feedback loop that filters out similar titles.",
    outcome:
      "Reduced cold-start friction by surfacing top-rated anchor titles before collaborative filtering kicks in, improving relevance from explicit dislike signals.",
    tech: ["Python", "TF-IDF", "Flask", "MongoDB", "Lovable", "TypeScript"],
    tags: ["ML", "Full-Stack"],
    githubUrl: "https://github.com/Chai4156/hidden-scrolls-ai",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Machine Learning Intern",
    company: "Samar Tech Software Solutions Pvt. Ltd.",
    period: "May–Jun 2025",
    description:
      "End-to-end training workflows (data pipelines, custom training loops, evaluation) for ResNet, FaceNet, and YOLO computer vision models.",
  },
  {
    role: "AI Intern",
    company: "Ediglobe",
    period: "2024",
    description:
      "Benchmarked ML models on accuracy, precision, and recall to pick the best classifier; cleaned and standardized datasets to cut evaluation turnaround.",
  },
  {
    role: "Web Development Intern",
    company: "OnestopAI",
    period: "2024",
    description:
      "Built a hotel booking management system with end-to-end reservation flow and a review module tied to completed reservations (React, Flask, MongoDB).",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "ML / AI & Data",
    items: [
      "Scikit-learn",
      "TensorFlow",
      "Pandas",
      "Matplotlib",
      "Gemini API",
      "Structured Prompting & Intent Routing",
    ],
  },
  {
    category: "Frameworks & Cloud",
    items: [
      "FastAPI",
      "Flask",
      "React",
      "Vite",
      "Docker",
      "Google Cloud Run",
      "Netlify",
      "GitHub Actions",
    ],
  },
  {
    category: "Databases & Search",
    items: [
      "SQLite (FTS5 / BM25)",
      "Cloud Firestore",
      "MongoDB Atlas",
      "PostgreSQL",
    ],
  },
  {
    category: "Tools & Core Concepts",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter",
      "OOP",
      "OS",
      "DBMS",
      "Computer Networks",
      "DSA",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Master Python by Angela Yu",
    year: "2026",
  },
  {
    title: "Google AI Essentials",
    year: "2025",
  },
  {
    title: "English for IT",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Python for Everybody",
    issuer: "University of Michigan",
    year: "2023",
  },
];