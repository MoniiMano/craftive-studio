"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { SERVICES } from "@/data/services";
import { TextReveal } from "@/components/ui/TextReveal";
import { DraftingRule } from "@/components/ui/DraftingRule";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string>(SERVICES[0].id);

  function toggleRow(id: string) {
    setExpandedId((prev) => (prev === id ? "" : id));
  }

  return (
    <section
      id="services"
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-paper-elevated border-b border-rule"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              03 / Services &amp; Solutions
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5.2vw,4.9rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              <TextReveal>Clear solutions for</TextReveal>
              <TextReveal delay={0.08}>
                real <em className="italic">business goals.</em>
              </TextReveal>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
            <p className="text-[15px] text-ink-secondary leading-relaxed max-w-md lg:text-right">
              Select any capability below to inspect what gets delivered, who it
              fits best, and the shape of the engagement.
            </p>
            <Link
              href="/services"
              className="editorial-link font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-accent"
            >
              <span>Full services guide &amp; FAQ</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <DraftingRule />

        {/* Interactive Ruled Dossier Ledger (Zero Card Grid) */}
        <div className="divide-y divide-rule border-b border-rule">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;

            return (
              <div key={service.id} className="group">
                <button
                  type="button"
                  onClick={() => toggleRow(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  className="w-full py-7 sm:py-9 text-left grid grid-cols-12 gap-4 sm:gap-6 items-baseline cursor-pointer transition-colors"
                >
                  <span
                    className={cn(
                      "col-span-2 sm:col-span-1 font-mono text-xs tabular-nums transition-colors",
                      isOpen
                        ? "text-accent"
                        : "text-ink-tertiary group-hover:text-ink"
                    )}
                  >
                    {service.index}
                  </span>

                  <div className="col-span-8 sm:col-span-6 lg:col-span-5">
                    <h3
                      className={cn(
                        "font-serif text-2xl sm:text-4xl lg:text-[40px] leading-[1.06] tracking-[-0.02em] transition-all duration-300",
                        isOpen
                          ? "text-ink italic translate-x-1"
                          : "text-ink group-hover:translate-x-1"
                      )}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="hidden lg:block lg:col-span-4 space-y-1">
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="col-span-2 sm:col-span-5 lg:col-span-2 flex items-center justify-end gap-4">
                    <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-ink-tertiary">
                      {service.typicalTimeline}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300",
                        isOpen
                          ? "bg-accent border-accent text-paper"
                          : "border-rule-strong text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                      )}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 pt-2 sm:pl-[8.333%]">
                        {/* Problem & Audience */}
                        <div className="lg:col-span-5 space-y-6">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent mb-2">
                              The problem it solves
                            </p>
                            <p className="text-[15px] text-ink leading-relaxed">
                              {service.businessProblem}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary mb-2">
                              Who benefits most
                            </p>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {service.whoBenefits}
                            </p>
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div className="lg:col-span-4 space-y-3">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                            What gets delivered
                          </p>
                          <ul className="space-y-2.5">
                            {service.whatIDeliver.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                              >
                                <span
                                  className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Scope & Action */}
                        <div className="lg:col-span-3 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-rule pt-5 lg:pt-0 lg:pl-7">
                          <div className="space-y-4">
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-tertiary">
                                Engagement
                              </p>
                              <p className="text-sm font-medium text-ink mt-1">
                                {service.engagementShape}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-tertiary">
                                Typical Stack
                              </p>
                              <p className="font-mono text-xs text-ink-secondary mt-1 leading-relaxed">
                                {service.stackHighlights.join(" · ")}
                              </p>
                            </div>
                          </div>

                          <Link
                            href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                            className="group/cta inline-flex items-center justify-between gap-3 bg-ink text-paper px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-accent transition-colors duration-300"
                          >
                            <span>Discuss this scope</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Low-Friction Guidance Strip for Uncertain Buyers */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-rule bg-paper p-6 sm:p-8">
          <div className="space-y-1 max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Not sure which option fits?
            </p>
            <p className="text-[15px] sm:text-base text-ink leading-relaxed">
              Send a quick two-sentence note describing what you need — I will
              recommend the simplest, most cost-effective approach with no obligation.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-accent transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ask a quick question</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
