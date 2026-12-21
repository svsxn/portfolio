import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { AboutPersonal } from "./personal";
import { AboutBackground } from "./background";
import { createRevealVariants } from "@/lib/motion/reveal";
import { AboutContent } from "@/data/about/index";
import { AboutJourney } from "./journey";
import { AboutApproach } from "./approach";

const journeyVariants = createRevealVariants({
  y: 12,
  duration: 0.5,
  delay: 0.2,
});

const valuesVariants = createRevealVariants({
  y: 16,
  duration: 0.5,
});

const personalVariants = createRevealVariants({
  y: 18,
  duration: 0.55,
});

export default function About() {
  const { header, journey, approach, personal } = AboutContent;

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
          <motion.div
            data-reveal
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={journeyVariants}
          >
            <AboutJourney data={journey} />
          </motion.div>
        </div>
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={valuesVariants}
        >
          <AboutApproach data={approach} />
        </motion.div>
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={personalVariants}
        >
          <AboutPersonal data={personal} />
        </motion.div>
      </div>
    </section>
  );
}
