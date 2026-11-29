import { type Variants } from "motion/react";

type RevealOptions = {
  y?: number;
  initialScale?: number;
  peakScale?: number;
  duration?: number;
  delay?: number;
  ease?: "linear" | "easeIn" | "easeOut" | "easeInOut";
};

type StaggerOptions = RevealOptions & {
  index: number;
  stagger?: number;
};

export function createRevealVariants({
  y = 12,
  initialScale = 1,
  peakScale,
  duration = 0.45,
  delay = 0,
  ease = "easeOut",
}: RevealOptions = {}): Variants {
  return {
    hidden: {
      opacity: 0,
      y,
      scale: initialScale,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: peakScale ? [initialScale, peakScale, 1] : 1,
      transition: {
        duration,
        delay,
        ease,
      },
    },
  };
}

export function createStaggerVariants({
  index,
  stagger = 0.12,
  delay = 0,
  ...options
}: StaggerOptions): Variants {
  return createRevealVariants({
    ...options,
    delay: delay + index * stagger,
  });
}
