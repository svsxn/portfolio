import { Layers3, Code2, TrendingUp, type LucideIcon } from "lucide-react";

export type AboutValue = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const aboutContent = {
  introduction: {
    eyebrow: "About me",
    meta: "A little introduction",
    title: "Built from curiosity.",
    highlightedTitle: "Driven by the process.",
    lead: "My journey into web development started during my final years of technical school. I wanted to go beyond what I was learning in the classroom, so a friend and I decided to start building websites on our own.",
    paragraphs: [
      "We spent our free time learning, experimenting and turning ideas into real projects. What started as a way to challenge ourselves gradually grew into something more — we landed our first clients, took on bigger projects and learned just how much there was to explore.",

      "I initially focused on backend development, working with Django and Supabase. Over time, I expanded into frontend development and discovered that I enjoy the entire process of bringing a product to life — from its architecture and functionality to the details of its interface.",
    ],
  },

  values: [
    {
      title: "End-to-end development",
      description:
        "Understanding the entire product, from the interface to the database and application logic.",
      icon: Layers3,
    },
    {
      title: "Thoughtful engineering",
      description:
        "Building reliable, maintainable applications with attention to the details that matter.",
      icon: Code2,
    },
    {
      title: "Continuous growth",
      description:
        "Learning through real projects, experimenting and constantly improving my approach.",
      icon: TrendingUp,
    },
  ] satisfies AboutValue[],
  personal: {
    title: "Beyond the screen",
    description:
      "When I'm not coding, you'll probably find me listening to music or playing guitar. I'm particularly drawn to rock, grunge and blues — and I taught myself to play guitar, which has been a good lesson in patience, consistency and learning through practice.",
    tags: ["Rock", "Grunge", "Blues"],
  },
};
