import type { ToolkitContent } from "@/data/toolkit";
import { ToolkitToolsWorkflowHeader } from "./header";
import { ToolkitToolsWorkflowTools } from "./tools";

type Props = {
  data: ToolkitContent["toolsWorkflow"];
};

export function ToolkitToolsWorkflow({ data }: Props) {
  return (
    <article className="space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <ToolkitToolsWorkflowHeader data={data} />
      <ToolkitToolsWorkflowTools data={data.tools} />
    </article>
  );
}
