import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@/components/analytics/analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DevTools Digest - Developer Tools, Reviews & Productivity",
    template: "%s | DevTools Digest",
  },
  description:
    "In-depth developer tool reviews, tutorials, and productivity guides. Helping solo developers build better with modern tools.",
  keywords: [
    "developer tools",
    "dev tools",
    "software development",
    "productivity",
    "tools review",
    "SaaS",
    "developer productivity",
  ],
  authors: [{ name: "DevTools Digest" }],
  creator: "DevTools Digest",
  publisher: "DevTools Digest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DevTools Digest",
    title: "DevTools Digest - Developer Tools, Reviews & Productivity",
    description:
      "In-depth developer tool reviews, tutorials, and productivity guides.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevTools Digest",
    description:
      "In-depth developer tool reviews, tutorials, and productivity guides.",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
