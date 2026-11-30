type Props = Pick<Project, "techStack">;

export function FeaturedProjectTechStack({ techStack }: Props) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {techStack.map((technology) => (
        <li
          key={technology}
          className="rounded-full border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}
