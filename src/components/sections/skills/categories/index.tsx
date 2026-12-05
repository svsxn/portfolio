import * as motion from "motion/react-client";
import type { SkillsContent } from "@/data/skills";
import { SkillsCategoryCard } from "./card";
import { createStaggerVariants } from "@/lib/motion/reveal";

type Props = {
  data: SkillsContent["categories"];
};

export function SkillsCategories({ data }: Props) {
  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
      {data.map((category, index) => (
        <motion.div
          key={category.title}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={createStaggerVariants({
            index,
            stagger: 0.1,
            y: 18,
            duration: 0.5,
          })}
        >
          <SkillsCategoryCard data={category} />
        </motion.div>
      ))}
    </div>
  );
}
