import { projects } from "@/data/projects";
import { ProjectsBackground } from "./background";
import { FeaturedProject } from "./featured";
import { ProjectsHeader } from "./header";
import { ProjectGrid } from "./project-grid";
import { ProjectsCTA } from "./cta";
import { SectionIntro } from "@/components/ui/section-intro";

const portraitVariants = createRevealVariants({
  y: 16,
  duration: 0.5,
  delay: 0.8,
});

const actionsVariants = createRevealVariants({
  delay: 1.05,
});

const highlightsVariants = createRevealVariants({
  delay: 1.3,
});

export default function Projects() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate scroll-mt-24"
    >
      <ProjectsBackground />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 sm:py-16 lg:py-20">
        <SectionIntro
          eyebrow="Selected work"
          title="Selected Projects"
          titleId="projects-heading"
          description="A focused selection of web applications built with Next.js, Supabase,
        TypeScript, and scalable product architecture."
        />
        <FeaturedProject project={featuredProject} />
        <ProjectGrid projects={otherProjects} />
        <ProjectsCTA />
      </div>
    </section>
  );
}
