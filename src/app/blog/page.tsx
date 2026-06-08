import { getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/content/article-card";
import { AdSidebar } from "@/components/ads/ad-slots";
import { getCategories } from "@/lib/articles";

export default async function BlogPage() {
  const articles = (await getAllArticles()).filter((a) => a.published);
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="mt-2 text-muted-foreground">
          In-depth reviews, tutorials, and guides for modern developers.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        {/* Articles grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {articles.length === 0 ? (
            <div className="col-span-full rounded-lg border border-dashed p-12 text-center">
              <p className="text-muted-foreground">
                No articles yet. Check back soon!
              </p>
            </div>
          ) : (
            articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))
          )}
        </div>

        {/* Sidebar */}
        <aside>
          <AdSidebar />

          {/* Categories */}
          {categories.length > 0 && (
            <div className="rounded-xl border p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Categories
              </h2>
              <ul className="mt-3 space-y-2">
                {categories.map((cat) => (
                  <li key={cat.category}>
                    <a
                      href={`/categories/${cat.category}`}
                      className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary"
                    >
                      <span className="capitalize">{cat.category}</span>
                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs">
                        {cat.count}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
