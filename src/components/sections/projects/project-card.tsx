import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import * as motion from "motion/react-client";
import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { technologies } from "@/data/technologies";
import { createRevealVariants } from "@/lib/motion/reveal";
import { ProjectPreview } from "./project-preview";

const reveal = createRevealVariants({ y: 16 });

type Props = { project: Project; featured: boolean };

export function ProjectCard({ project, featured }: Props) {
  const { title, description, status, techStack, live, year } = project;

  return (
    <motion.article
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={reveal}
      className={`overflow-hidden rounded-3xl border bg-card shadow-sm transition-colors focus-within:border-primary/60 hover:border-primary/40 ${featured ? "md:col-span-2 lg:grid lg:grid-cols-[5fr_7fr]" : "flex flex-col"}`}
    >
      <ProjectPreview project={project} featured={featured} />
      <div
        className={`flex flex-1 flex-col justify-center p-5 sm:p-7 ${featured ? "lg:col-start-1 lg:row-start-1 lg:p-10" : ""}`}
      >
        <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-2 font-semibold text-primary">
            {featured && (
              <Star aria-hidden="true" className="size-3.5 fill-current" />
            )}
            {status}
          </span>
          <span>{year}</span>
        </div>
        <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-3">
          <h3
            className={`text-2xl font-bold tracking-[-0.04em] ${featured ? "sm:text-4xl" : "lg:text-3xl"}`}
          >
            {title}
          </h3>
          {!featured && live && (
            <a
              href={live.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {live.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
        <p
          className={`mt-3 leading-relaxed text-pretty text-muted-foreground ${featured ? "" : "mb-auto"}`}
        >
          {description}
        </p>
        <ul
          aria-label="Technologies"
          className="mt-6 flex flex-wrap gap-x-4 gap-y-3"
        >
          {techStack.map((key) => (
            <li
              key={key}
              className="flex items-center gap-1.5 text-xs font-medium"
            >
              <Image
                src={technologies[key].icon}
                alt=""
                width={16}
                height={16}
                className={key === "nextjs" ? "dark:invert" : undefined}
              />
              {technologies[key].name}
            </li>
          ))}
        </ul>
        {featured && live && (
          <a
            className={buttonVariants({
              size: "lg",
              className:
                "group mt-8 h-12 gap-2 self-start px-5 font-semibold shadow-lg shadow-primary/15",
            })}
            href={live.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {live.label}
            <ArrowUpRight
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        )}
      </div>
    </motion.article>
  );
}
