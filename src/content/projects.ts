import { CaseStudy, Media, Project } from "./types";
import { loadMarkdownCollection } from "@/lib/markdown";

function parseProject(
  data: Record<string, unknown>,
  content: string,
  fallbackSlug: string
): Project {
  const slug = typeof data.slug === "string" ? data.slug : fallbackSlug;
  const links = (data.links as { live?: string; github?: string } | undefined) ?? {};

  return {
    id: typeof data.id === "string" ? data.id : slug,
    slug,
    number: typeof data.number === "string" ? data.number : "00",
    title: typeof data.title === "string" ? data.title : slug,
    category: typeof data.category === "string" ? data.category : "Project",
    shortDescription: typeof data.shortDescription === "string" ? data.shortDescription : "",
    description: typeof data.description === "string" ? data.description : "",
    featured: typeof data.featured === "boolean" ? data.featured : false,
    year: typeof data.year === "string" ? data.year : undefined,
    technologies: Array.isArray(data.technologies) ? data.technologies.map(String) : [],
    images: Array.isArray(data.images) ? (data.images as Media[]) : [],
    links: {
      live: typeof links.live === "string" && links.live.trim() ? links.live.trim() : undefined,
      github:
        typeof links.github === "string" && links.github.trim() ? links.github.trim() : undefined,
    },
    caseStudy: data.caseStudy as CaseStudy | undefined,
    content: content || undefined,
    status: data.status as Project["status"] | undefined,
    role: typeof data.role === "string" ? data.role : undefined,
  };
}

export function getAllProjects(): Project[] {
  return loadMarkdownCollection("projects", parseProject).sort((a, b) =>
    a.number.localeCompare(b.number, undefined, { numeric: true })
  );
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

/**
 * Reserved model for future Flutter / Dart projects
 * (As requested: do not fabricate a project, but keep content structure reserved)
 */
export const futureFlutterProjectTemplate: Partial<Project> = {
  category: "Mobile Application",
  technologies: ["Flutter", "Dart", "Android", "iOS"],
  status: "in-progress",
};
