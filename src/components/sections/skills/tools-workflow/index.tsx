import type { SkillsContent } from "@/data/skills";
import { SkillsToolsWorkflowHeader } from "./header";
import { SkillsToolsWorkflowTools } from "./tools";

type Props = {
  data: SkillsContent["toolsWorkflow"];
};

export function SkillsToolsWorkflow({ data }: Props) {
  return (
    <article className="space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <SkillsToolsWorkflowHeader data={data} />
      <SkillsToolsWorkflowTools data={data.tools} />
    </article>
  );
}
