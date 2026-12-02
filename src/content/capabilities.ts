import { Capability } from "./types";

export const capabilities: Capability[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Engineering",
    category: "FRONTEND",
    description:
      "Crafting performant, accessible, and fluid user interfaces with micro-interactions, typed state management, and modern component architectures.",
    skills: ["React", "Next.js", "TypeScript", "SvelteKit", "Tailwind CSS"],
  },
  {
    id: "mobile",
    number: "02",
    title: "Mobile Development",
    category: "MOBILE",
    description:
      "Cross-platform native experiences engineered with Dart and Flutter, targeting high frame rates, offline persistence, and platform ergonomics.",
    skills: ["Flutter", "Dart", "Android", "iOS", "State Management"],
  },
  {
    id: "backend",
    number: "03",
    title: "Backend & Systems",
    category: "BACKEND",
    description:
      "Designing resilient REST & asynchronous services, robust protocols, and scalable server runtimes focused on throughput and predictability.",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "RESTful APIs", "TCP/Networking"],
  },
  {
    id: "databases",
    number: "04",
    title: "Databases & Storage",
    category: "DATABASES",
    description:
      "Relational schema modeling, low-latency in-memory cache architecture, and transactional integrity across distributed persistence layers.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Key-Value Stores", "Data Modeling"],
  },
  {
    id: "infrastructure",
    number: "05",
    title: "Infrastructure & DevOps",
    category: "INFRASTRUCTURE",
    description:
      "Containerizing application environments, configuring automated CI/CD pipelines, and orchestrating edge and cloud deployments.",
    skills: ["Docker", "AWS", "Vercel", "Cloudflare", "GitHub Actions", "Linux"],
  },
  {
    id: "ai",
    number: "06",
    title: "AI & Local Intelligence",
    category: "AI",
    description:
      "Deploying local LLM inference engines, building agentic reasoning workflows, and integrating foundation models into practical software tools.",
    skills: ["LLMs", "Ollama", "AI Applications", "Prompt Engineering", "Local AI Experimentation"],
  },
  {
    id: "hardware",
    number: "07",
    title: "Hardware & Fabrication",
    category: "HARDWARE",
    description:
      "Building physical computing devices, micro-soldering custom split keyboards, programming RP2040 microcontrollers, and CAD/3D printing enclosures.",
    skills: ["RP2040", "QMK Firmware", "Electronics & Soldering", "3D Printing", "Embedded C/C++"],
  },
];
