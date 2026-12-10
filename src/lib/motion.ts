import type { Variants } from "framer-motion";

export const EASE_ARCH = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const lineReveal: Variants = {
  hidden: {
    y: "110%",
    opacity: 0,
  },
  visible: (custom: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.72,
      delay: custom * 0.08,
      ease: EASE_ARCH,
    },
  }),
};

export const fadeUpArch: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.07,
      ease: EASE_ARCH,
    },
  }),
};

export const maskImageReveal: Variants = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    scale: 1.04,
  },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    scale: 1,
    transition: {
      duration: 0.85,
      ease: EASE_ARCH,
    },
  },
};

