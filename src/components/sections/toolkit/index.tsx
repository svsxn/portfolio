import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { ToolkitContent } from "@/data/toolkit";
import { ToolkitCoreStack } from "./core-stack";
import { ToolkitCategories } from "./categories";
import { ToolkitToolsWorkflow } from "./tools-workflow";
import { ToolkitEngineeringExpertise } from "./engineering-expertise";
import { ToolkitBackground } from "./background";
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

export default function Toolkit() {
  const { header, coreStack, categories, toolsWorkflow, engineeringExpertise } =
    ToolkitContent;

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-title"
      className="relative isolate scroll-mt-12"
    >
      <ToolkitBackground />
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
          titleId="toolkit-title"
          description={header.paragraph}
        />
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={coreStackReveal}
        >
          <ToolkitCoreStack data={coreStack} />
        </motion.div>
        <ToolkitCategories data={categories} />
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={toolsReveal}
        >
          <ToolkitToolsWorkflow data={toolsWorkflow} />
        </motion.div>
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={expertiseReveal}
        >
          <ToolkitEngineeringExpertise data={engineeringExpertise} />
        </motion.div>
      </div>
    </section>
  );
}
