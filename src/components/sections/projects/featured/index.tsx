import * as motion from "motion/react-client";
import { createRevealVariants } from "@/lib/motion/reveal";
import { FeaturedProjectBackground } from "./background";
import { FeaturedProjectContent } from "./content";
import { FeaturedProjectPreview } from "./preview";

const featuredVariants = createRevealVariants({
  y: 18,
  duration: 0.55,
  delay: 0.25,
});

export function FeaturedProject({ project }: { project: Project }) {
  const { image, ...content } = project;

  return (
    <motion.article
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={featuredVariants}
      className="relative isolate mt-12 overflow-hidden rounded-3xl border border-primary/25 bg-card/60 px-4 py-5 shadow-md backdrop-blur-md sm:p-6 lg:p-8"
    >
      <FeaturedProjectBackground />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <FeaturedProjectContent project={content} />
        <FeaturedProjectPreview image={image} title={project.title} />
      </div>
    </motion.article>
  );
}
