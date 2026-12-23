import Image from "next/image";
import { techStack } from "@/data/hero";
import { technologies } from "@/data/technologies";
import styles from "./hero.module.css";

export function HeroHighlights() {
  return (
    <div
      className={`${styles.stack} mt-9 flex flex-col items-center gap-4 border-t pt-6 md:mt-14 md:flex-row md:gap-8 md:pt-8 lg:gap-14`}
    >
      <p className="shrink-0 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        Tech stack
      </p>
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium text-foreground/80 sm:text-sm md:flex-1 md:justify-between lg:text-base">
        {techStack.map((key) => {
          const technology = technologies[key];
          return (
            <li key={key} className="flex items-center gap-2">
              <Image
                src={technology.icon}
                alt=""
                width={24}
                height={24}
                className={`size-5 lg:size-6 ${key === "nextjs" ? "dark:invert" : ""}`}
              />
              {technology.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
