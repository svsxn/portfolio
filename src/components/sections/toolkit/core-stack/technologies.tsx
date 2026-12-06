import type { ToolkitContent } from "@/data/Toolkit";
import Image from "next/image";

type Props = {
  data: ToolkitContent["coreStack"]["technologies"];
};

export function ToolkitCoreStackTechnologies({ data }: Props) {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      {data.map((technology) => (
        <li
          key={technology.name}
          className="flex items-center gap-3 rounded-lg border border-primary/15 bg-primary/5 px-3 py-2 sm:gap-4"
        >
          <Image
            src={technology.icon}
            alt=""
            width={32}
            height={32}
            className="shrink-0"
          />
          <div className="flex flex-col gap-0.5">
            <span className="truncate text-sm leading-tight sm:text-[15px]">
              {technology.name}
            </span>
            <span className="truncate text-xs text-muted-foreground sm:text-sm">
              {technology.category}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
