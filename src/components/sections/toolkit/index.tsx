import { Eyebrow } from "@/components/ui/eyebrow";
import { CoreStack } from "./core-stack";
import { Specialties } from "./specialties";
import { Workflow } from "./workflow";

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-title"
      className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:py-20"
    >
      <Eyebrow label="My toolkit" />
      <h2
        data-reveal="heading"
        id="toolkit-title"
        className="text-4xl font-bold tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl"
      >
        What I build with
        <span aria-hidden="true" className="text-primary">
          .
        </span>
      </h2>
      <CoreStack />
      <Specialties />
      <Workflow />
    </section>
  );
}
