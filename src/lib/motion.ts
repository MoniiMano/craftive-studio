import type { Transition, Variants } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const TACTILE_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const REVEAL_TRANSITION: Transition = {
  duration: 0.72,
  ease: EDITORIAL_EASE,
};

export const FAST_TRANSITION: Transition = {
  duration: 0.34,
  ease: EDITORIAL_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: REVEAL_TRANSITION,
  },
};

export const maskLineVariants: Variants = {
  hidden: { y: "105%" },
  visible: {
    y: "0%",
    transition: {
      duration: 0.82,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: "some" as const,
};
