import type { ToolkitContent } from "@/data/toolkit";
import { ToolkitCoreStackHeader } from "./header";
import { ToolkitCoreStackTechnologies } from "./technologies";

type Props = {
  data: ToolkitContent["coreStack"];
};

export function ToolkitCoreStack({ data }: Props) {
  return (
    <article className="space-y-4 rounded-2xl border border-primary/25 bg-card p-4 sm:space-y-5 sm:p-5">
      <ToolkitCoreStackHeader data={data} />
      <ToolkitCoreStackTechnologies data={data.technologies} />
    </article>
  );
}
