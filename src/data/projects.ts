export type Project = {
  title: string;
  description: string;
  image: string;
  imageHeight: number;
  imageAlt: string;
  palette: "sand" | "iris" | "rose";
  year: string;
  role: string;
  techStack: TechnologyKey[];
  highlights: string[];
  status: string;
  live?: { url: string; label: string };
};

export const projects = [
  {
    title: "Ewa Bonusiak",
    description:
      "A Polish-language site where people can explore mediation services in Rzeszów and request a consultation.",
    image: "/projects/ewa-bonusiak.webp",
    imageHeight: 1200,
    imageAlt:
      "Mediation homepage with a portrait of Dr Ewa Bonusiak and a consultation link",
    palette: "sand",
    year: "2026",
    role: "Design & development",
    techStack: ["nextjs", "typescript", "tailwind"],
    highlights: [
      "Service pages explain when mediation can help.",
      "A dedicated FAQ answers questions before the first meeting.",
      "A contact form lets visitors request a consultation.",
    ],
    status: "Featured project",
    live: { url: "https://ewa-bonusiak.vercel.app", label: "Visit website" },
  },
  {
    title: "Metricly",
    description:
      "An interactive dashboard for exploring revenue, customer growth and churn using sample data.",
    image: "/projects/metricly.webp",
    imageHeight: 1008,
    imageAlt:
      "Metricly dashboard with monthly recurring revenue and active user charts on a dark background",
    palette: "iris",
    year: "2026",
    role: "Design & development",
    techStack: ["nextjs", "typescript", "recharts"],
    highlights: [
      "Summary cards pair each metric with its recent trend.",
      "Interactive charts show changes in revenue and active users over time.",
      "A customer table brings plans, subscription status and monthly revenue together.",
    ],
    status: "Interactive demo",
    live: {
      url: "https://metricly-sm.vercel.app/dashboard",
      label: "Try demo",
    },
  },
  {
    title: "NAYA · Body Modified",
    description:
      "A piercing studio website concept that pairs oversized lettering with black-and-white photography.",
    image: "/projects/naya-hd.webp",
    imageHeight: 1200,
    imageAlt:
      "NAYA homepage with bright pink lettering layered over a monochrome portrait",
    palette: "rose",
    year: "2026",
    role: "Design & development",
    techStack: ["nextjs", "typescript", "tailwind"],
    highlights: [
      "Layered type and photography give the studio a distinctive identity.",
      "The navigation separates piercing services, jewelry and the studio portfolio.",
      "A pink booking button stands out against the monochrome background.",
    ],
    status: "In development",
  },
] satisfies [Project, ...Project[]];
