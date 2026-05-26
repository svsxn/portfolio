import { FadeIn } from "@/components/motion/fade-in";
import Background from "./background";
import Card from "./card";
import Connect from "./connect";
import Intro from "./intro";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-12">
      <Background />
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:gap-10 sm:py-16 lg:py-20">
        <Intro />
        <FadeIn onScroll scale amount={0.12}>
          <Card />
        </FadeIn>
        <FadeIn onScroll amount={0.2} className="block sm:hidden">
          <Connect />
        </FadeIn>
      </div>
    </section>
  );
}
