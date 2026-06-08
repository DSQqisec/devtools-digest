import { Button } from "@/components/ui/button";

export default function BrandPartnershipsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Brand Partnerships
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Reach thousands of developers who trust our recommendations. Partner with us
          through sponsored content, display ads, or newsletter features.
        </p>
      </div>

      {/* Audience stats */}
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-6 text-center">
          <p className="text-3xl font-bold text-primary">10K+</p>
          <p className="mt-1 text-sm text-muted-foreground">Monthly Page Views</p>
        </div>
        <div className="rounded-xl border p-6 text-center">
          <p className="text-3xl font-bold text-primary">85%</p>
          <p className="mt-1 text-sm text-muted-foreground">Developer Audience</p>
        </div>
        <div className="rounded-xl border p-6 text-center">
          <p className="text-3xl font-bold text-primary">Global</p>
          <p className="mt-1 text-sm text-muted-foreground">Geographic Reach</p>
        </div>
      </div>

      {/* Partnership tiers */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border p-6">
          <h2 className="text-lg font-semibold">Sponsored Article</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A dedicated article reviewing or featuring your tool, published in our blog.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>· 1500-2500 word in-depth review</li>
            <li>· SEO optimized for your keywords</li>
            <li>· Permanent placement on the site</li>
            <li>· Social media promotion</li>
          </ul>
        </div>

        <div className="rounded-xl border p-6 ring-2 ring-primary/20">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Most Popular
          </p>
          <h2 className="mt-1 text-lg font-semibold">Display Advertising</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Prominent banner placement on high-traffic pages.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>· Header + sidebar placements</li>
            <li>· Available on 30+ pages</li>
            <li>· Monthly reporting included</li>
            <li>· Minimum 1-month commitment</li>
          </ul>
        </div>

        <div className="rounded-xl border p-6">
          <h2 className="text-lg font-semibold">Newsletter Feature</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Feature your tool in our developer-focused newsletter.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>· Featured in weekly newsletter</li>
            <li>· ~5000 subscriber reach</li>
            <li>· CTA button + description</li>
            <li>· Archive indexed on site</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 rounded-xl border bg-muted/50 p-8 text-center">
        <h2 className="text-xl font-semibold">Interested in partnering?</h2>
        <p className="mt-2 text-muted-foreground">
          Reach out to discuss custom packages and pricing.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <a href="/contact">
            <Button>Contact Us</Button>
          </a>
          <a href="mailto:partnerships@devtoolsdigest.com">
            <Button variant="outline">partnerships@devtoolsdigest.com</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
