import Image from "next/image";
import { ProjectCardBackground } from "./background";
import { ProjectCardTechStack } from "./tech-stack";
import { ProjectCardActions } from "./actions";

type Props = {
  project: Pick<
    Project,
    "title" | "description" | "image" | "techStack" | "liveUrl" | "githubUrl"
  >;
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border bg-card/45 p-5 shadow-xl transition-colors hover:border-primary/35 hover:bg-card/65 sm:p-6">
      <ProjectCardBackground />
      <div className="relative z-10 flex h-full flex-col">
        <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-background/60">
          <Image
            src={project.image}
            alt={`${project.title} application preview`}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover brightness-80 transition duration-500 group-hover:scale-[1.025] group-hover:brightness-100"
          />
        </div>
        <h3 className="mt-6 text-lg font-bold tracking-[-0.035em]">
          {project.title}
        </h3>
        <p className="mt-4 line-clamp-3 min-h-18 text-sm leading-6 text-muted-foreground">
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
