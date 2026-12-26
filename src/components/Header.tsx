"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Container, Logo } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes (adjust state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container className="pt-4">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all md:px-5 ${
            scrolled || open ? "border-line bg-paper/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md" : "border-transparent"
          }`}
        >
          <Link href="/" aria-label="Daccotta home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active ? "bg-ink text-paper" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-signal md:inline-flex"
            >
              Start a project
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            </Link>
            <button
              type="button"
              className="label rounded-full border border-line px-3 py-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" className="mt-2 rounded-3xl border border-line bg-paper p-3 md:hidden" aria-label="Mobile">
            {[...nav, { label: "Careers", href: "/careers" }, { label: "Start a project", href: "/contact" }].map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-lg hover:bg-paper-2">
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
