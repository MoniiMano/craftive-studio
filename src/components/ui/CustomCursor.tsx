"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const x = useSpring(cursorX, { stiffness: 460, damping: 38, mass: 0.35 });
  const y = useSpring(cursorY, { stiffness: 460, damping: 38, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches || reducedMotion) return;

    const frame = window.requestAnimationFrame(() => setIsPointerFine(true));

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const labelled = target?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(labelled?.getAttribute("data-cursor") || null);
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, reducedMotion]);

  if (!isPointerFine || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:flex items-center justify-center"
      style={{
        x,
        y,
        translateX: label ? "16px" : "-50%",
        translateY: label ? "18px" : "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: label ? 1 : 0.72,
      }}
      transition={{ duration: 0.18 }}
    >
      {label ? (
        <div className="bg-accent text-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap shadow-sm">
          {label}
        </div>
      ) : (
        <div className="h-3 w-3 rounded-full border border-accent bg-accent/15" />
      )}
    </motion.div>
  );
}
