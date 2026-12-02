import { SectionIntro } from "@/components/ui/section-intro";
import { ContactBackground } from "./background";
import { ContactSocialLinks } from "./social-links";
import { ContactForm } from "./form";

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
          <div className="mt-8 flex w-fit items-center gap-2 rounded-full border bg-background/85 px-4 py-2.5 text-xs font-medium text-muted-foreground shadow-xl backdrop-blur-md">
            <span className="size-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_--alpha(var(--primary)/80%)]" />
            Available for freelance projects
          </div>
          <ContactSocialLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
