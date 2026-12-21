import * as motion from "motion/react-client";
import { approach } from "@/data/about";
import { createStaggerVariants } from "@/lib/motion/reveal";

export function AboutApproach() {
  return (
    <div className="border-t pt-8 lg:pt-10">
      <h3 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
        How I work
        <span aria-hidden="true" className="text-primary">
          .
        </span>
      </h3>
      <ul className="mt-7 grid gap-7 md:grid-cols-3 lg:gap-12">
        {approach.map(({ title, description, icon: Icon }, index) => (
          <motion.li
            key={title}
            data-reveal
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={createStaggerVariants({ index, stagger: 0.08 })}
            className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1 md:block"
          >
            <span className="row-span-2 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/8 text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <h4 className="text-lg font-semibold tracking-tight md:mt-4 lg:text-xl">
              {title}
            </h4>
            <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground md:mt-2">
              {description}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
