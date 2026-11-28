import * as motion from "motion/react-client";
import Label from "../eyebrow";
import PrimaryButton from "./cta/primary";
import SecondaryButton from "./cta/secondary";
import TechStack from "./tech-stack";
import {
  createRevealVariants,
  createStaggerVariants,
} from "@/lib/motion/reveal";

const containerVariants = createStaggerVariants({
  staggerChildren: 0.12,
  delayChildren: 0.1,
});

const itemVariants = createRevealVariants({
  y: 12,
  duration: 0.45,
  ease: "easeOut",
});

export function HeroContent() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-2xl md:mx-auto md:w-full lg:mx-0"
    >
      <motion.div variants={itemVariants}>
        <Label
          primaryText="Full-stack developer"
          secondaryText="Next.js & Supabase"
        />
      </motion.div>
      <motion.h1
        variants={itemVariants}
        className="max-w-[9ch] text-[3.35rem] leading-[0.9] font-bold tracking-[-0.055em] text-balance text-foreground sm:text-6xl md:text-[4rem] lg:text-[5.4rem]"
      >
        Sebastian Magnucki
      </motion.h1>
      <motion.p
        variants={itemVariants}
        className="mt-6 max-w-xl text-base leading-7 text-foreground/80 sm:mt-8 sm:text-lg sm:leading-8"
      >
        I build full-stack web applications with Next.js and Supabase, focusing
        on polished interfaces, reliable data flows, and maintainable
        architecture.
      </motion.p>
      <motion.div
        variants={itemVariants}
        className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
      >
        <PrimaryButton />
        <SecondaryButton />
      </motion.div>
      <motion.div variants={itemVariants} className="mt-9 sm:mt-14 lg:mt-16">
        <TechStack />
      </motion.div>
    </motion.div>
  );
}
