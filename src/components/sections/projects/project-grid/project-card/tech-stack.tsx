type Props = Pick<Project, "techStack">;

export function ProjectCardTechStack({ techStack }: Props) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {techStack.map((technology) => (
        <li
          key={technology}
          className="rounded-full border bg-background/50 px-3 py-1 text-xs text-muted-foreground"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}
