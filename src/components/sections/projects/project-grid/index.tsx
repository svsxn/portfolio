import { ProjectCard } from "./project-card";

type Props = {
  projects: Project[];
};

export function ProjectGrid({ projects }: Props) {
  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.title} className="h-full">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
