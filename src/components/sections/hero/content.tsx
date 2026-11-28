import { FadeIn, FadeInItem } from "../../motion/fade-in";
import Label from "../label";
import PrimaryButton from "./cta/primary";
import SecondaryButton from "./cta/secondary";
import TechStack from "./tech-stack";

export default function Content() {
  return (
    <FadeIn className="max-w-2xl md:mx-auto md:w-full lg:mx-0" stagger>
      <FadeInItem>
        <Label
          primaryText="Full-stack developer"
          secondaryText="Next.js & Supabase"
        />
      </FadeInItem>
      <FadeInItem
        as="h1"
        className="text-[3.35rem] leading-[0.9] font-bold tracking-[-0.055em] text-balance text-foreground sm:text-6xl md:max-w-md md:text-[4rem] lg:max-w-none lg:text-[5.4rem]"
      >
        Sebastian Magnucki
      </FadeInItem>
      <FadeInItem
        as="p"
        className="mt-6 max-w-xl text-base leading-7 text-foreground/80 sm:mt-8 sm:text-lg sm:leading-8"
      >
        I build full-stack web applications with Next.js and Supabase, from
        polished interfaces to the data and backend logic behind them.
      </FadeInItem>
      <FadeInItem
        as="p"
        className="mt-4 max-w-xl text-sm leading-7 text-foreground/70 sm:text-base sm:leading-8"
      >
        I mainly work on SaaS products, dashboards, and data-driven
        applications, with a focus on usability, performance, and maintainable
        architecture.
      </FadeInItem>
      <FadeInItem className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
        <PrimaryButton />
        <SecondaryButton />
      </FadeInItem>
      <FadeInItem className="mt-9 sm:mt-14 lg:mt-16">
        <TechStack />
      </FadeInItem>
    </FadeIn>
  );
}
