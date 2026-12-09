import type { ToolkitContent } from "@/data/toolkit";
import Image from "next/image";

type Props = {
  data: ToolkitContent["toolsWorkflow"]["tools"];
};

export function ToolkitToolsWorkflowTools({ data }: Props) {
  return (
    <ul className="flex flex-wrap gap-2 sm:gap-4">
      {data.map((tool) => (
        <li
          key={tool.name}
          className="flex items-center gap-2 rounded-md border border-primary/10 bg-primary/5 py-1.5 pr-3.5 pl-3"
        >
          <Image
            src={tool.icon}
            alt=""
            width={22}
            height={22}
            className="shrink-0"
          />
          <span className="text-xs">{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}
