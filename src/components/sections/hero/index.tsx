import * as motion from "motion/react-client";
import { createRevealVariants } from "@/lib/motion/reveal";
import { HeroActions } from "./actions";
import { HeroBackground } from "./background";
import { HeroCopy } from "./copy";
import { HeroHighlights } from "./highlights";
import { HeroPortrait } from "./portrait";

const portraitVariants = createRevealVariants({
  y: 16,
  duration: 0.5,
  delay: 0.8,
});

const actionsVariants = createRevealVariants({
  delay: 1.05,
});

const highlightsVariants = createRevealVariants({
  delay: 1.3,
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate scroll-mt-18 overflow-visible"
    >
      <HeroBackground />
      <div className="mx-auto grid min-h-[calc(100svh-72px)] w-full max-w-6xl grid-cols-1 content-center items-center gap-y-7 px-6 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[minmax(0,1fr)_430px] lg:gap-x-8 lg:gap-y-5">
        <div className="lg:col-start-1 lg:row-start-1">
          <HeroCopy />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={portraitVariants}
          className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center"
        >
          <HeroPortrait />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={actionsVariants}
          className="lg:col-start-1 lg:row-start-2"
        >
          <HeroActions />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={highlightsVariants}
          className="lg:col-start-1 lg:row-start-3"
        >
          <HeroHighlights />
        </motion.div>
      </div>
    </section>
  );
}
