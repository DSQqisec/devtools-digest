import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getCategories, getRelatedArticles } from "@/lib/articles";
import { extractTextFromMdx } from "@/lib/articles";
import { MdxContent } from "@/components/content/mdx-content";
import { TableOfContents } from "@/components/content/table-of-contents";
import { ShareButtons } from "@/components/content/share-buttons";
import { AuthorBox } from "@/components/content/article-meta";
import { ArticleMeta } from "@/components/content/article-card";
import { AdInContent } from "@/components/ads/ad-slots";
import { AdSidebar } from "@/components/ads/ad-slots";
import { ArticleCardCompact } from "@/components/content/article-card";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: "DevTools Digest" }],
    keywords: [article.title, ...article.tags],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
      tags: article.tags,
      siteName: "DevTools Digest",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export async function generateStaticParams(): Promise<
  { slug: string }[]
> {
  const { readdir } = await import("fs/promises");
  const { join } = await import("path");
  const files = await readdir(`${process.cwd()}/content/blog`).catch(() => []);
  return files
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => ({ slug: f.replace(/\.mdx$/, "") }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(article.slug, article.category);
  const categories = await getCategories();

  // Extract headings for table of contents
  const headings = article.title
    ? [{ id: "top", text: "Top", level: 2 }]
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* Main content */}
        <article className="prose">
          {/* Article header */}
          <header className="mb-8">
            {article.category && (
              <a
                href={`/categories/${article.category}`}
                className="inline-block text-sm font-medium text-primary hover:underline"
              >
                <span className="capitalize">{article.category}</span>
              </a>
            )}
            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              {article.title}
            </h1>
            <ArticleMeta article={article} />
          </header>

          {/* Ad before content */}
          <AdInContent />

          {/* MDX Content */}
          <div className="prose">
            <MdxContent source={article.mdxSource} />
          </div>

          {/* Ad after content */}
          <AdInContent />

          {/* Author box */}
          <AuthorBox />

          {/* Share */}
          <div className="mt-8 flex items-center justify-between border-t pt-6">
            <ShareButtons title={article.title} slug={article.slug} />
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 text-2xl font-bold tracking-tight">
                Read more
              </h2>
              <div className="space-y-2">
                {related.map((r) => (
                  <ArticleCardCompact key={r.slug} article={r} />
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sidebar */}
        <aside>
          <AdSidebar />

          {/* Table of Contents */}
          {headings.length > 0 && (
            <div className="rounded-xl border p-5">
              <TableOfContents headings={headings} />
            </div>
          )}
        </aside>
      </div>

      {/* Structured data */}
      <JsonLd
        type="article"
        data={{
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          dateModified: article.updatedAt ?? article.date,
          author: { "@type": "Organization", name: "DevTools Digest" },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://devtoolsdigest.com/blog/${article.slug}`,
          },
        }}
      />
    </div>
  );
}
