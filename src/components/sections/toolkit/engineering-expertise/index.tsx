import type { ToolkitContent } from "@/data/Toolkit";
import { ToolkitEngineeringExpertiseHeader } from "./header";
import { ToolkitEngineeringExpertiseColumns } from "./columns";

type Props = {
  data: ToolkitContent["engineeringExpertise"];
};

export function ToolkitEngineeringExpertise({ data }: Props) {
  return (
    <article className="space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <ToolkitEngineeringExpertiseHeader data={data} />
      <ToolkitEngineeringExpertiseColumns data={data.columns} />
    </article>
  );
}
