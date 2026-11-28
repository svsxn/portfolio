import { createStaggerVariants } from "@/lib/motion/reveal";
import { techStack } from "./tech-items";
import * as motion from "motion/react-client";

const staggerOptions = {
  stagger: 0.5,
  delay: 1.8,
  y: 8,
  initialScale: 0.8,
  peakScale: 1.15,
  duration: 0.4,
};

export function TechStack() {
  return (
    <div className="md:min-w-3xl">
      <p className="text-xs font-bold tracking-[0.24em] text-foreground/80 uppercase">
        Tech stack
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3.5 text-sm text-muted-foreground">
        {techStack.map((item, index) => (
          <motion.li
            key={item.name}
            initial="hidden"
            animate="visible"
            variants={createStaggerVariants({
              index,
              ...staggerOptions,
            })}
            className="cursor-default"
          >
            <div className="flex items-center gap-2 opacity-70 transition-[opacity,color] hover:text-foreground hover:opacity-100">
              <svg
                width="20"
                height="20"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
              >
                {item.iconPaths}
              </svg>
              <span className="text-nowrap">{item.name}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
