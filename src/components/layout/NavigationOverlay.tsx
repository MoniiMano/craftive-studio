"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PRIMARY_NAV_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { EDITORIAL_EASE } from "@/lib/motion";

interface NavigationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavigationOverlay({ isOpen, onClose }: NavigationOverlayProps) {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>("01");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activeItem =
    PRIMARY_NAV_LINKS.find((item) => item.index === hoveredIndex) ||
    PRIMARY_NAV_LINKS[0];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation index"
          className="fixed inset-0 z-50 bg-obsidian text-obsidian-ink drafting-grid-dark flex flex-col overflow-y-auto"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
        >
          {/* Top Bar inside Overlay */}
          <div className="flex items-center justify-between border-b border-obsidian-rule px-5 sm:px-8 lg:px-12 h-16 sm:h-20 shrink-0">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2.5 text-obsidian-ink"
            >
              <span
                className="h-2.5 w-2.5 bg-accent inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="font-sans text-sm font-semibold tracking-[0.04em] uppercase">
                {SITE_CONFIG.brandName}
              </span>
            </Link>

            <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Directory / Full Index
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-obsidian-ink hover:text-accent transition-colors cursor-pointer min-h-11 px-2"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Main Directory Body */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 px-5 sm:px-8 lg:px-12 py-10 lg:py-14 gap-12 items-start">
            {/* Oversized Editorial Navigation Index */}
            <nav
              aria-label="Primary overlay navigation"
              className="lg:col-span-8 flex flex-col border-t border-obsidian-rule"
            >
              {PRIMARY_NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.045,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setHoveredIndex(item.index)}
                    onFocus={() => setHoveredIndex(item.index)}
                    className="group flex items-baseline justify-between gap-6 border-b border-obsidian-rule py-5 sm:py-6 transition-colors hover:border-obsidian-ink/40"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs text-obsidian-muted group-hover:text-accent transition-colors tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-obsidian-ink group-hover:italic group-hover:translate-x-2 transition-all duration-300">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 sm:h-6 sm:w-6 text-obsidian-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 self-center"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Side Dossier Info Column */}
            <motion.div
              className="lg:col-span-4 flex flex-col justify-between gap-10 lg:pl-8 lg:border-l border-obsidian-rule h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Selected Index / {activeItem.index}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-obsidian-ink leading-snug">
                  {activeItem.description}
                </p>
              </div>

              <div className="space-y-6 pt-8 border-t border-obsidian-rule">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-obsidian-muted">
                    Availability
                  </p>
                  <p className="flex items-center gap-2 text-sm text-obsidian-ink">
                    <span className="h-2 w-2 rounded-full bg-accent inline-block" aria-hidden="true" />
                    {SITE_CONFIG.availability.status} — {SITE_CONFIG.availability.slotsLabel}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-obsidian-muted">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="editorial-link text-base text-obsidian-ink hover:text-accent transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-obsidian-muted">
                    Location
                  </p>
                  <p className="text-sm text-obsidian-muted">
                    {SITE_CONFIG.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-5 pt-2">
                  {SITE_CONFIG.social.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.1em] text-obsidian-muted hover:text-obsidian-ink transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
