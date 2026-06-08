import { serializeMdx } from "./mdx";

export type Article = {
  slug: string;
  title: string;
  date: string;
  updatedAt?: string;
  excerpt: string;
  category: string;
  tags: string[];
  image?: string;
  readTime: number;
  published: boolean;
};

const BLOG_DIR = `${process.cwd()}/content/blog`;

/**
 * Load all article metadata from MDX frontmatter at build time.
 */
export async function getAllArticles(): Promise<Article[]> {
  const { readdir, readFile } = await import("fs/promises");
  const { join } = await import("path");

  const files = await readdir(BLOG_DIR).catch(() => []);
  const mdxFiles = files.filter((f) => f.endsWith(".mdx"));

  const articles: Article[] = [];

  for (const file of mdxFiles) {
    const filePath = join(BLOG_DIR, file);
    const raw = await readFile(filePath, "utf-8");

    // Extract frontmatter
    const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---/);
    if (!frontmatterMatch) continue;

    const frontmatterText = frontmatterMatch[1];
    const frontmatter: Record<string, string> = {};

    for (const line of frontmatterText.split("\n")) {
      const colonIndex = line.indexOf(": ");
      if (colonIndex === -1) continue;
      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 2).trim();
      const cleaned = value.replace(/^["']|["']$/g, "");
      if (key && cleaned) frontmatter[key] = cleaned;
    }

    // Parse tags
    const tags = frontmatter.tags
      ? frontmatter.tags.split(",").map((t) => t.trim())
      : [];

    // Estimate read time from content after frontmatter
    const contentStart = frontmatterMatch.index! + frontmatterMatch[0].length;
    const content = raw.slice(contentStart);
    const readTime = Math.max(1, Math.ceil(content.split(/\s+/).length / 200));

    articles.push({
      slug: file.replace(/\.mdx$/, ""),
      title: frontmatter.title ?? file.replace(/\.mdx$/, ""),
      date: frontmatter.date ?? new Date().toISOString().split("T")[0],
      updatedAt: frontmatter.updatedAt,
      excerpt: frontmatter.excerpt ?? "",
      category: frontmatter.category ?? "general",
      tags,
      image: frontmatter.image ?? undefined,
      readTime,
      published: frontmatter.published !== "false",
    });
  }

  // Sort by date descending
  articles.sort((a, b) => b.date.localeCompare(a.date));
  return articles;
}

/**
 * Load a single article by slug with serialized MDX content.
 */
export async function getArticleBySlug(
  slug: string
): Promise<(Article & { mdxSource: Awaited<ReturnType<typeof serializeMdx>> }) | null> {
  const { readFile } = await import("fs/promises");
  const { join } = await import("path");

  const filePath = join(BLOG_DIR, `${slug}.mdx`);

  let raw: string;
  try {
    raw = await readFile(filePath, "utf-8");
  } catch {
    return null;
  }

  // Extract frontmatter
  const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) return null;

  const frontmatterText = frontmatterMatch[1];
  const frontmatter: Record<string, string> = {};

  for (const line of frontmatterText.split("\n")) {
    const colonIndex = line.indexOf(": ");
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    const value = line.slice(colonIndex + 2).trim();
    const cleaned = value.replace(/^["']|["']$/g, "");
    if (key && cleaned) frontmatter[key] = cleaned;
  }

  const tags = frontmatter.tags
    ? frontmatter.tags.split(",").map((t) => t.trim())
    : [];

  const contentStart = frontmatterMatch.index! + frontmatterMatch[0].length;
  const content = raw.slice(contentStart);

  const readTime = Math.max(1, Math.ceil(content.split(/\s+/).length / 200));

  return {
    slug,
    title: frontmatter.title ?? slug,
    date: frontmatter.date ?? new Date().toISOString().split("T")[0],
    updatedAt: frontmatter.updatedAt,
    excerpt: frontmatter.excerpt ?? "",
    category: frontmatter.category ?? "general",
    tags,
    image: frontmatter.image ?? undefined,
    readTime,
    published: frontmatter.published !== "false",
    mdxSource: await serializeMdx(content),
  };
}

/**
 * Get all unique categories with article counts.
 */
export async function getCategories(): Promise<
  { category: string; count: number }[]
> {
  const articles = await getAllArticles();
  const categoryMap = new Map<string, number>();

  for (const article of articles) {
    if (!article.published) continue;
    const key = article.category;
    categoryMap.set(key, (categoryMap.get(key) ?? 0) + 1);
  }

  return Array.from(categoryMap.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Get articles filtered by category.
 */
export async function getArticlesByCategory(
  category: string
): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase() && a.published
  );
}

/**
 * Get the latest N published articles.
 */
export async function getLatestArticles(limit: number = 6): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter((a) => a.published).slice(0, limit);
}

/**
 * Get related articles (same category, exclude current).
 */
export async function getRelatedArticles(
  currentSlug: string,
  category: string,
  limit: number = 3
): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles
    .filter(
      (a) =>
        a.category.toLowerCase() === category.toLowerCase() &&
        a.slug !== currentSlug &&
        a.published
    )
    .slice(0, limit);
}

/**
 * Extract plain text from MDX content for meta descriptions.
 */
export function extractTextFromMdx(content: string, maxLength = 200): string {
  return content
    .replace(/#{1,6}\s/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]+`/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[!*>\-]/g, "")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}
