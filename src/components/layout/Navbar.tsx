"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SECTION_CHAPTERS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { NavigationOverlay } from "@/components/layout/NavigationOverlay";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<(typeof SECTION_CHAPTERS)[number]>(
    SECTION_CHAPTERS[0]
  );
  const [isDarkHeader, setIsDarkHeader] = useState(false);

  useEffect(() => {
    if (!isHome) {
      const frame = window.requestAnimationFrame(() => setIsDarkHeader(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const matched = SECTION_CHAPTERS.find((c) => c.id === id);
            if (matched) {
              setActiveChapter(matched);
              setIsDarkHeader(id === "work");
            }
          }
        });
      },
      {
        rootMargin: "-12% 0px -75% 0px",
        threshold: 0,
      }
    );

    SECTION_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const routeLabel = (() => {
    if (pathname === "/services") return "03 / Services";
    if (pathname === "/work") return "04 / Work";
    if (pathname.startsWith("/work/")) return "04 / Case Study";
    if (pathname === "/contact") return "06 / Contact";
    return `${activeChapter.index} / ${activeChapter.label}`;
  })();

  const scrolled = progress > 0.015;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          isDarkHeader
            ? "bg-obsidian/92 text-obsidian-ink border-b border-obsidian-rule backdrop-blur-sm"
            : scrolled
            ? "bg-paper/94 text-ink border-b border-rule backdrop-blur-sm"
            : "bg-paper/80 text-ink border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] w-full max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-accent shrink-0"
            aria-label={`${SITE_CONFIG.brandName} home`}
          >
            <span
              className="h-2.5 w-2.5 bg-accent inline-block transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em]">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Center Dynamic Chapter Indicator */}
          <div className="hidden md:flex items-center gap-6">
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums transition-colors",
                isDarkHeader ? "text-obsidian-muted" : "text-ink-tertiary"
              )}
              aria-live="polite"
            >
              {routeLabel}
            </span>
            <nav aria-label="Quick navigation" className="hidden xl:flex items-center gap-6">
              {[
                { label: "About", href: "/#about" },
                { label: "Services", href: "/services" },
                { label: "Work", href: "/work" },
                { label: "Process", href: "/#process" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:text-accent",
                    pathname === link.href ? "text-accent" : ""
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              href={isHome ? "/#contact" : "/contact"}
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] min-h-10 px-4 border transition-colors duration-300",
                isDarkHeader
                  ? "border-obsidian-ink/30 text-obsidian-ink hover:bg-accent hover:border-accent hover:text-paper"
                  : "border-ink text-ink hover:bg-ink hover:text-paper"
              )}
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className={cn(
                "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] min-h-11 px-2 cursor-pointer transition-colors hover:text-accent"
              )}
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-3.5 bg-current ml-auto" />
              </span>
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Hairline Drafting Scroll Progress Bar */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full w-full bg-accent origin-left transition-transform duration-75 ease-out will-change-transform"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      <NavigationOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
