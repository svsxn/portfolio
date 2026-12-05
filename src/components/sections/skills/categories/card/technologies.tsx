import type { SkillsContent } from "@/data/skills";

type Props = {
  data: SkillsContent["categories"][number]["technologies"];
};

export function SkillsCategoryCardTechnologies({ data }: Props) {
  return (
    <ul className="flex flex-wrap gap-2">
      {data.map((technology) => (
        <li
          key={technology}
          className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 text-xs"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}
