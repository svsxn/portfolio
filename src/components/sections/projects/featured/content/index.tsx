import { FeaturedProjectActions } from "./actions";
import { FeaturedProjectHeader } from "./header";
import { FeaturedProjectHighlights } from "./highlights";
import { FeaturedProjectMeta } from "./meta";
import { FeaturedProjectTechStack } from "./tech-stack";

type Props = {
  project: Omit<Project, "image">;
};

export function FeaturedProjectContent({ project }: Props) {
  return (
    <div>
      <FeaturedProjectHeader
        title={project.title}
        description={project.description}
      />
      <FeaturedProjectMeta role={project.role} year={project.year} />
      <FeaturedProjectHighlights highlights={project.highlights} />
      <FeaturedProjectTechStack techStack={project.techStack} />
      <FeaturedProjectActions
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
      />
    </div>
  );
}
