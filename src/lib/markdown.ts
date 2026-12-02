import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

/**
 * Reads all `.md` files in `src/content/<dirName>`, parses YAML frontmatter
 * and markdown body using `gray-matter`, and maps each entry via `mapper`.
 */
export function loadMarkdownCollection<T>(
  dirName: string,
  mapper: (data: Record<string, unknown>, content: string, fallbackSlug: string) => T
): T[] {
  const dirPath = path.join(CONTENT_ROOT, dirName);
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => {
      const filePath = path.join(dirPath, entry.name);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);
      const fallbackSlug = entry.name.replace(/\.md$/, "");
      return mapper(data as Record<string, unknown>, content.trim(), fallbackSlug);
    });
}
