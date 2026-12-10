import { technologies } from "@/data/technologies";
import Image from "next/image";

type Props = Pick<Project, "techStack">;

export function ProjectCardTechStack({ techStack }: Props) {
  return (
    <ul className="flex flex-wrap gap-2">
      {techStack.map((technologyKey) => {
        const technology = technologies[technologyKey];

        return (
          <li
            key={technologyKey}
            className="flex items-center gap-1.5 rounded-full border bg-background/70 px-2.25 py-1 text-xs font-medium text-muted-foreground"
          >
            {technology.icon && (
              <Image src={technology.icon} alt="" width={14} height={14} />
            )}
            <span className="text-nowrap">{technology.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
