import { TableOfContentsIcon, X, Link2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Wrapper to bypass asChild type mismatch (shadcn v4 / base-ui)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DialogTriggerWithAsChild = (props: any) => (
  <DialogTrigger {...props} />
);

export function TableOfContents({ headings }: { headings: { id: string; text: string; level: number }[] }) {
  if (headings.length === 0) return null;

  return (
    <Dialog>
      <DialogTriggerWithAsChild asChild>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
        >
          <TableOfContentsIcon className="h-4 w-4" />
          Contents
        </button>
      </DialogTriggerWithAsChild>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>On this page</DialogTitle>
          <DialogDescription>
            Navigate to different sections of this article
          </DialogDescription>
        </DialogHeader>
        <nav className="space-y-1">
          {headings.map((heading) => (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              style={{ paddingLeft: `${(heading.level - 2) * 16 + 12}px` }}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(heading.id);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                  history.pushState(null, "", `#${heading.id}`);
                }
              }}
            >
              {heading.text}
            </a>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const url = `https://devtoolsdigest.com/blog/${slug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">Share:</span>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
        aria-label="Share on X (Twitter)"
      >
        <X className="h-4 w-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
        aria-label="Share on LinkedIn"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard.writeText(url);
        }}
        className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted"
        aria-label="Copy link"
      >
        <Link2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export function AuthorBox({
  author = "DevTools Digest Team",
  bio = "We help developers make better tooling decisions with honest, in-depth reviews and tutorials.",
}: {
  author?: string;
  bio?: string;
}) {
  return (
    <div className="mt-10 rounded-xl border bg-card p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-lg font-bold">
          {author.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium">About {author}</p>
          <p className="mt-1 text-sm text-muted-foreground">{bio}</p>
          <a
            href="/contact"
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          >
            Get in touch →
          </a>
        </div>
      </div>
    </div>
  );
}
