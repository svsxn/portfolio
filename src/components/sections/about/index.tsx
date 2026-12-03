import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { AboutIntroduction } from "./introduction";
import { AboutValues } from "./values";
import { AboutPersonal } from "./personal";
import { AboutBackground } from "./background";
import { createRevealVariants } from "@/lib/motion/reveal";

const introductionVariants = createRevealVariants({
  y: 12,
  delay: 0.12,
  duration: 0.5,
});

const valuesVariants = createRevealVariants({
  y: 16,
  delay: 0.08,
  duration: 0.5,
});

const personalVariants = createRevealVariants({
  y: 18,
  delay: 0.08,
  duration: 0.55,
});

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
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={introductionVariants}
          >
            <AboutIntroduction />
          </motion.div>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={valuesVariants}
        >
          <AboutValues />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={personalVariants}
        >
          <AboutPersonal />
        </motion.div>
      </div>
    </section>
  );
}
