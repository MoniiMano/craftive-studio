"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TextReveal } from "@/components/ui/TextReveal";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SelectedWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="work"
      className="relative w-full bg-obsidian text-obsidian-ink py-24 sm:py-32 lg:py-36 drafting-grid-dark border-b border-obsidian-rule"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Darkroom Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20 border-b border-obsidian-rule pb-10">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              04 / Selected Work
            </p>
            <h2 className="font-serif text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-obsidian-ink">
              <TextReveal>Live web apps,</TextReveal>
              <TextReveal delay={0.08}>
                ready to <em className="italic text-obsidian-muted">explore.</em>
              </TextReveal>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            <p className="text-sm text-obsidian-muted leading-relaxed max-w-md lg:text-right">
              Four deployed web applications showcasing product UX, data
              interfaces, external API integration, and responsive design. Click
              any project to open the live demo or inspect full details.
            </p>
            <Link
              href="/work"
              className="editorial-link font-mono text-xs uppercase tracking-[0.1em] text-obsidian-ink hover:text-accent"
            >
              <span>View all projects ({PROJECTS.length})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop Interactive Split Browser Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left Interactive Index Rail */}
          <div className="lg:col-span-5 flex flex-col border-t border-obsidian-rule">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={cn(
                    "border-b border-obsidian-rule py-7 transition-colors duration-300 relative",
                    isActive ? "text-obsidian-ink" : "text-obsidian-muted"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-active-rail"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="hidden xl:block absolute -left-5 top-7 bottom-7 w-[2px] bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="text-left space-y-2.5 flex-1 min-w-0 cursor-pointer group"
                    >
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span
                          className={cn(
                            "tabular-nums",
                            isActive ? "text-accent" : "text-obsidian-muted"
                          )}
                        >
                          {project.index}
                        </span>
                        <span className="text-obsidian-rule">/</span>
                        <span>{project.category}</span>
                        <span className="inline-flex items-center gap-1.5 border border-obsidian-rule px-1.5 py-0.5 text-[9px] text-obsidian-ink/80">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                            aria-hidden="true"
                          />
                          {project.status}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "font-serif text-4xl xl:text-[44px] leading-none tracking-[-0.02em] transition-transform duration-300",
                          isActive
                            ? "italic translate-x-1.5 text-obsidian-ink"
                            : "text-obsidian-ink/80 group-hover:text-obsidian-ink"
                        )}
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm text-obsidian-muted max-w-sm leading-relaxed">
                        {project.subtitle}
                      </p>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      data-cursor="Live Site"
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 mt-1 items-center justify-center border transition-colors duration-300",
                        isActive
                          ? "border-accent bg-accent text-paper hover:bg-paper hover:text-obsidian hover:border-paper"
                          : "border-obsidian-rule text-obsidian-muted hover:border-obsidian-ink hover:text-obsidian-ink"
                      )}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Live Browser Preview Frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="border border-obsidian-rule bg-obsidian-surface overflow-hidden">
              {/* Minimal Architectural Browser Chrome */}
              <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-obsidian-rule bg-obsidian">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-obsidian-rule" />
                    <span className="h-2.5 w-2.5 rounded-full bg-obsidian-rule" />
                    <span className="h-2.5 w-2.5 rounded-full bg-obsidian-rule" />
                  </div>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-obsidian-muted hover:text-obsidian-ink truncate transition-colors"
                  >
                    https://{activeProject.displayUrl}
                  </a>
                </div>

                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent hover:text-obsidian-ink transition-colors shrink-0"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              {/* Animated Real Screenshot Viewport */}
              <Link
                href={`/work/${activeProject.slug}`}
                data-cursor="Details"
                className="relative block aspect-[16/10] w-full overflow-hidden bg-obsidian group"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      fill
                      sizes="56vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>

              {/* Bottom Factual Strip + Dual Actions */}
              <div className="p-6 border-t border-obsidian-rule space-y-5">
                <div className="space-y-2">
                  <p className="text-[15px] text-obsidian-ink leading-relaxed">
                    {activeProject.summary}
                  </p>
                  <p className="font-mono text-[11px] text-obsidian-muted">
                    {activeProject.verifiedTech.join(" · ")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-obsidian-rule">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-obsidian-muted">
                    <span
                      className="h-2.5 w-2.5 border border-obsidian-rule inline-block shrink-0"
                      style={{ backgroundColor: activeProject.palette.accent }}
                      aria-hidden="true"
                    />
                    <span>{activeProject.dataNote ? "Live app · note inside" : "Live deployment"}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/work/${activeProject.slug}`}
                      className="inline-flex items-center gap-2 border border-obsidian-ink/30 text-obsidian-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] hover:border-obsidian-ink hover:bg-obsidian transition-colors"
                    >
                      <span>Project details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-accent text-paper px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.09em] hover:bg-paper hover:text-obsidian transition-colors"
                    >
                      <span>Visit live site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Browser-Framed Stack (Zero Hover Dependency) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col border border-obsidian-rule bg-obsidian-surface overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-obsidian-rule bg-obsidian font-mono text-[10px] text-obsidian-muted">
                <span className="truncate pr-3">
                  {project.index} / {project.displayUrl}
                </span>
                <span className="inline-flex items-center gap-1.5 text-obsidian-ink/85 shrink-0 uppercase tracking-[0.1em]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  Live
                </span>
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden block bg-obsidian"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-3xl text-obsidian-ink leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-obsidian-muted leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-obsidian-rule">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-obsidian-ink hover:text-accent"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-accent text-paper px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-paper hover:text-obsidian transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
