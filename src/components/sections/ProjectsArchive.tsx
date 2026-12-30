"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import type { ProjectCategory } from "@/types/project";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ProjectsArchive() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Rail */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex overflow-x-auto no-scrollbar gap-2 pb-3 border-b border-rule"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "shrink-0 inline-flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.09em] transition-colors cursor-pointer min-h-10",
                isActive
                  ? "bg-ink text-paper border-ink"
                  : "bg-transparent text-ink-secondary border-rule-strong hover:border-ink hover:text-ink"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-[10px] tabular-nums",
                  isActive ? "text-accent" : "text-ink-tertiary"
                )}
              >
                0{count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Browser-Framed Editorial Archive */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.04,
                ease: EDITORIAL_EASE,
              }}
              className="group flex flex-col border-b border-rule pb-8"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-tertiary pb-3 gap-3">
                <span className="flex items-center gap-2 truncate">
                  <span className="text-accent">{project.index}</span>
                  <span>/ {project.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 border border-rule-strong px-2 py-0.5 text-[9px] text-ink shrink-0">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                    aria-hidden="true"
                  />
                  Live on Vercel
                </span>
              </div>

              <div className="border border-rule-strong bg-paper-elevated overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-rule bg-paper font-mono text-[10px] text-ink-tertiary">
                  <span className="truncate">{project.displayUrl}</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex items-center gap-1 text-ink hover:text-accent shrink-0 ml-2"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor="Details"
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-obsidian"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div className="pt-5 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <Link href={`/work/${project.slug}`} className="block">
                    <h2 className="font-serif text-3xl sm:text-4xl text-ink leading-tight group-hover:italic transition-all">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-rule/70">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink hover:text-accent"
                  >
                    <span>Inspect details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-ink text-paper px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-accent transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
