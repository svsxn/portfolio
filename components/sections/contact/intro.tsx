import { FadeIn, FadeInItem } from "@/components/motion/fade-in";
import Label from "../label";
import Connect from "./connect";

export default function Intro() {
  return (
    <FadeIn onScroll stagger amount={0.15}>
      <FadeInItem>
        <Label primaryText="Contact" />
      </FadeInItem>
      <FadeInItem
        as="h2"
        className="max-w-xs text-4xl font-bold tracking-[-0.045em] sm:max-w-md sm:text-5xl lg:max-w-lg lg:text-6xl"
      >
        Let&apos;s build something <span className="text-primary">clean.</span>
      </FadeInItem>
      <FadeInItem className="text-muted-foreground mt-6 max-w-116 space-y-5">
        <p>
          I&apos;m available for selected projects involving dashboards, SaaS
          products, admin tools, and full-stack web applications.
        </p>
        <p>
          If the project needs clean UI, reliable data flows, and scalable
          backend logic, send me a message.
        </p>
      </FadeInItem>
      <FadeInItem className="bg-background/85 text-muted-foreground mt-8 flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium shadow-xl backdrop-blur-md">
        <span className="bg-primary size-2 rounded-full shadow-[0_0_12px_--alpha(var(--primary)/80%)]" />
        Available for selected projects
      </FadeInItem>
      <FadeInItem>
        <Connect className="hidden sm:block" />
      </FadeInItem>
    </FadeIn>
  );
}
