import { Database, PanelsTopLeft } from "lucide-react";

export const coreStack = [
  {
    key: "nextjs",
    category: "Framework",
    description:
      "I use Next.js to serve this portfolio as a static page and handle contact requests on the server.",
  },
  {
    key: "react",
    category: "Interfaces",
    description:
      "I use React to build reusable components, like the project previews that open without leaving this page.",
  },
  {
    key: "typescript",
    category: "Language",
    description:
      "In Metricly, TypeScript helps me catch mismatches between the data I calculate and the values each chart expects.",
  },
  {
    key: "tailwind",
    category: "Styling",
    description:
      "I use Tailwind CSS to adapt layouts to different screens and keep spacing, colors and focus styles consistent.",
  },
  {
    key: "supabase",
    category: "Backend",
    description:
      "I use Supabase for authentication and row-level security so each user can access only the records they’re allowed to see.",
  },
  {
    key: "postgres",
    category: "Database",
    description:
      "I use PostgreSQL to connect related records and enforce rules in the database, like keeping email addresses unique.",
  },
] satisfies { key: TechnologyKey; category: string; description: string }[];

export const specialties = [
  {
    title: "Frontend & UI",
    icon: PanelsTopLeft,
    description:
      "I build responsive interfaces, render pages on the server and check how quickly they become usable.",
    groups: [
      { label: "Languages", tools: ["HTML", "CSS", "JavaScript"] },
      { label: "Components", tools: ["shadcn/ui", "Base UI", "Radix UI"] },
      { label: "Motion & charts", tools: ["Motion", "Recharts"] },
    ],
  },
  {
    title: "Backend & data",
    icon: Database,
    description:
      "I design database schemas and REST APIs, from how data is stored to who can read or change it.",
    groups: [
      { label: "Languages", tools: ["Python", "SQL"] },
      {
        label: "Frameworks",
        tools: ["Django", "FastAPI", "Django REST Framework"],
      },
      { label: "Data access", tools: ["SQLAlchemy", "Prisma", "SQLite"] },
    ],
  },
];

export const workflow = [
  { name: "Figma", icon: "figma" },
  { name: "Zed", icon: "zed", monochrome: true },
  { name: "pnpm", icon: "pnpm" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github", monochrome: true },
  { name: "Postman", icon: "postman" },
  { name: "Docker", icon: "docker" },
  { name: "Vercel", icon: "vercel", monochrome: true },
];
