import { skillsHeader } from "./header";
import { skillsCoreStack } from "./core-stack";
import { skillsCategories } from "./categories";
import { skillsToolsWorkflow } from "./tools-workflow";

export const skillsContent = {
  header: skillsHeader,
  coreStack: skillsCoreStack,
  categories: skillsCategories,
  toolsWorkflow: skillsToolsWorkflow,
};

export type SkillsContent = typeof skillsContent;
