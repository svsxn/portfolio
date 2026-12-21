import * as motion from "motion/react-client";
import { createRevealVariants } from "@/lib/motion/reveal";
import { Eyebrow } from "./eyebrow";
import { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  description: string;
};

const eyebrowVariants = createRevealVariants({
  y: 8,
  duration: 0.4,
});

const titleVariants = createRevealVariants({
  delay: 0.12,
  y: 14,
  duration: 0.5,
});

const descriptionVariants = createRevealVariants({
  delay: 0.24,
  y: 12,
  duration: 0.5,
});

export function SectionIntro({ eyebrow, title, titleId, description }: Props) {
  return (
    <motion.div
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div data-reveal variants={eyebrowVariants}>
        <Eyebrow label={eyebrow} />
      </motion.div>
      <motion.h2
        data-reveal
        id={titleId}
        variants={titleVariants}
        className="mt-6 max-w-150 text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>
      <motion.p
        data-reveal
        variants={descriptionVariants}
        className="mt-5 max-w-lg leading-7 text-muted-foreground"
      >
        {description}
      </motion.p>
    </motion.div>
  );
}
