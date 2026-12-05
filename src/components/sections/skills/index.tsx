import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { skillsContent } from "@/data/skills";
import { SkillsCoreStack } from "./core-stack";
import { SkillsCategories } from "./categories";
import { SkillsToolsWorkflow } from "./tools-workflow";
import { SkillsEngineeringExpertise } from "./engineering-expertise";
import { SkillsBackground } from "./background";
import { createRevealVariants } from "@/lib/motion/reveal";

const viewport = {
  once: true,
  amount: 0.15,
};

const coreStackReveal = createRevealVariants({
  y: 20,
  duration: 0.55,
  delay: 0.12,
});

const toolsReveal = createRevealVariants({
  y: 18,
  duration: 0.5,
  delay: 0.1,
});

const expertiseReveal = createRevealVariants({
  y: 18,
  duration: 0.5,
  delay: 0.1,
});

export default function Skills() {
  const { header, coreStack, categories, toolsWorkflow, engineeringExpertise } =
    skillsContent;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative isolate scroll-mt-12"
    >
      <SkillsBackground />
      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-3 px-6 py-12 sm:py-16 lg:space-y-4 lg:py-20">
        <SectionIntro
          eyebrow={header.eyebrow}
          title={
            <>
              {header.title}
              <br />
              <span className="text-primary">{header.highlightedTitle}</span>
            </>
          }
          titleId="skills-title"
          description={header.paragraph}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={coreStackReveal}
        >
          <SkillsCoreStack data={coreStack} />
        </motion.div>
        <SkillsCategories data={categories} />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={toolsReveal}
        >
          <SkillsToolsWorkflow data={toolsWorkflow} />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={expertiseReveal}
        >
          <SkillsEngineeringExpertise data={engineeringExpertise} />
        </motion.div>
      </div>
    </section>
  );
}
