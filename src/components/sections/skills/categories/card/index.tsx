import type { SkillsContent } from "@/data/skills";
import { SkillsCategoryCardHeader } from "./header";
import { SkillsCategoryCardTechnologies } from "./technologies";

type Props = {
  data: SkillsContent["categories"][number];
};

export function SkillsCategoryCard({ data }: Props) {
  return (
    <article className="space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <SkillsCategoryCardHeader data={data} />
      <SkillsCategoryCardTechnologies data={data.technologies} />
    </article>
  );
}
