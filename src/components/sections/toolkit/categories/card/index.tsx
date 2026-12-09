import type { ToolkitContent } from "@/data/toolkit";
import { ToolkitCategoryCardHeader } from "./header";
import { ToolkitCategoryCardTechnologies } from "./technologies";

type Props = {
  data: ToolkitContent["categories"][number];
};

export function ToolkitCategoryCard({ data }: Props) {
  return (
    <article className="h-full space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <ToolkitCategoryCardHeader data={data} />
      <ToolkitCategoryCardTechnologies data={data.technologies} />
    </article>
  );
}
