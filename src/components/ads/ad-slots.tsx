/**
 * Ad placeholder components.
 *
 * These are intentionally minimal placeholders.
 * Replace the inner content with your AdSense / ad network code
 * once your account is approved.
 *
 * Each component has a fixed aspect ratio to prevent CLS (Cumulative Layout Shift).
 */

const adSlotStyles = {
  container: "my-6 rounded-lg border border-dashed border-border bg-muted/30",
  label: "flex items-center justify-center px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground/60",
};

/**
 * Top leaderboard ad (728x90 on desktop, responsive on mobile).
 */
export function AdHeader() {
  return (
    <div className={`${adSlotStyles.container} mx-auto max-w-4xl`}>
      <div className={adSlotStyles.label} style={{ height: "60px" }}>
        Advertisement
      </div>
    </div>
  );
}

/**
 * Sidebar rectangular ad (300x250).
 */
export function AdSidebar() {
  return (
    <div className={`${adSlotStyles.container} mb-6`}>
      <div className={adSlotStyles.label} style={{ height: "250px" }}>
        Advertisement
      </div>
    </div>
  );
}

/**
 * Inline ad between content paragraphs.
 */
export function AdInContent() {
  return (
    <div className={`${adSlotStyles.container} mx-auto my-8 max-w-3xl`}>
      <div className={adSlotStyles.label} style={{ height: "90px" }}>
        Sponsored
      </div>
    </div>
  );
}

/**
 * Native-style inline ad (smaller, less intrusive).
 */
export function AdInline() {
  return (
    <div className={`${adSlotStyles.container} mx-auto my-4`}>
      <div className={adSlotStyles.label} style={{ height: "50px" }}>
        Sponsored
      </div>
    </div>
  );
}

/**
 * Footer ad banner (responsive).
 */
export function AdFooter() {
  return (
    <div className={`${adSlotStyles.container} mx-auto max-w-4xl`}>
      <div className={adSlotStyles.label} style={{ height: "50px" }}>
        Advertisement
      </div>
    </div>
  );
}
