import { skillsHeader } from "./header";
import { skillsCoreStack } from "./core-stack";
import { skillsCategories } from "./categories";

export const skillsContent = {
  header: skillsHeader,
  coreStack: skillsCoreStack,
  categories: skillsCategories,
};

export type SkillsContent = typeof skillsContent;
