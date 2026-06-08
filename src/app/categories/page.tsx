import { getCategories } from "@/lib/articles";
import Link from "next/link";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
      <p className="mt-2 text-muted-foreground">
        Browse articles by topic.
      </p>

      {categories.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground">
            No categories yet.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.category}
              href={`/categories/${cat.category}`}
              className="rounded-lg border p-5 transition-colors hover:border-primary/50 hover:bg-muted"
            >
              <h2 className="text-lg font-semibold capitalize">{cat.category}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {cat.count} article{cat.count !== 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
