// Everything the page shows lives here. Layout and styling live in src/app (globals.css) and src/components.

export const siteConfig = {
  name: "Bryan Wei",
  url: "https://bryanwei.com",
  role: "CS @ UWaterloo & Software Developer",
  email: "l76wei@uwaterloo.ca",
  github: "https://github.com/bryanlaiwei",
  linkedin: "https://www.linkedin.com/in/bryan-wei-23bb552a9/",
  x: "https://x.com/bryanlaiwei",
  instagram: "https://www.instagram.com/bryanlaiwei/",
  resume: "/resume.pdf",
};

export type Education = { id: string; school: string; program: string; period: string; logo: string; logoAlt: string };

export const education: Education[] = [
  {
    id: "uw",
    school: "University of Waterloo",
    program: "Honours Computer Science, Co-op",
    period: "Sep 2024 – Present",
    logo: "/logos/uwaterloo.jpg",
    logoAlt: "University of Waterloo shield",
  },
  {
    id: "irhs",
    school: "Iroquois Ridge High School",
    program: "Ontario Secondary School Diploma",
    period: "Sep 2020 – Jun 2024",
    logo: "/logos/iroquois-ridge.jpg",
    logoAlt: "Iroquois Ridge High School logo",
  },
];

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  /** Figures such as "100+" or "97%" are set in tabular numerals automatically. */
  highlights: string[];
  tech: string[];
  logo: string;
  logoAlt: string;
};

export const experiences: Experience[] = [
  {
    id: "wsib",
    company: "WSIB Innovation Lab",
    role: "Full Stack Developer",
    period: "Sep 2026 – Present",
    location: "Waterloo",
    highlights: [
      "Engineered a multithreaded synthetic test-data engine that writes schema-configurable datasets to SQL files and Microsoft Fabric tables, cutting 1M-row generation time by 65% (20s → 7s)",
      "Built an indoor wayfinding app helping 3,500+ employees across 8 offices learn their workspaces during RTO, using QR-anchored positioning and Dijkstra routing over multi-floor maps",
    ],
    tech: ["TypeScript", "Node.js", "Multithreading", "Azure", "Microsoft Fabric"],
    logo: "/logos/wsib.jpg",
    logoAlt: "WSIB logo",
  },
  {
    id: "wrl",
    company: "Waterloo Reality Labs",
    role: "Software Developer",
    period: "Sep 2026 – Present",
    location: "Waterloo",
    highlights: [
      "Developed a few-shot Siamese network using PyTorch triplet loss that recognizes new hand gestures from only 1–3 reference clips at up to 98% accuracy, deployed via ONNX for in-engine inference in Unity",
      "Designed a gesture intensity scoring module that rates hand-gesture effort on a normalized 0–1 scale from kinematic features (joint velocity, snap, movement time), achieving ≥90% ranking accuracy across effort levels",
    ],
    tech: ["Python", "PyTorch", "Machine Learning", "ONNX", "Unity"],
    logo: "/logos/wrl.jpg",
    logoAlt: "Waterloo Reality Labs logo",
  },
  {
    id: "traces",
    company: "Traces (acquired by Vercel)",
    role: "Software Developer",
    period: "May 2026 – Aug 2026",
    location: "Toronto",
    highlights: [
      "Built core features for Traces, a developer platform used by 100+ organizations to capture, share, and continue AI coding-agent sessions across tools and teams",
      "Implemented data ingestion adapters for 14+ coding agents, handling local session discovery, content parsing, and schema normalization across JSONL files, SQLite databases, and cloud-backed session stores",
      "Engineered a subagent discovery pipeline that infers parent–child relationships for 8+ agents with 97% accuracy, preserving lineage across local indexing, API surfaces, remote sync, and Convex storage",
      "Developed token usage tracking for 8+ agents at 99% accuracy, mapping agent-specific per-API-call and session-level usage into shared TypeScript schemas, with CLI sync and persistence in Convex and Tinybird",
      "Designed a provider-neutral cloud agent session capture engine spanning polling, webhook, and streaming interfaces, with concurrent job processing and idempotent, retry-safe persistence",
    ],
    tech: ["TypeScript", "React", "Bun", "SQLite", "Convex", "Tinybird", "Distributed Systems", "CI/CD"],
    logo: "/logos/traces.jpg",
    logoAlt: "Traces logo",
  },
  {
    id: "mag",
    company: "Ministry of the Attorney General",
    role: "System Support Officer",
    period: "Sep 2025 – Dec 2025",
    location: "Toronto",
    highlights: [
      "Supported IT systems for 450+ staff and developed PowerShell automation for post-patch server and virtual machine restart workflows.",
    ],
    tech: ["PowerShell", "Windows Server", "Virtual Machines", "IT Support"],
    logo: "/logos/attorney-general.jpg",
    logoAlt: "Ministry of the Attorney General logo",
  },
];

export type Tag = { label: string; slug: string };

