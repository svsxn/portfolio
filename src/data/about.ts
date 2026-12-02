import { Layers3, Code2, TrendingUp } from "lucide-react";

export const aboutContent = {
  introduction: {
    eyebrow: "About me",
    meta: "A little introduction",
    title: "Built from curiosity.",
    highlightedTitle: "Driven by the process.",
    lead: "My journey into web development started during my final years of technical school. I wanted to go beyond what I was learning in the classroom, so a friend and I decided to start building websites on our own.",
    paragraph:
      "We gradually landed our first clients and took on bigger projects. I started with backend development using Django and Supabase, then expanded into frontend development. Today, I enjoy the entire process of building a product — from database design and application logic to the final interface.",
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
