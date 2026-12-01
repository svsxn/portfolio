import * as motion from "motion/react-client";
import { ProjectCard } from "./project-card";
import { createRevealVariants } from "@/lib/motion/reveal";

type Props = {
  projects: Project[];
};

const cardVariants = createRevealVariants({
  y: 16,
});

export function ProjectGrid({ projects }: Props) {
  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <motion.li
          key={project.title}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardVariants}
          className="h-full"
        >
          <ProjectCard project={project} />
        </motion.li>
      ))}
    </ul>
  );
}
