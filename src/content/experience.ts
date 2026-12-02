import { Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "exp-current",
    company: "Medha Analytics",
    role: "Software Engineer",
    startDate: "OCT-2025",
    endDate: "Present",
    current: true,
    location: "Bengaluru, India",
    description:
      "Engineering end-to-end software solutions across web and backend systems. Building reliable architectures, collaborating across engineering teams, and turning product requirements into clean, maintainable code.",
    responsibilities: [
      "Designing and implementing scalable software components across modern web and API layers.",
      "Collaborating with cross-functional engineering teams to ship production-ready features.",
      "Maintaining code quality through rigorous code reviews, automated testing, and CI/CD pipelines.",
    ],
    technologies: ["TypeScript", "Next.js", "Node.js", "Docker", "PostgreSQL"],
  },
  {
    id: "exp-games24x7",
    company: "Games24x7",
    role: "Frontend / Full-Stack Intern",
    startDate: "FEB-2025",
    endDate: "SEP-2025",
    current: false,
    location: "Bengaluru, India",
    description:
      "Worked on production frontend and full-stack application development. Collaborated with engineering teams to build performant user interfaces and backend integrations for large-scale consumer applications.",
    responsibilities: [
      "Developed and maintained user-facing features across core production web applications.",
      "Collaborated with full-stack and backend engineers to integrate APIs and manage client state.",
      "Contributed to component optimization, design system compliance, and front-end performance.",
      "Participated in agile sprints, technical discussions, and code reviews in an enterprise engineering environment.",
    ],
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "REST APIs", "Git"],
  },
];
