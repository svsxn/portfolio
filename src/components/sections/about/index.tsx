import { Eyebrow } from "@/components/ui/eyebrow";
import { AboutApproach } from "./approach";
import { AboutJourney } from "./journey";
import { AboutPersonal } from "./personal";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl space-y-12 px-6 py-12 sm:py-16 lg:space-y-16 lg:py-20"
    >
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div>
          <Eyebrow label="About me" />
          <h2
            data-reveal="heading"
            id="about-title"
            className="text-4xl leading-[1.03] font-bold tracking-[-0.05em] sm:text-5xl lg:text-6xl"
          >
            It started <span className="block text-primary">after class.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty">
            A friend and I spent our free time at technical school building
            websites. Those experiments eventually led to my first client
            projects.
          </p>
          <p className="mt-4 max-w-lg leading-7 text-pretty text-muted-foreground">
            What keeps me curious is following a single click through an app,
            from the button on the screen to the database query and back.
          </p>
        </div>
        <AboutJourney />
      </div>
      <AboutApproach />
      <AboutPersonal />
    </section>
  );
}
