import { SectionIntro } from "@/components/ui/section-intro";
import { AboutIntroduction } from "./introduction";
import { AboutValues } from "./values";
import { AboutPersonal } from "./personal";
import { AboutBackground } from "./background";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6 px-6 py-12 sm:py-16 lg:space-y-8 lg:py-20">
        <AboutBackground />
        <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)]">
          <SectionIntro
            eyebrow="About me"
            title={
              <>
                Built from curiosity. Driven by{" "}
                <span className="text-primary">the process.</span>
              </>
            }
            titleId="about-title"
            description="During my final years of technical school, I wanted to learn beyond the classroom. A friend and I started building websites, turning our free time into hands-on experience."
          />
          <AboutIntroduction />
        </div>
        <AboutValues />
        <AboutPersonal />
      </div>
    </section>
  );
}
