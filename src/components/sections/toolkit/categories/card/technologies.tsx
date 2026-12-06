import type { ToolkitContent } from "@/data/toolkit";

type Props = {
  data: ToolkitContent["categories"][number]["technologies"];
};

export function ToolkitCategoryCardTechnologies({ data }: Props) {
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
