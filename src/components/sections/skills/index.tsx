import { SectionIntro } from "@/components/ui/section-intro";
import { skillsContent } from "@/data/skills";
import { SkillsCoreStack } from "./core-stack";
import { SkillsCategories } from "./categories";
import { SkillsToolsWorkflow } from "./tools-workflow";
import { SkillsEngineeringExpertise } from "./engineering-expertise";
import { SkillsBackground } from "./background";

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
        <SkillsCoreStack data={coreStack} />
        <SkillsCategories data={categories} />
        <SkillsToolsWorkflow data={toolsWorkflow} />
        <SkillsEngineeringExpertise data={engineeringExpertise} />
      </div>
    </section>
  );
}
