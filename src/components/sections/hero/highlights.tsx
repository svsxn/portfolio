import { techStack } from "@/data/hero";
import { technologies } from "@/data/technologies";
import Image from "next/image";

export function HeroHighlights() {
  return (
    <div className="mt-2 sm:mt-14 lg:mt-16">
      <p className="text-xs font-bold tracking-[0.24em] text-foreground/80 uppercase">
        Tech stack
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3.5 text-sm text-muted-foreground">
        {techStack.map((technologyKey) => {
          const technology = technologies[technologyKey];

          return (
            <li key={technologyKey} className="cursor-default">
              <div className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Image src={technology.icon} alt="" width={20} height={20} />
                <span className="text-nowrap">{technology.name}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
