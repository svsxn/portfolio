import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { AboutValues } from "./values";
import { AboutPersonal } from "./personal";
import { AboutBackground } from "./background";
import { createRevealVariants } from "@/lib/motion/reveal";
import { AboutContent } from "@/data/about/index";
import { AboutJourney } from "./journey";
import { Separator } from "@/components/ui/separator";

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
  const { header, journey } = AboutContent;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6 px-6 py-12 sm:py-16 lg:space-y-8 lg:py-20">
        <AboutBackground />
        <div className="grid gap-8 lg:grid-cols-[auto_1px_minmax(0,1fr)] lg:gap-12">
          <SectionIntro
            eyebrow={header.eyebrow}
            title={
              <>
                {header.title}
                <br />
                <span className="text-primary">{header.highlightedTitle}</span>
              </>
            }
            titleId="about-title"
            description={header.description}
          />
          <Separator orientation="vertical" />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={introductionVariants}
          >
            <AboutJourney data={journey} />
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
