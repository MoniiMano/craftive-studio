"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROCESS_STAGES } from "@/data/process";
import { TextReveal } from "@/components/ui/TextReveal";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "end 40%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.14, 1]);
  const activeStage = PROCESS_STAGES[activeStageIdx];

  return (
    <section
      id="process"
      ref={railRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-paper border-b border-rule"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              05 / How We Work Together
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              <TextReveal>Calm execution across</TextReveal>
              <TextReveal delay={0.08}>
                <em className="italic">seven transparent</em> stages.
              </TextReveal>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15px] text-ink-secondary leading-relaxed max-w-md lg:ml-auto">
              You never have to guess what is happening next. Every stage ends
              with something tangible you can read, click, or approve.
            </p>
          </div>
        </div>

        {/* Scroll-Linked Vermilion Drafting Progress Track */}
        <div className="relative mb-8">
          <div className="relative h-px w-full bg-rule overflow-hidden mb-5" aria-hidden="true">
            <motion.div
              className="h-full w-full bg-accent origin-left will-change-transform"
              style={{ scaleX: lineScale }}
            />
          </div>

          {/* Interactive 7-Stage Selector Rail */}
          <div
            role="tablist"
            aria-label="Development process stages"
            className="flex overflow-x-auto no-scrollbar gap-1 sm:gap-2 pb-2"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`stage-panel-${stage.id}`}
                  onClick={() => setActiveStageIdx(idx)}
                  className={cn(
                    "group shrink-0 flex items-center gap-2.5 px-4 py-3 border transition-colors duration-200 cursor-pointer min-h-12",
                    isSelected
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper-elevated text-ink-secondary border-rule hover:border-ink hover:text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums",
                      isSelected ? "text-accent" : "text-ink-tertiary"
                    )}
                  >
                    {stage.index}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] whitespace-nowrap">
                    {stage.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Detail Dossier Panel */}
        <div className="border-t border-b border-rule py-10 sm:py-12 min-h-[280px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStage.id}
              id={`stage-panel-${activeStage.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              {/* Left Monumental Stage Title */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-accent tabular-nums">
                    Stage {activeStage.index} / 07
                  </span>
                  <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.02em] text-ink">
                  {activeStage.title}
                </h3>
                <p className="text-base text-ink-secondary leading-[1.68] max-w-lg">
                  {activeStage.summary}
                </p>
              </div>

              {/* Middle Deliverables */}
              <div className="lg:col-span-4 space-y-4 lg:border-l border-rule lg:pl-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                  Key Deliverables
                </p>
                <ul className="space-y-3">
                  {activeStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-ink leading-snug"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Touchpoint & Risk Eliminated */}
              <div className="lg:col-span-3 space-y-6 lg:border-l border-rule lg:pl-8">
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                    Your Touchpoint
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {activeStage.clientTouchpoint}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-rule">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    Why it protects you
                  </p>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeStage.riskReduced}
                  </p>
                </div>

                {activeStageIdx < PROCESS_STAGES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx((prev) => prev + 1)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink hover:text-accent transition-colors cursor-pointer pt-1"
                  >
                    <span>
                      Next: {PROCESS_STAGES[activeStageIdx + 1].shortLabel}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