export type ProjectCover =
  | { kind: "shot"; src: string; alt: string }
  | { kind: "mark"; ground: "stickdrift" | "suspeeches"; src: string; alt: string }
  | { kind: "mark"; ground: "contour" };

export type Project = {
  title: string;
  description: string;
  period: string;
  tech: Tag[];
  github: string;
  demo?: string;
  live?: string;
  cover: ProjectCover;
};

export const projects: Project[] = [
  {
    title: "Suspeeches",
    description: "Fake it till you make it, out loud! Join conversations where AI characters can smell a larp from a mile away.",
    period: "Nov 2026",
    tech: [{ label: "TypeScript", slug: "typescript" }, { label: "React", slug: "react" }, { label: "Next.js", slug: "nextjs" }, { label: "PostgreSQL", slug: "postgresql" }, { label: "Supabase", slug: "supabase" }, { label: "Claude API", slug: "claude-api" }, { label: "ElevenLabs", slug: "elevenlabs" }],
    github: "https://github.com/bryanlaiwei/Suspeeches",
    live: "https://suspeeches.vercel.app",
    cover: { kind: "mark", ground: "suspeeches", src: "/projects/suspeeches-mark.svg", alt: "Suspeeches logo" },
  },
  {
    title: "StickDrift",
    description: "Short, simple controller games designed for seniors that use an ML model to flag early signs of movement disorders.",
    period: "Oct 2026",
    tech: [{ label: "Python", slug: "python" }, { label: "PyTorch", slug: "pytorch" }, { label: "FastAPI", slug: "fastapi" }, { label: "PostgreSQL", slug: "postgresql" }, { label: "Gemini API", slug: "gemini-api" }, { label: "React", slug: "react" }, { label: "TypeScript", slug: "typescript" }, { label: "Three.js", slug: "threejs" }],
    github: "https://github.com/bryanlaiwei/StickDrift",
    demo: "https://www.youtube.com/watch?v=d01z2tL992U",
    cover: { kind: "mark", ground: "stickdrift", src: "/projects/stickdrift-mark.svg", alt: "StickDrift logo" },
  },
  {
    title: "Contour",
    description: "A live map of your project, built automatically from GitHub activities and local coding-agent sessions created by you and your team.",
    period: "Sep 2026",
    tech: [{ label: "TypeScript", slug: "typescript" }, { label: "React", slug: "react" }, { label: "React Flow", slug: "react-flow" }, { label: "Node.js", slug: "node" }, { label: "Express", slug: "express" }, { label: "PostgreSQL", slug: "postgresql" }, { label: "Supabase", slug: "supabase" }, { label: "OpenAI API", slug: "openai-api" }, { label: "Swift", slug: "swift" }],
    github: "https://github.com/bryanlaiwei/Contour",
    live: "https://contourmaps.vercel.app/",
    cover: { kind: "mark", ground: "contour" },
  },
  {
    title: "Codexpert",
    description: "A simple CLI coding agent.",
    period: "Feb 2026",
    tech: [{ label: "Python", slug: "python" }, { label: "Gemini API", slug: "gemini-api" }, { label: "ReAct", slug: "react-pattern" }, { label: "uv", slug: "uv" }],
    github: "https://github.com/imnotwl/Codexpert",
    demo: "https://youtu.be/jw9gZJm2pUA",
    cover: { kind: "shot", src: "/projects/codexpert.jpg", alt: "Codexpert demo: the agent's workspace open in VS Code" },
  },
  {
    title: "ThreadSpace",
    description: "A mobile discussion forum.",
    period: "Dec 2025",
    tech: [{ label: "React Native", slug: "react-native" }, { label: "TypeScript", slug: "typescript" }, { label: "Java", slug: "java" }, { label: "Spring Boot", slug: "spring-boot" }, { label: "JPA", slug: "jpa" }, { label: "MySQL", slug: "mysql" }, { label: "JWT", slug: "jwt" }],
    github: "https://github.com/imnotwl/ThreadSpace-Full-Code/tree/main",
    demo: "https://www.youtube.com/watch?v=PqXFl3_fb9E",
    cover: { kind: "shot", src: "/projects/threadspace-cover.jpg", alt: "ThreadSpace demo video thumbnail" },
  },
  {
    title: "ProRead",
    description: "An e-book platform with a built-in reader.",
    period: "Nov 2025",
    tech: [{ label: "React", slug: "react" }, { label: "TypeScript", slug: "typescript" }, { label: "Node.js", slug: "node" }, { label: "Express", slug: "express" }, { label: "MongoDB", slug: "mongodb" }, { label: "AWS S3", slug: "aws" }],
    github: "https://github.com/imnotwl/ebook-store-full-code",
    demo: "https://youtu.be/DiTQP_93D-Q",
    cover: { kind: "shot", src: "/projects/proread.jpg", alt: "ProRead demo: the store home page" },
  },
];
