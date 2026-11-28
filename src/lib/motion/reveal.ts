import { type Variants } from "motion/react";

type RevealOptions = {
  y?: number;
  duration?: number;
  delay?: number;
  ease?: "linear" | "easeIn" | "easeOut" | "easeInOut";
};

export function createRevealVariants({
  y = 12,
  duration = 0.45,
  delay = 0,
  ease = "easeOut",
}: RevealOptions = {}): Variants {
  return {
    hidden: {
      opacity: 0,
      y,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease,
      },
    },
  };
}
