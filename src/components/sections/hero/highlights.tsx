import { techStack } from "@/data/hero";
import { technologies } from "@/data/technologies";
import { createStaggerVariants } from "@/lib/motion/reveal";
import * as motion from "motion/react-client";
import Image from "next/image";

const staggerOptions = {
  stagger: 0.5,
  delay: 1.8,
  y: 8,
  initialScale: 0.8,
  peakScale: 1.15,
  duration: 0.4,
};

export function HeroHighlights() {
  return (
    <div className="mt-2 sm:mt-14 md:min-w-3xl lg:mt-16">
      <p className="text-xs font-bold tracking-[0.24em] text-foreground/80 uppercase">
        Tech stack
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3.5 text-sm text-muted-foreground">
        {techStack.map((technologyKey, index) => {
          const technology = technologies[technologyKey];

          return (
            <motion.li
              key={technologyKey}
              initial="hidden"
              animate="visible"
              variants={createStaggerVariants({
                index,
                ...staggerOptions,
              })}
              className="cursor-default"
            >
              <div className="flex items-center gap-2 opacity-70 transition-[opacity,color] hover:text-foreground hover:opacity-100">
                <Image src={technology.icon} alt="" width={20} height={20} />
                <span className="text-nowrap">{technology.name}</span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
