"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { FloatingGlow } from "../../motion/floating-glow";
import { TiltCard } from "../../motion/tilt-card";
import { createRevealVariants } from "@/lib/motion/reveal";

const portraitVariants = createRevealVariants({
  y: 16,
  duration: 0.55,
  delay: 0.18,
});

export function HeroPortrait() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={portraitVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      className="relative mx-auto w-38 shrink-0 sm:w-32 lg:mx-0 lg:ml-auto lg:w-full lg:max-w-107.5"
    >
      <FloatingGlow className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl lg:-inset-12" />
      <TiltCard className="relative aspect-square overflow-hidden rounded-full border border-border bg-card shadow-[0_0_0_12px_--alpha(var(--foreground)/2%),0_40px_120px_--alpha(var(--background)/55%)] will-change-transform">
        <Image
          src="/portrait.jpg"
          alt="Portrait of Sebastian Magnucki"
          fill
          priority
          sizes="(min-width: 1024px) 430px, 128px"
          className="object-cover transition-transform duration-700 hover:scale-[1.025]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-border ring-inset" />
      </TiltCard>
      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-background/85 px-4 py-2.5 text-xs font-medium text-muted-foreground shadow-xl shadow-primary/10 backdrop-blur-md">
        <span className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px] shadow-primary/80" />
        <span className="whitespace-nowrap">
          Available for freelance projects
        </span>
      </div>
    </motion.div>
  );
}
