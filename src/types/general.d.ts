type Project = {
  title: string;
  description: string;
  image: string;
  year: string;
  role: string;
  techStack: TechnologyKey[];
  highlights: string[];
  status?: string;
  liveUrl?: string;
  githubUrl?: string;
};

type Link = {
  name: string;
  href: string;
  icon: string;
};

type TechnologyKey =
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "supabase"
  | "postgres"
  | "recharts";

type Technology = {
  name: string;
  icon: string;
};

type AboutValue = {
  title: string;
  description: string;
  icon: LucideIcon;
};
