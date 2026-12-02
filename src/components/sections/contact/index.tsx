import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { ContactBackground } from "./background";
import { ContactSocialLinks } from "./social-links";
import { ContactForm } from "./form";
import { createRevealVariants } from "@/lib/motion/reveal";
import { ContactAvailabilityBadge } from "./availability-badge";

const availabilityVariants = createRevealVariants({
  delay: 0.34,
  y: 10,
  duration: 0.45,
});

const socialLinksVariants = createRevealVariants({
  delay: 0.44,
  y: 10,
  duration: 0.45,
});

const formVariants = createRevealVariants({
  delay: 0.16,
  y: 18,
  duration: 0.55,
});

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-12"
    >
      <ContactBackground />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:py-16 lg:flex-row lg:gap-8 lg:py-20">
        <div>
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
      </div>
    </section>
  );
}
