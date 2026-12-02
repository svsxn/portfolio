import { SectionIntro } from "@/components/ui/section-intro";
import { FadeIn } from "../../motion/fade-in";
import { ContactBackground } from "./background";
import Card from "./card";
import { ContactSocialLinks } from "./social-links";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-12"
    >
      <ContactBackground />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 px-6 py-12 sm:py-16 lg:flex-row lg:gap-10 lg:py-20">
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
        <FadeIn onScroll scale amount={0.12}>
          <Card />
        </FadeIn>
        {/*<FadeIn onScroll amount={0.2} className="block sm:hidden">
          <Connect />
        </FadeIn>*/}
      </div>
    </section>
  );
}
