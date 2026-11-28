import { techStack } from "./tech-items";

export function TechStack() {
  return (
    <div className="md:min-w-3xl">
      <p className="text-xs font-bold tracking-[0.24em] text-foreground/80 uppercase">
        Tech stack
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3.5 text-sm text-muted-foreground">
        {techStack.map((item) => (
          <li
            key={item.name}
            className="flex cursor-default items-center gap-2 opacity-70 transition-[opacity,colors] hover:text-foreground hover:opacity-100"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              {item.iconPaths}
            </svg>
            <span className="text-nowrap">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
