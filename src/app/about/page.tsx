export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="prose">
        <h1 className="text-4xl font-bold tracking-tight">About DevTools Digest</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We help developers make better tooling decisions with honest, in-depth reviews and tutorials.
        </p>

        <div className="mt-10 space-y-6 text-base leading-7">
          <section>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p>
              The developer tooling landscape is vast and constantly evolving. From frameworks and
              databases to CI/CD pipelines and monitoring tools — the choices are overwhelming. We
              exist to cut through the noise with thorough, honest, and actionable content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">What We Cover</h2>
            <ul>
              <li><strong>Tool Reviews</strong> — Deep-dive analysis of developer tools, frameworks, and services</li>
              <li><strong>Tutorials</strong> — Step-by-step guides for popular tools and workflows</li>
              <li><strong>Comparisons</strong> — Side-by-side comparisons to help you choose the right tool</li>
              <li><strong>Best-of Lists</strong> — Curated recommendations for every budget and stack</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Our Approach</h2>
            <p>
              Every article we publish goes through a rigorous research process. We test tools in
              real-world scenarios, document our findings, and provide transparent ratings. We accept
              sponsorships but always disclose them — our opinions are our own.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
