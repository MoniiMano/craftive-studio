"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface DraftingRuleProps {
  className?: string;
  dark?: boolean;
  delay?: number;
}

export function DraftingRule({
  className,
  dark = false,
  delay = 0,
}: DraftingRuleProps) {
  return (
    <div
      className={cn(
        "relative w-full h-px overflow-hidden",
        dark ? "bg-obsidian-rule" : "bg-rule",
        className
      )}
      aria-hidden="true"
    >
      <motion.span
        className={cn(
          "block h-full w-full origin-left",
          dark ? "bg-obsidian-muted/50" : "bg-ink/35"
        )}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      />
    </div>
  );
}
