import * as motion from "motion/react-client";
import { journey } from "@/data/about";
import { createStaggerVariants } from "@/lib/motion/reveal";

export function AboutJourney() {
  return (
    <ol aria-label="Development timeline" className="relative ml-2">
      {journey.map(({ period, title, description }, index) => (
        <motion.li
          key={period}
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={createStaggerVariants({ index, y: 8, stagger: 0.08 })}
          className="group relative pb-7 pl-7 last:pb-0 sm:pl-9"
        >
          <span
            aria-hidden="true"
            className="absolute top-2 -bottom-2 left-0 w-px bg-linear-to-b from-primary/20 to-primary/50 group-last:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute top-0.5 left-0 size-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background ring-4 ring-background group-last:bg-primary group-last:ring-primary/15"
          />
          <p className="text-xs font-semibold tracking-wider text-primary uppercase tabular-nums">
            {period}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-1 max-w-md text-[15px] leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
