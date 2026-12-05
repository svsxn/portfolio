import type { SkillsContent } from "@/data/skills";
import { SkillsEngineeringExpertiseHeader } from "./header";
import { SkillsEngineeringExpertiseColumns } from "./columns";

type Props = {
  data: SkillsContent["engineeringExpertise"];
};

export function SkillsEngineeringExpertise({ data }: Props) {
  return (
    <article className="space-y-3 rounded-2xl border border-primary/10 bg-card p-4 sm:space-y-4 sm:p-5">
      <SkillsEngineeringExpertiseHeader data={data} />
      <SkillsEngineeringExpertiseColumns data={data.columns} />
    </article>
  );
}
