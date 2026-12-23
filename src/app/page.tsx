import { PageMotion } from "@/components/page-motion";
import About from "@/components/sections/about";
import Contact from "../components/sections/contact";
import Hero from "../components/sections/hero";
import Projects from "../components/sections/projects";
import Toolkit from "@/components/sections/toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Toolkit />
      <Contact />
      <PageMotion />
    </>
  );
}
