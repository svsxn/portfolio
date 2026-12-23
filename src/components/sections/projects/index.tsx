import { projects } from "@/data/projects";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProjectsBackground } from "./background";
import { ProjectCard } from "./project-card";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate"
    >
      <ProjectsBackground />
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:py-20">
        <Eyebrow label="Portfolio" />
        <h2
          data-reveal="heading"
          id="projects-title"
          className="text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl"
        >
          Selected projects
          <span aria-hidden="true" className="text-primary">
            .
          </span>
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
