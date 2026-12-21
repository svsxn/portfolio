import Image from "next/image";
import { Check } from "lucide-react";
import { technologies } from "@/data/technologies";
import { coreStack } from "@/data/toolkit";

export function CoreStack() {
  return (
    <fieldset className="mt-4 min-w-0">
      <legend className="leading-relaxed text-muted-foreground">
        Choose a technology to see how I use it.
      </legend>
      <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6 lg:mt-10">
        {coreStack.map(({ key, category, description }, index) => {
          const { name, icon } = technologies[key];
          return (
            <div className="contents" key={key}>
              <label className="group peer relative flex min-h-26 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border bg-card px-1 py-4 text-center text-xs leading-tight font-semibold transition-colors select-none hover:border-primary/50 has-checked:border-primary has-checked:bg-primary/6 has-checked:ring-1 has-checked:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring sm:min-h-32 sm:text-sm lg:min-h-36 lg:gap-4 lg:text-base">
                <input
                  className="sr-only"
                  type="radio"
                  name="core-stack"
                  value={key}
                  defaultChecked={index === 0}
                  aria-describedby={`stack-${key}`}
                />
                <span className="absolute top-2 right-2 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-opacity group-has-checked:opacity-100 sm:top-3 sm:right-3">
                  <Check
                    aria-hidden="true"
                    className="size-3"
                    strokeWidth={3}
                  />
                </span>
                <Image
                  src={icon}
                  alt=""
                  width={44}
                  height={44}
                  className={`size-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 sm:size-10 lg:size-11 ${key === "nextjs" ? "dark:invert" : ""}`}
                />
                {name}
              </label>
              {/* Share one grid row so the tallest description reserves space. */}
              <p
                id={`stack-${key}`}
                className="invisible col-span-full row-start-3 mt-2 flex flex-col justify-center gap-2 rounded-2xl bg-primary/6 p-5 text-sm leading-relaxed text-pretty opacity-0 peer-has-checked:visible peer-has-checked:opacity-100 motion-safe:peer-has-checked:animate-in motion-safe:peer-has-checked:duration-300 motion-safe:peer-has-checked:fade-in motion-safe:peer-has-checked:slide-in-from-bottom-1 sm:flex-row sm:items-center sm:gap-6 sm:px-7 sm:text-base md:row-start-2"
              >
                <strong className="shrink-0 text-xs tracking-[0.14em] text-primary uppercase sm:w-32">
                  {category}
                </strong>
                <span className="flex-1 sm:border-l sm:border-primary/25 sm:pl-6">
                  {description}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
