import * as motion from "motion/react-client";
import { createStaggerVariants } from "@/lib/motion/reveal";
import type { AboutContent } from "@/data/about/index";

type Props = {
  data: AboutContent["journey"];
};

const staggerOptions = {
  stagger: 0.12,
  y: 14,
  duration: 0.45,
  delay: 0.25,
};

export function AboutJourney({ data }: Props) {
  return (
    <div className="flex flex-col gap-5 lg:mt-8 lg:border-l lg:py-4 lg:pl-12">
      <span className="text-[0.68rem] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:text-xs">
        {data.eyebrow}
      </span>
      <ul className="relative ml-1 grid auto-rows-fr grid-cols-[1rem_max-content_minmax(0,1fr)] gap-y-5">
        {data.timeline.map((item, index) => (
          <motion.li
            data-reveal
            key={item.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={createStaggerVariants({
              index,
              ...staggerOptions,
            })}
            className="group relative col-span-3 grid grid-cols-subgrid gap-x-7 after:absolute after:top-3 after:h-[calc(100%+1.25rem)] after:w-0.5 after:bg-primary/50 after:content-[''] last:after:hidden"
          >
            <div className="flex justify-center">
              <span className="relative z-10 mt-0.75 flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-primary/60 bg-background ring-2 ring-primary/10 group-last:border-primary group-last:ring-primary/20">
                <span className="size-1.5 rounded-full bg-foreground/80 group-last:bg-primary" />
              </span>
            </div>
            <span className="pt-0.75 text-xs text-nowrap text-muted-foreground group-last:text-primary">
              {item.period}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <h3 className="leading-tight font-medium">{item.title}</h3>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
