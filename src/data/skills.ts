import { Layers } from "lucide-react";

export const skillsContent = {
  header: {
    eyebrow: "My toolkit",
    title: "The tools behind",
    highlightedTitle: "the work.",
    paragraph:
      "Technologies and engineering practices I use to design, build and ship modern web applications.",
  },

  coreStack: {
    title: "Core Stack",
    description: "The main technologies I rely on in most of my projects.",
    icon: Layers,
    badge: "01 / PRIMARY",
    technologies: [
      {
        name: "Next.js",
        category: "Framework",
        icon: "/icons/technologies/nextjs.svg",
      },
      {
        name: "React",
        category: "Library",
        icon: "/icons/technologies/react.svg",
      },
      {
        name: "TypeScript",
        category: "Language",
        icon: "/icons/technologies/typescript.svg",
      },
      {
        name: "Tailwind CSS",
        category: "Styling",
        icon: "/icons/technologies/tailwind.svg",
      },
      {
        name: "Supabase",
        category: "Backend",
        icon: "/icons/technologies/supabase.svg",
      },
      {
        name: "PostgreSQL",
        category: "Database",
        icon: "/icons/technologies/postgresql.svg",
      },
    ],
  },
};

export type SkillsContent = typeof skillsContent;
