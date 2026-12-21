import Image from "next/image";
import { ProjectCardBackground } from "./background";
import { ProjectCardTechStack } from "./tech-stack";
import { ProjectCardActions } from "./actions";

type Props = {
  project: Pick<
    Project,
    | "title"
    | "description"
    | "image"
    | "techStack"
    | "status"
    | "liveUrl"
    | "githubUrl"
  >;
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-5 shadow-md transition-colors hover:border-primary/35 sm:p-6">
      <ProjectCardBackground />
      <div className="relative z-10 flex h-full flex-col gap-2">
        <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-background/60">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(min-width: 1152px) 490px, (min-width: 640px) calc(50vw - 86px), calc(100vw - 90px)"
            className="object-cover transition duration-500 group-hover:scale-[1.025]"
          />
        </div>
        <h3 className="mt-2 text-lg font-bold tracking-[-0.035em]">
          {project.title}
        </h3>
        {project.status && (
          <span className="self-start rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {project.status}
          </span>
        )}
        <p className="line-clamp-3 min-h-16 text-sm text-muted-foreground">
          {project.description}
        </p>
        <ProjectCardTechStack techStack={project.techStack} />
        <ProjectCardActions
          liveUrl={project.liveUrl}
          githubUrl={project.githubUrl}
        />
      </div>
    </article>
  );
}
