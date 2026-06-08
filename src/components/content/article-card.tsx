import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
        {article.image && (
          <CardHeader className="p-0">
            <div className="relative aspect-video overflow-hidden rounded-t-lg">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </CardHeader>
        )}
        <CardContent className="flex flex-col gap-2 p-5">
          <Badge variant="secondary" className="w-fit text-xs">
            {article.category}
          </Badge>
          <h3 className="text-lg font-semibold leading-tight group-hover:text-primary">
            {article.title}
          </h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {article.excerpt}
          </p>
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(article.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime} min
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ArticleCardCompact({ article }: { article: Article }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-muted"
    >
      <div className="flex-1">
        <h3 className="font-medium leading-tight group-hover:text-primary">
          {article.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
          {article.excerpt}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {new Date(article.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {article.readTime} min read
        </p>
      </div>
      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
      <time dateTime={article.date}>
        {new Date(article.date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </time>
      <span>·</span>
      <span className="flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {article.readTime} min read
      </span>
      <span>·</span>
      <Badge variant="secondary" className="text-xs">
        {article.category}
      </Badge>
      {article.tags.length > 0 && (
        <>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Tag className="h-3.5 w-3.5" />
            {article.tags.map((tag) => (
              <span key={tag} className="text-xs">
                #{tag}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
