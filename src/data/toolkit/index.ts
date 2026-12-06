import { ToolkitHeader } from "./header";
import { ToolkitCoreStack } from "./core-stack";
import { ToolkitCategories } from "./categories";
import { ToolkitToolsWorkflow } from "./tools-workflow";
import { ToolkitEngineeringExpertise } from "./engineering-expertise";

export const ToolkitContent = {
  header: ToolkitHeader,
  coreStack: ToolkitCoreStack,
  categories: ToolkitCategories,
  toolsWorkflow: ToolkitToolsWorkflow,
  engineeringExpertise: ToolkitEngineeringExpertise,
};

export type ToolkitContent = typeof ToolkitContent;
