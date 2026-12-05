import type { SkillsContent } from "@/data/skills";
import { SkillsCoreStackHeader } from "./header";
import { SkillsCoreStackTechnologies } from "./technologies";

type Props = {
  data: SkillsContent["coreStack"];
};

export function SkillsCoreStack({ data }: Props) {
  return (
    <div className="space-y-4 rounded-lg border border-primary/25 bg-card p-4 sm:space-y-5 sm:p-5">
      <SkillsCoreStackHeader data={data} />
      <SkillsCoreStackTechnologies data={data.technologies} />
    </div>
  );
}
