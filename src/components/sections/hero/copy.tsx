import * as motion from "motion/react-client";
import Label from "../eyebrow";
import { createRevealVariants } from "@/lib/motion/reveal";

const labelVariants = createRevealVariants({ delay: 0.1 });
const headingVariants = createRevealVariants({ delay: 0.25 });
const descriptionVariants = createRevealVariants({ delay: 0.4 });

export function HeroCopy() {
  return (
    <div className="max-w-2xl md:mx-auto md:w-full lg:mx-0">
      <motion.div variants={labelVariants} initial="hidden" animate="visible">
        <Label
          primaryText="Full-stack developer"
          secondaryText="Next.js & Supabase"
        />
      </motion.div>
      <motion.h1
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[9ch] text-[3.35rem] leading-[0.9] font-bold tracking-[-0.055em] text-balance text-foreground sm:text-6xl md:text-[4rem] lg:text-[5.4rem]"
      >
        Sebastian Magnucki
      </motion.h1>
      <motion.p
        variants={descriptionVariants}
        initial="hidden"
        animate="visible"
        className="mt-4 max-w-xl text-[15px] leading-relaxed text-foreground/80 sm:mt-8 sm:text-lg sm:leading-8"
      >
        I build full-stack web applications with Next.js and Supabase, focusing
        on polished interfaces, reliable data flows, and maintainable
        architecture.
      </motion.p>
    </div>
  );
}
