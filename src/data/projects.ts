export const projects = [
  {
    title: "Ewa Bonusiak · Mediation",
    description:
      "A Polish-language website for a mediator. It explains what mediation can help with, answers common questions, and makes it easy to get in touch.",
    image: "/projects/ewa-bonusiak-hd.webp",
    year: "2026",
    role: "Design & Development",
    techStack: ["nextjs", "typescript", "tailwind"],
    highlights: [
      "Service pages that explain the mediation process",
      "Frequently asked questions and a contact form",
      "Responsive layout for phones and desktops",
    ],
    liveUrl: "https://ewa-bonusiak.vercel.app",
  },
  {
    title: "Metricly",
    description:
      "An interactive analytics dashboard demo for exploring business metrics and trends with sample data.",
    image: "/projects/metricly-hd.webp",
    year: "2026",
    role: "Design & Development",
    techStack: ["nextjs", "typescript", "recharts"],
    highlights: [],
    status: "Demo · Sample data",
    liveUrl: "https://metricly-demo.spicybobcat65.chatgpt.site/dashboard/",
  },
  {
    title: "NAYA · Body Modified",
    description:
      "A piercing studio website concept with a layered hero, bold typography, and a distinct visual identity.",
    image: "/projects/naya-hd.webp",
    year: "2026",
    role: "Design & Development",
    techStack: ["nextjs", "typescript", "tailwind"],
    highlights: [],
    status: "In development",
  },
] satisfies [Project, ...Project[]];
