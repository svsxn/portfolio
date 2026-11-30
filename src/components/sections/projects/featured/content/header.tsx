import { StarIcon } from "lucide-react";

type Props = Pick<Project, "title" | "description">;

export function FeaturedProjectHeader({ title, description }: Props) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold tracking-[0.18em] text-primary uppercase">
        <StarIcon
          aria-hidden="true"
          className="size-3 fill-current text-primary"
        />
        Featured project
      </div>
      <h3 className="mt-5 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
        {title}
      </h3>
      <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
