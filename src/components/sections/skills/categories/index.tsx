import type { SkillsContent } from "@/data/skills";
import { SkillsCategoryCard } from "./card";

type Props = {
  data: SkillsContent["categories"];
};

export function SkillsCategories({ data }: Props) {
  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
      {data.map((category) => (
        <SkillsCategoryCard key={category.title} data={category} />
      ))}
    </div>
  );
}
