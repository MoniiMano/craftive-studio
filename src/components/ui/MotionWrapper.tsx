"use client";

import { motion } from "framer-motion";
import { REVEAL_TRANSITION, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function MotionWrapper({
  children,
  className,
  delay = 0,
  y = 22,
}: MotionWrapperProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ ...REVEAL_TRANSITION, delay }}
    >
      {children}
    </motion.div>
  );
}
