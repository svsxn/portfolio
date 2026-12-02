import { SectionIntro } from "@/components/ui/section-intro";
import { AboutIntroduction } from "./introduction";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-12"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:py-16 lg:flex-row lg:gap-8 lg:py-20">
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
            description="My journey into web development started during my final years of technical school. I wanted to go beyond what I was learning in the classroom, so a friend and I decided to start building websites on our own."
          />
          <AboutIntroduction />
        </div>

        {/*<div>
        <SectionIntro
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="text-primary">great.</span>
            </>
          }
          titleId="contact-title"
          description="I build modern web applications, from SaaS dashboards and internal tools to full-stack products. Have an idea or a project in mind? Let's discuss how to bring it to life."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={availabilityVariants}
          className="mt-4"
        >
          <ContactAvailabilityBadge />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={socialLinksVariants}
          className="mt-8"
        >
          <ContactSocialLinks />
        </motion.div>
      </div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={formVariants}
        className="w-full lg:max-w-105"
      >
        <ContactForm />
      </motion.div>
    */}
      </div>
    </section>
  );
}
