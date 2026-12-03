import * as motion from "motion/react-client";
import { createStaggerVariants } from "@/lib/motion/reveal";
import { aboutContent } from "@/data/about";
import { AboutValueItem } from "./item";

const staggerOptions = {
  stagger: 0.12,
  y: 14,
  duration: 0.45,
  delay: 0.16,
};

export function AboutValues() {
  return (
    <div className="space-y-6 border-t pt-6 lg:space-y-8 lg:pt-8">
      <h3 className="text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs">
        What matters to me
      </h3>
      <div className="grid max-lg:divide-y lg:grid-cols-3 lg:divide-x">
        {aboutContent.values.map((value, index) => (
          <motion.div
            key={value.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={createStaggerVariants({
              index,
              ...staggerOptions,
            })}
            className="max-lg:py-5 first:max-lg:pt-0 last:max-lg:pb-0 lg:px-7 first:lg:pl-0 last:lg:pr-0"
          >
            <AboutValueItem value={value} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
