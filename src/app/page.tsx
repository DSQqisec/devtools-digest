import { getAllArticles, getCategories, getLatestArticles } from "@/lib/articles";
import { ArticleCard, ArticleCardCompact } from "@/components/content/article-card";
import { AdHeader, AdInContent } from "@/components/ads/ad-slots";
import { JsonLd } from "@/components/seo/json-ld";

export default async function HomePage() {
  const latestArticles = await getLatestArticles(6);
  const categories = await getCategories();

  const featured = latestArticles.slice(0, 3);
  const rest = latestArticles.slice(3);

  return (
    <div>
      {/* Hero */}
      <section className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Developer tools,{" "}
            <span className="text-primary">reviews</span>, and{" "}
            <span className="text-primary">tutorials</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Helping developers make better tooling decisions with honest,
            in-depth reviews, comparisons, and productivity guides.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="/blog"
              className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Read the Blog
            </a>
            <a
              href="/about"
              className="inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              About Us
            </a>
          </div>
        </div>
      </section>

      {/* Ad banner */}
      <AdHeader />

      {/* Featured posts */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            Featured Articles
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Latest posts */}
      {rest.length > 0 && (
        <section className="border-t">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">
              Latest Articles
            </h2>
            <div className="space-y-2">
              {rest.map((article) => (
                <ArticleCardCompact key={article.slug} article={article} />
              ))}
            </div>
            <div className="mt-6 text-center">
              <a
                href="/blog"
                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                View all articles →
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="border-t">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">
              Browse by Category
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <a
                  key={cat.category}
                  href={`/categories/${cat.category}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:border-primary/50 hover:bg-muted"
                >
                  <span className="text-sm font-medium capitalize">
                    {cat.category}
                  </span>
                  <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    {cat.count} article{cat.count !== 1 ? "s" : ""}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ad at bottom */}
      <AdInContent />

      {/* Structured data */}
      <JsonLd
        type="website"
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "DevTools Digest",
          url: "https://devtoolsdigest.com",
          description:
            "In-depth developer tool reviews, tutorials, and productivity guides.",
        }}
      />
    </div>
  );
}
