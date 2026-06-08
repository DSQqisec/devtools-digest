import Link from "next/link";
import { HeaderNav } from "./header-nav";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-primary">DevTools</span>
          <span className="ml-0.5">Digest</span>
        </Link>
        <HeaderNav />
        <ThemeToggle />
      </div>
    </header>
  );
}
