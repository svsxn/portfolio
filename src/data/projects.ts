export type Project = {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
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
      "I built a Polish-language site for a mediator in Rzeszów. Visitors can see how mediation works and request a first conversation with Ewa.",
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
      "I built Metricly to explore how recurring revenue changes as a product gains users. The demo runs on sample data.",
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
      "I layered oversized pink type over black-and-white photography to give this piercing studio concept a poster-like feel.",
    image: "/projects/naya.webp",
    imageWidth: 1333,
    imageHeight: 911,
    imageAlt:
      "NAYA homepage with white and pink Body Modified lettering beside a monochrome piercing portrait",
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
    live: { url: "https://nadia-szabat.vercel.app", label: "Visit website" },
  },
] satisfies [Project, ...Project[]];
