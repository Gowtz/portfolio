import { BlogPost, Media } from "./types";
import { loadMarkdownCollection } from "@/lib/markdown";

function parseBlogPost(
  data: Record<string, unknown>,
  content: string,
  fallbackSlug: string
): BlogPost {
  return {
    slug: typeof data.slug === "string" ? data.slug : fallbackSlug,
    title: typeof data.title === "string" ? data.title : fallbackSlug,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    publishedAt: typeof data.publishedAt === "string" ? data.publishedAt : "",
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
    readingTime: typeof data.readingTime === "string" ? data.readingTime : undefined,
    category: typeof data.category === "string" ? data.category : "General",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    coverImage: data.coverImage as Media | undefined,
    content,
    featured: typeof data.featured === "boolean" ? data.featured : false,
    draft: typeof data.draft === "boolean" ? data.draft : false,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  return loadMarkdownCollection("blog", parseBlogPost)
    .filter((post) => !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}
