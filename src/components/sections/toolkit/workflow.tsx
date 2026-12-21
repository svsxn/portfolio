import Image from "next/image";
import { workflow } from "@/data/toolkit";

export function Workflow() {
  return (
    <div className="mt-10 lg:mt-12">
      <h3 className="text-2xl font-bold tracking-[-0.035em]">
        Tools &amp; workflow
      </h3>
      <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 lg:flex lg:justify-between">
        {workflow.map(({ name, icon, monochrome }) => (
          <li
            key={name}
            className="flex items-center gap-2.5 text-sm font-medium"
          >
            <Image
              src={`/icons/tools/${icon}.svg`}
              alt=""
              width={24}
              height={24}
              className={monochrome ? "invert dark:invert-0" : undefined}
            />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
