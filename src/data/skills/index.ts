import { skillsHeader } from "./header";
import { skillsCoreStack } from "./core-stack";
import { skillsCategories } from "./categories";
import { skillsToolsWorkflow } from "./tools-workflow";
import { skillsEngineeringExpertise } from "./engineering-expertise";

export const skillsContent = {
  header: skillsHeader,
  coreStack: skillsCoreStack,
  categories: skillsCategories,
  toolsWorkflow: skillsToolsWorkflow,
  engineeringExpertise: skillsEngineeringExpertise,
};

export type SkillsContent = typeof skillsContent;
