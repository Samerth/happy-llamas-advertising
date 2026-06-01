"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { LlamaMark } from "@/components/ui/Icons";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/5 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <LlamaMark className="h-9 w-8 text-sage transition-colors group-hover:text-sage-dark" />
          <div>
            <span className="font-display text-lg font-semibold text-charcoal">
              Happy Llamas
            </span>
            <span className="hidden text-xs uppercase tracking-[0.15em] text-muted sm:block">
              Advertising
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-sage",
                pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href))
                  ? "text-sage"
                  : "text-charcoal/70"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-sage"
          >
            Get in Touch
          </Link>
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-charcoal/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={cn(
              "absolute h-0.5 w-5 bg-charcoal transition-all",
              open ? "rotate-45" : "-translate-y-1.5"
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 bg-charcoal transition-all",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 bg-charcoal transition-all",
              open ? "-rotate-45" : "translate-y-1.5"
            )}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-charcoal/5 bg-cream px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-lg font-medium",
                  pathname === link.href ? "text-sage" : "text-charcoal"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
