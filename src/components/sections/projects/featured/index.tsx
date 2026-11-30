import { FeaturedProjectBackground } from "./background";
import { FeaturedProjectContent } from "./content";
import { FeaturedProjectPreview } from "./preview";

export function FeaturedProject({ project }: { project: Project }) {
  const { image, ...content } = project;

  return (
    <article className="relative isolate mt-12 overflow-hidden rounded-3xl border border-primary/25 bg-card/60 px-4 py-5 shadow-2xl backdrop-blur-md sm:p-6 lg:p-8">
      <FeaturedProjectBackground />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <FeaturedProjectContent project={content} />
        <FeaturedProjectPreview image={image} title={project.title} />
      </div>
    </article>
  );
}
