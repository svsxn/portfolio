import type { SkillsContent } from "@/data/skills";
import Image from "next/image";

type Props = {
  data: SkillsContent["toolsWorkflow"]["tools"];
};

export function SkillsToolsWorkflowTools({ data }: Props) {
  return (
    <ul className="flex flex-wrap gap-2">
      {data.map((tool) => (
        <li
          key={tool.name}
          className="flex items-center gap-2 rounded-md border border-primary/10 bg-primary/5 px-3 py-2"
        >
          <Image
            src={tool.icon}
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <span className="text-xs">{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}
