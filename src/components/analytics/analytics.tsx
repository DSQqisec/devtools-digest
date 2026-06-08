import { Suspense } from "react";

function AnalyticsScript() {
  // Vercel Analytics: automatic, no config needed when deployed on Vercel
  // For self-hosted, uncomment the Plausible script:
  // <script
  //   defer
  //   data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
  //   src="https://plausible.io/js/script.js"
  // />

  return null;
}

/**
 * Analytics provider.
 * - Vercel Analytics: auto-installed via CLI (`vercel analytics`)
 * - Plausible: uncomment the script above and set NEXT_PUBLIC_PLAUSIBLE_DOMAIN
 */
export function Analytics() {
  return (
    <Suspense fallback={null}>
      <AnalyticsScript />
    </Suspense>
  );
}
