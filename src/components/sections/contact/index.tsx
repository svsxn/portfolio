import { ArrowUpRight } from "lucide-react";
import * as motion from "motion/react-client";
import { SectionIntro } from "@/components/ui/section-intro";
import { socialLinks } from "@/data/contact";
import { contactConfig } from "@/lib/contact/delivery";
import { createRevealVariants } from "@/lib/motion/reveal";
import { ContactForm } from "./form";
import { ContactSocialLinks } from "./social-links";

export default function Contact() {
  const enabled = Boolean(contactConfig());

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t bg-linear-to-br from-primary/6 via-primary/2 to-transparent"
    >
      <div className="mx-auto grid max-w-6xl gap-7 px-6 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <SectionIntro
            eyebrow="Contact"
            title={
              <>
                Let’s work <span className="text-primary">together.</span>
              </>
            }
            titleId="contact-title"
            description="I’m available for freelance work. Tell me what you’re building, who it’s for and where you could use a hand."
          />
          {enabled && (
            <nav
              aria-label="Other ways to connect"
              className="mt-4 flex flex-wrap gap-x-3 sm:gap-x-5 lg:mt-8"
            >
              {socialLinks.map(({ id, name, href, icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="size-4 bg-current mask-contain mask-center mask-no-repeat"
                    style={{ maskImage: `url("${icon}")` }}
                  />
                  {name}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden size-4 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:block"
                  />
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
          variants={createRevealVariants({ y: 14, duration: 0.5 })}
          className="min-w-0"
        >
          {enabled ? <ContactForm /> : <ContactSocialLinks />}
        </motion.div>
      </div>
    </section>
  );
}
