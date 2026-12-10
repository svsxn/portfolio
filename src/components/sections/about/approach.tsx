import * as motion from "motion/react-client";
import { createStaggerVariants } from "@/lib/motion/reveal";
import type { AboutContent } from "@/data/about/index";

type Props = {
  data: AboutContent["approach"];
};

const staggerOptions = {
  stagger: 0.12,
  y: 14,
  duration: 0.45,
  delay: 0.16,
};

export function AboutApproach({ data }: Props) {
  return (
    <div className="space-y-6 border-t pt-6 lg:space-y-8 lg:pt-8">
      <div className="flex flex-col max-lg:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs">
            {data.eyebrow}
          </span>
          <h3 className="text-4xl font-bold">{data.title}</h3>
        </div>
        <p className="max-w-116 text-[15px] text-muted-foreground lg:border-l lg:pl-12">
          {data.description}
        </p>
      </div>
      <div className="grid max-lg:gap-4 lg:grid-cols-[repeat(3,minmax(min-content,1fr))] lg:divide-x">
        {data.principles.map((item, index) => (
          <motion.article
            key={item.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={createStaggerVariants({
              index,
              ...staggerOptions,
            })}
            className="space-y-1 lg:space-y-2 lg:px-7 first:lg:pl-0 last:lg:pr-0"
          >
            <div className="flex items-center gap-4 whitespace-nowrap">
              <span className="text-4xl font-light text-primary">
                0{index + 1}
              </span>
              <span className="text-xl font-light text-primary/80">/</span>
              <h4 className="text-lg font-semibold tracking-tight">
                {item.title}
              </h4>
            </div>
            <p className="w-0 min-w-full text-[15px] text-muted-foreground">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
