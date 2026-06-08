"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import * as React from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/brand-partnerships", label: "Partnerships" },
];

export function HeaderLogo() {
  return (
    <Link href="/" className="text-xl font-bold tracking-tight">
      <span className="text-primary">DevTools</span>
      <span className="ml-0.5">Digest</span>
    </Link>
  );
}

export function HeaderNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
        pathname === href
          ? "text-primary underline underline-offset-4"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <nav className="hidden items-center gap-1 md:flex">
        {navLinks.map((link) => (
          <NavLink key={link.href} {...link} />
        ))}
      </nav>
      <button
        className="inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {menuOpen && (
        <nav className="border-t md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
