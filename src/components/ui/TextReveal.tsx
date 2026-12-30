"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function TextReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  if (immediate) {
    return (
      <span className={cn("block overflow-hidden pb-[0.16em] -mb-[0.16em] pt-[0.04em] -mt-[0.04em]", className)}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: "105%", opacity: 0.001 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.82, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={cn("block overflow-hidden pb-[0.16em] -mb-[0.16em] pt-[0.04em] -mt-[0.04em]", className)}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0.001 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
