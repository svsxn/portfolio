import { CheckIcon } from "lucide-react";

type Props = Pick<Project, "highlights">;

export function FeaturedProjectHighlights({ highlights }: Props) {
  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold text-primary">Key features</h4>
      <ul className="mt-2 space-y-1">
        {highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2 text-sm leading-6 text-muted-foreground"
          >
            <CheckIcon
              aria-hidden="true"
              className="mt-1 size-4.5 shrink-0 text-primary"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
