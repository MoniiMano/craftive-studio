"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SHOWCASE_META: Record<string, { role: string; benefit: string }> = {
  unplanned: {
    role: "Experience Discovery",
    benefit: "Local outing finder with mood browsing, filters & day planning",
  },
  "crypto-coinly": {
    role: "Portfolio Terminal",
    benefit: "Multi-asset dashboard with live-updating simulated quotes & charts",
  },
  cinesearch: {
    role: "Movie & TV App",
    benefit: "OMDb-powered cinema search, critic ratings & personal watchlist",
  },
  renderscope: {
    role: "Performance Tool",
    benefit: "Core Web Vitals workspace for auditing routes & frontend assets",
  },
};

const ORDERED_PROJECTS = PROJECTS;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = ORDERED_PROJECTS[activeIndex];
  const activeMeta = SHOWCASE_META[activeProject.slug] || {
    role: activeProject.category,
    benefit: activeProject.subtitle,
  };

  return (
    <section
      id="home"
      className="relative w-full bg-paper text-ink pt-20 sm:pt-[86px] pb-6 sm:pb-7 border-b border-rule overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 flex flex-col gap-5 sm:gap-6">
        {/* TOP MICRO-RAIL — Matches the exact chapter rail language of every other section */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-y border-rule py-2.5"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              01 / Home
            </span>
            <span className="text-rule-strong" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary">
              {SITE_CONFIG.founderName} — Independent Developer
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
              {SITE_CONFIG.availability.status}
            </span>
          </div>
        </motion.div>

        {/* HEADLINE & CONVERSION ROW — Unified Editorial Typography & Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end border-b border-rule pb-5 sm:pb-6">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 font-serif font-normal text-[clamp(2.55rem,4.9vw,4.55rem)] leading-[0.98] tracking-[-0.025em] text-ink"
          >
            Websites &amp; custom software{" "}
            <em className="italic text-accent">built to grow</em> your business.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 space-y-4 lg:pb-1"
          >
            <p className="text-[15px] sm:text-base leading-[1.6] text-ink-secondary max-w-xl">
              I design and build fast business websites, custom web apps, SaaS
              dashboards, AI-powered solutions, and modern redesigns — working
              directly with you from planning to launch.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2.5 bg-ink text-paper border border-ink px-6 py-3.5 min-h-12 font-mono text-xs uppercase tracking-[0.1em] hover:bg-accent hover:border-accent transition-colors duration-300"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-ink border border-rule-strong px-6 py-3.5 min-h-12 font-mono text-xs uppercase tracking-[0.1em] hover:border-ink hover:bg-paper-elevated transition-colors duration-300"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* UNIFIED 4-PANEL EXPANDABLE PRODUCT SHOWCASE — Warm Drafting Framing */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.22, ease: EDITORIAL_EASE }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
            <span className="truncate">
              Live portfolio projects
              <span className="hidden sm:inline"> — select any panel to preview</span>
            </span>
            <span className="tabular-nums text-ink whitespace-nowrap shrink-0">
              {activeProject.index} / 0{ORDERED_PROJECTS.length}
            </span>
          </div>

          {/* Desktop Expanding Accordion Strip */}
          <div className="hidden lg:flex gap-3 h-[345px] xl:h-[380px] w-full">
            {ORDERED_PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              const meta = SHOWCASE_META[project.slug] || {
                role: project.category,
                benefit: project.subtitle,
              };

              return (
                <motion.div
                  key={project.id}
                  layout
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  role={isActive ? undefined : "button"}
                  tabIndex={isActive ? undefined : 0}
                  aria-label={isActive ? undefined : `Preview ${project.title}`}
                  onKeyDown={(e) => {
                    if (!isActive && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={cn(
                    "relative h-full overflow-hidden border bg-paper-elevated transition-colors duration-300",
                    isActive
                      ? "flex-[4.2] border-ink"
                      : "flex-[1] border-rule-strong hover:border-ink cursor-pointer"
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    preload={idx === 0}
                    sizes={isActive ? "55vw" : "18vw"}
                    className={cn(
                      "object-cover object-top transition-transform duration-700 ease-out",
                      isActive ? "scale-100" : "scale-105 opacity-90 hover:opacity-100"
                    )}
                  />

                  {/* Crisp bottom editorial legibility scrim */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 transition-opacity duration-300",
                      isActive
                        ? "bg-gradient-to-t from-obsidian/92 via-obsidian/28 to-transparent"
                        : "bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-obsidian/20"
                    )}
                  />

                  {isActive ? (
                    <div className="absolute inset-x-0 bottom-0 p-5 xl:p-6 flex items-end justify-between gap-6">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                          <span className="text-accent tabular-nums">
                            {project.index}
                          </span>
                          <span className="text-paper/90">{meta.role}</span>
                          <span className="text-obsidian-muted">· Live App</span>
                        </div>
                        <h2 className="font-serif text-3xl xl:text-4xl text-paper leading-none">
                          {project.title}
                        </h2>
                        <p className="text-sm text-paper/80 max-w-md truncate">
                          {meta.benefit}
                        </p>
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link shrink-0 inline-flex items-center gap-2 bg-paper text-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] hover:bg-accent hover:text-paper transition-colors duration-300"
                      >
                        <span>View project</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  ) : (
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <span className="font-mono text-[11px] text-paper/90 tabular-nums drop-shadow-sm">
                        {project.index}
                      </span>
                      <div className="space-y-0.5">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                          {meta.role}
                        </span>
                        <span className="block font-serif text-xl text-paper leading-tight">
                          {project.slug === "crypto-coinly" ? "Coinly" : project.title}
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile / Tablet Featured Preview + Interactive Tabs */}
          <div className="lg:hidden space-y-3">
            <Link
              href={`/work/${activeProject.slug}`}
              className="block relative aspect-[16/10] w-full overflow-hidden border border-ink bg-paper-elevated"
            >
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                preload
                sizes="94vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/22 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                    {activeMeta.role} · Live App
                  </span>
                  <span className="block font-serif text-2xl text-paper leading-none">
                    {activeProject.title}
                  </span>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 bg-paper text-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em]">
                  <span>View</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <div
              role="tablist"
              aria-label="Preview featured project demos"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {ORDERED_PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                const meta = SHOWCASE_META[project.slug];
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "px-3 py-2.5 border text-left transition-colors cursor-pointer min-h-11",
                      isActive
                        ? "bg-ink border-ink text-paper"
                        : "bg-paper-elevated border-rule-strong text-ink-secondary hover:border-ink hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "block font-mono text-[9px] uppercase tracking-[0.1em]",
                        isActive ? "text-accent" : "text-ink-tertiary"
                      )}
                    >
                      {project.index} · {meta?.role || project.category}
                    </span>
                    <span className="block text-xs font-medium truncate mt-0.5">
                      {project.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* BOTTOM SERVICES & DIRECT CONTACT RAIL — Links straight to /services#<slug> */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-rule">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-mono text-ink-secondary">
            {SERVICES.map((service, idx) => (
              <span key={service.id} className="inline-flex items-center gap-4">
                <Link
                  href={`/services#${service.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {service.shortTitle}
                </Link>
                {idx < SERVICES.length - 1 ? (
                  <span className="text-rule-strong" aria-hidden="true">
                    /
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="editorial-link font-mono text-xs text-ink hover:text-accent shrink-0 self-start md:self-auto"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </section>
  );
}
