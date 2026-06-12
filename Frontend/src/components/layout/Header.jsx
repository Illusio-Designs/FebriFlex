"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { cn } from "@/lib/cn";
import { NAV } from "@/config/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Every page opens with a dark hero, so the header is light-on-dark while
  // at the top, and switches to the glass/light treatment once scrolled.
  const onDark = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled ? "glass border-b border-line/70 py-2.5" : "py-4"
      )}
    >
      <Container className="flex items-center justify-between">
        <Logo tone={onDark ? "dark" : "light"} />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-pill px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? onDark
                      ? "bg-white/15 text-white"
                      : "bg-brand-50 text-brand-600"
                    : onDark
                    ? "text-white/80 hover:text-white"
                    : "text-ink-soft hover:text-brand-600"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" variant={onDark ? "accent" : "primary"} size="sm">
            Get a Quote
          </Button>
        </div>

        <button
          className={cn("lg:hidden", onDark ? "text-white" : "text-ink")}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <HiX className="h-7 w-7" /> : <HiMenu className="h-7 w-7" />}
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <Container className="mt-2">
            <div className="glass rounded-3xl border border-line p-3 shadow-card">
              <nav className="flex flex-col">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      pathname === item.href
                        ? "bg-brand-50 text-brand-600"
                        : "text-ink-soft hover:bg-surface"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Button href="/contact" variant="primary" size="md" className="mt-2 w-full">
                Get a Quote
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
