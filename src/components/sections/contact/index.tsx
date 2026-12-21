import { contactConfig } from "@/lib/contact/delivery";
import { ContactForm } from "./form";
import { socialLinks } from "@/data/contact";
import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { ContactBackground } from "./background";
import { ContactSocialLinks } from "./social-links";
import { createRevealVariants } from "@/lib/motion/reveal";
import { ContactAvailabilityBadge } from "./availability-badge";

const availabilityVariants = createRevealVariants({
  y: 10,
  delay: 0.2,
});

const panelVariants = createRevealVariants({
  y: 18,
  duration: 0.55,
});

export default function Contact() {
  const enabled = Boolean(contactConfig());
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-12"
    >
      <ContactBackground />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:py-16 lg:flex-row lg:items-center lg:gap-8 lg:py-20">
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
            data-reveal
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={availabilityVariants}
            className="mt-4"
          >
            <ContactAvailabilityBadge />
          </motion.div>
          {enabled && (
            <nav
              aria-label="Other ways to connect"
              className="mt-5 flex flex-wrap gap-x-5 text-sm"
            >
              {socialLinks.map(({ id, name, href }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {name}
                </a>
              ))}
            </nav>
          )}
        </div>
        <motion.div
          data-reveal
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={panelVariants}
          className="w-full lg:max-w-105"
        >
          {enabled ? <ContactForm /> : <ContactSocialLinks />}
        </motion.div>
      </div>
    </section>
  );
}
