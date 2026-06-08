import { getArticlesByCategory, getCategories } from "@/lib/articles";
import { ArticleCard } from "@/components/content/article-card";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: `Category: ${slug}`,
    description: `Articles in the ${slug} category`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await getArticlesByCategory(slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <a
          href="/blog"
          className="text-sm text-muted-foreground hover:text-primary"
        >
          ← Back to Blog
        </a>
        <h1 className="mt-2 text-3xl font-bold capitalize tracking-tight">
          {slug}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {articles.length} article{articles.length !== 1 ? "s" : ""}
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground">
            No articles in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
